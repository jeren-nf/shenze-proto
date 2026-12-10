/* 即刻沟通会话：右键消息 → 多选/上下文 → AI辅助沟通 */
(function(){
"use strict";
function qs(s,r){return (r||document).querySelector(s)}
function qsa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function post(msg){try{parent.postMessage(msg,'*');}catch(_){}}
var selectionMode=false,lastTarget=null;

function ensureUI(){
  var menu=qs('#waCtxMenu');
  if(!menu){
    menu=document.createElement('div');menu.id='waCtxMenu';menu.className='wa-ctx-menu';
    menu.innerHTML='<div class="wa-ctx-item" data-wa-mode="context"><i class="wa-ctx-radio"></i>选择上下文消息</div>';
    document.body.appendChild(menu);
  }
  var bar=qs('#waSelBar');
  if(!bar){
    bar=document.createElement('div');bar.id='waSelBar';bar.className='wa-sel-bar';
    bar.innerHTML='<span>已选 <b id="waSelCount">0</b> 条消息</span>'
      +'<button class="btn sm primary" data-wa-ai>AI辅助沟通</button>'
      +'<button class="btn sm" data-wa-cancel>取消</button>';
    document.body.appendChild(bar);
  }
  return {menu:menu,bar:bar};
}
function updateCount(){
  var n=qsa('[data-wa-msg].selected').length,c=qs('#waSelCount');if(c)c.textContent=n;
}
function clearSelection(){
  selectionMode=false;
  qsa('[data-wa-msg].selected').forEach(function(m){m.classList.remove('selected')});
  var ui=ensureUI();ui.menu.classList.remove('show');ui.bar.classList.remove('show');
}
function startSelection(msg){
  selectionMode=true;
  msg.classList.add('selected');
  var ui=ensureUI();ui.menu.classList.remove('show');ui.bar.classList.add('show');updateCount();
}

document.addEventListener('contextmenu',function(e){
  var msg=e.target.closest('[data-wa-msg]');
  if(!msg)return;
  e.preventDefault();lastTarget=msg;
  var ui=ensureUI(),x=Math.min(e.clientX,window.innerWidth-190),y=Math.min(e.clientY,window.innerHeight-90);
  ui.menu.style.left=x+'px';ui.menu.style.top=y+'px';ui.menu.classList.add('show');
});

document.addEventListener('click',function(e){
  var ui=ensureUI();
  var mode=e.target.closest('[data-wa-mode]');
  if(mode){
    if(lastTarget)startSelection(lastTarget);
    if(mode.getAttribute('data-wa-mode')==='context'){try{parent.postMessage({toast:'已进入上下文选择，可继续点选消息'},'*');}catch(_){}}
    return;
  }
  if(e.target.closest('[data-wa-ai]')){
    if(!qsa('[data-wa-msg].selected').length){try{parent.postMessage({toast:'请先选择至少一条消息'},'*');}catch(_){}return;}
    post({openAi:{type:'chat'}});return;
  }
  if(e.target.closest('[data-wa-cancel]')){clearSelection();return;}
  if(selectionMode){
    var msg=e.target.closest('[data-wa-msg]');
    if(msg){msg.classList.toggle('selected');updateCount();return;}
  }
  if(!e.target.closest('#waCtxMenu'))ui.menu.classList.remove('show');
});

document.addEventListener('keydown',function(e){if(e.key==='Escape')clearSelection();});
window.addEventListener('scroll',function(){var ui=ensureUI();ui.menu.classList.remove('show');},true);
})();
