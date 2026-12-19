
// Hope Projects Atlas - catalogue data and search
const PROJECTS=[
 {
  "name": "Poth Dekhao",
  "cat": "education",
  "summary": "SSC/HSC study and career pathway guidance in Bangla and English.",
  "plan": "Add group choice, admission roadmap and deadline tracker as an offline PWA.",
  "difficulty": "Easy",
  "flagship": "ShikhaPath BD (built)"
 },
 {
  "name": "History Through Artworks",
  "cat": "education",
  "summary": "Learning history through famous artworks and their stories.",
  "plan": "Add timeline quiz, zoomable public-domain art and Bangla notes.",
  "difficulty": "Easy",
  "flagship": "Future: priority 3"
 },
 {
  "name": "Bodhipatra",
  "cat": "education",
  "summary": "A reading and knowledge-sharing concept for students.",
  "plan": "Add offline reading lists, progress tracking and discussion prompts.",
  "difficulty": "Easy",
  "flagship": "Future: priority 3"
 },
 {
  "name": "RU Informer AI",
  "cat": "education",
  "summary": "University information assistant concept for Rajshahi University students.",
  "plan": "Add verified notice board, department directory and admission FAQ.",
  "difficulty": "Medium",
  "flagship": "Future: priority 2"
 },
 {
  "name": "ChemAssist AI",
  "cat": "education",
  "summary": "Chemistry learning help for school and college students.",
  "plan": "Add equation balancer, periodic table and step-by-step practice.",
  "difficulty": "Medium",
  "flagship": "Future: priority 2"
 },
 {
  "name": "Bhasha Shonod",
  "cat": "education",
  "summary": "Bangla language learning and correctness support concept.",
  "plan": "Add spelling practice, sentence games and voice reading.",
  "difficulty": "Medium",
  "flagship": "Future: priority 3"
 },
 {
  "name": "SafeWork AI",
  "cat": "health",
  "summary": "Workplace safety awareness and hazard reporting concept.",
  "plan": "Add safety checklist, incident log and PPE reminders.",
  "difficulty": "Medium",
  "flagship": "Future: priority 2"
 },
 {
  "name": "Asha AI",
  "cat": "health",
  "summary": "A supportive wellbeing and hope-focused assistant concept.",
  "plan": "Add mood journal with clear non-medical safeguards and helpline links.",
  "difficulty": "Hard",
  "flagship": "Future: priority 3, needs expert review"
 },
 {
  "name": "SHUNAO AI",
  "cat": "accessibility",
  "summary": "Listening and voice-access support concept.",
  "plan": "Add Bangla speech-to-text notes and large-text mode.",
  "difficulty": "Hard",
  "flagship": "Future: priority 2"
 },
 {
  "name": "SignTalk",
  "cat": "accessibility",
  "summary": "Sign-language communication support concept.",
  "plan": "Add Bangla sign alphabet cards and practice mode with community review.",
  "difficulty": "Hard",
  "flagship": "Future: priority 2, needs Deaf community input"
 },
 {
  "name": "PoultryMedix",
  "cat": "agriculture",
  "summary": "Poultry health and medicine guidance concept for farmers.",
  "plan": "Add symptom triage with veterinary safeguards, never direct medicine dosing.",
  "difficulty": "Hard",
  "flagship": "KrishiSathi BD (triage part built)"
 },
 {
  "name": "KrishiSense",
  "cat": "agriculture",
  "summary": "Smart farming sensing concept for soil and crop conditions.",
  "plan": "Add manual soil-moisture log and low-cost sensor guide.",
  "difficulty": "Medium",
  "flagship": "KrishiSathi BD (tips part built)"
 },
 {
  "name": "HydroLens",
  "cat": "agriculture",
  "summary": "Water quality and irrigation insight concept.",
  "plan": "Add irrigation schedule helper and water-saving checklist.",
  "difficulty": "Medium",
  "flagship": "KrishiSathi BD (tips part built)"
 },
 {
  "name": "Bhumi Bondhu",
  "cat": "agriculture",
  "summary": "A soil and land friend for farmers.",
  "plan": "Add district and season soil tips with fertiliser caution.",
  "difficulty": "Easy",
  "flagship": "KrishiSathi BD (built)"
 },
 {
  "name": "Terrava",
  "cat": "agriculture",
  "summary": "Land and environment concept for rural communities.",
  "plan": "Add land-use diary and tree-planting tracker.",
  "difficulty": "Easy",
  "flagship": "Future: priority 3"
 },
 {
  "name": "Rice AI Doctor",
  "cat": "agriculture",
  "summary": "Rice disease diagnosis concept from leaf photos.",
  "plan": "Add photo triage questionnaire with not-a-diagnosis safeguards.",
  "difficulty": "Hard",
  "flagship": "KrishiSathi BD (triage part built)"
 },
 {
  "name": "AgroLeaf AI",
  "cat": "agriculture",
  "summary": "Leaf disease detection concept for crops.",
  "plan": "Add leaf-sign checklist and agriculture-officer referral flow.",
  "difficulty": "Hard",
  "flagship": "KrishiSathi BD (triage part built)"
 },
 {
  "name": "RoadEye AI",
  "cat": "civic",
  "summary": "Road damage and pothole detection with map reporting.",
  "plan": "Add photo report, duplicate warning and status tracking.",
  "difficulty": "Medium",
  "flagship": "ElakaReport BD (built)"
 },
 {
  "name": "AmarElaka AI",
  "cat": "civic",
  "summary": "Community problem reporting for a neighbourhood.",
  "plan": "Add category, area, search, stats and resolved tracking.",
  "difficulty": "Easy",
  "flagship": "ElakaReport BD (built)"
 },
 {
  "name": "Jhuli",
  "cat": "civic",
  "summary": "Citizen rights and public services explained in plain Bangla.",
  "plan": "Add service directory with required documents checklist.",
  "difficulty": "Easy",
  "flagship": "Future: priority 1"
 },
 {
  "name": "NAGORIK AI",
  "cat": "civic",
  "summary": "Government services guide for citizens.",
  "plan": "Add step-by-step service flows with official links only.",
  "difficulty": "Medium",
  "flagship": "Future: priority 1"
 },
 {
  "name": "Smart Electricity Consumption Transparency",
  "cat": "civic",
  "summary": "Real-time electricity use and bill prediction concept.",
  "plan": "Add manual meter-reading log and monthly bill estimate.",
  "difficulty": "Medium",
  "flagship": "Future: priority 2"
 },
 {
  "name": "ProxRoll",
  "cat": "civic",
  "summary": "Attendance and roll-call support concept.",
  "plan": "Add offline class attendance with export for teachers.",
  "difficulty": "Easy",
  "flagship": "Future: priority 3"
 },
 {
  "name": "LifePilot AI",
  "cat": "finance",
  "summary": "Productivity, habits and expense companion concept.",
  "plan": "Add habit streaks and simple expense summary, offline-first.",
  "difficulty": "Easy",
  "flagship": "Future: priority 2"
 },
 {
  "name": "Track, Save & Grow / Smart Spend",
  "cat": "finance",
  "summary": "Visual finance tracker with an AI money coach concept.",
  "plan": "Add budget categories, savings goal and weekly summary.",
  "difficulty": "Easy",
  "flagship": "Future: priority 1"
 },
 {
  "name": "Hidecraft Pro Clicker",
  "cat": "finance",
  "summary": "Leather measurement and grading by phone concept.",
  "plan": "Add photo grid measurement guide for small workshops.",
  "difficulty": "Hard",
  "flagship": "Future: priority 3"
 },
 {
  "name": "HopeLink AI",
  "cat": "community",
  "summary": "Humanitarian help requests written in a person's own words.",
  "plan": "Add verified help directory and safe request form with privacy rules.",
  "difficulty": "Hard",
  "flagship": "Future: priority 2, needs partner organisation"
 },
 {
  "name": "Fixit AI",
  "cat": "community",
  "summary": "Electronics build and repair help concept.",
  "plan": "Add repair safety checklist and common fault finder.",
  "difficulty": "Medium",
  "flagship": "Future: priority 3"
 },
 {
  "name": "AI Digital Safety Assistant",
  "cat": "community",
  "summary": "Digital safety guidance for everyday internet users.",
  "plan": "Add scam-link checklist that links to LinkShield BD.",
  "difficulty": "Easy",
  "flagship": "Future: priority 1, pairs with LinkShield BD"
 }
];
const TOTAL_SHOWCASE=44;
const DIFFICULTIES=['Easy','Medium','Hard'];
// The three catalogue ideas already built and live. Links need internet;
// the catalogue itself works offline.
const FLAGSHIPS=[
 {name:'ShikhaPath BD',url:'https://abusufian777.github.io/shikha-path-bd/',blurb:'SSC/HSC study and career pathway planner, built from Poth Dekhao.'},
 {name:'ElakaReport BD',url:'https://abusufian777.github.io/elaka-report-bd/',blurb:'Neighbourhood problem reporting, built from RoadEye AI and AmarElaka AI.'},
 {name:'KrishiSathi BD',url:'https://abusufian777.github.io/krishi-sathi-bd/',blurb:'Farmer assistant with safety safeguards, built from Bhumi Bondhu and the crop ideas.'}
];
function searchProjects(list,query,cat,difficulty){
 const words=(query||'').trim().toLowerCase().split(/\s+/).filter(Boolean);
 const c=cat||'all', d=difficulty||'all';
 return list.filter(p=>{
  if(c!=='all'&&p.cat!==c)return false;
  if(d!=='all'&&p.difficulty!==d)return false;
  const hay=(p.name+' '+p.cat+' '+p.difficulty+' '+p.summary+' '+p.plan+' '+p.flagship).toLowerCase();
  return words.every(w=>hay.includes(w));});}
