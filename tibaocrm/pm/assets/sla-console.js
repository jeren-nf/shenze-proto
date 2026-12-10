/* SLA 控制台专用交互：规则详情抽屉动态填充 */
(function(){
"use strict";
function qs(s,r){return (r||document).querySelector(s)}
function qsa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function levelHtml(lv){
  var m={'A':'red','B':'blue','C':'gray','B/C':'gray','A/B':'red','全级':'blue'};
  return '<span class="tag '+(m[lv]||'gray')+'">'+esc(lv)+'</span>';
}
function openRule(id){
  var rules=window.SLA_RULES||[], details=window.SLA_DETAILS||{};
  var r=null; for(var i=0;i<rules.length;i++){if(rules[i].id===id){r=rules[i];break;}}
  if(!r)return;
  var body=qs('#slDetailBody'); if(!body)return;
  var score=r.score||0;
  var cls=score<75?'bad':(score<90?'warn':'');
  var head=qs('#slDetail .t'); if(head)head.textContent=r.name;
  var sub=qs('#slDetail .drawer-sub'); if(sub)sub.textContent=r.id+' · '+r.stage;
  var h='';
  h+='<div class="sl-field"><span>规则名称</span><b>'+esc(r.name)+'</b></div>';
  h+='<div class="sl-field"><span>规则编号</span><b class="mono">'+esc(r.id)+'</b></div>';
  h+='<div class="sl-field"><span>适用阶段</span><b>'+esc(r.stage)+'</b></div>';
  h+='<div class="sl-field"><span>客户分级</span><b>'+levelHtml(r.level)+'</b></div>';
  h+='<div class="sl-sec-title">计时与预警</div>';
  h+='<div class="sl-field"><span>时限</span><b>'+esc(r.time)+'</b></div>';
  h+='<div class="sl-field"><span>计时口径</span><b>'+esc(r.clock)+'</b></div>';
  h+='<div class="sl-field"><span>预警规则</span><b>'+esc(r.warn)+'</b></div>';
  h+='<div class="sl-field"><span>超时动作</span><b>'+esc(r.action)+'</b></div>';
  h+='<div class="sl-sec-title">规则说明</div>';
  h+='<div class="sl-note">'+esc(details[id]||'本规则由统一 SLA 引擎提供计时与预警能力，具体业务动作在对应模块执行。修改配置写入同一数据模型，全平台口径一致。')+'</div>';
  h+='<div class="sl-sec-title">运行状态</div>';
  h+='<div class="sl-field"><span>近 30 天达标率</span><b><span class="sl-health"><i class="'+cls+'" style="width:'+score+'%"></i></span>'+score+'%</b></div>';
  h+='<div class="sl-field"><span>配置位置</span><b><button class="btn link" data-link="'+esc(r.modId)+'">'+esc(r.mod)+' ↗</button></b></div>';
  body.innerHTML=h;
  var dr=qs('#slDetail'); if(dr)dr.classList.add('show');
  var mask=qs('#mask'); if(mask)mask.classList.add('show');
}
document.addEventListener('click',function(e){
  var row=e.target.closest('tr[data-rule]');
  if(row){openRule(row.getAttribute('data-rule'));return;}
  var op=e.target.closest('[data-rule-open]');
  if(op){openRule(op.getAttribute('data-rule-open'));return;}
},true);
})();
