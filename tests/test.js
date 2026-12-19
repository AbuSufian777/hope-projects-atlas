const assert=require('assert');const fs=require('fs');const path=require('path');
const a=require('../app.js');let n=0;const t=(name,fn)=>{fn();n++;console.log('ok -',name);};
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const readme=fs.readFileSync(path.join(__dirname,'..','README.md'),'utf8');

// Catalogue integrity — 29 verified, 15 not invented
t('29 verified projects',()=>assert.strictEqual(a.PROJECTS.length,29));
t('showcase total recorded',()=>assert.strictEqual(a.TOTAL_SHOWCASE,44));
t('15 unverified gap is exactly showcase minus verified',()=>assert.strictEqual(a.TOTAL_SHOWCASE-a.PROJECTS.length,15));
t('all fields present',()=>a.PROJECTS.forEach(p=>{assert.ok(p.name&&p.cat&&p.summary&&p.plan&&p.difficulty&&p.flagship);}));
t('no duplicate names',()=>assert.strictEqual(new Set(a.PROJECTS.map(p=>p.name)).size,a.PROJECTS.length));
t('page keeps plain 29-verified / 15-awaiting note',()=>{
  assert.ok(html.includes('documents the 29 names verified'));
  assert.ok(html.includes('remaining 15 names'));
  assert.ok(html.includes('not invented here'));
  assert.ok(html.includes('added after a verified re-check'));});
t('readme keeps the same note',()=>assert.ok(readme.includes('not invented here')));

// Category chips: counts
t('categories cover seven groups',()=>assert.strictEqual(Object.keys(a.byCategory(a.PROJECTS)).length,7));
t('category counts exact',()=>assert.deepStrictEqual(a.byCategory(a.PROJECTS),
  {education:6,health:2,accessibility:2,agriculture:7,civic:6,finance:3,community:3}));
t('categoryCounts sorted and sums to 29',()=>{
  const cc=a.categoryCounts(a.PROJECTS);
  assert.deepStrictEqual(cc.map(c=>c.value),[...cc.map(c=>c.value)].sort());
  assert.strictEqual(cc.reduce((s,c)=>s+c.count,0),29);});
t('every category count matches its filter result',()=>a.categoryCounts(a.PROJECTS).forEach(c=>
  assert.strictEqual(a.searchProjects(a.PROJECTS,'',c.value).length,c.count)));
t('page has category chips container',()=>assert.ok(html.includes('id="catChips"')));

// Difficulty filter: counts and logic
t('difficulty values are only Easy/Medium/Hard',()=>
  a.PROJECTS.forEach(p=>assert.ok(a.DIFFICULTIES.includes(p.difficulty),p.name)));
t('difficulty counts exact and sum to 29',()=>{
  assert.deepStrictEqual(a.difficultyCounts(a.PROJECTS),
    [{value:'Easy',count:11},{value:'Medium',count:10},{value:'Hard',count:8}]);
  assert.strictEqual(a.difficultyCounts(a.PROJECTS).reduce((s,c)=>s+c.count,0),29);});
t('difficulty filter returns only that level',()=>a.DIFFICULTIES.forEach(d=>{
  const r=a.searchProjects(a.PROJECTS,'','all',d);
  assert.ok(r.length>0&&r.every(p=>p.difficulty===d));}));
t('page has difficulty chips container',()=>assert.ok(html.includes('id="diffChips"')));

// Combined filters and search
t('search rice',()=>assert.ok(a.searchProjects(a.PROJECTS,'rice','all').some(p=>p.name==='Rice AI Doctor')));
t('filter civic',()=>assert.ok(a.searchProjects(a.PROJECTS,'','civic').every(p=>p.cat==='civic')));
t('category + difficulty combine (agriculture Hard = 3)',()=>{
  const r=a.searchProjects(a.PROJECTS,'','agriculture','Hard');
  assert.strictEqual(r.length,3);
  assert.ok(r.every(p=>p.cat==='agriculture'&&p.difficulty==='Hard'));});
t('query + category + difficulty combine',()=>{
  const r=a.searchProjects(a.PROJECTS,'rice','agriculture','Hard');
  assert.deepStrictEqual(r.map(p=>p.name),['Rice AI Doctor']);});
t('search matches category keyword (civic = 6)',()=>
  assert.strictEqual(a.searchProjects(a.PROJECTS,'civic','all').length,6));
