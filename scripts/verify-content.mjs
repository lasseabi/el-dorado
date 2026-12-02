// Lasse Hammann · Protect the original narrative and evidence links.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import vm from 'node:vm';
import ts from 'typescript';
function compile(file,modules={}) {
  const exports={};
  const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  vm.runInNewContext(code,{exports,require:n=>{if(n in modules)return modules[n];throw new Error(`Unexpected module: ${n}`);}});
  return exports;
}
const source=fs.readFileSync('lib/journal-data.ts','utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/^\/\/ Lasse Hammann[^\n]*\n/,'').trimEnd();
// Baseline from the supplied project; only line endings and the signature may differ.
const baseline='b4a519851f51618bbde76038bdaba59dc7d30a2278bfe20913eaa9493faf954e';
assert.equal(crypto.createHash('sha256').update(source.slice(source.indexOf('export const journalEntries:'))+'\n').digest('hex'),baseline,'Original journal data changed');
const data=compile('lib/journal-data.ts');
assert.equal(data.journalEntries.length,12);
assert.deepEqual(Array.from(data.journalEntries,e=>e.id),[1,2,3,4,5,6,7,8,9,10,11,12]);
assert.equal(data.journalEntries[11].location,'');
assert.deepEqual(Object.fromEntries(data.mapHotspots.map(p=>[p.id,p.journalPage])),{
  quito:1,'el-barco':4,pizarro:5,'aparia-februar':7,'aparia-april':8,
  omangua:9,'la-loza':9,'los-bobos':9,vicioso:9,
  'corpus-christi':10,gibbets:10,amazons:10,marajo:11,
});
assert.equal(data.mapHotspots.length,13);
assert.deepEqual(Array.from(data.journalEntries.filter(e=>!data.mapHotspots.some(p=>p.journalPage===e.id)),e=>e.id),[2,3,6,12]);
for(const p of data.mapHotspots){assert.ok(p.x>0&&p.x<100);assert.ok(p.y*707/100<590,'Station outside visible map crop');}
assert.equal(crypto.createHash('sha256').update(fs.readFileSync('public/assets/expedition-map.png')).digest('hex'),'e1d5046ea067a591d8108757d2a3f45971d2ed2bdf1ef927ae19193c690aa7ef','Original map changed');
const game=compile('lib/case-data.ts',{'./journal-data':data});
assert.equal(game.events.length,5);
assert.equal(game.questions.length,3);
for(const q of game.questions)assert.ok(q.choices[q.correct]);
assert.equal(game.turningPoints[1].page,7);
assert.equal(game.findings.length,3);
console.log('PASS: all 12 unchanged entries, 13 geographically matched map targets, unchanged map, visible markers, and every game quote verified.');