function byCategory(list){const out={};list.forEach(p=>out[p.cat]=(out[p.cat]||0)+1);return out;}
// Ordered [{value,count}] for the filter chips, so the page never hard-codes counts.
function categoryCounts(list){const counts=byCategory(list);
 return Object.keys(counts).sort().map(cat=>({value:cat,count:counts[cat]}));}
function difficultyCounts(list){return DIFFICULTIES.map(d=>({value:d,count:list.filter(p=>p.difficulty===d).length}));}
function escapeHtml(text){return String(text).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
if(typeof module!=='undefined')module.exports={PROJECTS,TOTAL_SHOWCASE,DIFFICULTIES,FLAGSHIPS,searchProjects,byCategory,categoryCounts,difficultyCounts,escapeHtml};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id);
 const state={cat:'all',difficulty:'all'};let refocus=null;
 function chips(el,items,key,allLabel){
  const all=[{value:'all',count:PROJECTS.length}].concat(items);
  el.innerHTML=all.map(i=>'<button type="button" class="chip" data-value="'+escapeHtml(i.value)+'" aria-pressed="'+(state[key]===i.value)+'">'
   +(i.value==='all'?allLabel:escapeHtml(i.value.charAt(0).toUpperCase()+i.value.slice(1)))+' <span class="chip-count">'+i.count+'</span></button>').join('');
  el.querySelectorAll('.chip').forEach(btn=>btn.onclick=()=>{state[key]=btn.dataset.value;refocus={el:el.id,value:btn.dataset.value};render();});}
 function render(){
  chips($('catChips'),categoryCounts(PROJECTS),'cat','All categories');
  chips($('diffChips'),difficultyCounts(PROJECTS),'difficulty','All levels');
  const list=searchProjects(PROJECTS,$('q').value,state.cat,state.difficulty);
  $('count').textContent=list.length+' of '+PROJECTS.length+' verified projects shown (showcase total: '+TOTAL_SHOWCASE+')';
  $('list').innerHTML=list.length?list.map(p=>'<div class="item"><strong>'+escapeHtml(p.name)+'</strong> <span class="pill">'+escapeHtml(p.cat)+'</span><span class="pill">'+escapeHtml(p.difficulty)+'</span>'
   +'<br><span class="muted">'+escapeHtml(p.summary)+'</span><br>Improvement plan: '+escapeHtml(p.plan)+'<br><span class="muted">'+escapeHtml(p.flagship)+'</span></div>').join('')
   :'<p class="muted">No projects match. Try fewer search words, or use Reset above.</p>';
  // Chips are rebuilt each render; put keyboard focus back on the one just used.
  if(refocus){const btn=$(refocus.el).querySelector('[data-value="'+refocus.value+'"]');if(btn)btn.focus();refocus=null;}}
 $('q').oninput=render;
 $('resetBtn').onclick=()=>{$('q').value='';state.cat='all';state.difficulty='all';render();$('q').focus();};
 render();
}