t('search is case-insensitive and trims space',()=>
  assert.deepStrictEqual(a.searchProjects(a.PROJECTS,'  RICE ','all').map(p=>p.name),
    a.searchProjects(a.PROJECTS,'rice','all').map(p=>p.name)));
t('empty search and all filters return everything',()=>
  assert.strictEqual(a.searchProjects(a.PROJECTS,'','all','all').length,29));
t('unknown category or difficulty returns nothing, no crash',()=>{
  assert.strictEqual(a.searchProjects(a.PROJECTS,'','nope').length,0);
  assert.strictEqual(a.searchProjects(a.PROJECTS,'','all','Impossible').length,0);});
t('omitted difficulty behaves like all',()=>
  assert.strictEqual(a.searchProjects(a.PROJECTS,'','civic').length,
    a.searchProjects(a.PROJECTS,'','civic','all').length));

// Flagship live links
t('three flagships with exact names and URLs',()=>assert.deepStrictEqual(
  a.FLAGSHIPS.map(f=>[f.name,f.url]),[
    ['ShikhaPath BD','https://abusufian777.github.io/shikha-path-bd/'],
    ['ElakaReport BD','https://abusufian777.github.io/elaka-report-bd/'],
    ['KrishiSathi BD','https://abusufian777.github.io/krishi-sathi-bd/']]));
t('flagship URLs are https and unique',()=>{
  a.FLAGSHIPS.forEach(f=>assert.ok(f.url.startsWith('https://')));
  assert.strictEqual(new Set(a.FLAGSHIPS.map(f=>f.url)).size,3);});
t('page flagship section links all three live sites',()=>a.FLAGSHIPS.forEach(f=>{
  assert.ok(html.includes('href="'+f.url+'"'),f.name);
  assert.ok(html.includes(f.name),f.name);}));
t('readme links all three live sites',()=>a.FLAGSHIPS.forEach(f=>assert.ok(readme.includes(f.url),f.name)));
t('flagship links open safely in a new tab',()=>a.FLAGSHIPS.forEach(f=>
  assert.ok(html.includes('href="'+f.url+'" target="_blank" rel="noopener noreferrer"'),f.name)));
