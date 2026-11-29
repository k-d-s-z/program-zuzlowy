const {run}=require('./harness.js');const assert=require('assert');
const J=c=>JSON.parse(run(`JSON.stringify(${c})`));
run(`UI.toast=function(){};`);
// 1. naprawa kodowania jest jednorazowa: flaga settings.mojiFixed
assert.equal(J(`S.settings.mojiFixed`),true);
const bad='Å»'; // zepsute „Ż”
run(`globalThis.bad=${JSON.stringify(bad)};store.set(DB.metaKey,JSON.stringify({riders:[bad+'uk'],current:null,settings:{mojiFixed:true}}));`);
assert.equal(J(`DB.loadAll().riders[0]`),bad+'uk'); // flaga ustawiona → bez naprawy
run(`store.set(DB.metaKey,JSON.stringify({riders:[bad+'uk'],current:null,settings:{}}));`);
assert.equal(J(`DB.loadAll().riders[0]`),'Żuk'); // brak flagi → naprawa
// 4. mutate: rollback cofa bieżące zawody i dane wspólne, nie rusza innych zawodów
run(`S=DB.loadAll();const a=newComp(20),b=newComp(20);S.comps={};S.comps[a.id]=a;S.comps[b.id]=b;S.current=a.id;S.riders=['X'];globalThis.aid=a.id;globalThis.bid=b.id;`);
assert.equal(J(`mutate(()=>{S.riders.push('Y');S.comps[aid].name='zmiana';throw new Error('x');})`),false);
assert.deepEqual(J(`S.riders`),['X']);
assert.equal(J(`S.comps[aid].name===undefined`),true);
assert.equal(J(`!!S.comps[bid]`),true);
// niepowodzenie zapisu → rollback
run(`const _p=persist;persist=function(){return false;};`);
assert.equal(J(`mutate(()=>{S.riders.push('Z');})`),false);
assert.deepEqual(J(`S.riders`),['X']);
run(`persist=_p;`);
// tryb all=true: usunięcie innych zawodów jest cofane przy błędzie
assert.equal(J(`mutate(()=>{delete S.comps[bid];throw new Error('x');},true)`),false);
assert.equal(J(`!!S.comps[bid]`),true);
// 2. closeModal odświeża ekran tylko po zmianie danych
run(`globalThis.rr=0;const _r=renderRaces;renderRaces=function(){rr++;};$('races').classList.add('on');UI.openModal('x');UI.closeModal();`);
assert.equal(J(`rr`),0);
run(`mutate(()=>{S.riders.push('Q');});UI.openModal('x');UI.closeModal();`);
assert.equal(J(`rr`),1);
run(`renderRaces=_r;`);
// 5. renderPoints z pamięcią podręczną daje to samo co wersja bez niej
run(`const c=newComp(22);for(let n=1;n<=18;n++)c.mapping[n]='Z'+n+' N'+n;c.heats.forEach(h=>{if(h.n<=20)h.confirmed=true;});S.comps[c.id]=c;S.current=c.id;`);
const direct=J(`placeGroups(cur())`);
const cached=J(`(()=>{const m=new Map();const hr=h=>{let r=m.get(h);if(!r){r=heatResults(h);m.set(h,r);}return r;};return placeGroups(cur(),{hr,st:standings(cur(),undefined,hr)});})()`);
assert.deepEqual(cached,direct);
console.log('optymalizacje ok');
