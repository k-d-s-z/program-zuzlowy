const {run,els}=require('./harness.js');const assert=require('assert');
const J=c=>JSON.parse(run(`JSON.stringify(${c})`));
run(`UI.toast=function(){};`);
// domyślnie Amber: brak data-theme, przyciski odzwierciedlają wybór
run(`globalThis.__attr={};document.documentElement.setAttribute=(k,v)=>{__attr[k]=v};document.documentElement.removeAttribute=k=>{delete __attr[k]};`);
run(`UI.applyTheme();renderSettings();`);
assert.equal(J(`__attr['data-theme']===undefined`),true);
assert.equal(els['themeAmber'].classList.contains('primary'),true);
assert.equal(els['themeGreen'].classList.contains('primary'),false);
// przełączenie na Deep Green: atrybut, zapis w meta, podświetlenie przycisku
run(`UI.setTheme('green');`);
assert.equal(J(`__attr['data-theme']`),'green');
assert.equal(J(`S.settings.theme`),'green');
assert.equal(J(`JSON.parse(store.get(DB.metaKey)).settings.theme`),'green');
assert.equal(els['themeGreen'].classList.contains('primary'),true);
// po „ponownym starcie” motyw wraca z zapisu
assert.equal(J(`DB.loadAll().settings.theme`),'green');
// nieznana wartość → Amber
run(`UI.setTheme('cokolwiek');`);
assert.equal(J(`S.settings.theme`),'amber');
assert.equal(J(`__attr['data-theme']===undefined`),true);
console.log('motyw ok');
