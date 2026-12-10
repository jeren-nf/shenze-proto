/* 离职继承：发起交接 / 交接单 两 Tab 切换 */
(function(){
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-htab]');
    if(!t) return;
    var k = t.getAttribute('data-htab');
    t.parentElement.querySelectorAll('.tab').forEach(function(x){ x.classList.toggle('on', x===t); });
    document.querySelectorAll('.h-pane').forEach(function(p){ p.style.display = (p.getAttribute('data-hpane')===k) ? 'block' : 'none'; });
  });
})();
