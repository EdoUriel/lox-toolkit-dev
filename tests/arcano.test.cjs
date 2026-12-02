'use strict';
/*
 * LOX Laboratorio Arcano: regression suite, no runtime dependencies.
 * Authoritative source: "Lox Seconda Stesura", worksheet "4.1 Grimorio degli Antichi".
 * Fixture contains 80 rows (row index, name, Naga/PM, Eridu, Erudizione, time,
 * technique, harmonics) captured 2026-12-02 and gzip+base64 encoded to preserve
 * UTF-8 accents while keeping a small repository fixture.
 * To inspect: node tests/arcano.test.cjs --list
 * To run:     node tests/arcano.test.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const compressed = fs.readFileSync(path.join(__dirname, 'fixtures', '4.1-canonici.json.gz.b64'), 'utf8').trim();
const fixtures = JSON.parse(zlib.gunzipSync(Buffer.from(compressed, 'base64')).toString('utf8'));
const getBetween = (s, first, last) => {
  const start = s.indexOf(first);
  assert(start >= 0, 'Missing code marker: ' + first);
  const end = s.indexOf(last, start + first.length);
  assert(end > start, 'Missing code marker: ' + last);
  return s.slice(start + first.length, end);
};
const A = JSON.parse(getBetween(html, 'const A=', ';const by='));
const by = Object.fromEntries(A.map(a => [a.id, a]));
const E = [...new Set(A.map(a => a.elemento).filter(Boolean))];
const calculateSource = 'function compute(' + getBetween(html, 'function compute(', 'function setMode()');
// Uses ONLY the production compute implementation; no duplicate model of the calculation.
const compute = new Function('by', 'E', 'maxPM',
  'return (' + calculateSource.trim() + ');')(
  by, E, p => Number.isInteger(p.CAR) ? 2 * p.INT + p.DET + p.CAR + p.FAT : null
);
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9]+/g, ' ').trim();
const indexed = new Map(A.map(a => [norm(a.nome), a.id]));
const special = new Map([['durata ad incontro', 'MEN AGON'],
  ['durata al giorno', 'MEN HEMA'], ['durata per round', 'MEN GIR']]);
const lookup = name => special.get(norm(name)) || indexed.get(norm(name));
const fixed = {Zero:'TAKI', Concentrata:'SINTO', Preparata:'ETO'};
const p = {INT:60, DET:60, FAT:10, CAR:60, eru:Object.fromEntries(E.map(e=>[e,15]))};
function parseHarmonics(f) {
  const lines = [{code:fixed[f.f],qty:1},{code:lookup(f.t),qty:1}];
  assert(lines[0].code && lines[1].code, f.n + ': unknown time/technique');
  for(const entry of f.a.split(';')) {
    const m = entry.trim().match(/^(.*?)\s*×\s*(\d+)$/);
    const name = m ? m[1].trim() : entry.trim();
    const qty = m ? Number(m[2]) : 1;
    let code = lookup(name);
    if (!code && /^Debolezza al Fuoco:/i.test(name)) {
      // Manual §4.11.10: 1 degree (2 levels) + 3 application dice (3 levels) = 5.
      // Modular power is purchased at formulation; allocation is decided at casting.
      code = 'THAS ASTEN';
      lines.push({code,qty:5});
      continue;
    }
    assert(code, f.n + ': unknown harmonic ' + name);
    lines.push({code,qty});
  }
  if(!lines.some(v=>by[v.code]?.categoria==='Vettore')) lines.push({code:'AFE',qty:1});
  return lines;
}
function expectedInvestment(f) {
  const used={};
  for(const part of f.u.split(';')) {
    const m=part.trim().match(/^(.+?)\s+(\d+)$/);
    assert(m,'Invalid source investment '+part);
    used[m[1]]=Number(m[2]);
  }
  return used;
}
let total=0, failed=0, errors=[];
function check(name,run) {
  total++;
  try {run();} catch(err){failed++; errors.push(name+': '+err.message);}
}
check('catalogue 103 unique entries',()=>{
  assert.equal(A.length,103);
  assert.equal(new Set(A.map(a=>a.id)).size,103);
});
check('canonical worksheet includes 80 spells',()=>assert.equal(fixtures.length,80));
for(const f of fixtures) {
  check('4.1 row '+f.r+' '+f.n,()=>{
    const lines=parseHarmonics(f),result=compute(lines,p);
    const [naga,pm]=f.v.split('/').map(Number);
    assert.equal(result.naga,naga,'Naga');
    assert.equal(result.pm,pm??naga,'PM');
    assert.equal(result.eridu,f.e,'Eridu');
    const investment=expectedInvestment(f);
    for(const element of E) assert.equal(result.used[element],investment[element]||0,element+' Erudizione');
    assert.equal(result.neutral,investment.Neutra||0,'Neutra Erudizione');
    assert.deepEqual(result.errors,[],'unexpected validation errors');
  });
}
const ready = (...pairs) => pairs.map(([code,qty=1])=>({code,qty}));
const base=ready(['SINTO'],['KEFON'],['ENER AXON'],['PIRO TROS']);
check('Canalizzazione / Durata incompatibili',()=>{
  const r=compute([...base,...ready(['OKET'],['MEN GIR'])],p);
  assert(r.errors.some(s=>s.includes('Canalizzazione e Durata')));
});
check('Only one duration',()=>{
  const r=compute([...base,...ready(['MEN GIR'],['MEN HEMA'])],p);
  assert(r.errors.some(s=>s.includes('una sola modalità di Durata')));
});
check('Vettore a Tocco / Danno incompatibili',()=>{
  const r=compute(ready(['SINTO'],['KEFON'],['AFE'],['PIRO TROS']),p);
  assert(r.errors.some(s=>s.includes('Tocco incompatibile')));
});
check('Duplicate harmonics rejected',()=>{
  const r=compute([...base,...ready(['PIRO TROS'])],p);
  assert(r.errors.some(s=>s.includes('duplicate')));
});
check('Zero quantity rejected',()=>{
  const r=compute(ready(['SINTO'],['KEFON'],['ENER AXON'],['PIRO TROS',0]),p);
  assert(r.errors.some(s=>s.includes('Quantità non valida')));
});
check('Erudizione limits enforced',()=>{
  const q={...p,eru:Object.fromEntries(E.map(e=>[e,0]))};
  const r=compute(base,q);
  assert(r.errors.some(s=>s.includes('Erudizione')));
});
check('Naga cap enforced',()=>{
  const q={...p,FAT:2};
  const r=compute(ready(['SINTO'],['KEFON'],['ENER AXON',3],['PIRO TROS',5]),q);
  assert(r.errors.some(s=>s.includes('Naga superiore')));
});
check('Raffinazione PM minimum 1',()=>{
  const r=compute([...base,...ready(['KAT',4])],p);
  assert.equal(r.pm,1);
});
check('Rituale doubles investment and PM, retains Naga',()=>{
  const x=ready(['SKEDIA'],['KEFON'],['ENER AXON'],['PIRO TROS']);
  const r=compute(x,p,true);
  assert.equal(r.naga,2);
  assert.equal(r.pm,4);
  assert.equal(r.used.Energon,2);
  assert.equal(r.used.Pyros,2);
});
check('Canalizzazione: floor(2/3 PM), minimum 1',()=>{
  const r=compute([...base,...ready(['OKET'])],p);
  assert.equal(r.maintenance,Math.max(1,Math.floor(r.pm*2/3)));
});
check('Durata per Round: floor(1/3 PM), minimum 1',()=>{
  const r=compute([...base,...ready(['MEN GIR'])],p);
  assert.equal(r.maintenance,Math.max(1,Math.floor(r.pm/3)));
});
check('Durata ad Incontro: no PM maintenance',()=>{
  const r=compute([...base,...ready(['MEN AGON'])],p);
  assert.equal(r.maintenance,0);
});
check('Durata al Giorno: PM reserved',()=>{
  const r=compute([...base,...ready(['MEN HEMA'])],p);
  assert.equal(r.reserved,r.pm);
  assert.equal(r.daily,true);
});
check('Contingenza: PM reserved',()=>{
  const r=compute([...base,...ready(['TERO'])],p);
  assert.equal(r.reserved,r.pm);
  assert.equal(r.contingency,true);
});
check('Raffinazione changes PM but not Naga',()=>{
  const a=compute(base,p),b=compute([...base,...ready(['KAT'])],p);
  assert.equal(a.naga,b.naga);
  assert.equal(b.pm,Math.max(1,a.pm-1));
  assert.equal(b.neutral,a.neutral+3);
});
check('Focus and Preparata are cumulative',()=>{
  const r=compute(ready(['ETO'],['KENT'],['AFE'],['ZOE IAS',4]),p);
  assert.equal(r.naga,1);
  assert.equal(r.pm,1);
  assert.equal(r.used.Zoe,4);
});
check('Eridu excludes neutral harmonics',()=>{
  const r=compute([...base,...ready(['KAT'])],p);
  assert.equal(r.eridu,2);
});
check('Magia + Naga numerical summary',()=>{
  const r=compute(base,p);
  assert.equal(r.difficulty,p.INT+p.DET+r.naga);
});
check('Natural FAT never lifts individual Naga ceiling above 10',()=>{
  const q={...p,FAT:20};
  const r=compute(ready(['SINTO'],['KEFON'],['ENER AXON',4],['PIRO TROS',10]),q);
  assert(r.errors.some(s=>s.includes('Naga superiore')));
});
check('Excessive character Erudizione allocation rejected',()=>{
  const q={...p,INT:2,DET:2};
  const r=compute(base,q);
  assert(r.errors.some(s=>s.includes('oltre il totale')));
});
check('Rituale counts all harmonics and rounds up',()=>{
 for(let q=1;q<=7;q++){
  const r=compute(ready(['SKEDIA'],['KEFON'],['ENER AXON'],['PIRO TROS',q]),p,true);
  assert.equal(r.ritualUnits,3+q);
  assert.equal(r.ritualRounds,Math.ceil((3+q)/2));
 }
});
check('Rituale includes accessorie and vector quantities',()=>{
 const r=compute(ready(['SKEDIA'],['KEFON'],['ENER AXON',2],['PIRO TROS',2],['KAT']),p,true);
 assert.equal(r.ritualUnits,7);assert.equal(r.ritualRounds,4);
 assert.equal(r.naga,4);assert.equal(r.pm,7);
});
check('Ordinary formula has no ritual timer',()=>{
 const r=compute(base,p);assert.equal(r.ritualRounds,null);
});
check('Rituale rejects Contingenza and alternative technique',()=>{
 const r=compute(ready(['SKEDIA'],['KENT'],['ENER AXON'],['PIRO TROS'],['TERO']),p,true);
 assert(r.errors.some(e=>e.includes('Rituale:')));
});
check('Debolezza modular power is paid once, minimum three levels',()=>{
 const x=ready(['SINTO'],['KEFON'],['ENER AXON'],['THAS ASTEN',5]);
 const r=compute(x,p);assert.equal(r.used.Thanatos,5);assert.equal(r.naga,7);assert.equal(r.pm,7);assert.deepEqual(r.errors,[]);
 assert(r.notes.some(n=>n.includes('2 per grado')&&n.includes('1 per D10')));
 assert(compute(ready(['SINTO'],['KEFON'],['ENER AXON'],['THAS ASTEN',2]),p).errors.some(e=>e.includes('almeno 3 livelli')));
});
if(process.argv.includes('--list')) {
  for(const f of fixtures) process.stdout.write(f.r+' | '+f.n+' | '+f.v+' | '+f.a+'\n');
  process.exit(0);
}
console.log('LOX 4.1 regression: '+(total-failed)+'/'+total+' checks passed; '+fixtures.length+' canonical spells, '+A.length+' catalog entries');
if(errors.length){errors.forEach(e=>console.error('FAIL '+e));process.exitCode=1;}
