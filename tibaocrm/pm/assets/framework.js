/* TiBAO CRM Demo · 框架逻辑（重构版）
   业务前台菜单树 + 侧边/顶部双导航 + 管理后台归总模式 + 个性化配置 + 单/多窗口页签 + 跨页跳转 */
(function(){
"use strict";

/* ============ 页面注册表 ============ */
const PAGES = {
  // 业务前台
  "b-00-profile":{t:"个人信息",f:"b-00-profile.html",app:"front",ic:"user"},
  "b-01":{t:"工作台",f:"b-01-workbench.html",app:"front",ic:"home"},
  "b-01-02":{t:"我的承接",f:"b-01-02-my-inherit.html",app:"front",ic:"inbox"},
  "b-06":{t:"仪表盘",f:"b-06-dashboard.html",app:"front",ic:"trend-up"},
  "b-02-01":{t:"线索",f:"b-02-01-leads.html",app:"front",ic:"magnet"},
  "b-02-01d":{t:"线索详情",f:"b-02-01d-lead-detail.html",app:"front",ic:"file-text",hidden:1},
  "b-02-02":{t:"线索池",f:"b-02-02-lead-pool.html",app:"front",ic:"waves"},
  "b-02-03":{t:"线索时间轴",f:"b-02-03-lead-timeline.html",app:"front",ic:"clock"},
  "b-03-01":{t:"公海",f:"b-03-01-public-sea.html",app:"front",ic:"waves"},
  "b-03-02":{t:"客户",f:"b-03-02-customers.html",app:"front",ic:"users"},
  "b-03-02d":{t:"客户详情",f:"b-03-02d-customer-detail.html",app:"front",ic:"user",hidden:1},
  "b-03-03":{t:"联系人",f:"b-03-03-contacts.html",app:"front",ic:"id-card"},
  "b-03-04":{t:"客户时间轴",f:"b-03-04-customer-timeline.html",app:"front",ic:"clock"},
  "b-03-05":{t:"跟进记录",f:"b-03-05-followups.html",app:"front",ic:"note"},
  "b-04-01":{t:"商机列表",f:"b-04-01-opportunities.html",app:"front",ic:"briefcase"},
  "b-04-01d":{t:"商机详情",f:"b-04-01d-opportunity-detail.html",app:"front",ic:"briefcase",hidden:1},
  "b-05-01":{t:"日历",f:"b-05-01-calendar.html",app:"front",ic:"calendar"},
  "b-07-01":{t:"邮箱绑定",f:"b-07-01-mail-bind.html",app:"front",ic:"settings"},
  "b-07-02":{t:"邮箱",f:"b-07-02-inbox.html",app:"front",ic:"inbox"},
  "b-07-03":{t:"邮件详情",f:"b-07-03-mail-read.html",app:"front",ic:"mail",hidden:1},
  "b-07-04":{t:"写邮件",f:"b-07-04-compose.html",app:"front",ic:"edit"},
  "b-07-05":{t:"客户速查",f:"b-07-05-mail-lookup.html",app:"front",ic:"search"},
  "b-08-01":{t:"账号与扫码",f:"b-08-01-wa-account.html",app:"front",ic:"phone"},
  "b-08-02":{t:"会话列表",f:"b-08-02-wa-sessions.html",app:"front",ic:"chat"},
  "b-08-03":{t:"消息会话",f:"b-08-03-wa-chat.html",app:"front",ic:"chat"},
  "b-08-04":{t:"通话",f:"b-08-04-wa-calls.html",app:"front",ic:"phone"},
  "b-08-05":{t:"好友",f:"b-08-05-wa-contacts.html",app:"front",ic:"id-card"},
  "b-08-06":{t:"客户侧栏",f:"b-08-06-wa-sidepanel.html",app:"front",ic:"user",hidden:1},
  "b-08-08":{t:"影音内容",f:"b-08-08-wa-media.html",app:"front",ic:"image"},
  "b-08-09":{t:"我的",f:"b-08-09-wa-me.html",app:"front",ic:"user"},
  "b-09-01":{t:"AI三维获客",f:"b-09-01-ai-prospect.html",app:"front",ic:"sparkles"},
  "b-09-02":{t:"线索/客户背调智能体",f:"b-09-02-ai-research.html",app:"front",ic:"sparkles"},
  "b-09-03":{t:"AI营销内容",f:"b-09-03-ai-content.html",app:"front",ic:"sparkles"},
  "b-09-05":{t:"AI客户盘活",f:"b-09-05-ai-revive.html",app:"front",ic:"sparkles"},
  "b-09-06":{t:"TiBAO AI助手",f:"b-09-06-ai-bot.html",app:"front",ic:"sparkles"},
  "b-10-01":{t:"我的积分",f:"b-10-01-my-credits.html",app:"front",ic:"coin"},
  "b-11-01":{t:"产品列表",f:"b-11-01-products.html",app:"front",ic:"box"},
  "b-11-02":{t:"购物车",f:"b-11-02-cart.html",app:"front",ic:"cart"},
  "b-12-01":{t:"报价单列表",f:"b-12-01-quotations.html",app:"front",ic:"receipt"},
  "b-13-01":{t:"订单列表",f:"b-13-01-orders.html",app:"front",ic:"calc"},
  "b-13-02":{t:"订单变更",f:"b-13-02-order-changes.html",app:"front",ic:"shuffle"},
  "b-13-03":{t:"订单评审",f:"b-13-03-order-review.html",app:"front",ic:"check-circle"},
  "b-14-01":{t:"出运计划单",f:"b-14-01-shipment-plan.html",app:"front",ic:"folder"},
  "b-14-02":{t:"订单执行跟进",f:"b-14-02-order-followup.html",app:"front",ic:"folder"},
  "b-14-03":{t:"客户库存订单",f:"b-14-03-customer-stock-order.html",app:"front",ic:"folder"},
  "b-14-04":{t:"订单取消库存汇总",f:"b-14-04-order-cancel-stock.html",app:"front",ic:"folder"},
  "b-14-05":{t:"销售定价",f:"b-14-05-sales-pricing.html",app:"front",ic:"folder"},
  "b-14-06":{t:"历史出库单",f:"b-14-06-history-outbound.html",app:"front",ic:"folder"},
  "b-14-07":{t:"出库单明细",f:"b-14-07-outbound-detail.html",app:"front",ic:"folder"},
  "b-14-08":{t:"销售下达订单金额",f:"b-14-08-sales-order-amount.html",app:"front",ic:"folder"},
  "b-14-09":{t:"计划采购明细",f:"b-14-09-plan-purchase.html",app:"front",ic:"folder"},
  "b-14-10":{t:"销售历史",f:"b-14-10-sales-history.html",app:"front",ic:"folder"},
  "b-14-11":{t:"报价历史",f:"b-14-11-quote-history.html",app:"front",ic:"folder"},
  // 管理后台
  "a-01":{t:"首页",f:"a-01-ai-home.html",app:"admin",ic:"chart-bar"},
  "a-02-01":{t:"智能体配置",f:"a-02-01-agents.html",app:"admin",ic:"sparkles"},
  "a-02-02":{t:"智能体详情",f:"a-02-02-agent-detail.html",app:"admin",ic:"sparkles",hidden:1},
  "a-03":{t:"AI积分制",f:"a-03-credits.html",app:"admin",ic:"coin"},
  "a-04":{t:"审批流列表",f:"a-04-approvals.html",app:"admin",ic:"check-circle"},
  "a-04-01d":{t:"AI token审批",f:"a-04-01d-approval-detail.html",app:"admin",ic:"check-circle",hidden:1},
  "a-05":{t:"业绩目标",f:"a-05-goals.html",app:"admin",ic:"target"},
  "a-06-01":{t:"线索池规则",f:"a-06-01-lead-pool-rule.html",app:"admin",ic:"magnet"},
  "a-06-02":{t:"客户公海规则",f:"a-06-02-public-sea-rule.html",app:"admin",ic:"waves"},
  "a-06-03":{t:"阶段流程",f:"a-06-03-stages.html",app:"admin",ic:"shuffle"},
  "a-06-04":{t:"SLA 控制台",f:"a-06-04-sla.html",app:"admin",ic:"timer"},
  "a-07-01":{t:"自定义字段",f:"a-07-01-custom-fields.html",app:"admin",ic:"puzzle"},
  "a-07-02":{t:"区域国家城市",f:"a-07-02-regions.html",app:"admin",ic:"globe"},
  "a-08":{t:"提醒助手",f:"a-08-reminders.html",app:"admin",ic:"alarm"},
  "a-09":{t:"部门成员",f:"a-09-members.html",app:"admin",ic:"users"},
  "a-09-01d":{t:"离职继承",f:"a-09-01d-handover.html",app:"admin",ic:"shuffle"},
  "a-09-01e":{t:"交接单",f:"a-09-01e-handover-list.html",app:"admin",ic:"file-text",hidden:1},
  "a-09-01f":{t:"交接单详情",f:"a-09-01f-handover-detail.html",app:"admin",ic:"file-text",hidden:1},
  "a-10":{t:"系统角色",f:"a-10-roles.html",app:"admin",ic:"shield"},
  "a-11-01":{t:"用户操作日志",f:"a-11-01-log-operation.html",app:"admin",ic:"file-text"},
  "a-11-02":{t:"登录日志",f:"a-11-02-log-login.html",app:"admin",ic:"file-text"},
  "a-11-03":{t:"数据导入导出",f:"a-11-03-log-data.html",app:"admin",ic:"file-text"},
  "a-12":{t:"产品销售管控",f:"a-12-product-control.html",app:"admin",ic:"shield"},
  // 平台端（admin/index.html 加载，本框架不开）
  "p-01-01":{t:"租户列表",f:"p-01-01-tenants.html",app:"platform",ic:"building"},
  "p-01-02":{t:"创建租户",f:"p-01-02-tenant-create.html",app:"platform",ic:"plus"},
  "p-01-03":{t:"租户配置",f:"p-01-03-tenant-config.html",app:"platform",ic:"settings",hidden:1},
  "p-01-04":{t:"租户状态",f:"p-01-04-tenant-status.html",app:"platform",ic:"toggle",hidden:1},
  "p-01-05":{t:"租户管理员",f:"p-01-05-tenant-admin.html",app:"platform",ic:"user",hidden:1},
  "p-02-01":{t:"套餐管理",f:"p-02-01-plans.html",app:"platform",ic:"box"},
  "p-02-02":{t:"租户套餐",f:"p-02-02-tenant-plan.html",app:"platform",ic:"receipt"},
  "p-03-01":{t:"用量统计",f:"p-03-01-usage.html",app:"platform",ic:"trend-up"},
  "p-03-02":{t:"账单与续费",f:"p-03-02-billing.html",app:"platform",ic:"card"},
  "p-04-01":{t:"租户监控",f:"p-04-01-monitoring.html",app:"platform",ic:"monitor"},
  "p-04-02":{t:"操作审计",f:"p-04-02-audit.html",app:"platform",ic:"file-text"},
  "p-04-03":{t:"数据隔离",f:"p-04-03-isolation.html",app:"platform",ic:"lock"},
};

/* 业务前台菜单树（一级模块 + 二级菜单） */
const NAV_FRONT = [
  {mod:"首页",ic:"home",items:[["工作台","b-01"],["仪表盘","b-06"]]},
  {mod:"邮件中心",ic:"mail",items:[["邮箱","b-07-02"],["写邮件","b-07-04"],["客户速查","b-07-05"],["邮箱绑定","b-07-01"]]},
  {mod:"即刻沟通",ic:"chat",items:[["对话","b-08-03"],["通话","b-08-04"],["影音内容","b-08-08"],["我的","b-08-09"]]},
  {mod:"AI智能体",ic:"sparkles",items:[["三维获客智能体","b-09-01"],["线索/客户背调智能体","b-09-02"],["营销内容生成智能体","b-09-03"],["客户盘活智能体","b-09-05"]]},
  {mod:"线索管理",ic:"magnet",items:[["线索","b-02-01"],["线索池","b-02-02"],["线索时间轴","b-02-03"]]},
  {mod:"客户管理",ic:"users",items:[["公海","b-03-01"],["客户","b-03-02"],["联系人","b-03-03"],["客户时间轴","b-03-04"],["跟进记录","b-03-05"]]},
  {mod:"商机管理",ic:"briefcase",items:[["商机列表","b-04-01"]]},
  {mod:"产品管理",ic:"box",items:[["产品列表","b-11-01"],["购物车","b-11-02"]]},
  {mod:"报价管理",ic:"receipt",items:[["报价单列表","b-12-01"]]},
  {mod:"订单管理",ic:"calc",items:[["订单列表","b-13-01"],["订单变更","b-13-02"],["订单评审","b-13-03"]]},
  {mod:"其他",ic:"folder",items:[["出运计划单","b-14-01"],["订单执行跟进","b-14-02"],["客户库存订单","b-14-03"],["订单取消库存汇总","b-14-04"],["销售定价","b-14-05"],["历史出库单","b-14-06"],["出库单明细","b-14-07"],["销售下达订单金额","b-14-08"],["计划采购明细","b-14-09"],["销售历史","b-14-10"],["报价历史","b-14-11"]]},
];
/* 管理后台菜单树 */
const NAV_ADMIN = [
  {mod:"首页",ic:"chart-bar",items:[["首页","a-01"]]},
  {mod:"AI管理",ic:"sparkles",items:[["智能体配置","a-02-01"],["AI积分制","a-03"]]},
  {mod:"业务审批",ic:"check-circle",items:[["审批流列表","a-04"]]},
  {mod:"业绩目标",ic:"target",items:[["业绩目标","a-05"]]},
  {mod:"业务规则",ic:"ruler",items:[["SLA 控制台","a-06-04"],["线索池规则","a-06-01"],["客户公海规则","a-06-02"],["阶段流程","a-06-03"]]},
  {mod:"产品管理",ic:"box",items:[["产品销售管控","a-12"]]},
  {mod:"自定义数据",ic:"puzzle",items:[["自定义字段","a-07-01"],["区域国家城市","a-07-02"]]},
  {mod:"提醒设置",ic:"alarm",items:[["提醒助手","a-08"]]},
  {mod:"公司通讯录",ic:"users",items:[["部门成员管理","a-09"]]},
  {mod:"角色权限管理",ic:"shield",items:[["系统角色","a-10"]]},
  {mod:"系统日志",ic:"file-text",items:[["用户操作日志","a-11-01"],["登录日志","a-11-02"],["数据导入导出","a-11-03"]]},
];
const HOME = {front:"b-01",admin:"a-01"};

/* 邮件详情：按主题多实例开页签（"邮件-主题前4字…"）。同一主题复用同一页签。 */
const MAIL_TABS={};
function mailPageId(subject){
  subject=subject||"邮件";
  if(MAIL_TABS[subject])return MAIL_TABS[subject];
  const n=Object.keys(MAIL_TABS).length+1, id="b-07-03m"+n;
  MAIL_TABS[subject]=id;
  const short=String(subject).replace(/^re:\s*/i,"").slice(0,4);
  PAGES[id]={t:"邮件-"+short+"…",f:"b-07-03-mail-read.html",app:"front",ic:"mail",hidden:1,subject:subject};
  return id;
}

/* 图标：PAGES / NAV / BELLS 中的历史 emoji 统一映射为内联 SVG */
function svgIc(name){
  const I=window.ICONS;
  if(!I) return "";
  const icon=(I.P&&I.P[name]) ? name : (I.EMOJI[name]||"dot");
  return I.svg(icon);
}

/* ============ 个性化配置 ============ */
const DEFAULT_CFG = {theme:"blue",fontSize:"standard",nav:"side",win:"multi"};
const THEME_META = {blue:"#1677ff",cyan:"#13c2c2",green:"#52c41a",orange:"#fa8c16",pink:"#eb2f96",geekblue:"#2f54eb"};
let cfg = loadCfg();
function loadCfg(){try{const s=localStorage.getItem("tibao-crm-config");if(s)return Object.assign({},DEFAULT_CFG,JSON.parse(s));}catch(e){}return Object.assign({},DEFAULT_CFG);}
function saveCfg(){try{localStorage.setItem("tibao-crm-config",JSON.stringify(cfg));}catch(e){}}
function applyCfg(){
  const prevTheme=document.documentElement.getAttribute("data-theme")||"";
  const nextTheme=cfg.theme==="blue"?"":cfg.theme;
  document.documentElement.setAttribute("data-theme",nextTheme);
  document.documentElement.setAttribute("data-fontsize",cfg.fontSize==="standard"?"":cfg.fontSize);
  document.documentElement.setAttribute("data-nav",cfg.nav);
  document.documentElement.setAttribute("data-win",cfg.win);
  renderSeg("fontSeg",cfg.fontSize);renderSeg("navSeg",cfg.nav);renderSeg("winSeg",cfg.win);
  renderSwatches();
  renderNav();
  // 主题/字号变化需重载当前 iframe：Chromium 对已渲染元素在 JS 改 data-theme 后不会重算 var() 依赖的背景色。
  if(prevTheme!==nextTheme && currentPage && PAGES[currentPage]){
    view.src=pageURL(PAGES[currentPage].f)+"&r="+Date.now();
  }
  syncFrameTheme();
}
/* iframe 内容页是独立 document，不继承父框架 data-theme；加载后用 postMessage 下发主题/字号，
   使页面内按钮、AI 助手配色跟随主题色 */
function syncFrameTheme(){
  const payload={theme:cfg.theme,fontSize:cfg.fontSize};
  try{
    if(view&&view.contentWindow)view.contentWindow.postMessage({uiTheme:payload},"*");
    const af=document.getElementById("aiFrame");
    if(af&&af.contentWindow)af.contentWindow.postMessage({uiTheme:payload},"*");
  }catch(e){}
}
const aiFrameEl=document.getElementById("aiFrame");
if(aiFrameEl)aiFrameEl.addEventListener("load",function(){syncFrameTheme();const d=document.getElementById("aiDrawer");notifyAiFull(!!(d&&d.classList.contains("full")));});

/* ============ 模式 / 页签 ============ */
let mode="front",currentPage="b-01",tabs=[],topMod="首页",pendingNavQuery="";
const view=document.getElementById("view"),tabsEl=document.getElementById("tabs");
function toast(msg){ // 前置声明，addTab 中 15 个上限提示用到
  let el=document.getElementById("__toast");
  if(!el){el=document.createElement("div");el.id="__toast";el.className="tibao-toast";el.style.cssText="position:fixed;top:70px;left:50%;transform:translateX(-50%);background:#fff;border:1px solid var(--border-light);box-shadow:var(--shadow-pop);padding:9px 16px;border-radius:6px;z-index:1200;font-size:13px;display:none;color:var(--primary)";document.body.appendChild(el);}
  el.textContent=msg;el.style.display="block";
  clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>el.style.display="none",2200);
}

// 版本参数：避免本地预览时 iframe 命中旧页面缓存
const BUILD_VER="20261215b";
function pageURL(f){return "pages/"+f+"?v="+BUILD_VER+"&t="+(cfg.theme||"blue")+"&fs="+(cfg.fontSize||"standard");}
view.addEventListener("load",syncFrameTheme);
function openPage(id){
  const p=PAGES[id];if(!p)return;
  if(p.app==="platform"){location.href="admin/index.html";return;}
  if(p.app!==mode){ if(p.app==="admin"){enterAdmin(id);return;} else {enterFront(id);return;} }
  currentPage=id;
  // 仅业务前台允许顶部页签；管理后台固定单窗口 + 左侧导航。
  if(mode==="front"&&cfg.win==="multi"){
    const added=addTab(id);renderTabs();revealTab(added==="added");
  }
  let url=pageURL(p.f);
  if(pendingNavQuery){url+="&"+pendingNavQuery;pendingNavQuery="";}
  view.src=url;
  markNav(id);
  syncFab();
}
function enterFront(id){
  mode="front";document.body.setAttribute("data-mode","front");
  tabs=[];renderTabs();          // 返回前台时重建页签，避免后台页面混入
  renderNav();openPage(id||HOME.front);
}
function enterAdmin(id){
  mode="admin";document.body.setAttribute("data-mode","admin");
  tabs=[];renderTabs();          // 关键：进入后台即清空前台所有页签
  renderNav();
  currentPage=id||HOME.admin;
  view.src=pageURL(PAGES[currentPage].f);markNav(currentPage);
  closeAiDrawer();
}
const MAX_TABS=15;
function renderTabs(){
  tabsEl.innerHTML=tabs.map(x=>`<div class="tab ${x.id===currentPage?"on":""}" data-id="${x.id}">${svgIc((PAGES[x.id]||{}).ic||"dot")}<span class="tab-t">${x.t}</span><span class="x" data-x="${x.id}"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14M19 5 5 19"/></svg></span></div>`).join("");
  renderTabDropdowns();
  syncTabOverflow();
}
/* 需求6：新页签滚到最右可见（左侧页签自动滑入隐藏区）；点击已有页签则滚到该页签可见 */
function revealTab(forceEnd){
  // 需求6：页签铺满溢出时，定位保持最右侧可见，最左侧页签自动滑入隐藏区。
  // DOM 已由 renderTabs 同步更新，直接赋值；setTimeout 兜底防止布局未结算。
  const doScroll=function(){
    const over=tabsEl.scrollWidth>tabsEl.clientWidth+2;
    if(over){tabsEl.scrollLeft=tabsEl.scrollWidth;return;}
    tabsEl.scrollLeft=0;
  };
  doScroll();
  setTimeout(doScroll,30);
}
function syncTabOverflow(){
  const over=tabsEl.scrollWidth>tabsEl.clientWidth+2;
  tabsEl.classList.toggle("is-overflow",over);
  const bar=document.getElementById("tabbar");if(bar)bar.classList.toggle("is-overflow",over);
  const l=document.getElementById("tabListBtn");if(l)l.style.display=over?"flex":"none";
  // 右侧"..."为页签操作入口，始终固定显示
  const o=document.getElementById("tabOpsBtn");if(o)o.style.display="flex";
}
function addTab(id){
  if(tabs.find(x=>x.id===id))return "exists";
  if(tabs.length>=MAX_TABS){toast("最多支持15个页签");return false;}
  const p=PAGES[id];tabs.push({id,t:p.t,f:p.f});return "added";
}
function closeTab(id){
  const i=tabs.findIndex(x=>x.id===id);if(i<0)return;tabs.splice(i,1);
  if(currentPage===id){const nx=tabs[i-1]||tabs[i]||null;if(nx)openPage(nx.id);else{renderTabs();openPage(HOME[mode]);}}
  else {renderTabs();revealTab(false);}
}
function renderTabDropdowns(){
  const list=document.getElementById("tabListMenu"),ops=document.getElementById("tabOpsMenu");
  if(list)list.innerHTML=tabs.map(x=>`<div class="td-item ${x.id===currentPage?"on":""}" data-id="${x.id}">${svgIc((PAGES[x.id]||{}).ic||"dot")}<span>${x.t}</span><span class="td-x" data-x="${x.id}"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14M19 5 5 19"/></svg></span></div>`).join("")||'<div class="td-empty">暂无页签</div>';
}

/* ============ 导航渲染 ============ */
function renderNav(){
  const tree=document.getElementById("navTree");
  const nav=mode==="admin"?NAV_ADMIN:NAV_FRONT;
  if(cfg.nav==="side"||mode==="admin"){
    // 侧边导航：一级分组可展开二级
    tree.innerHTML=nav.map((g,gi)=>{
      const children=g.items.map(([t,id])=>`<div class="nav-item" data-id="${id}">${svgIc((PAGES[id]||{}).ic||"dot")}<span>${t}</span></div>`).join("");
      return `<div class="nav-grp open" data-grp="${gi}"><span>${svgIc(g.ic)} ${g.mod}</span><span class="arrow">▸</span></div><div class="nav-children">${children}</div>`;
    }).join("");
  } else {
    // 顶部导航模式：左侧只显示当前模块的二级菜单
    const g=NAV_FRONT.find(x=>x.mod===topMod)||NAV_FRONT[0];
    tree.innerHTML=`<div class="nav-grp open" style="cursor:default"><span>${svgIc(g.ic)} ${g.mod}</span></div><div class="nav-children" style="display:block">` +
      g.items.map(([t,id])=>`<div class="nav-item" data-id="${id}">${svgIc((PAGES[id]||{}).ic||"dot")}<span>${t}</span></div>`).join("") + `</div>`;
  }
  renderTopnav();
  markNav(currentPage);
}
function renderTopnav(){
  const tn=document.getElementById("topnav");
  if(cfg.nav!=="top"||mode==="admin"){tn.innerHTML="";return;}
  tn.innerHTML=NAV_FRONT.map(g=>`<div class="tn-item ${g.mod===topMod?"on":""}" data-mod="${g.mod}">${g.mod}</div>`).join("");
}
function markNav(id){
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("on",n.dataset.id===id));
}
// 页面 id → 所属模块
function modOf(id){const g=NAV_FRONT.find(g=>g.items.some(([,i])=>i===id));return g?g.mod:topMod;}

