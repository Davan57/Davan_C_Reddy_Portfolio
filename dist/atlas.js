"use strict";
/* All intelligence tooling is intentionally browser-local. Data, retrieval and
   rendering are separate so a server-side inference adapter can be added later. */
function dispatchPortfolioRef(ref){
 if(!ref)return;
 if(ref.kind==="external"){window.open(ref.url,"_blank","noopener,noreferrer");return}
 if($("#intelligence-dialog").open){intelPriorFocus=null;$("#intelligence-dialog").close()}
 if(ref.kind==="project"){showProject(ref.index);return}
 if(ref.kind==="experience"){selectExp(ref.index);go("experience");return}
 if(ref.kind==="stack"){selectStack(ref.index);go("about");return}
 if(ref.kind==="section")go(ref.id)
}
const atlasNodeEl=$("#atlas-nodes"), atlasDetail=$("#atlas-detail");
atlasNodeEl.innerHTML=atlasGroups.map(g=>'<button type="button" class="atlas-node" data-atlas="'+esc(g.id)+'" aria-pressed="false" style="--node-x:'+g.x*100+'%;--node-y:'+g.y*100+'%;--node-color:'+g.color+'"><i aria-hidden="true"></i><span>'+esc(g.title)+'</span></button>').join("");
function selectAtlasGroup(id){
 const g=atlasGroups.find(x=>x.id===id);if(!g)return;atlasActive=id;clearSignal();selectMode(g.mode);
 $$(".atlas-node").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.atlas===id)));
 atlasDetail.style.setProperty("--atlas-accent",g.color);
 atlasDetail.innerHTML='<div class="atlas-detail-top"><strong>'+esc(g.title)+'</strong><span>'+esc(g.label)+'</span></div><p>'+esc(g.summary)+'</p><div class="atlas-links">'+g.links.map((ref,i)=>'<button data-atlas-ref="'+i+'" type="button">'+esc(ref.label)+'</button>').join("")+'<button class="atlas-primary" data-atlas-ref="root" type="button">'+esc(g.root.label)+'</button></div>';
 atlasDetail.classList.remove("atlas-panel-in");void atlasDetail.offsetWidth;atlasDetail.classList.add("atlas-panel-in");
 setInsight(g.title,"Connected to "+g.connections.map(x=>atlasGroups.find(v=>v.id===x)?.title).filter(Boolean).join(", ")+".");
 drawOrb(performance.now(),!paused);
}
atlasNodeEl.addEventListener("click",e=>{const b=e.target.closest("[data-atlas]");if(b)selectAtlasGroup(b.dataset.atlas)});
atlasNodeEl.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;const list=$$("[data-atlas]",atlasNodeEl),i=list.indexOf(document.activeElement);if(i<0)return;e.preventDefault();const next=(i+(["ArrowLeft","ArrowUp"].includes(e.key)?-1:1)+list.length)%list.length;list[next].focus();selectAtlasGroup(list[next].dataset.atlas)});
atlasDetail.addEventListener("click",e=>{const b=e.target.closest("[data-atlas-ref]"),g=atlasGroups.find(x=>x.id===atlasActive);if(b&&g)dispatchPortfolioRef(b.dataset.atlasRef==="root"?g.root:g.links[+b.dataset.atlasRef])});
selectAtlasGroup("projects");

/* Evidence index: source records are compiled from the actual profile content.
   There is no embedding service or generative LLM in this static build. */
