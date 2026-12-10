/* 背调智能体：接收「开启背调」带入的客户名称 */
(function () {
  "use strict";
  var company = new URLSearchParams(location.search).get("company");
  if (!company) return;
  var input = document.querySelector(".ai-input-b .ag-field input.input");
  if (input) input.value = company;
  var title = document.querySelector(".ag-res-h strong");
  if (title) title.textContent = company + " · 背调报告";
})();