/* ============ 下拉/弹层 ============ */
function show(el){el.classList.add("show");}
function hideFloats(){document.querySelectorAll(".avatar-menu.show,.style-panel.show,.drawer.show").forEach(d=>d.classList.remove("show"));document.getElementById("mask").classList.remove("show");}

/* AI 助手悬浮球：右侧垂直居中，点击展开会话抽屉 */
function syncFab(){
  const b=document.getElementById("aiFab");if(!b)return;
  const d=document.getElementById("aiDrawer");
  // 后台模式、AI 助手完整页、抽屉打开时均不显示悬浮球，避免遮挡内容
  b.classList.toggle("hidden", mode==="admin" || currentPage==="b-09-06" || !!(d&&d.classList.contains("show")));
}
const AI_CTX_PAGES={float:"ai-float.html",summary:"ai-summary.html",chat:"ai-chat-assist.html",continue:"ai-compose-assist.html",polish:"ai-compose-assist.html"};
function aiURLFor(type){
  const file=AI_CTX_PAGES[type]||AI_CTX_PAGES.float;
  let u=pageURL(file);
  if(type&&type!=="float")u+="&ctx="+encodeURIComponent(type);
  return u;
}
function openAiDrawer(opts){
  if(document.body.getAttribute("data-mode")==="admin")return;
  const o=opts||{}, type=o.type||"float";
  const f=document.getElementById("aiFrame"), d=document.getElementById("aiDrawer");
  const url=aiURLFor(type);
  // 写邮件 AI 续写/润色：抽屉 iframe 加载后再下发指令，逐字输出
  if(f){
    const loadHandler=function(){
      try{f.contentWindow.postMessage({aiInstruction:o.instruction||""},"*");}catch(e){}
      f.removeEventListener("load",loadHandler);
    };
    if(o.instruction)f.addEventListener("load",loadHandler);
    if(f.getAttribute("src")!==url)f.setAttribute("src",url);
    else if(o.instruction){try{f.contentWindow.postMessage({aiInstruction:o.instruction},"*");}catch(e){}}
  }
  if(d){d.classList.add("show");d.classList.remove("full");setFullIcon(false);}
  document.body.classList.remove("ai-full");
  notifyAiFull(false);
  syncFab();
}
function closeAiDrawer(){
  const d=document.getElementById("aiDrawer");
  if(d){d.classList.remove("show");d.classList.remove("full");setFullIcon(false);}
  document.body.classList.remove("ai-full");
  syncFab();
}
/* AI 助手全屏切换（再次点击退出全屏；关闭按钮彻底关闭） */
function setFullIcon(isFull){
  const b=document.getElementById("aiDrawerFull");if(!b)return;
  b.innerHTML=isFull
    ? '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v5H4M15 21v-5h5M4 9l5-5M20 15l-5 5"/></svg>'
    : '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5"/></svg>';
  b.title=isFull?"退出全屏":"全屏显示";
}
function notifyAiFull(full){
  try{const f=document.getElementById("aiFrame");if(f&&f.contentWindow)f.contentWindow.postMessage({aiFull:full},"*");}catch(e){}
}
function toggleAiFull(){
  const d=document.getElementById("aiDrawer");if(!d)return;
  const full=d.classList.toggle("full");
  document.body.classList.toggle("ai-full",full);
  setFullIcon(full);
  syncFrameTheme();
  notifyAiFull(full);
}

