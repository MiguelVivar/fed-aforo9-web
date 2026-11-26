import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Model} from '../src/model.js';
const reference=JSON.parse(fs.readFileSync(new URL('./reference.json',import.meta.url),'utf8'));
for(const row of reference.vectors) test(`Python q=${row.q} LE=${row.LE} LS=${row.LS}`,()=>{
  const m=new Model(row.q); m.pulse(row.LE,row.LS);
  assert.deepEqual(m.signals().jk,row.jk);
  assert.equal(m.signals().segments,row.segments);
  m.pins({CLK:1});
  assert.equal(m.q,row.next.q); assert.equal(m.CONF,row.next.CONF); assert.equal(m.RECH,row.next.RECH);
  assert.equal(m.LE,0); assert.equal(m.LS,0);
});
for(const c of reference.cases) test(`Academic case ${c.id}`,()=>{
  const m=new Model(c.initial);
  for(const a of c.actions){
    if(a==='reset')m.reset();
    else if(a==='clk')m.cycle();
    else if(a==='E_alto'){m.pins({CLK:1});m.pulse(1,0);m.pins({CLK:0});}
    else m.pulse(Number(a.includes('E')),Number(a.includes('S')));
  }
  for(const k of ['q','LE','LS','CONF','RECH'])assert.equal(m[k],c.expected[k]);
});
test('pulse retained after release, captured only while low',()=>{
  const m=new Model();m.pulse(1,0);assert.equal(m.E,0);assert.equal(m.LE,1);assert.equal(m.q,0);
  m.pins({CLK:1});assert.equal(m.q,1);m.pulse(1,1);assert.equal(m.LE,0);assert.equal(m.LS,0);
  m.pins({CLK:0});m.cycle();assert.equal(m.q,1);
});
test('asynchronous reset and reset capture gate',()=>{
  for(const clk of [0,1]){const m=new Model(7);m.pulse(1,1);m.pins({CLK:clk,RESET:1});
    assert.equal(m.q,0);assert.equal(m.LE,0);assert.equal(m.LS,0);m.pulse(1,1);assert.equal(m.LE,0);
    m.pins({RESET:0});assert.equal(m.q,0);}
});
test('registered indicators last until next rising edge or reset',()=>{
  const m=new Model();m.pulse(1,1);m.cycle();assert.equal(m.CONF,1);
  m.pulse(0,1);assert.equal(m.CONF,1);m.cycle();assert.equal(m.RECH,1);assert.equal(m.CONF,0);
  m.cycle();assert.equal(m.RECH,0);
});
test('held input recaptures at falling edge: no debounce claim',()=>{
  const m=new Model();m.pins({E:1});m.pins({CLK:1});assert.equal(m.q,1);
  m.pins({CLK:0});assert.equal(m.LE,1);m.pins({CLK:1});assert.equal(m.q,2);
});
test('repeated high clock is not another edge',()=>{
  const m=new Model();m.pulse(1,0);m.pins({CLK:1});m.pins({CLK:1});assert.equal(m.q,1);
});
