// Run with: node --test tests/event-previous-action.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../game.js'),'utf8');
const start=source.indexOf('function showEvent(){');
const end=source.indexOf('function chooseEvent(',start);
assert.ok(start>=0&&end>start,'showEvent source must exist');

for(const kind of ['power','meeting'])test(`Событие «${kind}» показывает последний ответ жильца`,()=>{
 const inserted=[];
 const sheet={querySelector:()=>({before:n=>inserted.push(n)}),querySelectorAll:()=>[]};
 const ctx={state:{pendingEvent:kind,closed:false,chapter:0,lastAction:{text:'Лев: «Я слышал шаги».'}},
  midnightEvents:[['⚡','Сбой','Темно','Успокоить','Осмотреть','','','','']],
  openModal:()=>{},heading:()=>'',actionButton:()=>'',chooseEvent:()=>{},
  document:{createElement:()=>({})},$:()=>sheet};
 vm.runInNewContext(source.slice(start,end)+'\nshowEvent();',ctx);
 assert.equal(inserted.length,1);
 assert.equal(inserted[0].textContent,'Перед событием · Лев: «Я слышал шаги».');
});