/* ============ 个性化控件 ============ */
function renderSeg(elId,val){const el=document.getElementById(elId);if(!el)return;el.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v===val));}
function renderSwatches(){const el=document.getElementById("swatches");el.innerHTML=Object.keys(THEME_META).map(k=>`<div class="swatch ${cfg.theme===k?"on":""}" data-v="${k}" style="background:${THEME_META[k]}" title="${k}">${cfg.theme===k?ICONS.svg("check"):""}</div>`).join("");}

/* ============ 消息中心（1:1 复刻 72crm：通知 / 消息提醒 + 公告） ============ */
const BELLS=[
  {ic:"calendar",tt:"日程提醒",desc:["admin 邀请您参与","《拜访》","的日程，请及时查看"],click:"《拜访》",
   brief:[["日程内容","拜访"],["日程类型","见面拜访"],["起止时间","2026-11-28 13:30:00-2026-11-28 14:30:00"],["关联业务","线索-佛山市扬帆人力资源有限公司"]],
   dd:"1周前",link:"b-05-01",unread:true},
  {ic:"briefcase",tt:"商机提醒",desc:["商机","「ABC GmbH 采购订单」","已 12 天无跟进，请及时联系客户"],click:"「ABC GmbH 采购订单」",
   brief:[["商机名称","ABC GmbH 采购订单"],["商机金额","€86,000"],["当前阶段","方案报价"],["负责人","李雷"]],
   dd:"今天 09:20",link:"b-04-01",unread:true},
  {ic:"alarm",tt:"公海回收预警",desc:["客户","「恒星贸易」","3 天后自动回收，请及时跟进"],click:"「恒星贸易」",
   brief:[["客户名称","恒星贸易"],["进入公海","2026-11-20"],["距回收","3 天"],["负责人","天宝"]],
   dd:"10 分钟前",link:"b-03-01",unread:true},
  {ic:"check-circle",tt:"审批提醒",desc:["员工","李雷","提交的 AI token 申请待你处理"],click:"李雷",
   brief:[["申请人","李雷"],["申请类型","AI token 额度"],["申请额度","500 积分"],["提交时间","今天 08:45"]],
   dd:"1 小时前",link:"a-04",unread:false},
  {ic:"mail",tt:"邮件追踪 · 已被阅读",desc:["你发出的邮件","「报价确认 QT-2026-018」","已被 Max 首次打开阅读"],click:"「报价确认 QT-2026-018」",
   brief:[["邮件主题","报价确认 - QT-2026-018"],["收件人","max@abc.de"],["阅读时间","今天 10:35"],["阅读次数","首次打开"]],
   dd:"今天 10:35",link:"b-07-02",unread:true},
  {ic:"mail",tt:"邮件追踪 · 超时未读",desc:["你发出的邮件","「产品目录与公司介绍」","已发出超过 72 小时仍未被阅读，建议跟进"],click:"「产品目录与公司介绍」",
   brief:[["邮件主题","产品目录与公司介绍"],["收件人","anna@global-trade.com"],["发出时间","11-28 15:20"],["状态","超 72 小时未读"]],
   dd:"昨天 16:00",link:"b-07-02",unread:true},
];
const NOTICES=[
  {tt:"关于 CRM 系统升级至 V2.3 的通知",dd:"2026-12-01",body:"本次升级新增 AI 智能体、SLA 控制台与离职继承功能，详情请联系管理员。"},
  {tt:"12 月销售目标与激励方案",dd:"2026-11-25",body:"12 月目标已下发，请在目标业绩页查看个人指标。"},
];
function renderBells(menu){
  const m=menu||"msg";
  const el=document.getElementById("bellList"); if(!el)return;
  const menuHtml=`<div class="msg-menus"><div class="msg-menus-title">通知</div>
    <div class="msg-menu-item ${m==='msg'?'on':''}" data-msgmenu="msg">${svgIc('bell')}<span>消息提醒</span><em class="msg-badge">${BELLS.filter(b=>b.unread).length}</em></div>
    <div class="msg-menu-item ${m==='notice'?'on':''}" data-msgmenu="notice">${svgIc('file-text')}<span>公告</span></div></div>`;
  let bodyHtml="";
  if(m==='notice'){
    bodyHtml=`<div class="msg-main"><div class="msg-hd"><span class="msg-filter">全部</span><span class="msg-show">显示:</span>
      <button class="msg-btn on" data-msgfilter="all">全部</button><button class="msg-btn" data-msgfilter="unread">未读</button>
      <span class="msg-more">···</span></div><div class="msg-total">共<span>${NOTICES.length}</span>条</div>
      <div class="msg-list">${NOTICES.map(n=>`<div class="msg-cell" data-id="a-01"><div class="msg-cell-hd">${svgIc('announcement')}</div>
        <div class="msg-cell-bd"><div class="msg-cell-title">${n.tt}</div><div class="msg-cell-des">${n.body}</div></div>
        <div class="msg-cell-ft"><div>${n.dd}</div><button class="msg-del">删除</button></div></div>`).join("")}</div></div>`;
  }else{
    const list=BELLS;
    bodyHtml=`<div class="msg-main"><div class="msg-hd"><span class="msg-filter">全部</span><span class="msg-show">显示:</span>
      <button class="msg-btn on" data-msgfilter="all">全部</button><button class="msg-btn" data-msgfilter="unread">未读</button><button class="msg-btn" data-msgfilter="read">已读</button>
      <span class="msg-more">···</span></div><div class="msg-total">共<span>${list.length}</span>条</div>
      <div class="msg-list">${list.map(b=>`<div class="msg-cell ${b.unread?'unread':''}" data-id="${b.link}">
        <div class="msg-cell-hd">${svgIc(b.ic)}</div>
        <div class="msg-cell-bd"><div class="msg-cell-title">${b.tt}</div>
          <div class="msg-cell-des"><span>${b.desc[0]}</span><span class="msg-click">${b.desc[1]}</span><span>${b.desc[2]}</span></div>
          <div class="msg-brief">${b.brief.map(x=>`<div class="msg-brief-cell"><span class="msg-brief-label">${x[0]}</span><span class="msg-brief-value">${x[1]}</span></div>`).join("")}</div></div>
        <div class="msg-cell-ft"><div>${b.dd}</div><button class="msg-read ${b.unread?'is-unread':''}" title="标记已读"></button><button class="msg-del">删除</button></div></div>`).join("")}</div></div>`;
  }
  el.innerHTML=`<div class="messages">${menuHtml}${bodyHtml}</div>`;
}

