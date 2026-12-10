/* 写邮件页 AI 工具条：续写 / 润色 / 翻译 + 逐字输出 + 采纳动作 */
(function(){
"use strict";
function qs(s,r){return (r||document).querySelector(s)}
function toast(msg){try{parent.postMessage({toast:msg},'*');}catch(_){}}
var COPY={
  continue:{title:'AI 续写结果',text:'因此，我们建议在确认交期前先核对贵司的月度采购计划。若贵司可在本周内确认订单，我们可优先安排产线，将交期压缩至 30 天，并同步提供 CE 认证与质检报告。付款方面，30% 预付、70% 见提单副本是我们可以支持的最灵活方案。',alt:'同时，我们会为本次订单指定专属跟进人，每周同步生产进度。若贵司希望先试单，也可先从刹车片品类开始，我们会在 5 个工作日内提供样品与报价明细。'},
  polish:{title:'AI 润色结果',text:'Hi Max，\n\n感谢贵司对报价单 QT-2026-018 的确认。关于交期，我们可以为您加急安排生产，在收到 30% 预付款后压缩至 30 天；付款方式建议保持 30% 预付、70% 见提单副本，以便双方控制风险。\n\n如您认可该方案，请告知预计下单时间，我们将优先锁定产能。',alt:'Hi Max，\n\n很高兴贵司已完成 QT-2026-018 的内部审核。为满足贵司交期需求，我们可启动加急排产，将交付周期由 45 天缩短至 30 天，对应付款条件为 30% 预付、70% 见提单副本。\n\n请确认是否接受该方案，并告知预计下单时间，我们会同步锁定产线。'},
  translate:{title:'AI 翻译结果',text:'Hi Max,\n\nThank you for confirming quotation QT-2026-018. We can expedite production to a 30-day lead time against a 30% deposit, with the balance payable against B/L copy. Please confirm whether this works and share your estimated order date.',alt:'Dear Max,\n\nWe appreciate your confirmation of QT-2026-018. To meet your requested lead time, we can arrange priority production for 30 days upon receipt of a 30% advance payment. The remaining 70% will be settled against the bill of lading copy.'}
};
var current='continue',useAlt=false;

function showResult(kind){
  current=kind;useAlt=false;
  var cfg=COPY[kind]||COPY.continue;
  var panel=qs('#aiResultPanel');
  if(!panel)return;
  panel.style.display='';
  var title=qs('#aiResultTitle');if(title)title.textContent=cfg.title;
  render();
  panel.scrollIntoView({block:'nearest'});
}
function render(){
  var cfg=COPY[current]||COPY.continue;
  var el=qs('#aiResultText');
  if(window.tibaoTypewriter){window.tibaoTypewriter(el,useAlt?cfg.alt:cfg.text,{speed:24});}
  else if(el){el.textContent=useAlt?cfg.alt:cfg.text;}
}
function selected(){return qs('.ai-selected')}

document.addEventListener('click',function(e){
  var tool=e.target.closest('[data-ai-tool]');
  if(tool){
    var kind=tool.getAttribute('data-ai-tool');
    if(kind==='close'){
      var bar=qs('#aiInlineToolbar');if(bar)bar.style.display='none';
      var sel=selected();if(sel)sel.classList.remove('ai-selected');
      toast('已关闭 AI 工具条');return;
    }
    showResult(kind);return;
  }
  var act=e.target.closest('[data-ai-result-action]');
  if(!act)return;
  var a=act.getAttribute('data-ai-result-action'),sel=selected(),el=qs('#aiResultText');
  var text=el?el.textContent:'';
  if(a==='replace'){
    if(sel){sel.textContent=text;sel.classList.remove('ai-selected');}
    toast('已替换正文选中内容');
  }else if(a==='insert'){
    if(sel){
      var p=document.createElement('div');p.className='editor-para';p.textContent=text;
      sel.parentNode.insertBefore(p,sel.nextSibling);
    }
    toast('已插入到正文');
  }else if(a==='regenerate'){
    useAlt=!useAlt;render();toast('已重新生成');
  }else if(a==='copy'){
    if(navigator.clipboard)navigator.clipboard.writeText(text);
    toast('已复制生成内容');
  }else if(a==='like'){toast('感谢反馈');}
  else if(a==='dislike'){toast('已记录反馈，将优化生成结果');}
});
})();
