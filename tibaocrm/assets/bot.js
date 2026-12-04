/* TiBAO AI 助手页交互（需求15）：会话重命名/删除、任务收起、自然语言新建客户、微动效 */
(function(){
"use strict";
function qs(s,r){return (r||document).querySelector(s)}
function qsa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function toast(msg){try{parent.postMessage({toast:msg},'*');}catch(_){}}
function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}

document.addEventListener('click',function(e){
  var el=e.target.closest('[data-action]');
  if(!el)return;
  var act=el.getAttribute('data-action');

  if(act==='sess-new'){
    var id='s'+Date.now();
    var d=document.createElement('div');
    d.className='bot-sess on';d.setAttribute('data-sid',id);d.setAttribute('data-action','sess-open');
    d.innerHTML='<span class="bs-t"><b class="bs-name">新会话</b><span class="bs-sub">刚刚 · 暂无消息</span></span>'
      +'<span class="bs-ops"><button title="重命名" data-action="sess-rename" data-sid="'+id+'"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20H4V4h12v4"/><path d="M14 14l6-6 2 2-6 6-3 1z"/></svg></button>'
      +'<button title="删除" data-action="sess-del" data-sid="'+id+'"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 5l14 14M19 5 5 19"/></svg></button></span>';
    qsa('.bot-sess').forEach(function(s){s.classList.remove('on')});
    qs('#botSessList').insertBefore(d,qs('#botSessList').firstChild);
    resetChat();toast('已新建会话');return;
  }
  if(act==='sess-open'){
    qsa('.bot-sess').forEach(function(s){s.classList.toggle('on',s===el.closest('.bot-sess'))});
    var name=qs('.bs-name',el.closest('.bot-sess')).textContent;
    var t=qs('#botTitle');if(t)t.textContent=name;return;
  }
  if(act==='sess-rename'){
    var row=el.closest('.bot-sess'),nameEl=qs('.bs-name',row),old=nameEl.textContent;
    var v=window.prompt('重命名会话',old);
    if(v&&v.trim()){nameEl.textContent=v.trim();if(row.classList.contains('on')){var t=qs('#botTitle');if(t)t.textContent=v.trim();}toast('会话已重命名')}
    return;
  }
  if(act==='sess-del'){
    var row=el.closest('.bot-sess');
    if(!window.confirm('确认删除该会话？'))return;
    var wasOn=row.classList.contains('on');row.remove();
    if(wasOn)resetChat();
    toast('会话已删除');return;
  }
  if(act==='toggle-tasks'){
    var c=qs('#botTasksCard');if(c)c.style.display=(c.style.display==='none')?'':'none';return;
  }
  if(act==='fill'){
    var txt=el.getAttribute('data-text')||'';
    var inp=qs('#botInput');if(inp){inp.value=txt;inp.focus()}
    return;
  }
  if(act==='cancel-task'||act==='reject'){
    var tag=qs('#botTaskTag');if(tag)tag.textContent='当前任务：未固定';
    toast('已取消当前任务');return;
  }
  if(act==='confirm-create'){
    toast('客户 ABC GmbH 已创建并写入 CRM');
    return;
  }
  if(act==='send'){
    var input=qs('#botInput');if(!input)return;
    var v=input.value.trim();if(!v){input.focus();return;}
    input.value='';
    var intro=qs('#botIntro'),thread=qs('#botThread');
    if(intro)intro.style.display='none';
    if(thread)thread.style.display='';
    var stage=qs('.bot-stage');if(stage)stage.style.display='none';
    // 追加用户消息 + AI 解析（含微动效）
    var box=qs('#botMsgs');
    var me=document.createElement('div');me.className='bot-msg me';
    me.innerHTML='<span class="bot-av">我</span><div class="bot-bd"><div class="bot-bub">'+esc(v)+'</div><span class="bot-time">刚刚</span></div>';
    box.appendChild(me);
    var ai=document.createElement('div');ai.className='bot-msg bot-thinking';
    ai.innerHTML='<span class="bot-av">'+icRobot()+'</span><div class="bot-bd"><div class="bot-bub">正在理解你的需求<span class="dots"><i></i><i></i><i></i></span></div></div>';
    box.appendChild(ai);
    box.scrollTop=box.scrollHeight;
    setTimeout(function(){
      ai.classList.remove('bot-thinking');
      qs('.bot-bub',ai).innerHTML='已收到。我会按自然语言解析字段，并在写入 CRM 前请你确认。';
      var isCreate=/新建|创建/.test(v);
      if(isCreate){
        var confirm=document.createElement('div');confirm.className='bot-msg';
        confirm.innerHTML='<span class="bot-av">'+icRobot()+'</span><div class="bot-bd"><div class="bot-bub confirm">'
          +'<div class="bot-confirm-h"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></svg> 字段解析结果 · 需人工确认</div>'
          +'<div class="ag-kv"><span>识别意图</span><b>创建客户</b><span>原始描述</span><b>'+esc(v)+'</b></div>'
          +'<div class="bot-actions"><button class="btn sm" data-action="reject">修改</button>'
          +'<button class="btn sm primary" data-action="confirm-create" data-toast="客户已创建">确认创建</button></div>'
          +'</div><span class="bot-time">刚刚</span></div>';
        box.appendChild(confirm);
      }
      box.scrollTop=box.scrollHeight;
    },900);
    return;
  }
});
function icRobot(){return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 4h6"/><circle cx="12" cy="2" r="1"/><path d="M9 13h.01M15 13h.01"/><path d="M9 17h6"/></svg>';}
function resetChat(){
  var intro=qs('#botIntro'),thread=qs('#botThread'),stage=qs('.bot-stage');
  if(intro)intro.style.display='';if(thread)thread.style.display='none';if(stage)stage.style.display='';
  var t=qs('#botTitle');if(t)t.textContent='新会话';
}
// 回车发送
document.addEventListener('keydown',function(e){
  if(e.key==='Enter'&&e.target&&e.target.id==='botInput'){e.preventDefault();var b=qs('[data-action="send"]');if(b)b.click();}
});
})();