/* ============ 事件绑定 ============ */
/* 需求7：两个"..."改为鼠标移入展开下拉、移出收起（事件委托，覆盖动态节点） */
document.addEventListener("mouseover",function(e){
  const wrap=e.target.closest(".tab-list-wrap");if(!wrap)return;
  const m=wrap.querySelector(".tab-menu");if(!m)return;
  document.querySelectorAll(".tab-menu.show").forEach(function(x){if(x!==m)x.classList.remove("show");});
  m.classList.add("show");
});
document.addEventListener("mouseout",function(e){
  const wrap=e.target.closest(".tab-list-wrap");if(!wrap)return;
  const to=e.relatedTarget;
  if(to&&wrap.contains(to))return;
  const m=wrap.querySelector(".tab-menu");if(m)m.classList.remove("show");
});
document.addEventListener("click",function(e){
  const navItem=e.target.closest(".nav-item");
  if(navItem){openPage(navItem.dataset.id);return;}
  const grp=e.target.closest(".nav-grp[data-grp]");
  if(grp){grp.classList.toggle("open");return;}
  const tn=e.target.closest(".tn-item");
  if(tn){topMod=tn.dataset.mod;renderNav();const g=NAV_FRONT.find(x=>x.mod===topMod);if(g&&g.items[0])openPage(g.items[0][1]);return;}
  const tab=e.target.closest("#tabs .tab");
  if(tab){const x=e.target.closest(".x");if(x){e.stopPropagation();closeTab(x.dataset.x);return;}openPage(tab.dataset.id);return;}
  if(e.target.id==="tabCloseAll"){tabs=[];renderTabs();openPage(HOME[mode]);return;}
  // 页签下拉由 hover 控制展开；此处仅阻止点击时误收起
  if(e.target.id==="tabListBtn"||e.target.closest("#tabListBtn")||e.target.id==="tabOpsBtn"||e.target.closest("#tabOpsBtn")){return;}
  const td=e.target.closest("#tabListMenu .td-item");
  if(td){const x=e.target.closest(".td-x");if(x){e.stopPropagation();closeTab(x.dataset.x);document.getElementById("tabListMenu").classList.remove("show");return;}openPage(td.dataset.id);document.getElementById("tabListMenu").classList.remove("show");return;}
  if(e.target.id==="tabCloseOthers"){tabs=tabs.filter(x=>x.id===currentPage);renderTabs();document.getElementById("tabOpsMenu").classList.remove("show");return;}
  if(e.target.id==="tabCloseAll2"){tabs=[];renderTabs();document.getElementById("tabOpsMenu").classList.remove("show");openPage(HOME[mode]);return;}
  // 点页签区外部收起下拉
  if(!e.target.closest("#tabListBtn")&&!e.target.closest("#tabOpsBtn")&&!e.target.closest("#tabListMenu")&&!e.target.closest("#tabOpsMenu")){
    const m=document.getElementById("tabListMenu"),o=document.getElementById("tabOpsMenu");
    if(m)m.classList.remove("show");if(o)o.classList.remove("show");
  }
  // 顶栏入口
  if(e.target.id==="calBtn"||e.target.closest("#calBtn")){openPage("b-05-01");return;}
  if(e.target.id==="bellBtn"||e.target.closest("#bellBtn")){renderBells();show(document.getElementById("bellDrawer"));document.getElementById("mask").classList.add("show");return;}
  if(e.target.id==="adminBtn"||e.target.closest("#adminBtn")){enterAdmin();return;}
  if(e.target.id==="backBtn"||e.target.closest("#backBtn")){enterFront();return;}
  if(e.target.id==="aiFab"||e.target.closest("#aiFab")){openAiDrawer();return;}
  if(e.target.id==="aiDrawerFull"||e.target.closest("#aiDrawerFull")){toggleAiFull();return;}
  if(e.target.id==="aiDrawerClose"||e.target.closest("#aiDrawerClose")){closeAiDrawer();return;}
  if(e.target.id==="creditBtn"||e.target.closest("#creditBtn")){openPage("b-10-01");return;}
  // 头像下拉
  if(e.target.id==="avatarBtn"||e.target.closest("#avatarBtn")){
    const m=document.getElementById("avatarMenu");const sp=document.getElementById("stylePanel");
    const open=!m.classList.contains("show");hideFloats();sp.classList.remove("show");
    if(open)m.classList.add("show");return;
  }
  if(e.target.closest("#styleSetBtn")){document.getElementById("avatarMenu").classList.remove("show");show(document.getElementById("stylePanel"));return;}
  if(e.target.closest("#helpBtn")){hideFloats();toast("帮助中心页面后续设计");return;}
  if(e.target.closest("#profileBtn")){hideFloats();openPage("b-00-profile");return;}
  // 退出登录：二次确认
  if(e.target.closest("#logoutBtn")){hideFloats();document.getElementById("logoutConfirm").classList.add("show");return;}
  if(e.target.id==="logoutCancel"){document.getElementById("logoutConfirm").classList.remove("show");return;}
  if(e.target.id==="logoutOk"){
    document.getElementById("logoutConfirm").classList.remove("show");
    document.getElementById("loggedOut").classList.add("show");
    try{localStorage.removeItem("tibao-crm-session");}catch(err){}
    return;
  }
  if(e.target.id==="reloginBtn"){
    document.getElementById("loggedOut").classList.remove("show");
    try{localStorage.setItem("tibao-crm-session","active");}catch(err){}
    toast("已重新登录，欢迎回来");
    return;
  }
  // 点空白处收起下拉/弹层
  if(!e.target.closest("#stylePanel")&&!e.target.closest("#avatarMenu")&&!e.target.closest("#avatarBtn")){document.getElementById("avatarMenu").classList.remove("show");document.getElementById("stylePanel").classList.remove("show");}
  if(e.target.id==="mask"){hideFloats();return;}
  if(e.target.closest("[data-close]")){hideFloats();return;}
  // 消息中心：左侧菜单切换
  const msgMenu=e.target.closest(".msg-menu-item");
  if(msgMenu){renderBells(msgMenu.dataset.msgmenu);return;}
  // 消息中心：未读/已读筛选
  const msgBtn=e.target.closest(".msg-btn");
  if(msgBtn){msgBtn.parentElement.querySelectorAll(".msg-btn").forEach(b=>b.classList.remove("on"));msgBtn.classList.add("on");return;}
  // 消息中心：点击消息卡片跳转
  const msgCell=e.target.closest(".msg-cell");
  if(msgCell){if(e.target.closest(".msg-del"))return;hideFloats();openPage(msgCell.dataset.id);return;}
  // 个性化控件
  const sw=e.target.closest(".swatch");if(sw){cfg.theme=sw.dataset.v;applyCfg();return;}
  const segBtn=e.target.closest(".seg button");
  if(segBtn){const p=segBtn.parentElement.id,v=segBtn.dataset.v;if(p==="fontSeg")cfg.fontSize=v;else if(p==="navSeg")cfg.nav=v;else if(p==="winSeg")cfg.win=v;applyCfg();return;}
  if(e.target.id==="cfgReset"){cfg=Object.assign({},DEFAULT_CFG);applyCfg();saveCfg();return;}
  if(e.target.id==="cfgSave"){saveCfg();hideFloats();toast("配置已保存");return;}
});

