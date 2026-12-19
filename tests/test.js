
const assert=require('assert');const a=require('../app.js');let n=0;const t=(name,fn)=>{fn();n++;console.log('ok -',name);};
t('29 verified projects',()=>assert.strictEqual(a.PROJECTS.length,29));
t('showcase total recorded',()=>assert.strictEqual(a.TOTAL_SHOWCASE,44));
t('all fields present',()=>a.PROJECTS.forEach(p=>{assert.ok(p.name&&p.cat&&p.summary&&p.plan&&p.difficulty&&p.flagship);}));
t('no duplicate names',()=>assert.strictEqual(new Set(a.PROJECTS.map(p=>p.name)).size,a.PROJECTS.length));
t('search rice',()=>assert.ok(a.searchProjects(a.PROJECTS,'rice','all').some(p=>p.name==='Rice AI Doctor')));
t('filter civic',()=>assert.ok(a.searchProjects(a.PROJECTS,'','civic').every(p=>p.cat==='civic')));
t('categories cover seven groups',()=>assert.strictEqual(Object.keys(a.byCategory(a.PROJECTS)).length,7));
console.log(n+' tests passed');
