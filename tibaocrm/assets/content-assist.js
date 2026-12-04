/* 营销内容智能体：左侧工具瓷片 + 右侧小助手对话 */
(function () {
  "use strict";
  function qs(s, r) { return (r || document).querySelector(s); }
  function qsa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  var thread = qs("#caThread");

  function append(html) {
    var box = document.createElement("div");
    box.innerHTML = html.trim();
    var node = box.firstChild;
    thread.appendChild(node);
    thread.scrollTop = thread.scrollHeight;
    return node;
  }
  function userMsg(text) {
    return append('<div class="ca-msg me"><span class="ca-av">我</span><div class="ca-bd"><div class="ca-bub">' + text + '</div></div></div>');
  }
  function aiMsg(title, inner) {
    return append('<div class="ca-msg ai"><span class="ca-av">AI</span><div class="ca-bd"><div class="ca-bub">'
      + '<div class="ca-ai-h"><span class="ca-ai-dot"></span><b>' + title + '</b><span class="tag blue">AI 生成</span></div>'
      + inner + '</div></div></div>');
  }

  function startDevletter() {
    if (qs("#caForm")) return;
    var empty = qs("#caEmpty");
    if (empty) empty.remove();
    userMsg("AI写开发信");
    var form = '<div class="ca-form" id="caForm">'
      + '<div class="ca-field"><label>线索/客户</label><select class="select">'
      + '<option>ABC GmbH</option><option>Sunrise LLC</option><option>恒星贸易</option></select></div>'
      + '<div class="ca-field"><label>产品卖点</label><textarea class="input" rows="2">刹车系统 OEM 品质、30 天交期、CE 认证</textarea></div>'
      + '<div class="ca-row"><div class="ca-field"><label>语气</label><select class="select">'
      + '<option>自动</option><option>友善</option><option>正式</option><option>友好</option><option>专业</option><option>有趣</option></select></div>'
      + '<div class="ca-field"><label>长度</label><select class="select">'
      + '<option>自动</option><option>短</option><option>中等</option><option>长</option></select></div></div>'
      + '<button class="btn primary ca-gen" data-ca-generate>开始生成</button></div>';
    aiMsg("输入条件", form);
  }

  function generate() {
    var btn = qs("[data-ca-generate]");
    if (!btn || btn.disabled) return;
    btn.disabled = true;
    btn.textContent = "生成中…";
    var customer = qs("#caForm select") ? qs("#caForm select").value : "ABC GmbH";
    var text = "Dear " + customer.split(" ")[0] + ",\n\n"
      + "We noticed your recent sourcing activity in automotive parts. Our OEM-quality brake systems are CE certified, "
      + "with a 30-day lead time and stable supply for importers like " + customer + ".\n\n"
      + "Would you like us to send the catalog and a quotation for your review?\n\nBest regards,\nTiBAO Team";
    setTimeout(function () {
      var node = aiMsg("AI写开发信",
        '<div class="ca-typing" data-typewriter data-text="' + text.replace(/"/g, "&quot;") + '"></div>'
        + '<div class="ca-actions"><button class="btn sm primary" data-link="b-07-04">采纳并进入写邮件页面</button></div>');
      var tw = qs(".ca-typing", node);
      if (tw && window.tibaoTypewriter) window.tibaoTypewriter(tw, text, { speed: 24 });
      else if (tw) tw.textContent = text;
    }, 260);
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest('[data-content-tool="devletter"]')) {
      e.preventDefault();
      startDevletter();
      return;
    }
    if (e.target.closest("[data-ca-generate]")) {
      e.preventDefault();
      generate();
      return;
    }
  });
})();
