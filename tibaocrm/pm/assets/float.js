/* AI 小助手悬浮面板：抽屉态显示欢迎初始界面；全屏态展开历史会话 + 对话 + 智能体入口。 */
(function () {
  function setFull(full) {
    var root = document.getElementById('botFloat');
    var welcome = document.getElementById('bfWelcome');
    var expanded = document.getElementById('bfExpanded');
    if (!root) return;
    root.classList.toggle('full', !!full);
    if (welcome) welcome.style.display = full ? 'none' : 'flex';
    if (expanded) expanded.style.display = full ? 'grid' : 'none';
  }
  window.addEventListener('message', function (e) {
    var d = e.data || {};
    if (typeof d.aiFull === 'boolean') setFull(d.aiFull);
  });
  // 若父框架尚未下发消息，默认按抽屉态渲染
  setFull(false);
})();
