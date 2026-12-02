'use strict';
/* Model tests for the separate Riti Collettivi UI (Seconda Stesura §4.13). */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'riti.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert(script,'Riti JavaScript missing');
new vm.Script(script,{filename:'riti.html'});
const catalog=JSON.parse(fs.readFileSync(path.join(root,'catalogo.json'),'utf8')).armoniche;
const by=Object.fromEntries(catalog.map(a=>[a.id,a]));
const elements=['Pyros','Idros','Lithos','Stratos','Energon','Morphe','Zoe','Thanatos'];
function extract(prefix,suffix){let a=script.indexOf(prefix),b=script.indexOf(suffix,a+prefix.length);assert(a>=0&&b>a);return script.slice(a,b).trim()}
const money=new Function('return '+extract('const money=','const N=').replace(/^const money=/,'').replace(/;$/,'')+';')();
const measure=new Function('elements','by','money','return ('+
 extract('function measure(','function verify()')+');')(elements,by,money);
const mk=(lines=[],patch={})=>({...{
  name:'Mago di prova',INT:60,DET:60,FAT:10,CAR:60,simValue:0,sacrifice:false,
  eru:Object.fromEntries(elements.map(e=>[e,15])),lines:lines.map(([code,qty=1])=>({code,qty}))
},...patch});
let checks=0,fail=0;const failures=[];
function check(name,run){checks++;try{run()}catch(e){fail++;failures.push(name+': '+e.message)}}
check('catalogue 103 entries',()=>assert.equal(catalog.length,103));
for(const [v,expected] of [[0,0],[299,0],[300,1],[599,1],[600,2],[1199,2],[1200,3],[2400,4],[3999,4],[4000,5],[20000,5]]){
 check('Simulacro '+v,()=>assert.equal(money(v),expected));
}
const basis=[['ENER AXON'],['PIRO TROS',2]];
check('Individual Naga/PM/Erudizione',()=>{
 const r=measure(mk(basis));assert.equal(r.naga,3);assert.equal(r.pm,3);
 assert.equal(r.used.Energon,1);assert.equal(r.used.Pyros,2);
 assert.equal(r.count,3);assert.deepEqual(r.errors,[]);
});
check('Simulacro reduces Naga and PM but not Erudizione',()=>{
 const r=measure(mk(basis,{simValue:300}));assert.equal(r.discount,1);
 assert.equal(r.naga,2);assert.equal(r.pm,2);assert.equal(r.used.Pyros,2);
});
check('Live sacrifice gives only max reduction of 5',()=>{
 const r=measure(mk(basis,{sacrifice:true,simValue:99999}));
 assert.equal(r.discount,5);assert.equal(r.naga,1);assert.equal(r.pm,1);
});
check('Raffinazione reduces PM only, occupies three Neutre',()=>{
 const r=measure(mk([...basis,['KAT',1]]));assert.equal(r.naga,3);
 assert.equal(r.pm,2);assert.equal(r.neutral,3);assert.equal(r.count,4);
});
check('Individual Naga cannot exceed natural FAT',()=>{
 const r=measure(mk(basis,{FAT:2}));
 assert(r.errors.some(e=>e.includes('Naga individuale')));
});
check('Insufficient elemental Erudizione detected',()=>{
 const m=mk(basis);m.eru.Pyros=1;
 assert(measure(m).errors.some(e=>e.includes('Erudizione insufficiente: Pyros')));
});
check('Insufficient neutral Erudizione detected',()=>{
 const m=mk([['KAT']]);m.eru=Object.fromEntries(elements.map(e=>[e,0]));
 assert(measure(m).errors.some(e=>e.includes('Erudizione neutra insufficiente')));
});
check('Character total Erudizione enforced',()=>{
 const m=mk(basis,{INT:2,DET:2});
 assert(measure(m).errors.some(e=>e.includes('oltre il totale')));
});
check('Rito disallows incompatible ordinary modes',()=>{
 const start=script.indexOf('allow=A.filter('),end=script.indexOf(';',start);
 assert(start>=0&&end>start,'missing filter');
 const allowed=new Function('A','return '+script.slice(start+'allow='.length,end))(catalog);
 for(const id of ['TAKI','SINTO','ETO','SKEDIA','KEFON','SIGE','KENT','OKET','TERO','MEN GIR','MEN AGON','MEN HEMA']){
  assert(!allowed.some(a=>a.id===id),'Prohibited harmonic available: '+id);
 }
});
check('Debolezza modulare: potenza unica e minimo tre livelli',()=>{
 const r=measure(mk([['THAS ASTEN',5]]));
 assert.equal(r.used.Thanatos,5);assert.equal(r.naga,5);assert.equal(r.pm,5);assert.equal(r.count,5);assert.deepEqual(r.errors,[]);
 assert(measure(mk([['THAS ASTEN',2]])).errors.some(e=>e.includes('almeno 3 livelli')));
});
console.log('LOX §4.13 regression: '+(checks-fail)+'/'+checks+' checks passed');
if(failures.length){failures.forEach(x=>console.error('FAIL '+x));process.exitCode=1;}
