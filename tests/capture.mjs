// Capturas de evidencia visual v2 (Edge headless + SwiftShader, file:// sin red).
// Uso: node tests/capture.mjs  → tests/screenshots/v2/<vista>-<ancho>x<alto>.png
import {chromium} from 'playwright-core';
import {pathToFileURL, fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(root, 'tests/screenshots/v2'); await fs.mkdir(out, {recursive: true});
const scratch = path.join(process.env.TMPDIR || root, 'aforo9-capture'); await fs.mkdir(scratch, {recursive: true});
process.env.TEMP = scratch; process.env.TMP = scratch;
const sizes = (process.env.SIZES || '1920x1080,1366x768,390x844').split(',').map(s => s.split('x').map(Number));
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const browser = await chromium.launch({executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true, args: ['--enable-unsafe-swiftshader']});
const report = {files: [], errors: [], network: []};
const url = pathToFileURL(path.join(root, 'index.html')).href;

async function open(w, h) {
  const context = await browser.newContext({viewport: {width: w, height: h}, deviceScaleFactor: 1, isMobile: w < 600, hasTouch: w < 600});
  await context.setOffline(true);
  const page = await context.newPage();
  page.on('pageerror', e => report.errors.push(`${w}: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error') report.errors.push(`${w} console: ${m.text()}`); });
  page.on('request', r => { if (/^https?:/.test(r.url())) report.network.push(r.url()); });
  await page.goto(url);
  await page.waitForFunction(() => window.aforo9?.snapshot().scene?.frames > 3, {}, {timeout: 30000});
  return {context, page};
}
const snap = page => page.evaluate(() => window.aforo9.snapshot());
const settle = page => page.waitForFunction(() => aforo9.snapshot().scene.movingCars === 0, {}, {timeout: 15000});
async function fill(page, n) { for (let i = 0; i < n; i++) { await page.keyboard.press('e'); await page.keyboard.press('c'); } await settle(page); }
async function shot(page, name, w, h, full = false) {
  const file = path.join(out, `${name}-${w}x${h}.png`);
  await page.waitForTimeout(250);
  await page.screenshot({path: file, fullPage: full});
  report.files.push(path.relative(root, file).replaceAll('\\', '/'));
}

const scenes = {
  async '3d-dia'(page) { await fill(page, 6); await page.waitForTimeout(400); },
  async '3d-noche-movimiento'(page) {
    await fill(page, 4); await page.click('#night'); await page.waitForTimeout(1300);
    await page.keyboard.press('e'); await page.keyboard.press('c'); await page.waitForTimeout(1100);
  },
  async 'camara-cinematografica'(page) {
    await fill(page, 2); await page.check('#cinematic');
    await page.keyboard.press('e'); await page.keyboard.press('c');
    await page.waitForFunction(() => aforo9.snapshot().scene.following, {}, {timeout: 5000});
    await page.waitForTimeout(1500);
  },
  async 'demo-subtitulo'(page) {
    await page.click('#btn-demo'); await page.waitForTimeout(300);
    await page.keyboard.press('n'); await page.waitForFunction(() => aforo9.snapshot().demo.index === 1 && !aforo9.snapshot().demo.running);
    await page.keyboard.press(' '); await page.waitForTimeout(300);
  },
  async 'cronograma'(page) {
    await page.keyboard.press('3');
    for (const k of ['e', 'c', 'e', 'c', 's', 'c', 'e', 's', 'c', 'r', 's', 'c', 'e', 'c', 'e', 'c']) await page.keyboard.press(k);
    await page.waitForTimeout(400);
    const box = await page.locator('#chrono').boundingBox();
    await page.mouse.move(box.x + box.width * 0.55, box.y + box.height * 0.5);
  },
  async 'circuito'(page) { await page.keyboard.press('2'); await page.waitForTimeout(300); },
  async 'panel-plegado'(page) { await fill(page, 3); await page.keyboard.press('p'); await page.waitForTimeout(700); },
  async 'tooltip-3d'(page) {
    const box = await page.locator('#scene canvas').boundingBox();
    // Busca un punto de la maqueta con ayuda contextual (bloque o tótem) barriendo la franja inferior.
    for (let y = 0.62; y < 0.95; y += 0.04) for (let x = 0.08; x < 0.6; x += 0.04) {
      await page.mouse.move(box.x + box.width * x, box.y + box.height * y); await page.waitForTimeout(40);
      const t = await page.evaluate(() => !document.getElementById('tooltip').hidden && document.getElementById('tooltip').textContent);
      if (t && /captura|control|contador/i.test(t)) return;
    }
  },
  async 'ayuda'(page) { await page.keyboard.press('?'); await page.waitForTimeout(200); },
};

try {
  for (const [w, h] of sizes) {
    for (const [name, fn] of Object.entries(scenes)) {
      if (only && !only.includes(name)) continue;
      if (w < 600 && ['tooltip-3d', 'camara-cinematografica'].includes(name)) continue;
      const {context, page} = await open(w, h);
      await fn(page);
      await shot(page, name, w, h, w < 600);
      await context.close();
    }
  }
} finally {
  await fs.writeFile(path.join(root, 'tests/results/capture-v2.json'), JSON.stringify(report, null, 2));
  await browser.close();
  console.log(JSON.stringify(report, null, 2));
}