// Every external / new-tab anchor in the page (flagships + GitHub footer)
// must carry both rel tokens; none may be left with noopener alone.
t('all external links carry rel="noopener noreferrer"',()=>{
  const anchors=[...html.matchAll(/<a\b[^>]*>/gi)].map(m=>m[0]);
  const external=anchors.filter(tag=>/href="https?:\/\//i.test(tag)||/target="_blank"/i.test(tag));
  assert.strictEqual(external.length,4); // 3 flagships + GitHub footer
  external.forEach(tag=>{
    const rel=(tag.match(/rel="([^"]*)"/i)||[])[1]||'';
    assert.ok(rel.split(/\s+/).includes('noopener'),tag);
    assert.ok(rel.split(/\s+/).includes('noreferrer'),tag);});});
t('app.js has no unprotected target="_blank" links',()=>{
  const app=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
  [...app.matchAll(/<a\b[^>]*>/gi)].map(m=>m[0])
    .filter(tag=>/href="https?:\/\//i.test(tag)||/target="_blank"/i.test(tag))
    .forEach(tag=>assert.ok(/rel="[^"]*\bnoreferrer\b[^"]*"/i.test(tag),tag));
  // No bare target="_blank" string outside a protected anchor either.
  assert.ok(!/target="_blank"/.test(app.replace(/<a\b[^>]*rel="[^"]*\bnoreferrer\b[^"]*"[^>]*>/gi,'')));});

// Safety / housekeeping
t('escapeHtml escapes markup characters',()=>
  assert.strictEqual(a.escapeHtml('<b>"A" & \'B\'</b>'),'&lt;b&gt;&quot;A&quot; &amp; &#39;B&#39;&lt;/b&gt;'));
t('no tracking or analytics in page or app',()=>
  assert.ok(!/google-analytics|gtag\(|plausible|mixpanel|facebook\.net\/.*fbevents/i.test(html+fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8'))));

t('multi-word search matches words in any order',()=>{
  assert.deepStrictEqual(a.searchProjects(a.PROJECTS,'doctor rice','all').map(p=>p.name),['Rice AI Doctor']);
  assert.strictEqual(a.searchProjects(a.PROJECTS,'rice civic','all').length,0);});
t('flagship blurbs on page match app data',()=>a.FLAGSHIPS.forEach(f=>assert.ok(html.includes(f.blurb),f.name)));

// Tiny DOM stub: run the real browser branch of app.js and click the chips.
function fakeEl(id){return{id,value:'',textContent:'',_html:'',buttons:[],focused:false,
  set innerHTML(v){this._html=v;this.buttons=[...v.matchAll(/data-value="([^"]+)"/g)].map(m=>
    ({dataset:{value:m[1]},onclick:null,focus(){this.focused=true;}}));},
  get innerHTML(){return this._html;},
  querySelectorAll(){return this.buttons;},
  querySelector(sel){const v=sel.match(/data-value="([^"]+)"/)[1];return this.buttons.find(b=>b.dataset.value===v);},
  focus(){this.focused=true;}};}
const els={};['q','catChips','diffChips','count','list','resetBtn'].forEach(id=>els[id]=fakeEl(id));
global.document={getElementById:id=>els[id]};
delete require.cache[require.resolve('../app.js')];require('../app.js');
const click=(el,value)=>els[el].buttons.find(b=>b.dataset.value===value).onclick();
t('DOM: chips render with counts, All pressed first',()=>{
  assert.ok(els.catChips.innerHTML.includes('All categories <span class="chip-count">29</span>'));
  assert.ok(els.catChips.innerHTML.includes('Agriculture <span class="chip-count">7</span>'));
  assert.ok(els.diffChips.innerHTML.includes('Hard <span class="chip-count">8</span>'));
  assert.ok(els.count.textContent.startsWith('29 of 29'));});
t('DOM: category chip filters list and keeps focus',()=>{
  click('catChips','civic');
  assert.ok(els.count.textContent.startsWith('6 of 29'));
  assert.ok(els.list.innerHTML.includes('AmarElaka AI'));
  assert.ok(!els.list.innerHTML.includes('Rice AI Doctor'));
  assert.ok(els.catChips.buttons.find(b=>b.dataset.value==='civic').focused);
  assert.ok(els.catChips.innerHTML.includes('data-value="civic" aria-pressed="true"'));
  assert.ok(els.catChips.innerHTML.includes('data-value="all" aria-pressed="false"'));});
t('DOM: difficulty chip combines with category',()=>{
  click('diffChips','Easy');
  assert.ok(els.count.textContent.startsWith('3 of 29')); // civic + Easy
  assert.ok(els.list.innerHTML.includes('Jhuli'));});
t('DOM: reset restores all 29 and focuses search',()=>{
  els.q.value='rice';els.resetBtn.onclick();
  assert.strictEqual(els.q.value,'');
  assert.ok(els.count.textContent.startsWith('29 of 29'));
  assert.ok(els.q.focused);});
delete global.document;

t('readme catalogue table matches app data row for row',()=>{
  const rows=readme.split('\n').filter(l=>l.startsWith('| ')).slice(1)
    .map(l=>l.split('|').slice(1,-1).map(c=>c.trim()));
  assert.strictEqual(rows.length,29);
  rows.forEach((r,i)=>{const p=a.PROJECTS[i];
    assert.deepStrictEqual(r,[p.name,p.cat,p.summary,p.plan,p.difficulty,p.flagship],p.name);});});
t('manifest is valid with a short home-screen name',()=>{
  const m=JSON.parse(fs.readFileSync(path.join(__dirname,'..','manifest.webmanifest'),'utf8'));
  assert.strictEqual(m.name,'Hope Projects Atlas');
  assert.ok(m.short_name.length<=12,m.short_name);
  m.icons.forEach(i=>assert.ok(fs.existsSync(path.join(__dirname,'..',i.src)),i.src));});
t('service worker precaches only files that exist',()=>{
  const sw=fs.readFileSync(path.join(__dirname,'..','sw.js'),'utf8');
  const files=sw.match(/FILES=\[([^\]]+)\]/)[1].match(/'([^']+)'/g).map(x=>x.slice(1,-1));
  files.filter(f=>f!=='.').forEach(f=>assert.ok(fs.existsSync(path.join(__dirname,'..',f)),f));
  assert.ok(sw.includes('r.ok'));});
t('footer credits author with GitHub link',()=>
  assert.ok(html.includes('href="https://github.com/AbuSufian777" target="_blank" rel="noopener noreferrer"')));
console.log(n+' tests passed');
