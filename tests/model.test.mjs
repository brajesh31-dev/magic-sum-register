import assert from "node:assert/strict";
import test from "node:test";
import {initial,valid,inspect,edit,commit,undo,cell} from "../site/model.mjs";
test("independent all 9 factorial permutations and clue projections",()=>{
 const all=[];
 function visit(s,remaining){
  if(remaining.length){for(const c of remaining)visit(s+c,remaining.replace(c,""));return;}
  const n=[...s].map(Number);
  const sums=[n[0]+n[1]+n[2],n[3]+n[4]+n[5],n[6]+n[7]+n[8],
   n[0]+n[3]+n[6],n[1]+n[4]+n[7],n[2]+n[5]+n[8],n[0]+n[4]+n[8],n[2]+n[4]+n[6]];
  if(sums.every(x=>x===15))all.push(s);
 }
 visit("","123456789");assert.equal(all.length,8);
 const states=new Set();
 for(const w of all)for(let mask=0;mask<512;mask++){
  const s=[...w].map((c,i)=>mask&(1<<i)?c:"0").join("");states.add(s);
  for(let i=0;i<9;i++)for(const c of "0123456789")states.add(s.slice(0,i)+c+s.slice(i+1));
 }
 for(const s of states){
  const expected=all.filter(w=>[...s].every((c,i)=>c==="0"||w[i]===c));
  const r=inspect(s);
  assert.deepEqual(r.completions,expected);assert.equal(r.count,expected.length);
  assert.equal(r.witness,expected[0]??null);
  assert.equal(r.blanks,s.split("0").length-1);
  assert.deepEqual(r.duplicates,[..."123456789"].filter(c=>s.split(c).length>2));
 }
});
test("exact clues, sums and invalid",()=>{
 const r=inspect(initial);
 assert.deepEqual(r.completions,["816357492","834159672"]);
 assert.deepEqual(r.receipts[0],{sum:8,blanks:2});
 assert.deepEqual(r.receipts[6],{sum:13,blanks:1});
 assert.equal(inspect("000000000").count,8);
 assert.deepEqual(inspect("850050000").duplicates,["5"]);
 assert.equal(inspect("000040000").count,0);
 assert.equal(inspect("816357492").count,1);
 assert.equal(inspect("123456789").count,0);
 assert.deepEqual(cell(8),[130,130]);
 assert.equal(edit(initial,1,"1"),"810050000");
 for(const s of [null,undefined,123,"","12345678","1234567890","12345678X"]){
  assert.equal(valid(s),false);assert.equal(inspect(s),null);
 }
 assert.equal(edit(initial,9,"1"),null);assert.equal(edit(initial,0,"10"),null);
});
test("snapshot transactions",()=>{
 let applied=initial,history=[];
 ({applied,history}=commit(applied,"000000000",history));assert.equal(history.length,1);
 ({applied,history}=commit(applied,"000000000",history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.equal(applied,initial);
 for(let i=0;i<40;i++)({applied,history}=commit(applied,i%2?"000000000":"100000000",history));
 assert.equal(history.length,32);
});
