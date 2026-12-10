/* AI 小助手上下文页：逐字输出 + 重新生成 + 采纳建议 */
(function(){
"use strict";
function qs(s,r){return (r||document).querySelector(s)}
function qsa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function post(msg){try{parent.postMessage(msg,'*');}catch(_){}}

function render(tw,useAlt){
  if(!tw)return;
  var text=useAlt&&tw.getAttribute('data-alt')?tw.getAttribute('data-alt'):tw.getAttribute('data-text');
  if(window.tibaoTypewriter){window.tibaoTypewriter(tw,text,{speed:26});}
  else{tw.textContent=text||'';}
}
function renderAll(useAlt){qsa('[data-typewriter]').forEach(function(tw){render(tw,useAlt);});}

document.addEventListener('DOMContentLoaded',function(){renderAll(false);});

document.addEventListener('click',function(e){
  var btn=e.target.closest('[data-ai-action]');
  if(!btn)return;
  var act=btn.getAttribute('data-ai-action');
  if(act==='regenerate'){
    renderAll(true);
    post({aiAction:'regenerate'});
  }else if(act==='adopt'){
    post({aiAction:'adopt'});
  }
});
})();