/* 跨页跳转通信 */
window.addEventListener("message",function(e){
  const d=e.data||{};
  if(d.pageClick){document.getElementById("avatarMenu").classList.remove("show");document.getElementById("stylePanel").classList.remove("show");}
  if(d.openAi){openAiDrawer({type:d.openAi.type,instruction:d.openAi.instruction});}
  else if(d.aiAction){
    if(d.aiAction==="adopt"){
      closeAiDrawer();
      toast("已采纳建议到输入框");
      try{view.contentWindow.postMessage({fillChat:"您好 Max，交期可加急到 30 天（需预付 30%）；付款建议 30% 预付、70% 见提单。请确认。"},"*");}catch(_){}
    }else if(d.aiAction==="regenerate"){
      toast("已重新生成建议");
    }
  }
  else if(d.nav&&d.nav.id){
    // 邮件详情：带主题则按主题多实例开页签（顶Tab=邮件-主题前4字…）
    if(d.nav.id==="b-07-03"&&d.nav.subject){
      const mid=mailPageId(d.nav.subject);
      pendingNavQuery="subject="+encodeURIComponent(d.nav.subject);
      closeAiDrawer();openPage(mid);return;
    }
    // 「开启背调」等跨页动作携带参数：在下一次 openPage 时拼到 iframe URL
    if(d.nav.research)pendingNavQuery="company="+encodeURIComponent(d.nav.research);
    else if(d.nav.query)pendingNavQuery=d.nav.query;
    closeAiDrawer();openPage(d.nav.id);
  }
  else if(d.composeInsert){
    // AI 续写/润色结果回填写信页正文（抽屉 → 框架 → 写信 iframe）
    try{view.contentWindow.postMessage({composeInsert:d.composeInsert},"*");}catch(_){}
    toast(d.composeInsert.mode==="replace"?"已替换正文内容":"已插入到正文");
  }
  else if(d.feedback){toast(d.feedback);}
  else if(d.toast){toast(d.toast);}
});

/* 初始化 */
document.body.setAttribute("data-mode","front");
applyCfg();
if(cfg.win==="multi"){tabs=[{id:"b-01",t:PAGES["b-01"].t,f:PAGES["b-01"].f}];renderTabs();}
openPage(HOME.front);
})();
