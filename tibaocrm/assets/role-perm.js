/* 角色权限：角色员工/角色权限主 Tab + 模块功能/数据分析/数据权限子 Tab + 全选联动 */
(function(){
  document.addEventListener('click', function(e){
    // 主 Tab：角色权限 / 角色员工
    var m = e.target.closest('[data-rpmain]');
    if(m){
      var mk = m.getAttribute('data-rpmain');
      m.parentElement.querySelectorAll('.tab').forEach(function(x){ x.classList.toggle('on', x===m); });
      document.querySelectorAll('.rp-main-pane').forEach(function(p){ p.style.display = (p.getAttribute('data-rpmainpane')===mk) ? 'block' : 'none'; });
      return;
    }
    // 子 Tab：模块功能 / 数据分析 / 数据权限
    var s = e.target.closest('[data-rptab]');
    if(s){
      var sk = s.getAttribute('data-rptab');
      s.parentElement.querySelectorAll('.tab').forEach(function(x){ x.classList.toggle('on', x===s); });
      document.querySelectorAll('.rp-pane').forEach(function(p){ p.style.display = (p.getAttribute('data-rppane')===sk) ? 'block' : 'none'; });
      return;
    }
    // 全选联动
    var all = e.target.closest('.perm-cb.all input');
    if(all){
      var scope = all.closest('.rp-pane') || all.closest('.rp-ops');
      if(scope){
        var checked = all.checked;
        scope.querySelectorAll('input[type=checkbox]').forEach(function(cb){ cb.checked = checked; });
      }
      return;
    }
    // 字段授权点击提示
    var fa = e.target.closest('.rp-field-auth');
    if(fa){
      var name = fa.closest('.rp-module').querySelector('.rp-mod-name').textContent;
      if(window.parent && window.parent.postMessage){
        window.parent.postMessage({toast:'字段授权 · '+name+'：可配置字段可见性与必填'},'*');
      }
    }
  });
})();
