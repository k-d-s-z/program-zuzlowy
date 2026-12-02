const fs=require('fs'),path=require('path'),assert=require('assert');
const app=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
// literówki i sformułowania wycofane po przeglądzie napisów
for(const bad of [': łędna','Porzucić tworzenie','zostaną utracone','Czy przewidujesz rezerwę','Czy wjeżdża rezerwa','błędna bramka','Zdejmij ','Nieprawidłowa kopia: "'])
  assert.ok(!app.includes(bad),'app.js nadal zawiera: '+bad);
// komunikat o uszkodzonej kopii nie ujawnia szczegółów technicznych
assert.ok(app.includes('Plik kopii jest uszkodzony lub pochodzi z innej aplikacji'));
// spójne nazwy rodzajów zawodów w menu
assert.ok(html.includes('<span>Mecz ligowy</span>')&&html.includes('Zawody par'));
// legenda skrótów w ustawieniach i nowa nazwa aplikacji
assert.ok(html.includes('LEGENDA SKRÓTÓW')&&html.includes('<title>Speedway Program</title>'));
console.log('ok');
