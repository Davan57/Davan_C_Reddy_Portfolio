"use strict";
/* Original interactive explanatory models, not replicas of the projects’ interfaces. */
const showcase=$("#flagship-grid");
const byteCases=[
 {label:"Unmatched credit",story:"A message says money was sent, but the synthetic payment history has no matching credit.",context:"No matching credit",message:"Repayment requested",risk:"Claim not verified",decision:"Scam warning",result:"The rule engine identifies the inconsistency; no simulated refund is initiated.",tone:"warning"},
 {label:"Genuine credit",story:"The synthetic transaction history confirms a credit, but a sender requests an urgent separate repayment.",context:"Credit confirmed",message:"Urgent repayment",risk:"Request unverified",decision:"Caution",result:"The simulated workflow recommends using an authorized reversal process instead of a separate payment.",tone:"caution"},
 {label:"Linked incident",story:"A matched credit is associated with a simulated reported-incident network.",context:"Credit confirmed",message:"Repayment requested",risk:"Simulated network link",decision:"Suspicious network",result:"The policy engine surfaces the simulated network evidence and determines whether human review is required.",tone:"warning"}
];
const claimCases=[
 {label:"Duplicate signals",expected:800,actual:1000,signals:2,summary:"Two illustrative rule signals point to the same 200-unit variance. The amount is reconciled once."},
 {label:"Single variance",expected:900,actual:1000,signals:1,summary:"One illustrative settlement discrepancy creates a 100-unit variance for investigation."},
 {label:"Reconciled",expected:1000,actual:1000,signals:0,summary:"The expected and actual settlement align in this example; no variance is shown."}
];
const routeCases=[
 {label:"Road",status:"OSRM routing",body:"Road routes use the OSRM service when it is available. The control tower combines route estimates with context and KPIs.",metric:"Network-based route"},
 {label:"Rail",status:"Heuristic mode",body:"In the demo, rail travel is represented with heuristic mode parameters rather than a live rail routing network.",metric:"Estimated mode"},
 {label:"Sea / air",status:"Heuristic modes",body:"Sea and air use heuristic mode parameters in the demo; compare their estimates without treating them as verified schedules.",metric:"Estimated modes"}
];
function toggleOptions(el,group,index){$$('[data-sim="'+group+'"]',el).forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.choice===index)))}
function opts(group,list){return '<div class="sim-options" role="group" aria-label="'+({byte:"Select payment scenario",claims:"Select claim example",route:"Select transport mode"}[group])+'">'+list.map((v,i)=>'<button type="button" data-sim="'+group+'" data-choice="'+i+'" aria-pressed="'+(i===0)+'">'+esc(v.label)+'</button>').join("")+'</div>'}
function byteVisual(){return '<div class="flagship-lab byte-lab"><div class="lab-mini-head"><span>Payment verification walkthrough</span><span class="lab-mini-badge">Synthetic example</span></div>'+opts("byte",byteCases)+'<p class="sim-story" id="byte-story"></p><div class="byte-flow"><div class="byte-supervisor"><i></i><span>LangGraph supervisor</span></div><div class="byte-connect" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="byte-specialists"><div><span>Transaction context</span><strong id="byte-context"></strong></div><div><span>Message analysis</span><strong id="byte-message"></strong></div><div><span>Risk investigation</span><strong id="byte-risk"></strong></div><div><span>Incident resolution</span><strong>Policy review</strong></div></div><div class="byte-policy"><span>Deterministic rules + action policy</span><i></i></div></div><div class="sim-result" id="byte-result" role="status"></div></div>'}
function claimsVisual(){return '<div class="flagship-lab claim-lab"><div class="lab-mini-head"><span>Claim digital twin</span><span class="lab-mini-badge">Illustrative amounts</span></div>'+opts("claims",claimCases)+'<div class="claim-bars"><div><span>Expected settlement</span><strong id="claim-expected"></strong><i><b id="claim-expected-bar"></b></i></div><div><span>Proposed settlement</span><strong id="claim-actual"></strong><i><b id="claim-actual-bar"></b></i></div></div><div class="claim-reconcile"><div><span>Rule signals</span><strong id="claim-signals"></strong></div><div><span>Count-once variance</span><strong id="claim-variance"></strong></div></div><p class="sim-story" id="claim-explanation" role="status"></p></div>'}
function routeVisual(){return '<div class="flagship-lab route-lab"><div class="lab-mini-head"><span>Multimodal control tower</span><span class="lab-mini-badge">Concept view</span></div>'+opts("route",routeCases)+'<div class="route-diagram"><canvas class="project-canvas" data-visual="map" data-route-choice="0" aria-label="Illustration of road and rail route alternatives"></canvas></div><div class="route-explain" role="status"><strong id="route-mode"></strong><span id="route-type"></span><p id="route-explain"></p></div></div>'}
function flagshipCard(i){
  const p=projects[i];
  let win;
  if(i===10){win=routeVisual();} // DigInSync - map view
  else if(i===1){win=routeVisual();} // Route Optimisation - map view
  else if(i===8){win=byteVisual();} // Byte Bot
  else if(i===9){win=claimsVisual();} // ClaimIQ
  else {win=routeVisual();} // fallback

  const meta=i===1?"Academic team prototype":(p.projectContext||"");
  return '<article class="flagship-card flagship-secondary" style="--card-accent:'+p.accent+'"><div class="flagship-content"><div class="flagship-category">'+esc(p.category)+'</div><h4>'+esc(p.title)+'</h4><p class="flagship-subtitle">'+esc(p.subtitle)+'</p><p class="flagship-desc">'+esc(p.desc)+'</p><p class="flagship-meta">'+esc(meta)+'</p>'+(p.metrics?performanceMetrics(p):'<div class="performance-metrics" aria-label="Architecture components"><div><strong>4</strong><span>Transport modes</span></div><div><strong>3</strong><span>Context workers</span></div><div><strong>1</strong><span>ML delay service</span></div></div><p class="result-context">Demo-supported modes and worker architecture.</p>')+(p.metrics?'<p class="result-context">Repository-reported results on synthetic test data.</p>':"")+tags(p.tags)+'<div class="flagship-actions"><button class="btn btn-primary" data-project="'+i+'">Explore case study</button><a class="flagship-source" href="'+esc(p.repository)+'" target="_blank" rel="noopener noreferrer">GitHub source</a>'+(p.demoUrl?'<a class="flagship-source" href="'+esc(p.demoUrl)+'" target="_blank" rel="noopener noreferrer">Watch demo</a>':"")+'</div></div>'+win+'</article>'}
