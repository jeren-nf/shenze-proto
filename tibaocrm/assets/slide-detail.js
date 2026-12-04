/* 72crm 风格详情抽屉：左侧垂直 tab 切换（1:1 复刻） */
(function(){
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-sdtab]');
    if(!t) return;
    var k = t.getAttribute('data-sdtab');
    t.parentElement.querySelectorAll('.sd-tab').forEach(function(x){ x.classList.toggle('on', x===t); });
    document.querySelectorAll('.sd-pane').forEach(function(p){
      p.style.display = (p.getAttribute('data-sdpane')===k) ? 'block' : 'none';
    });
  });
})();