const portfolioRecords=[];
function addEvidence(record){portfolioRecords.push(record);return record}
addEvidence({id:"profile",type:"Profile",title:"Davan C Reddy — current profile",text:"Davan is a Junior AI Engineer on Baker Tilly’s Applied AI team in Bengaluru, starting August 31, 2026 after a one-year Innovation internship. He earned a B.E. in Computer Science and Design from Dayananda Sagar College of Engineering with 9.28/10 CGPA. His work spans enterprise AI, knowledge retrieval, software and automation.",keywords:"who about background bio overview current job role location graduate education CGPA",ref:{kind:"section",id:"home"}});
addEvidence({id:"baker-impact",type:"Experience",title:"Baker Tilly — combined impact",text:bakerTillyImpact.metric+" "+bakerTillyImpact.label+". "+bakerTillyImpact.items.join(" "),keywords:"enterprise company-wide custom GPT impact conversations promotion agentic AI GraphRAG MCP Azure Databricks tool calling LLM integrations",ref:{kind:"experience",index:0}});
experiences.forEach((e,i)=>addEvidence({id:"job-"+i,type:"Experience",title:e.company+" — "+e.role,text:e.dates+". "+e.summary+" "+e.items.join(" "),keywords:e.tags.join(" ")+" internship career employer experience "+e.role,ref:{kind:"experience",index:i}}));
projects.forEach((p,i)=>addEvidence({id:"project-"+i,type:"Project",title:p.title,text:p.desc+" "+p.details.join(" ")+" "+p.outcome,keywords:(p.aliases||[]).join(" ")+" "+p.tags.join(" ")+" "+p.category+" "+p.subtitle+" "+p.architecture.join(" ")+" project architecture "+(p.repository?"public GitHub source":"company project"),ref:{kind:"project",index:i}}));
stack.forEach((t,i)=>addEvidence({id:"stack-"+i,type:"Skills",title:t.name+" toolkit",text:t.description+" Technologies: "+t.items.map(x=>x[0]+" ("+x[1]+")").join("; ")+".",keywords:t.items.map(x=>x.join(" ")).join(" ")+" skills technology toolkit",ref:{kind:"stack",index:i}}));
addEvidence({id:"patent",type:"Achievement",title:"Granted patent",text:"Patent granted in October 2025 for Context-Persistent, Multi-User AI-Collaborative Workspace for Full-Cycle Startup Creation and Acceleration.",keywords:"patent invention granted recognition research",ref:{kind:"section",id:"achievements"}});
addEvidence({id:"hackathon",type:"Achievement",title:"Techflix National Hackathon",text:"Top 5 out of 170 participating teams, Techflix National Hackathon, organized by Dayananda Sagar University in April 2025.",keywords:"hackathon competition recognition achievement DSU top five",ref:{kind:"section",id:"achievements"}});
addEvidence({id:"dp800",type:"Certification",title:"Microsoft Certified: SQL AI Developer Associate (DP-800)",text:"Davan earned the Microsoft Certified: SQL AI Developer Associate credential in 2026. DP-800 assesses development of AI-enabled database solutions, advanced T-SQL, SQL Server, Azure SQL, SQL databases in Microsoft Fabric, database security, database optimization, SQL database CI/CD, vector search and embeddings. These are certification topics, not claims of production experience. The certificate and Microsoft’s official certification description are linked in Credentials.",keywords:"DP-800 dp800 Microsoft credential SQL AI Developer Associate certification",ref:{kind:"section",id:"dp800"}});
addEvidence({id:"education",type:"Education",title:"Education and certifications",text:"B.E. Computer Science and Design, Dayananda Sagar College of Engineering, 2022–2026, CGPA 9.28/10. Certifications include Microsoft SQL AI Developer Associate (DP-800, 2026), ServiceNow CSA and CAD (2025), Machine Learning Specialization (Stanford/DeepLearning.AI, 2024), Google Data Analytics, NPTEL Cloud Computing, and McKinsey Forward.",keywords:"education college DSCE CGPA certifications CSA CAD credentials courses",ref:{kind:"section",id:"credentials"}});
addEvidence({id:"github",type:"Public work",title:"GitHub repositories",text:"Davan57 has "+githubSnapshot.repos.length+" verified public repositories in the 22 December 2026 snapshot. "+projects.filter(p=>p.repository).length+" portfolio projects link directly to their public source repositories. The public engineering section can retrieve updated public repository activity when GitHub is reachable.",keywords:"github repository public code source open source projects",ref:{kind:"section",id:"engineering"}});
addEvidence({id:"contact",type:"Contact",title:"Contact and résumé",text:"Contact Davan via the portfolio’s email, phone, LinkedIn or GitHub links, or download the supplied résumé PDF.",keywords:"contact email phone linkedin github resume cv hire reach",ref:{kind:"section",id:"contact"}});
const recordMap=new Map(portfolioRecords.map(r=>[r.id,r]));
const STOP=new Set("a an and are as at about by can could davan did do does for from has have he his how i in is it me my of on or please show tell that the their them this to us was were what when where which who why will with would you your".split(" "));
const normalize=x=>String(x||"").toLowerCase().normalize("NFKD").replace(/[’']/g,"").replace(/[^a-z0-9+#]+/g," ").trim();
const wordTokens=x=>normalize(x).split(/\s+/).filter(t=>t.length>1&&!STOP.has(t));
const regexEsc=x=>x.replace(/[.*+?^\${}()|[\]\\]/g,"\\$&");
function termMatch(text,term){const t=normalize(term);return !!t&&new RegExp("(^|[^a-z0-9+#])"+regexEsc(t).replace(/ +/g,"\\s+")+"(?=$|[^a-z0-9+#])","i").test(normalize(text))}
function skillMatches(text){return skillLexicon.filter(([name,aliases])=>[name,...aliases].some(a=>termMatch(text,a))).map(([name])=>name)}
portfolioRecords.forEach(r=>{r.tokens=new Set(wordTokens(r.title+" "+r.text+" "+r.keywords));r.skills=new Set(skillMatches(r.title+" "+r.keywords+" "+r.text))});
const idf=new Map();for(const r of portfolioRecords)for(const token of r.tokens)idf.set(token,(idf.get(token)||0)+1);
function searchEvidence(question){
 const terms=[...new Set(wordTokens(question))],concepts=skillMatches(question);
 let scored=portfolioRecords.map(r=>{
   let matched=terms.filter(w=>r.tokens.has(w));let score=matched.reduce((n,w)=>n+1+Math.log((portfolioRecords.length+1)/(1+(idf.get(w)||0))),0);
   for(const w of matched)if(termMatch(r.title,w))score+=2.0;
   for(const name of concepts)if(r.skills.has(name))score+=2;
   return {r,score,matched}
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
 const intent=[
  [/dp[ -]?800|sql ai developer associate|microsoft certif/i,"dp800"],
  [/byte[ -]?bot|payment.story|sarvam/i,"project-8"],[/claimiq|claimsentry|claims? leakage|claims? forensics/i,"project-9"],
  [/^(?:hi|hello|hey)[!. ]*$/i,"profile"],[/who is|who are|introduce|about yourself|tell me about (?:davan|you)|yourself|background/i,"profile"],
  [/45k|conversations|company.wide|baker tilly|baker.*impact/i,"baker-impact"],[/patent/i,"patent"],[/techflix|hackathon|170 teams/i,"hackathon"],
  [/cgpa|education|certif|degree|college/i,"education"],[/contact|phone|email|linkedin|resume|résumé/i,"contact"],[/github|repositor|open.source/i,"github"],
  [/0xday/i,"job-2"],[/accenture/i,"job-3"],[/infosys/i,"job-4"],[/unified mentor/i,"job-5"],
  [/lightrag|graph.rag project/i,"project-0"],[/route optim|transport|multimodal/i,"project-1"],[/summarization|summarisation|bart|rouge/i,"project-2"],[/cognify/i,"project-3"],[/sparkboard/i,"project-4"],[/voice analytics|speech.to.sql/i,"project-5"],[/cargo|stowage/i,"project-6"],[/intrusion|unsw|false.positive/i,"project-7"]
 ];
 // Explicit named intent outranks generic technology keywords.
 const forced=intent.find(([regex])=>regex.test(question))?.[1];
 if(forced){const selected=recordMap.get(forced);const existing=scored.find(x=>x.r.id===forced);scored=[{r:selected,score:(scored[0]?.score||0)+8,matched:existing?.matched||[]},...scored.filter(x=>x.r.id!==forced)]}
 if(!forced&&(!scored.length||scored[0].score<2.25))return {terms,records:[]};
 const best=scored[0]?.score||0;return {terms,records:scored.filter((x,i)=>i===0||x.score>=Math.max(3,best*.42)).slice(0,3).map(x=>x.r)};
}
let lastQuestion="";
function localGroundedAnswer(question){
 const followup=/^(tell me more|more details|explain (?:that|it)|what else|elaborate)[.!?\s]*$/i.test(question.trim())&&lastQuestion;
 const query=followup?lastQuestion+" detailed":question;
 if(!followup)lastQuestion=question;
 if(/\b(?:conference|seminar|publications?|paper submission|published papers?|research papers?)\b/i.test(query))return {paragraphs:[{text:"I don’t have verified portfolio evidence for academic publications or seminar presentations. I can describe the actual Route Optimisation and retrieval projects instead.",sources:[]}],records:[],terms:[]};
 const result=searchEvidence(query);
 if(!result.records.length)return {paragraphs:[{text:"I couldn’t find enough matching evidence in Davan’s portfolio to answer that reliably. Try asking about his current role, skills, projects, patent, certifications or GitHub work.",sources:[]}],records:[],terms:result.terms};
 const records=result.records, paragraphs=records.map((r,i)=>({text:r.text,sources:[i+1]}));
 return {paragraphs,records,terms:result.terms};
}
// Provider boundary: a future server-side LLM can accept a query and retrieved evidence.
// Current implementation stays local and uses deterministic extractive response assembly.
async function askDavanProvider(question){return localGroundedAnswer(question)}
const intelDialog=$("#intelligence-dialog"),askInput=$("#ask-input"),askMessages=$("#ask-messages");
let intelPriorFocus=null,chatGeneration=0;
function intelSelect(tab,focus=false){
 $$("#intelligence-dialog [data-intel-tab]").forEach(b=>{const yes=b.dataset.intelTab===tab;b.setAttribute("aria-selected",String(yes));b.tabIndex=yes?0:-1;if(yes&&focus)b.focus()});
 $("#intel-ask").hidden=tab!=="ask";$("#intel-recruiter").hidden=tab!=="recruiter";
}
function openIntelligence(tab="ask"){
 if(intelDialog.open){intelSelect(tab);return}
 if(projectDialog.open)projectDialog.close();
 if(commandDialog.open)commandDialog.close();
 intelPriorFocus=document.activeElement;intelSelect(tab);intelDialog.showModal();(tab==="ask"?askInput:$("#recruiter-role")).focus()
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-intelligence]");if(b)openIntelligence(b.dataset.intelligence)});
$("#close-intelligence").onclick=()=>intelDialog.close();
intelDialog.addEventListener("click",e=>{if(e.target===intelDialog){const r=intelDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)intelDialog.close()}});
intelDialog.addEventListener("close",()=>{if(intelPriorFocus?.isConnected)intelPriorFocus.focus({preventScroll:true});intelPriorFocus=null});
$$("[data-intel-tab]",intelDialog).forEach(b=>b.onclick=()=>intelSelect(b.dataset.intelTab));
$(".intel-tabbar").addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight","Home","End"].includes(e.key)){e.preventDefault();let active=$("[data-intel-tab][aria-selected=true]").dataset.intelTab;intelSelect(e.key==="Home"?"ask":e.key==="End"?"recruiter":active==="ask"?"recruiter":"ask",true)}});
const suggestions=["What is the DP-800 certification?","How does Byte Bot work?","What impact has Davan made at Baker Tilly?","Describe the granted patent","How was ClaimIQ evaluated?","What is Davan’s technical stack?"];
$("#ask-suggestions").innerHTML=suggestions.map(q=>'<button class="ask-suggestion" data-question="'+esc(q)+'">'+esc(q)+'</button>').join("");
function resetChat(){chatGeneration++;lastQuestion="";askMessages.innerHTML='<div class="ask-welcome"><div class="assistant-avatar"><img src="dcr-monogram.png" alt="" width="608" height="256"></div><h3>Ask me about my work.</h3><p>Explore my experience, project architectures, achievements or skills. Answers include evidence you can inspect directly.</p><div class="ask-starter">'+suggestions.slice(0,3).map(q=>'<button data-question="'+esc(q)+'">'+esc(q)+'</button>').join("")+'</div></div>'}
resetChat();
$("#ask-clear").onclick=resetChat;
intelDialog.addEventListener("click",e=>{
 const q=e.target.closest("[data-question]");if(q){askInput.value=q.dataset.question;submitQuestion();return}
 const r=e.target.closest("[data-evidence]");if(r){const record=recordMap.get(r.dataset.evidence);if(record)dispatchPortfolioRef(record.ref)}
});
function sourceButtons(records){
 return records.map((r,i)=>'<button class="evidence-source" type="button" data-evidence="'+esc(r.id)+'"><span class="evidence-number">'+(i+1)+'</span><span><small>'+esc(r.type)+'</small><strong>'+esc(r.title)+'</strong></span></button>').join("")
}
async function submitQuestion(){
 const question=askInput.value.trim();if(!question)return;askInput.value="";const generation=chatGeneration;
 $(".ask-welcome",askMessages)?.remove();const user=document.createElement("div");user.className="chat-user";user.textContent=question;askMessages.append(user);
 const response=document.createElement("div");response.className="chat-assistant";response.innerHTML='<span class="assistant-name">DCR · Portfolio evidence</span><p>Retrieving portfolio evidence…</p>';askMessages.append(response);askMessages.scrollTop=askMessages.scrollHeight;
 const result=await askDavanProvider(question);if(generation!==chatGeneration)return;
 response.innerHTML='<span class="assistant-name">DCR · Portfolio evidence</span>'+result.paragraphs.map(p=>'<p>'+esc(p.text)+' '+p.sources.map(i=>'<button class="citation-inline" type="button" data-evidence="'+esc(result.records[i-1].id)+'" aria-label="Open evidence '+i+'">['+i+']</button>').join(" ")+'</p>').join("")+(result.records.length?'<details class="retrieval-trace"><summary>Retrieved evidence · '+result.records.length+' sources</summary><p>Matched search terms: '+esc(result.terms.join(", ")||"Named portfolio topic")+'. This is a local, extractive retrieval response.</p><div class="evidence-list">'+sourceButtons(result.records)+'</div></details>':"");askMessages.scrollTop=askMessages.scrollHeight;
}
$("#ask-form").addEventListener("submit",e=>{e.preventDefault();submitQuestion()});

/* Recruiter view: deterministic matching of recognized exact aliases to documented
   evidence. No arbitrary ATS score, no inferred years/eligibility, no uploaded JD. */
function evidenceLabel(r){return r.title+(r.type==="Certification"?" · certification scope":"")}
function skillEvidence(name){
 const skill=skillLexicon.find(x=>x[0]===name);if(!skill)return [];
 return portfolioRecords.filter(r=>r.id!=="contact"&&r.id!=="github"&&r.skills.has(name)).sort((a,b)=>(b.type==="Project"||b.type==="Experience"?1:0)-(a.type==="Project"||a.type==="Experience"?1:0));
}
let recruiterExport="";
function buildRecruiter(){
 const role=profileRoles[$("#recruiter-role").value]||profileRoles.genai,jd=$("#recruiter-jd").value.trim();
 const requirements=jd?skillMatches(jd):role.requirements;
 const evidence=requirements.map(name=>({name,records:skillEvidence(name)}));
 const matches=evidence.filter(e=>e.records.length),gaps=evidence.filter(e=>!e.records.length);
 const related=portfolioRecords.filter(r=>r.type==="Project").map(r=>({r,hits:matches.filter(m=>m.records.some(x=>x.id===r.id)).map(x=>x.name)})).filter(x=>x.hits.length).sort((a,b)=>b.hits.length-a.hits.length||Number(flagshipProjects.includes(b.r.ref.index))-Number(flagshipProjects.includes(a.r.ref.index))).slice(0,3);
 const actualTitle=jd&&role.title==="Custom role"?"Job description evidence":role.title;
 const summary=role.summary;
 recruiterExport="DAVAN C REDDY — TAILORED EVIDENCE PROFILE\nTarget: "+actualTitle+"\nJunior AI Engineer · Applied AI, Baker Tilly | Bengaluru\n"+summary+"\n\nRECOGNIZED REQUIREMENTS EVIDENCED: "+matches.length+" of "+requirements.length+"\n\n"+matches.map(e=>e.name+": "+e.records.slice(0,2).map(evidenceLabel).join("; ")).join("\n")+"\n\nNOT EVIDENCED: "+(gaps.map(g=>g.name).join(", ")||"None among recognized terms.")+"\n\nRELEVANT PROJECTS\n"+related.map(({r,hits})=>r.title+" — "+hits.join(", ")+"\n"+r.text).join("\n\n")+"\n\nThis is evidence matching, not an assessment of overall hiring fit.\nPortfolio: https://davan-c-reddy-portfolio.wigglyfolio16.chatgpt.site/";
 $("#recruiter-results").innerHTML='<div class="recruiter-report"><div class="recruiter-report-head"><span class="eyebrow">Evidence review</span><h3>'+esc(actualTitle)+'</h3><p>'+esc(summary)+'</p></div><div class="recruiter-coverage"><div><strong>'+matches.length+'<small>/'+requirements.length+'</small></strong><span>Recognized requirements evidenced</span></div><div class="coverage-bar" aria-label="'+matches.length+' of '+requirements.length+' recognized requirements"><i style="width:'+(requirements.length?matches.length/requirements.length*100:0)+'%"></i></div></div>'+
 (!requirements.length?'<p class="recruiter-empty">No recognized technical requirements found. Paste a description with specific technologies or choose a preset role.</p>':'<div class="match-grid"><div><h4>Documented match</h4>'+ (matches.length?matches.map(e=>'<div class="skill-match"><span class="match-check" aria-hidden="true"></span><div><strong>'+esc(e.name)+'</strong><button class="evidence-inline" data-evidence="'+esc(e.records[0].id)+'">'+esc(evidenceLabel(e.records[0]))+'</button></div></div>').join(""):'<p>No direct evidence for the recognized terms.</p>')+'</div><div><h4>Not evidenced here</h4>'+ (gaps.length?gaps.map(g=>'<div class="skill-gap"><span aria-hidden="true">–</span>'+esc(g.name)+'</div>').join(""):'<p>No gaps among the recognized terms.</p>')+'<p class="recruiter-note">Certification evidence reflects assessed subject areas, not professional experience. Years, eligibility, unrecognized terms and proficiency levels are not assessed.</p></div></div>')+
 (related.length?'<h4 class="related-heading">Relevant project dossiers</h4><div class="related-projects">'+related.map(({r,hits})=>'<button data-evidence="'+esc(r.id)+'" class="related-item"><strong>'+esc(r.title)+'</strong><span>'+esc(hits.join(" · "))+'</span></button>').join("")+'</div>':'')+
 '<div class="report-actions"><button class="btn btn-outline" id="report-download">Download tailored profile</button><a href="Davan_C_Reddy_Resume.pdf" class="btn btn-outline" download>Original résumé</a></div></div>';
 $("#report-download").onclick=()=>{const blob=new Blob([recruiterExport],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="Davan_C_Reddy_Tailored_Profile.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
}
$("#recruiter-form").addEventListener("submit",e=>{e.preventDefault();buildRecruiter()});
$("#recruiter-role").addEventListener("change",()=>{if(!$("#recruiter-jd").value.trim())buildRecruiter()});
buildRecruiter();

/* GitHub: initial server-independent verified public snapshot, with an explicit
   refresh from GitHub's unauthenticated public API. No private data or credentials. */
let publicRepos=githubSnapshot.repos.slice(),publicActivity=githubSnapshot.commits.slice(),gitLive=false,showAllRepos=false,gitRequested=false,gitBusy=false;
const featureRepos=new Set(projects.filter(p=>p.repository).map(p=>p.repository.split("/").pop()));
const flagshipRepoNames=flagshipProjects.map(i=>projects[i].repository.split("/").pop());
const validGithubRepo=url=>typeof url==="string"&&/^https:\/\/github\.com\/Davan57\/[a-z0-9_.-]+(?:\/.*)?$/i.test(url);
function dateLabel(value){const d=new Date(value);return Number.isFinite(d.valueOf())?d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"Date unavailable"}
function renderGithub(){
 const q=$("#git-search").value.trim().toLowerCase(),sorted=publicRepos.slice().sort((a,b)=>(flagshipRepoNames.includes(a.name)?flagshipRepoNames.indexOf(a.name):3)-(flagshipRepoNames.includes(b.name)?flagshipRepoNames.indexOf(b.name):3)||Number(featureRepos.has(b.name))-Number(featureRepos.has(a.name))||a.name.localeCompare(b.name)),found=sorted.filter(r=>r.name.toLowerCase().includes(q)),current=showAllRepos||q?found:found.slice(0,6);
 const hasLanguages=publicRepos.some(r=>r.language),featured=publicRepos.filter(r=>featureRepos.has(r.name)).length;
 $("#git-stats").innerHTML='<div><strong>'+publicRepos.length+'</strong><span>Public repositories'+(gitLive&&publicRepos.length===100?" returned":"")+'</span></div><div><strong>'+featured+'</strong><span>Linked case studies</span></div><div><strong>'+(hasLanguages?new Set(publicRepos.map(r=>r.language).filter(Boolean)).size:publicActivity.length)+'</strong><span>'+(hasLanguages?"Primary languages":"Verified commit entries")+'</span></div>';
 $("#git-repos").innerHTML=current.length?current.map(r=>'<a class="git-repo" href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer"><span class="repo-symbol" aria-hidden="true"></span><span><strong>'+esc(r.name)+'</strong><small>'+esc((flagshipRepoNames.includes(r.name)?"Flagship project":featureRepos.has(r.name)?"Portfolio case study":r.archived?"Archived public repository":"Public repository")+(r.language?" · "+r.language:""))+'</small></span><span class="repo-visit">Open</span></a>').join(""):'<p class="git-empty">No repositories match your search.</p>';
 $("#git-more").hidden=!!q||found.length<=6;$("#git-more").textContent=showAllRepos?"Show featured repositories":"Show all "+found.length+" repositories";
 $("#git-commits").innerHTML=publicActivity.length?publicActivity.slice(0,5).map(c=>'<a class="git-event" href="'+esc(c.url)+'" target="_blank" rel="noopener noreferrer"><span class="commit-dot" aria-hidden="true"></span><span><strong>'+esc(c.message)+'</strong><small>'+esc(c.repo)+' · '+esc(dateLabel(c.date))+'</small></span></a>').join(""):'<p class="git-empty">No recent public events were returned.</p>';
 const counted={};publicRepos.forEach(r=>{if(r.language)counted[r.language]=(counted[r.language]||0)+1});let langs=Object.entries(counted).sort((a,b)=>b[1]-a[1]).slice(0,5);
 $("#git-language").innerHTML=langs.length?'<h4>Primary languages by repository</h4><div class="git-lang-list">'+langs.map(([name,n],i)=>'<div><span>'+esc(name)+'</span><i><b style="width:'+n/Math.max(1,langs[0][1])*100+'%;--lang-color:'+["#8ce9ff","#b2a6ff","#8cdaba","#d6b9ff","#8db9f6"][i]+'"></b></i><strong>'+n+'</strong></div>').join("")+'</div>':"";
}
renderGithub();
$("#git-search").addEventListener("input",renderGithub);
$("#git-more").onclick=()=>{showAllRepos=!showAllRepos;renderGithub()};
async function fetchGithub(){
 if(gitBusy)return;gitBusy=true;gitRequested=true;const b=$("#git-refresh");b.disabled=true;$("#git-status").textContent="Checking GitHub’s public API…";
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000);
 try{
  const req=path=>fetch("https://api.github.com"+path,{credentials:"omit",signal:controller.signal,headers:{"Accept":"application/vnd.github+json"}}).then(r=>{if(!r.ok)throw Error("GitHub returned "+r.status);return r.json()});
  const [repoResponse,eventsResponse]=await Promise.allSettled([req("/users/Davan57/repos?per_page=100&sort=updated"),req("/users/Davan57/events/public?per_page=30")]); 
  const repoOK=repoResponse.status==="fulfilled"&&Array.isArray(repoResponse.value);
  if(repoOK){const next=repoResponse.value.filter(r=>r.owner?.login==="Davan57"&&r.private===false&&validGithubRepo(r.html_url)).map(r=>({name:r.name,url:r.html_url,archived:r.archived,language:r.language}));if(next.length){publicRepos=next;gitLive=true}}
  let eventsOK=false;
  if(eventsResponse.status==="fulfilled"&&Array.isArray(eventsResponse.value)){
    const next=eventsResponse.value.filter(e=>e.public&&typeof e.repo?.name==="string"&&e.repo.name.startsWith("Davan57/")).map(e=>{
      const repo=e.repo.name.split("/")[1],base="https://github.com/"+e.repo.name,sha=e.payload?.head;let message;
      if(e.type==="PushEvent")message="Public repository push";else if(e.type==="CreateEvent")message="Created "+(e.payload?.ref_type||"repository item");else if(e.type==="PullRequestEvent")message="Pull request activity";else if(e.type==="IssuesEvent")message="Issue activity";else if(e.type==="ReleaseEvent")message="Published release activity";else return null;
      return {repo,message,date:e.created_at,url:e.type==="PushEvent"&&/^[a-f0-9]{40}$/i.test(sha||"")?base+"/commit/"+sha:base}
    }).filter(c=>c&&validGithubRepo(c.url));
    if(next.length){publicActivity=next;eventsOK=true;$("#git-activity-label").textContent="Live public events"}
  }
  if(!gitLive&&!eventsOK)throw Error("Public live data unavailable");
  $("#git-status").textContent=gitLive?(eventsOK?"Live public data · refreshed just now":"Live repository catalog · activity uses verified snapshot"):"Verified repository snapshot · recent events refreshed";
  if(!eventsOK)$("#git-activity-label").textContent="Verified commit snapshot";
  renderGithub()
 }catch(err){$("#git-status").textContent="Live GitHub unavailable · showing last verified data";renderGithub()}
 finally{clearTimeout(timer);gitBusy=false;b.disabled=false}
}
$("#git-refresh").onclick=fetchGithub;
if("IntersectionObserver" in window){const gitObserver=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!gitRequested){gitObserver.disconnect();fetchGithub()}},{threshold:.15});gitObserver.observe($("#engineering"))}
