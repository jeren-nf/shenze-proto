/* 商机详情（72crm 1:1）：阶段推进 + 阶段点击切换 */
(function () {
  var stages = [
    { name: "验证客户", pct: "20%" },
    { name: "需求分析", pct: "30%" },
    { name: "方案/报价", pct: "50%" },
    { name: "谈判审核", pct: "80%" },
    { name: "结束", pct: "" }
  ];
  var items = [...document.querySelectorAll(".od-stage-item")];
  var btn = document.getElementById("odAdvanceBtn");
  if (!items.length) return;
  var cur = 0;
  items.forEach(function (i) { if (i.classList.contains("state-doing")) cur = +i.dataset.stage; });

  function render() {
    items.forEach(function (item, i) {
      item.classList.toggle("state-doing", i === cur);
      item.classList.toggle("state-undo", i !== cur);
    });
    if (btn) {
      var next = cur + 1;
      var label = next < stages.length
        ? "推进至阶段【" + stages[next].name + "】"
        : "商机已结束";
      btn.textContent = label;
      btn.disabled = next >= stages.length;
    }
  }

  // 点击阶段：查看/切换到该阶段（高亮）
  items.forEach(function (item, i) {
    item.addEventListener("click", function () {
      cur = i;
      render();
      if (window.toast) window.toast("已查看阶段：" + stages[i].name + (stages[i].pct ? "（赢率 " + stages[i].pct + "）" : ""));
    });
  });

  // 推进按钮：前进到下一阶段
  if (btn) btn.addEventListener("click", function () {
    if (cur < stages.length - 1) {
      cur += 1;
      render();
      if (window.toast) window.toast("商机阶段已推进至：" + stages[cur].name);
    }
  });

  render();
})();
