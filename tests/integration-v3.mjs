// Auditoría independiente del artefacto completo: DOM, renderer real y WebAudio real.
// AFORO_WEB_ROOT permite probar el ZIP extraído; AFORO_URL permite probar producción.
import {chromium} from 'playwright-core';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = fileURLToPath(new URL('../', import.meta.url));
const mode = process.env.AFORO_URL ? 'production' : process.env.AFORO_WEB_ROOT ? 'extracted' : 'offline';
const artifact = process.env.AFORO_URL || pathToFileURL(path.join(process.env.AFORO_WEB_ROOT || root, 'index.html')).href;
const shots = path.join(root, 'tests/screenshots/v3/integration-' + mode);
await mkdir(shots, {recursive: true});
const scratch = path.join(process.env.LOCALAPPDATA, 'hermes/cache/scratch/aforo9-integration');
await mkdir(scratch, {recursive: true}); process.env.TEMP = scratch; process.env.TMP = scratch;
const report = {mode, checks: [], errors: [], requests: [], captures: [], geometry: []};
const check = (name, ok, detail) => { assert.ok(ok, name + (detail ? ' ' + JSON.stringify(detail) : '')); report.checks.push(name); };
const browser = await chromium.launch({executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true, args: ['--enable-unsafe-swiftshader']});
try {
  const ctx = await browser.newContext({viewport: {width: 1920, height: 1080}});
  if (mode !== 'production') await ctx.setOffline(true);
  await ctx.addInitScript(() => {
    // Observador ajeno a window.aforo9: el renderer de Three y las llamadas efectivas a WebAudio.
    window.__THREE_DEVTOOLS__ = new EventTarget();
    window.__THREE_DEVTOOLS__.addEventListener('observe', ({detail}) => { if (detail.isWebGLRenderer) window.realRenderer = detail; });
    window.audioProbe = {contexts: 0, created: 0, started: 0, stopped: 0, ended: 0};
    const AC = window.AudioContext;
    window.AudioContext = class extends AC {
      constructor(...args) { super(...args); audioProbe.contexts++; }
      createOscillator() {
        const o = super.createOscillator(); audioProbe.created++;
        const start = o.start.bind(o), stop = o.stop.bind(o);
        o.start = (...a) => { audioProbe.started++; return start(...a); };
        o.stop = (...a) => { audioProbe.stopped++; return stop(...a); };
        o.addEventListener('ended', () => audioProbe.ended++);
        return o;
      }
    };
  });
  const p = await ctx.newPage();
  p.on('pageerror', e => report.errors.push(String(e)));
  p.on('console', m => { if (m.type() === 'error' || /Content Security Policy/.test(m.text())) report.errors.push(m.text()); });
  p.on('request', r => { if (/^https?:/.test(r.url())) report.requests.push(r.url()); });
  await p.goto(artifact); await p.waitForFunction(() => window.aforo9?.snapshot && window.realRenderer);
  const key = async (...ks) => { for (const k of ks) await p.keyboard.press(k); };
  const q = () => p.locator('#count').textContent();
  check('WebAudio: ningún contexto ni oscilador antes de activar sonido', await p.evaluate(() => audioProbe.contexts === 0 && audioProbe.created === 0));
  await key('4', 'r', 'e');
  check('control integrado: solicitud en vacío resalta m9 (1001)', await p.locator('.dz-ctl tr.is-active').getAttribute('data-m') === '9');
  await p.click('[data-dtab=jk]');
  check('pestaña interna JK no cambia la vista principal', await p.locator('.tabs [aria-selected=true]').getAttribute('data-view') === 'design');
  check('JK integrado: Q=0 con UP muestra Q⁺=1', await p.locator('[data-jk-now]').textContent() === '0 → 1');
  await p.click('[data-dtab=kmap]'); await p.click('[data-map=ctl-UP]');
  check('Karnaugh integrado: celda activa m9', await p.locator('.km-cell.is-live').getAttribute('data-m') === '9');
  await p.click('[data-dtab=states]'); await key('c');
  check('estado integrado: 0→1 iluminado y display=1', await q() === '1' && await p.locator('[data-kind="up"][data-from="0"].is-last').evaluate(e => e.classList.contains('is-last')));
  await key('e', 's', 'c');
  check('estado integrado: conflicto como bucle en 1', await q() === '1' && await p.locator('[data-st-last]').getAttribute('data-kind') === 'conf');
  await key('r', 's', 'c');
  check('estado integrado: rechazo en 0', await q() === '0' && await p.locator('[data-st-last]').getAttribute('data-kind') === 'rech');
  // Audio: mide llamadas reales, no el contador que publica la propia aplicación.
  await key('1', 'u', 'r', 'e', 'c', 's', 'c', 's', 'c');
  // Espera la finalización efectiva del reloj de audio, no un plazo del reloj de la página.
  await p.waitForFunction(() => audioProbe.started > 0 && audioProbe.ended === audioProbe.started, {}, {timeout: 15000});
  const au = await p.evaluate(() => ({...audioProbe})); report.audio = au;
  check('WebAudio real: osciladores programados, terminados y un único contexto', au.contexts === 1 && au.started >= 10 && au.started === au.stopped && au.started === au.ended, au);
  await key('u'); const n = await p.evaluate(() => audioProbe.started); await key('e', 'c');
  check('WebAudio real: desactivado no crea nuevos osciladores', n === await p.evaluate(() => audioProbe.started));
  // Sombras y DPR: lee directamente el WebGLRenderer observado.
  await p.evaluate(() => document.getElementById('grp-scene').open = true);
  for (const [quality, enabled, mapSize] of [['baja', false, 512], ['media', true, 1024], ['alta', true, 2048]]) {
    await p.click(`.panel [data-quality=${quality}]`); await p.waitForTimeout(250);
    const gl = await p.evaluate(() => ({shadows: realRenderer.shadowMap.enabled, ratio: realRenderer.getPixelRatio(), w: realRenderer.domElement.width, css: realRenderer.domElement.clientWidth}));
    check(`renderer real: calidad ${quality}`, gl.shadows === enabled && Math.abs(gl.w - gl.css * gl.ratio) <= 2, gl);
  }
  await p.click('.panel [data-quality=auto]');
  // Matriz responsive: las cinco vistas y los modos a las anchuras requeridas.
  for (const [w, h] of [[1920,1080], [1366,768], [1024,768], [768,1024], [390,844]]) {
    await p.setViewportSize({width: w, height: h}); await p.waitForTimeout(150);
    for (const presenter of [false, true]) {
      if (await p.evaluate(() => document.documentElement.classList.contains('presenter')) !== presenter) await key('m');
      for (const v of ['1','2','3','4','5']) {
        await key(v); await p.waitForTimeout(80);
        const g = await p.evaluate(() => {
          const d = document.documentElement;
          return {cw: d.clientWidth, sw: d.scrollWidth, ch: d.clientHeight, sh: d.scrollHeight,
            tabs: [...document.querySelectorAll('.tabs [role=tab]')].every(t => { const r = t.getBoundingClientRect(); return r.left >= 0 && r.right <= d.clientWidth + 1; })};
        });
        report.geometry.push({w,h,presenter,v,...g});
        check(`sin desborde ${w}×${h}, presentador=${presenter}, vista=${v}`, g.sw <= g.cw && g.tabs && (w < 1024 || g.sh <= g.ch), g);
      }
    }
  }
  // Capturas del diseño integrado en el shell final (no de una página aislada).
  await key('4', 'r');
  for (const [w,h] of [[1920,1080],[1366,768]]) {
    await p.setViewportSize({width:w,height:h});
    for (const [label, pres, contrast] of [['normal',false,false], ['proyector',true,true]]) {
      for (const [cls,k,on] of [['presenter','m',pres],['contrast','k',contrast]]) if (await p.evaluate(c => document.documentElement.classList.contains(c),cls) !== on) await key(k);
      for (const tab of ['control','jk','kmap','states']) {
        await p.click(`[data-dtab=${tab}]`);
        if (tab === 'kmap') await p.click('[data-map=dn-J1]');
        await key('r','e'); if (tab === 'states') await key('c');
        await p.waitForTimeout(120);
        if (pres) {
          const g = await p.evaluate(() => {
            const b = document.getElementById('event-banner').getBoundingClientRect(), pill = document.getElementById('panel-pill').getBoundingClientRect();
            const t = document.getElementById('event-text');
            return {separate: b.right <= pill.left || b.bottom <= pill.top || b.top >= pill.bottom,
              textFits: t.scrollWidth <= t.clientWidth + 1, banner: {right:b.right,height:b.height}, pill:{left:pill.left}};
          });
          check(`aviso completo sin solape con pastilla ${tab} ${w}`, g.separate && g.textFits,g);
        }
        const file = path.join(shots,`${label}-${tab}-${w}x${h}.png`);
        await p.screenshot({path:file}); report.captures.push(path.relative(root,file).replaceAll('\\','/'));
      }
    }
  }
  check('sin excepciones ni errores CSP/consola', report.errors.length === 0, report.errors);
  if (mode !== 'production') check('sin peticiones HTTP (artefacto offline)', report.requests.length === 0, report.requests);
  report.passed = true;
} catch(e) { report.passed = false; report.failure = e.stack; throw e; }
finally {
  await browser.close();
  await writeFile(path.join(root,`tests/results/integration-v3-${mode}.json`), JSON.stringify(report,null,2));
  console.log(JSON.stringify({passed:report.passed,checks:report.checks.length,errors:report.errors.length,captures:report.captures.length,failure:report.failure}));
}
