/* TiBAO CRM Demo · 页面内共享交互脚本
   每个功能页 <script src="../assets/page.js"></script> 引入。
   data-link="页面id" → 跨页跳转（经父框架）；data-toast="文案" → 顶部提示；
   data-modal / data-drawer → 打开弹层；data-close → 关闭；data-tab + data-pane → Tab 切换；.switch 点击切换 */
(function(){
"use strict";
/* 需求5：接收父框架下发的主题/字号，使 iframe 页面按钮等跟随主题色 */
window.addEventListener('message',function(ev){
  var d=ev.data||{};
  if(d.uiTheme){
    if(d.uiTheme.theme)document.documentElement.setAttribute('data-theme',d.uiTheme.theme==='blue'?'':d.uiTheme.theme);
    if(d.uiTheme.fontSize)document.documentElement.setAttribute('data-fontsize',d.uiTheme.fontSize==='standard'?'':d.uiTheme.fontSize);
  }
});
function qs(s,r){return (r||document).querySelector(s)}
function qsa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function getMask(){var m=qs('#mask'); if(!m){m=document.createElement('div');m.id='mask';m.className='mask';document.body.appendChild(m);}return m;}
function show(el){el.classList.add('show');getMask().classList.add('show');}
function hideAll(){qsa('.modal.show,.drawer.show').forEach(function(el){el.classList.remove('show')});var m=qs('#mask');if(m)m.classList.remove('show');}
/* 共享逐字输出动效：AI 总结 / 写邮件 AI 结果 / 智能体结果均可复用 */
window.tibaoTypewriter=function(el,text,opts){
  opts=opts||{};var speed=opts.speed||26;
  if(!el)return;
  if(el.__twTimer){clearInterval(el.__twTimer);el.__twTimer=null;}
  el.textContent='';el.classList.add('tw-cursor');
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){el.textContent=text||'';el.classList.remove('tw-cursor');if(opts.done)opts.done();return;}
  var i=0,str=String(text||'');
  el.__twTimer=setInterval(function(){
    i++;el.textContent=str.slice(0,i);
    if(i>=str.length){clearInterval(el.__twTimer);el.__twTimer=null;el.classList.remove('tw-cursor');if(opts.done)opts.done();}
  },speed);
};

document.addEventListener('click',function(e){
  // 需求9：iframe 内任意点击都通知父框架收起头像/样式下拉
  try{parent.postMessage({pageClick:true},'*');}catch(_){}
  var navQuery=e.target.closest('[data-nav-query]');
  if(navQuery){e.preventDefault();try{parent.postMessage({nav:{id:navQuery.getAttribute('data-link')||'b-07-04',query:navQuery.getAttribute('data-nav-query')}},'*');}catch(_){}return;}
  var link=e.target.closest('[data-link]');
  if(link){
    e.preventDefault();
    var lid=link.getAttribute('data-link'), subj=link.getAttribute('data-subject');
    var nav={id:lid};
    if(lid==='b-07-03')nav.subject=subj||(link.textContent||'').trim();
    try{parent.postMessage({nav:nav},'*');}catch(_){}
    return;
  }
  var navResearch=e.target.closest('[data-nav-research]');
  if(navResearch){e.preventDefault();try{parent.postMessage({nav:{id:'b-09-02',research:navResearch.getAttribute('data-nav-research')}},'*');}catch(_){}return;}
  var aiCtx=e.target.closest('[data-ai-context]');
  if(aiCtx){e.preventDefault();try{parent.postMessage({openAi:{type:aiCtx.getAttribute('data-ai-context'),instruction:aiCtx.getAttribute('data-ai-instruction')||''}},'*');}catch(_){}return;}
  var bulk=e.target.closest('[data-bulk-delete]');
  if(bulk){
    e.preventDefault();
    var name=bulk.getAttribute('data-bulk-delete'),checked=qsa('input[data-check="'+name+'"]:checked');
    if(!checked.length){try{parent.postMessage({toast:'请先勾选要删除的邮件'},'*');}catch(_){}return;}
    checked.forEach(function(c){var row=c.closest('tr')||c.closest('.mail-row');if(row)row.remove();});
    var all=qsa('input[data-check-all="'+name+'"]');if(all.length)all[0].checked=false;
    try{parent.postMessage({toast:'已删除 '+checked.length+' 封邮件'},'*');}catch(_){}
    return;
  }
  var tk=e.target.closest('[data-toast]');
  if(tk){e.preventDefault();try{parent.postMessage({toast:tk.getAttribute('data-toast')},'*');}catch(_){}return;}
  var fb=e.target.closest('[data-feedback]');
  if(fb){e.preventDefault();try{parent.postMessage({feedback:fb.getAttribute('data-feedback')},'*');}catch(_){}return;}
  var mo=e.target.closest('[data-modal]');
  if(mo){var el=qs('#'+mo.getAttribute('data-modal'));if(el){show(el);}return;}
  var dr=e.target.closest('[data-drawer]');
  if(dr){var el=qs('#'+dr.getAttribute('data-drawer'));if(el){show(el);}return;}
  if(e.target.closest('[data-close]')){hideAll();return;}
  if(e.target.id==='mask'){hideAll();return;}
  var tab=e.target.closest('[data-tab]');
  if(tab){
    var g=tab.getAttribute('data-tab');
    qsa('[data-tab="'+g+'"]').forEach(function(t){t.classList.toggle('on',t===tab);});
    qsa('[data-tabpane="'+g+'"]').forEach(function(p){p.style.display=(p.getAttribute('data-pane')===tab.getAttribute('data-pane'))?'':'none';});
    return;
  }
  var seg=e.target.closest('.chip');
  if(seg){seg.parentElement.querySelectorAll('.chip').forEach(function(c){c.classList.toggle('on',c===seg);});return;}
  var swn=e.target.closest('.switch');
  if(swn){swn.classList.toggle('on');return;}
  // 复选框全选
  var chkAll=e.target.closest('input[data-check-all]');
  if(chkAll){var name=chkAll.getAttribute('data-check-all');qsa('input[data-check="'+name+'"]').forEach(function(c){c.checked=chkAll.checked;});return;}
},true);
/* 行悬停显示行内 AI 按钮：JS 补 class，避免伪类在演示脚本里不可见 */
document.addEventListener("mouseover",function(e){
  var tr=e.target.closest("table.tbl tbody tr,.mail-row");if(tr)tr.classList.add("hover");
});
document.addEventListener("mouseout",function(e){
  var tr=e.target.closest("table.tbl tbody tr,.mail-row");
  if(tr&&(!e.relatedTarget||!tr.contains(e.relatedTarget)))tr.classList.remove("hover");
});
/* AI 助手采纳建议后，把回复建议写入 WhatsApp 输入框 */
window.addEventListener('message',function(ev){
  var d=ev.data||{};
  if(d.fillChat){
    var input=qs('#waChatInput');
    if(input){input.value=d.fillChat;input.focus();}
    else{var alt=qs('.chat-list');if(alt){var ta=qs('input.input',alt.parentElement);if(ta){ta.value=d.fillChat;ta.focus();}}}
  }
});
})();
