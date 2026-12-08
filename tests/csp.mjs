// Regresión CSP: sirve dist/ con las MISMAS cabeceras de vercel.json y recorre todas las vistas.
// file:// no aplica la CSP de producción; esta prueba sí (p. ej. atributos style en línea bloqueados).
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright-core';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const vercel = JSON.parse(await fs.readFile(path.join(root, 'vercel.json'), 'utf8'));
const headers = Object.fromEntries(vercel.headers[0].headers.map(h => [h.key, h.value]));
const types = {'.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain'};
const server = http.createServer(async (req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/$/, '/index.html');
  const file = path.join(dist, rel);
  if (!file.startsWith(dist)) { res.writeHead(403).end(); return; }
  try { const body = await fs.readFile(file); res.writeHead(200, {...headers, 'Content-Type': types[path.extname(file)] || 'application/octet-stream'}).end(body); }
  catch { res.writeHead(404, headers).end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({executablePath: process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true, args: ['--enable-unsafe-swiftshader']});
const errors = [];
try {
  const page = await browser.newPage({viewport: {width: 1920, height: 1080}});
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error' || /Content Security Policy/.test(m.text())) errors.push(m.text()); });
  await page.goto(url); await page.waitForFunction(() => window.aforo9?.snapshot);
  const engine = await page.evaluate(() => window.aforo9.snapshot().engine);
  await page.click('#entry'); await page.click('#clock');
  await page.keyboard.press('2'); await page.waitForTimeout(500);
  for (const p of ['["captura"]', '["contador_JK"]', '[]']) { await page.click(`.tree-item[data-path='${p}']`); await page.waitForTimeout(200); }
  await page.keyboard.press('3'); await page.waitForTimeout(300);
  await page.keyboard.press('1'); await page.click('#btn-demo'); await page.waitForTimeout(300); await page.click('#demo-next'); await page.click('#demo-exit');
  await page.keyboard.press('?'); await page.keyboard.press('Escape');
  const result = {url, engine, csp: headers['Content-Security-Policy'], errors, passed: errors.length === 0 && engine === 'circ'};
  await fs.writeFile(path.join(root, 'tests/results/csp.json'), JSON.stringify(result, null, 2));
  console.log(JSON.stringify({passed: result.passed, engine, errors: errors.length}));
  if (!result.passed) { console.error(errors.slice(0, 5)); process.exitCode = 1; }
} finally { await browser.close(); server.close(); }
