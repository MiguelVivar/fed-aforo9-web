import {chromium} from 'playwright-core';
import {pathToFileURL,fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../',import.meta.url));
const mode=process.env.AFORO_URL?'production':'offline';
const shots=path.join(root,'tests/screenshots',mode);await fs.mkdir(shots,{recursive:true});
const report={artifact:process.env.AFORO_URL||pathToFileURL(path.join(root,'index.html')).href,checks:[],traces:{},errors:[],network:[]};
const check=(name,condition)=>{assert.ok(condition,name);report.checks.push(name);};
const scratch=path.join(process.env.TMPDIR||root,'aforo9-motion');await fs.mkdir(scratch,{recursive:true});process.env.TEMP=scratch;process.env.TMP=scratch;
const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader']});
report.browser=browser.version();
try{
  const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'no-preference'});
  if(mode==='offline')await context.setOffline(true);
  // Observe actual Three.js objects, not the application's diagnostics. No setters.
  await context.addInitScript(()=>{
    window.__THREE_DEVTOOLS__=new EventTarget();
    window.renderedPath=[];
    window.__THREE_DEVTOOLS__.addEventListener('observe',({detail})=>{
      if(detail.isScene)window.observedScene=detail;
      if(detail.isWebGLRenderer){const render=detail.render;detail.render=function(...args){
        const result=render.apply(this,args);const c=window.readVehicles?.()[0];
        if(c&&window.renderedPath.length<1500)window.renderedPath.push({time:performance.now(),visible:c.visible,position:c.position,matrix:c.matrix.slice(12,15)});return result;
      };}
    });
    window.readVehicles=()=>window.observedScene.children.filter(o=>o.isGroup&&o.children.filter(c=>c.geometry?.type==='CylinderGeometry').length===8).map(o=>({id:o.uuid,visible:o.visible,position:o.position.toArray(),matrix:o.matrixWorld.toArray(),rotation:o.rotation.y,color:o.children[0].material.color.getHexString()}));
  });
  const page=await context.newPage();page.on('pageerror',e=>report.errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url()))report.network.push(r.url());});
  await page.goto(report.artifact);await page.waitForFunction(()=>window.aforo9?.snapshot().scene?.drawCalls>0);
  const read=()=>page.evaluate(()=>({q:aforo9.snapshot().q,stats:aforo9.snapshot().scene,cars:readVehicles()}));
  const edge=async(id)=>{await page.click('#'+id);await page.click('#clock');};
  const settle=async()=>{await page.waitForFunction(()=>aforo9.snapshot().scene.movingCars===0,{},{timeout:10000});await page.waitForTimeout(80);};
  const parked=(cars,q)=>cars.every((c,i)=>c.visible===(i<q)&&(i>=q||(Math.abs(c.position[0]-(-6.6+(i<5?i:i-5)*3.25))<1e-6&&Math.abs(c.position[2]-(i<5?-3.7:3.7))<1e-6)));
  const initial=await read();check('exactly nine existing physical vehicle objects',initial.cars.length===9);const ids=initial.cars.map(c=>c.id),colors=initial.cars.map(c=>c.color);
  await page.click('#entry');await page.waitForTimeout(200);check('capture alone does not move vehicles',JSON.stringify((await read()).cars)===JSON.stringify(initial.cars));
  await page.click('#clock');const entryStart=await read();await page.waitForTimeout(450);const entryMiddle=await read();
  report.traces.entry=[entryStart,entryMiddle];
  check('accepted entry changes real mesh coordinates over time',entryStart.cars[0].visible&&entryMiddle.cars[0].visible&&Math.hypot(entryStart.cars[0].position[0]-entryMiddle.cars[0].position[0],entryStart.cars[0].position[2]-entryMiddle.cars[0].position[2])>.05);
  check('count changes at edge before parking completes',entryStart.q===1&&!parked(entryStart.cars,1));
  check('entry begins outside and travels in lane',entryStart.cars[0].position[0]<-8.7&&entryStart.cars[0].position[2]===0);
  await page.screenshot({path:path.join(shots,'entry-moving.png')});
  await settle();const entryEnd=await read();report.traces.entry.push(entryEnd);check('entry finishes in assigned original parking space',parked(entryEnd.cars,1));
  report.traces.entryRendered=await page.evaluate(()=>renderedPath.splice(0));
  const lane=report.traces.entryRendered.filter(f=>f.visible&&f.position[2]===0);
  check('rendered entry crosses barrier through lane',lane.some(f=>f.matrix[0]<-8.7)&&lane.some(f=>f.matrix[0]>-8.7));
  check('rendered matrices match moving object coordinates',report.traces.entryRendered.every(f=>JSON.stringify(f.position)===JSON.stringify(f.matrix)));
  await edge('exit');const exitStart=await read();await page.waitForTimeout(300);const exitMiddle=await read();report.traces.exit=[exitStart,exitMiddle];
  check('exit moves instead of disappearing at clock',exitStart.q===0&&exitStart.cars[0].visible&&exitMiddle.cars[0].visible&&JSON.stringify(exitStart.cars[0].position)!==JSON.stringify(exitMiddle.cars[0].position));
  check('visibleCars reports actual objects, not target count',exitStart.stats.visibleCars===exitStart.cars.filter(c=>c.visible).length&&exitStart.stats.visibleCars>exitStart.q);
  await page.screenshot({path:path.join(shots,'exit-moving.png')});
  await settle();const exitEnd=await read();report.traces.exit.push(exitEnd);check('exit ends outside lot then hides',!exitEnd.cars[0].visible&&exitEnd.cars[0].position[0]<-12&&exitEnd.cars[0].position[2]===0);
  report.traces.exitRendered=await page.evaluate(()=>renderedPath.splice(0));
  const exitLane=report.traces.exitRendered.filter(f=>f.visible&&f.position[2]===0);
  check('rendered departure crosses barrier outward',exitLane.some(f=>f.matrix[0]>-8.7)&&exitLane.some(f=>f.matrix[0]<-8.7));
  const quiet=async(id,name)=>{const a=await read();await edge(id);await page.waitForTimeout(240);const b=await read();check(name,JSON.stringify(a.cars)===JSON.stringify(b.cars)&&b.stats.movingCars===0);};
  await quiet('exit','empty rejection cannot start vehicle motion');await quiet('both','conflict cannot start vehicle motion');
  await edge('entry');await page.waitForTimeout(150);await page.click('#reset');const reset=await read();await page.waitForTimeout(800);check('RESET cancels motion immediately and stale frames cannot restore cars',reset.q===0&&reset.stats.movingCars===0&&reset.cars.every(c=>!c.visible)&&JSON.stringify(reset.cars)===JSON.stringify((await read()).cars));
  await edge('entry');await settle();await edge('exit');await page.click('#reset');await page.waitForTimeout(500);const resetExit=await read();
  check('RESET at logical zero also cancels departing car',resetExit.q===0&&resetExit.stats.movingCars===0&&resetExit.cars.every(c=>!c.visible));
  // Fast UI events stay on the public surface; no model setters or fabricated frames.
  await page.evaluate(()=>{for(let i=0;i<9;i++){document.querySelector('#entry').click();document.querySelector('#clock').click();}});
  await settle();const full=await read();check('burst fills all nine original spaces',full.q===9&&parked(full.cars,9));await quiet('entry','full rejection cannot start vehicle motion');await quiet('both','full conflict cannot start vehicle motion');
  await page.evaluate(()=>{for(let i=0;i<30;i++){document.querySelector('#exit').click();document.querySelector('#clock').click();document.querySelector('#entry').click();document.querySelector('#clock').click();}for(let i=0;i<4;i++){document.querySelector('#exit').click();document.querySelector('#clock').click();}});
  const burst=await read();check('bursts never allocate extra car objects',burst.cars.length===9&&JSON.stringify(burst.cars.map(c=>c.id))===JSON.stringify(ids));
  await settle();const five=await read();check('opposing bursts converge without ghosts',five.q===5&&parked(five.cars,5)&&five.stats.visibleCars===5);check('original nine colors preserved',JSON.stringify(five.cars.map(c=>c.color))===JSON.stringify(colors));
  await edge('exit');await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>matchMedia('(prefers-reduced-motion: reduce)').matches&&aforo9.snapshot().scene.movingCars===0);const reduced=await read();report.traces.reduced=reduced;check('enabling reduced motion settles active trajectory',reduced.stats.movingCars===0&&parked(reduced.cars,4));
  await edge('entry');const reducedEntry=await read();await page.waitForTimeout(250);check('reduced motion keeps correct state without interpolation',reducedEntry.q===5&&parked(reducedEntry.cars,5)&&JSON.stringify(reducedEntry.cars)===JSON.stringify((await read()).cars));
  await page.emulateMedia({reducedMotion:'no-preference'});await edge('exit');await page.locator('summary').click();await page.click('#hold-reset');await page.waitForTimeout(300);const held=await read();check('held RESET cancels active departure',held.q===0&&held.stats.movingCars===0&&held.cars.every(c=>!c.visible));await page.click('#hold-reset');
  await edge('entry');await page.selectOption('#invalid','15');await page.click('#inject');await page.waitForTimeout(200);check('invalid-state injection cancels in-flight cars',(await read()).cars.every(c=>!c.visible));await page.click('#clock');await settle();check('invalid recovery produces no vehicle transition',(await read()).stats.movingCars===0&&(await read()).q===0);
  await edge('entry');await page.reload();await page.waitForFunction(()=>window.aforo9?.snapshot().scene?.drawCalls>0);await page.waitForTimeout(400);const reload=await read();check('reload cannot resurrect previous animation',reload.q===0&&reload.cars.every(c=>!c.visible));
  // Fresh document with reduced motion enabled before load.
  await page.emulateMedia({reducedMotion:'reduce'});await page.reload();await page.waitForFunction(()=>window.aforo9?.snapshot().scene?.drawCalls>0);await edge('entry');check('initial reduced-motion preference is honored',parked((await read()).cars,1)&&(await read()).stats.movingCars===0);
  check('zero uncaught errors',report.errors.length===0);if(mode==='offline')check('offline file artifact makes zero HTTP requests',report.network.length===0);
  report.passed=true;
}catch(e){report.passed=false;report.failure=e.stack;throw e;}
finally{await fs.writeFile(path.join(root,`tests/results/motion-${mode}.json`),JSON.stringify(report,null,2));await browser.close();console.log(JSON.stringify(report,null,2));}
