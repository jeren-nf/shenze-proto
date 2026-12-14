/* 写邮件页 AI 工具条：续写 / 润色改为打开右侧悬浮抽屉小助手（由父框架处理内联结果回填） */
(function(){
"use strict";
function qs(s,r){return (r||document).querySelector(s)}
function toast(msg){try{parent.postMessage({toast:msg},'*');}catch(_){}}
function selected(){return qs('.ai-selected')}

// 关闭工具条（page.js 已处理 data-ai-context 打开抽屉，这里只处理关闭按钮）
document.addEventListener('click',function(e){
  var c=e.target.closest('[data-ai-tool="close"]');
  if(c){
    var bar=qs('#aiInlineToolbar');if(bar)bar.style.display='none';
    var sel=selected();if(sel)sel.classList.remove('ai-selected');
    toast('已关闭 AI 工具条');
  }
});

// 接收抽屉小助手的「替换现有内容 / 插入到正文」结果，写回正文
window.addEventListener('message',function(ev){
  var d=ev.data||{}, ins=d.composeInsert;
  if(!ins)return;
  var text=ins.text||'', mode=ins.mode||'insert', body=qs('.editor-body'), sel=selected();
  if(mode==='replace'){
    if(sel){sel.textContent=text;sel.classList.remove('ai-selected');}
    else if(body){body.textContent=text;}
    toast('已替换正文内容');
  }else{
    var div=document.createElement('div');div.textContent=text;
    if(sel){sel.parentNode.insertBefore(div,sel.nextSibling);}
    else if(body){body.appendChild(div);}
    toast('已插入到正文');
  }
});
})();
