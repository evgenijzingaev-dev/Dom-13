// Run with: node --test tests/portraits.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../game.js'),'utf8');
const palette=source.indexOf(' const palette={');
const start=source.lastIndexOf('function ',palette);
const end=source.indexOf('function caseArt(',palette);
assert.ok(palette>=0&&start>=0&&end>palette,'portrait source must exist');
const name=source.slice(start).match(/^function (\w+)/)[1];

for(const id of ['101','102','201','202','301','302'])test(`Портрет жильца ${id}: цвет не попадает в контуры`,()=>{
 const ctx={p:{id,name:'Тест'}};
 const svg=vm.runInNewContext(`${source.slice(start,end)}\n${name}(p)`,ctx);
 const contours=[...svg.matchAll(/ d="([^"]*)"/g)].map(m=>m[1]);
 assert.ok(contours.length>5);
 for(const d of contours)assert.match(d,/^[MLHVCSQTAZmlhvcsqtaz\d\s.,-]+$/);
 assert.ok(!svg.includes('"H"'),'цвет волос должен быть подставлен');
});
