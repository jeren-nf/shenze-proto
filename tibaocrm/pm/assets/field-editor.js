/* 自定义字段编辑器（72crm 1:1）：列表→编辑器切换、字段库添加、属性面板联动 */
(function () {
  var ed = document.querySelector('.field-editor');
  if (!ed) return;

  // 模块列表的"编辑"按钮 → 打开编辑器
  document.querySelectorAll('.cf-listview .ops .btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      ed.classList.add('on');
      // 高亮所在模块行
      var row = btn.closest('tr');
      document.querySelectorAll('.cf-listview tr').forEach(function (r) { r.classList.remove('on'); });
      if (row) row.classList.add('on');
    });
  });

  // 返回按钮 → 关闭编辑器
  var backBtn = ed.querySelector('.fe-acts .btn:not(.primary)');
  if (backBtn) backBtn.addEventListener('click', function () { ed.classList.remove('on'); });

  // 字段库项点击 → 追加一个字段到画布
  var libItems = ed.querySelectorAll('.fe-lib-item');
  var form = ed.querySelector('.fe-form');
  var propTitle = ed.querySelector('.fe-prop-title');
  libItems.forEach(function (li) {
    li.addEventListener('click', function () {
      if (!form) return;
      var name = li.textContent.trim();
      var item = document.createElement('div');
      item.className = 'fi-item activate';
      item.style.width = '50%';
      item.innerHTML = '<div class="fi-title">' + name + '</div>' +
        '<div class="fi-body"><div class="fi-ctrl"><input class="input" placeholder=""></div></div>' +
        '<div class="fi-ops"><span class="fi-op">置顶</span><span class="fi-op">复制</span><span class="fi-op">移动</span></div>';
      form.appendChild(item);
      if (propTitle) propTitle.textContent = name;
      // 触发 toast（若框架有全局 toast）
      if (window.toast) window.toast('已添加字段：' + name);
    });
  });

  // 画布字段点击 → 切换属性面板标题
  if (form) form.addEventListener('click', function (e) {
    var item = e.target.closest('.fi-item');
    if (!item) return;
    form.querySelectorAll('.fi-item').forEach(function (i) { i.classList.remove('activate'); });
    item.classList.add('activate');
    var title = item.querySelector('.fi-title');
    if (title && propTitle) propTitle.textContent = title.textContent.replace('*', '').trim();
  });

  // 字段占比单选
  var radios = ed.querySelectorAll('.fe-radio span');
  radios.forEach(function (r) {
    r.addEventListener('click', function () {
      radios.forEach(function (x) { x.classList.remove('on'); });
      r.classList.add('on');
    });
  });
})();
