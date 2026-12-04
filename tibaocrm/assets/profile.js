/* 个人中心：左侧菜单切换 + 离职继承内部 tab */
(function(){
  document.addEventListener('click', function(e){
    var m = e.target.closest('.pf-menu-item');
    if(m){
      var key = m.getAttribute('data-pf');
      document.querySelectorAll('.pf-menu-item').forEach(function(x){ x.classList.toggle('on', x===m); });
      document.querySelectorAll('.pf-pane').forEach(function(p){ p.style.display = (p.getAttribute('data-pfpane')===key) ? 'block' : 'none'; });
      return;
    }
    var t = e.target.closest('[data-inhtab]');
    if(t){
      var k = t.getAttribute('data-inhtab');
      t.parentElement.querySelectorAll('.tab').forEach(function(x){ x.classList.toggle('on', x===t); });
      document.querySelectorAll('.inh-pane').forEach(function(p){ p.style.display = (p.getAttribute('data-inhpane')===k) ? 'block' : 'none'; });
      return;
    }
  });
})();
