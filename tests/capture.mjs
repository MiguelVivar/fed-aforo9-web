// Capturas de evidencia visual v3 (Edge headless, file:// sin red).
// Uso: node tests/capture.mjs  → tests/screenshots/v3/<escena>-<ancho>x<alto>.png
//      SIZES=1920x1080 ONLY=dividida,ayuda node tests/capture.mjs
import {chromium} from 'playwright-core';
import {pathToFileURL, fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(root, 'tests/screenshots/v3'); await fs.mkdir(out, {recursive: true});
const scratch = path.join(process.env.TMPDIR || root, 'aforo9-capture'); await fs.mkdir(scratch, {recursive: true});
process.env.TEMP = scratch; process.env.TMP = scratch;
const sizes = (process.env.SIZES || '1920x1080,1366x768').split(',').map(s => s.split('x').map(Number));
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const browser = await chromium.launch({executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true, args: ['--enable-unsafe-swiftshader']});
const report = {files: [], errors: [], network: []};
const url = pathToFileURL(path.join(root, 'index.html')).href;

async function open(w, h, prefs = {}) {
  const context = await browser.newContext({viewport: {width: w, height: h}, deviceScaleFactor: 1, isMobile: w < 600, hasTouch: w < 600});
  await context.setOffline(true);
  // Preferencias guardadas (como las dejaría el usuario): calidad Alta para capturas comparables.
  await context.addInitScript(p => { for (const [k, v] of Object.entries(p)) localStorage.setItem(k, v); }, {'aforo9.quality': 'alta', ...prefs});
  const page = await context.newPage();
  page.on('pageerror', e => report.errors.push(`${w}: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error') report.errors.push(`${w} console: ${m.text()}`); });
  page.on('request', r => { if (/^https?:/.test(r.url())) report.network.push(r.url()); });
  await page.goto(url);
  await page.waitForFunction(() => window.aforo9?.snapshot().scene?.frames > 3, {}, {timeout: 30000});
  return {context, page};
}
const settle = page => page.waitForFunction(() => aforo9.snapshot().scene.movingCars === 0, {}, {timeout: 15000});
async function fill(page, n) { for (let i = 0; i < n; i++) { await page.keyboard.press('e'); await page.keyboard.press('c'); } await settle(page); }
const scenarioStep = (page, n) => page.waitForFunction(n => aforo9.snapshot().scenario.steps >= n, n, {timeout: 20000});

const PRES = {'aforo9.presenter': '1'}, CONTRAST = {'aforo9.contrast': '1'};
const scenes = {
  'dividida': {async run(page) { await page.keyboard.press('5'); await page.waitForTimeout(500); await fill(page, 3); await page.keyboard.press('e'); await page.waitForTimeout(600); }},
  'dividida-panel': {async run(page) { await page.keyboard.press('5'); await page.keyboard.press('p'); await page.waitForTimeout(500); await fill(page, 2); await page.keyboard.press('s'); await page.keyboard.press('c'); await page.waitForTimeout(900); }},
  'escenario-presentador': {prefs: PRES, async run(page) { await page.keyboard.press('Shift+Digit1'); await scenarioStep(page, 4); await page.waitForTimeout(450); }},
  'escenario-dividida': {prefs: PRES, async run(page) { await page.keyboard.press('5'); await page.waitForTimeout(400); await page.keyboard.press('Shift+Digit3'); await scenarioStep(page, 7); await page.waitForTimeout(300); }},
  'presentador': {prefs: PRES, async run(page) { await fill(page, 8); await page.keyboard.press('e'); await page.keyboard.press('c'); await settle(page); await page.keyboard.press('e'); await page.keyboard.press('c'); await page.waitForTimeout(400); }},
  'presentador-cronograma': {prefs: PRES, async run(page) { await page.keyboard.press('3'); for (const k of ['e', 'c', 'e', 'c', 's', 'c', 'e', 's', 'c']) await page.keyboard.press(k); await page.waitForTimeout(500); }},
  'contraste-3d': {prefs: CONTRAST, async run(page) { await fill(page, 4); await page.keyboard.press('e'); await page.keyboard.press('s'); await page.keyboard.press('c'); await page.waitForTimeout(400); }},
  'contraste-cronograma': {prefs: CONTRAST, async run(page) { await page.keyboard.press('3'); for (const k of ['e', 'c', 'e', 'c', 's', 'c', 'e', 's', 'c', 'r', 's', 'c', 'e', 'c']) await page.keyboard.press(k); await page.waitForTimeout(500); }},
  'contraste-presentador': {prefs: {...PRES, ...CONTRAST}, async run(page) { await page.keyboard.press('Shift+Digit4'); await page.waitForFunction(() => !aforo9.snapshot().scenario.active, {}, {timeout: 20000}); await page.waitForTimeout(300); }},
  'menu-escenarios': {async run(page) { await page.click('#btn-scen'); await page.waitForTimeout(250); }},
  'calidad-panel': {async run(page) {
    if (!(await page.evaluate(() => document.getElementById('grp-scene').open))) await page.click('#grp-scene > summary');
    await page.click('[data-quality=media]'); await page.waitForTimeout(500);
    await page.evaluate(() => document.getElementById('grp-scene').scrollIntoView({block: 'end', behavior: 'instant'}));
  }},
  'ayuda': {async run(page) { await page.keyboard.press('?'); await page.waitForTimeout(250); }},
  'diseno': {async run(page) { await page.keyboard.press('4'); await page.waitForTimeout(500); }},
  'demo-3-entran': {async run(page) {
    await page.click('#btn-demo'); await page.waitForTimeout(200);
    const i = await page.evaluate(() => aforo9.demoSteps().findIndex(s => s.title === '3 entran y 1 sale'));
    for (let k = 0; k < i; k++) await page.keyboard.press('n');
    await page.waitForFunction(i => aforo9.snapshot().demo.index === i && !aforo9.snapshot().demo.running, i, {timeout: 20000});
    await page.keyboard.press(' '); await page.waitForTimeout(300);
  }},
  '3d-dia': {async run(page) { await fill(page, 6); await page.waitForTimeout(400); }},
};

try {
  for (const [w, h] of sizes) {
    for (const [name, sc] of Object.entries(scenes)) {
      if (only && !only.includes(name)) continue;
      const {context, page} = await open(w, h, sc.prefs);
      await sc.run(page);
      const file = path.join(out, `${name}-${w}x${h}.png`);
      await page.waitForTimeout(200);
      await page.screenshot({path: file});
      report.files.push(path.relative(root, file).replaceAll('\\', '/'));
      await context.close();
    }
  }
} finally {
  await fs.writeFile(path.join(root, 'tests/results/capture-v3.json'), JSON.stringify(report, null, 2));
  await browser.close();
  console.log(JSON.stringify(report, null, 2));
}
