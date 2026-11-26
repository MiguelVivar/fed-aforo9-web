import {chromium} from 'playwright-core';
import {pathToFileURL,fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../',import.meta.url));
const screenshots=path.join(root,'tests/screenshots',process.env.AFORO_URL?'production':'offline');await fs.mkdir(screenshots,{recursive:true});
const scratch=path.join(process.env.TMPDIR||root,'aforo9-browser');await fs.mkdir(scratch,{recursive:true});
process.env.TEMP=scratch;process.env.TMP=scratch;
const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader']});
const report={artifact:process.env.AFORO_URL||pathToFileURL(path.join(root,'index.html')).href,browser:browser.version(),checks:[],viewports:[],errors:[],network:[]};
const check=(name,actual,expected)=>{assert.deepEqual(actual,expected,name);report.checks.push(name);};
try{
  const context=await browser.newContext({viewport:{width:1440,height:1000},acceptDownloads:true});
  if(!process.env.AFORO_URL)await context.setOffline(true);
  const page=await context.newPage();page.on('pageerror',e=>report.errors.push(e.message));
  page.on('request',r=>{if(/^https?:/.test(r.url()))report.network.push(r.url());});
  await page.goto(report.artifact);await page.waitForFunction(()=>window.aforo9?.snapshot().scene?.drawCalls>0);
  const snap=()=>page.evaluate(()=>window.aforo9.snapshot());
  check('initial empty state',(await snap()).q,0);
  await page.click('#entry');check('capture persists after released pulse',[(await snap()).q,(await snap()).LE],[0,1]);
  await page.click('#clock');check('clock consumes latch',[(await snap()).q,(await snap()).LE],[1,0]);
  await page.click('#both');await page.click('#clock');check('simultaneous conflict',[(await snap()).q,(await snap()).CONF],[1,1]);
  await page.click('#entry');check('conflict indicator retained before edge',(await snap()).CONF,1);
  await page.click('#reset');check('reset asynchronous',[(await snap()).q,(await snap()).LE,(await snap()).CONF],[0,0,0]);
  await page.click('#exit');await page.click('#clock');check('empty rejection',[(await snap()).q,(await snap()).RECH],[0,1]);
  for(let i=0;i<10;i++){await page.click('#entry');await page.click('#clock');}
  check('full saturation and rejection',[(await snap()).q,(await snap()).RECH],[9,1]);
  await page.waitForFunction(()=>window.aforo9.snapshot().scene.movingCars===0);
  check('nine real visible car groups',(await snap()).scene.visibleCars,9);
  await page.screenshot({path:path.join(screenshots,'full-1440.png'),fullPage:true});
  await page.locator('summary').click();await page.click('#rise');await page.click('#entry');check('capture gated during high clock',(await snap()).LE,0);
  await page.click('#fall');await page.click('#entry');await page.click('#hold-reset');check('held reset priority',[(await snap()).q,(await snap()).LE,(await snap()).RESET],[0,0,1]);
  await page.click('#entry');check('held reset gates capture',(await snap()).LE,0);await page.click('#hold-reset');
  for(let q=10;q<16;q++){await page.selectOption('#invalid',String(q));await page.click('#inject');check(`inject ${q} and INV`,[(await snap()).q,(await snap()).signals.INV],[q,1]);await page.click('#clock');check(`recover ${q}`,(await snap()).q,0);}
  await page.locator('summary').click();
  await page.selectOption('#mode','step');await page.click('#entry');check('guided capture',[(await snap()).q,(await snap()).LE],[0,1]);
  await page.click('#next');check('guided rising edge',[(await snap()).q,(await snap()).CLK],[1,1]);await page.click('#next');check('guided falling edge',(await snap()).CLK,0);
  await page.selectOption('#mode','manual');await page.focus('#entry');await page.keyboard.press('Enter');check('keyboard input',(await snap()).LE,1);await page.click('#clock');
  for(let i=0;i<3;i++){await page.click('#entry');await page.click('#clock');}
  await page.waitForFunction(()=>window.aforo9.snapshot().scene.movingCars===0);
  check('five occupied scene groups',(await snap()).scene.visibleCars,5);
  await page.click('#view-top');check('top view selected',await page.getAttribute('#view-top','aria-pressed'),'true');
  await page.screenshot({path:path.join(screenshots,'top-1440.png'),fullPage:true});await page.click('#view-iso');
  const downloadPromise=page.waitForEvent('download');await page.click('#download');const download=await downloadPromise;await download.saveAs(path.join(root,'tests/results/browser-trace.csv'));
  check('CSV exported',(await fs.readFile(path.join(root,'tests/results/browser-trace.csv'),'utf8')).includes('RECUPERACIÓN'),true);
  for(const width of [320,390,768,1024,1440]){
    await page.setViewportSize({width,height:1000});await page.evaluate(()=>window.scrollTo(0,0));await page.waitForTimeout(350);
    const geometry=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,broken:[...document.images].filter(i=>!i.complete||!i.naturalWidth).length,canvas:document.querySelector('canvas').getBoundingClientRect().toJSON(),unlabeled:[...document.querySelectorAll('button')].filter(b=>!b.textContent.trim()&&!b.getAttribute('aria-label')).length}));
    check(`no page overflow ${width}`,geometry.scroll<=geometry.client,true);check(`images loaded ${width}`,geometry.broken,0);check(`button labels ${width}`,geometry.unlabeled,0);
    await page.screenshot({path:path.join(screenshots,`viewport-${width}.png`),fullPage:true});report.viewports.push({width,...geometry});
  }
  check('webgl renderer',(await snap()).scene.webgl,true);check('nine modeled slots',(await snap()).scene.slots,9);check('no uncaught browser errors',report.errors,[]);
  if(!process.env.AFORO_URL)check('no HTTP requests offline',report.network,[]);
  report.finalScene=(await snap()).scene;
  const touch=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});if(!process.env.AFORO_URL)await touch.setOffline(true);
  const mobile=await touch.newPage();await mobile.goto(report.artifact);await mobile.waitForFunction(()=>window.aforo9?.snapshot().scene?.drawCalls>0);await mobile.tap('#entry');await mobile.tap('#clock');check('mobile touch entry + clock',await mobile.evaluate(()=>window.aforo9.snapshot().q),1);await touch.close();
  report.passed=true;
}catch(e){report.passed=false;report.failure=e.stack;throw e;}
finally{await fs.writeFile(path.join(root,process.env.AFORO_URL?'tests/results/browser-production.json':'tests/results/browser-offline.json'),JSON.stringify(report,null,2));await browser.close();console.log(JSON.stringify(report,null,2));}
