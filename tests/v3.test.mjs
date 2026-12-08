// Pruebas unitarias v3 (Node, sin navegador): avisos del presentador, política de calidad y escenarios.
// Los escenarios se ejecutan contra el modelo de ecuaciones (src/model.js) con la misma API que logic.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import {Model, bits} from '../src/model.js';
import {deriveEvent} from '../src/presenter.js';
import {isSoftwareRenderer, fpsDecision, createQuality, QUALITY} from '../src/quality.js';
import {SCENARIOS, createScenarios} from '../src/scenarios.js';

function fakeLogic() {
  const m = new Model();
  const snapshot = () => {
    const s = m.signals(), [Q3, Q2, Q1, Q0] = bits(m.q);
    return {q: m.q, Q3, Q2, Q1, Q0, LE: m.LE, LS: m.LS, LLENO: s.LLENO, VACIO: s.VACIO, CONFLICTO: m.CONF, RECHAZO: m.RECH, CLK: m.CLK, RESET: m.RESET};
  };
  const calls = [];
  return {m, calls, snapshot, pulse: (e, s) => { calls.push(`pulse${e}${s}`); m.pulse(e, s); }, cycle: () => { calls.push('cycle'); m.cycle(); }, reset: () => { calls.push('reset'); m.reset(); }};
}
const base = {q: 0, LE: 0, LS: 0, CLK: 0, RESET: 0, CONFLICTO: 0, RECHAZO: 0};

test('aviso: entrada, salida, rechazos, conflicto, solicitud y reset', () => {
  assert.equal(deriveEvent({...base, q: 2, LE: 1}, {...base, q: 3, CLK: 1}).text, 'Entró un auto → 3');
  assert.equal(deriveEvent({...base, q: 3, LS: 1}, {...base, q: 2, CLK: 1}).text, 'Salió un auto → 2');
  assert.equal(deriveEvent({...base, q: 9, LE: 1}, {...base, q: 9, CLK: 1, RECHAZO: 1}).text, 'RECHAZO: estacionamiento lleno');
  assert.equal(deriveEvent({...base, q: 0, LS: 1}, {...base, q: 0, CLK: 1, RECHAZO: 1}).text, 'RECHAZO: no hay autos');
  assert.equal(deriveEvent({...base, q: 5, LE: 1, LS: 1}, {...base, q: 5, CLK: 1, CONFLICTO: 1}).text, 'CONFLICTO: entrada y salida a la vez');
  assert.equal(deriveEvent(base, {...base, LE: 1}).text, 'Solicitud de entrada registrada (LE=1)');
  assert.equal(deriveEvent(base, {...base, LS: 1}).text, 'Solicitud de salida registrada (LS=1)');
  assert.equal(deriveEvent({...base, q: 4}, {...base, q: 0, RESET: 1}).text, 'RESET → 0');
  assert.equal(deriveEvent({...base, q: 4}, {...base, q: 4, CLK: 1}, {auto: true}), null, 'flanco vacío del reloj automático no tapa el aviso');
  assert.equal(deriveEvent({...base, CLK: 1}, {...base, CLK: 0}), null, 'flanco de bajada: sin evento');
});

test('calidad: detección de GPU de software y política de fps', () => {
  for (const name of ['ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)), SwiftShader driver)', 'llvmpipe (LLVM 15.0.7, 256 bits)', 'Microsoft Basic Render Driver'])
    assert.ok(isSoftwareRenderer(name), name);
  for (const name of ['ANGLE (Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11)', 'ANGLE (NVIDIA, NVIDIA GeForce RTX 3060)', ''])
    assert.ok(!isSoftwareRenderer(name), name);
  assert.equal(fpsDecision('alta', [58, 25]), 'alta', 'una ventana lenta no basta');
  assert.equal(fpsDecision('alta', [28, 25]), 'media', 'dos ventanas < 30 fps bajan un nivel');
  assert.equal(fpsDecision('media', [12, 10]), 'baja');
  assert.equal(fpsDecision('baja', [5, 5]), 'baja', 'Baja es el mínimo');
  assert.deepEqual([QUALITY.alta.shadowMapSize, QUALITY.media.shadowMapSize, QUALITY.baja.shadows], [2048, 1024, false]);
  assert.deepEqual([QUALITY.alta.maxPixelRatio, QUALITY.media.maxPixelRatio, QUALITY.baja.maxPixelRatio], [2, 1.5, 1]);
});

test('calidad: automática con GPU de software → Baja; manual se recuerda', () => {
  const store = new Map(), storage = {getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v)};
  const applied = [];
  const q = createQuality({apply: l => applied.push(l), gpu: {renderer: 'SwiftShader', software: true}, sample: () => ({frames: 0, active: true}), storage});
  assert.deepEqual([q.state().mode, q.state().effective, applied], ['auto', 'baja', ['baja']]);
  q.setMode('alta'); assert.deepEqual([q.state().effective, store.get('aforo9.quality')], ['alta', 'alta']);
  const q2 = createQuality({apply: () => {}, gpu: {renderer: 'x', software: true}, sample: () => ({frames: 0, active: true}), storage});
  assert.equal(q2.state().mode, 'alta', 'la elección persiste');
  q.dispose(); q2.dispose();
});

test('escenarios: cada uno termina en el estado esperado desde distintos puntos de partida', async () => {
  for (const sc of SCENARIOS) {
    for (const start of [0, 5, 9, 'LE pendiente']) {
      const logic = fakeLogic();
      if (typeof start === 'number') for (let i = 0; i < start; i++) { logic.m.pulse(1, 0); logic.m.cycle(); }
      else { logic.m.pulse(1, 0); }
      const runner = createScenarios({logic, speed: () => 0});
      const ok = await runner.run(sc.id);
      const s = logic.snapshot();
      assert.ok(ok, `${sc.id} desde ${start}: ${JSON.stringify(s)}`);
      for (const [k, v] of Object.entries(sc.expect)) assert.equal(s[k], v, `${sc.id} desde ${start}: ${k}`);
      assert.ok(logic.calls.every(c => /^(pulse|cycle|reset)/.test(c)), 'sólo pulse/cycle/reset');
    }
  }
});

test('escenarios: «3 entran y 1 sale» procesa un vehículo por flanco', async () => {
  const logic = fakeLogic(); const runner = createScenarios({logic, speed: () => 0});
  await runner.run('tres-uno');
  assert.deepEqual(logic.calls, ['reset', 'pulse10', 'cycle', 'pulse10', 'cycle', 'pulse10', 'cycle', 'pulse01', 'cycle']);
  assert.equal(logic.snapshot().q, 2);
});

test('escenarios: cancelar detiene en una pausa sin dejar pulsos a medias', async () => {
  const logic = fakeLogic(); const runner = createScenarios({logic, speed: () => 0.02});
  const p = runner.run('llenar');
  await new Promise(r => setTimeout(r, 60));
  assert.ok(runner.cancel('esc'));
  assert.equal(await p, false);
  const q = logic.snapshot().q, calls = logic.calls.length;
  await new Promise(r => setTimeout(r, 200));
  assert.ok(q < 9 && logic.snapshot().q === q && logic.calls.length === calls, 'nada sigue ejecutándose tras cancelar');
  assert.deepEqual([runner.state().active, runner.state().last.cancelled, runner.state().last.reason], [false, true, 'esc']);
  assert.equal(logic.snapshot().ENTRADA ?? 0, 0);
});