showcase.innerHTML=flagshipProjects.map(flagshipCard).join("");
function setByte(i){const v=byteCases[i];toggleOptions(showcase,"byte",i);$("#byte-story").textContent=v.story;$("#byte-context").textContent=v.context;$("#byte-message").textContent=v.message;$("#byte-risk").textContent=v.risk;$("#byte-result").dataset.tone=v.tone;$("#byte-result").innerHTML='<strong>'+esc(v.decision)+'</strong><p>'+esc(v.result)+'</p>'}
function setClaims(i){const v=claimCases[i];toggleOptions(showcase,"claims",i);$("#claim-expected").textContent=v.expected.toLocaleString("en-IN");$("#claim-actual").textContent=v.actual.toLocaleString("en-IN");$("#claim-expected-bar").style.width=v.expected/v.actual*100+"%";$("#claim-actual-bar").style.width="100%";$("#claim-signals").textContent=v.signals;$("#claim-variance").textContent=(v.actual-v.expected).toLocaleString("en-IN");$("#claim-explanation").textContent=v.summary}
function setRoute(i){const v=routeCases[i];toggleOptions(showcase,"route",i);$("#route-mode").textContent=v.status;$("#route-type").textContent=v.metric;$("#route-explain").textContent=v.body;const c=$(".route-diagram canvas");c.dataset.routeChoice=i;drawSchematic(c)}
showcase.addEventListener("click",e=>{const b=e.target.closest("[data-sim]");if(!b)return;const i=+b.dataset.choice;if(b.dataset.sim==="byte")setByte(i);if(b.dataset.sim==="claims")setClaims(i);if(b.dataset.sim==="route")setRoute(i)});
setByte(0);setClaims(0);setRoute(0);
$$(".project-canvas",showcase).forEach(c=>{schematicObserver.observe(c);drawSchematic(c)});
$$(".flagship-card",showcase).forEach(c=>cardIntersection.observe(c));
