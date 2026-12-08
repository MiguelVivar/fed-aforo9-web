/**
 * Demo guiada. Opera SÓLO a través de las acciones públicas (las mismas que el usuario),
 * que a su vez usan src/logic.js: con el motor del .circ conectado, la demo ejecuta el .circ.
 */
export const DEMO_STEPS = [
  {title: 'Reinicio', text: 'RESET es asíncrono: el contador vuelve a 0000 sin esperar al reloj y se borran LE, LS, CONFLICTO y RECHAZO. El estacionamiento empieza vacío, por eso VACÍO = 1.',
    run: async a => { a.reset(); }, expect: {q: 0, VACIO: 1}},
  {title: 'Llega un auto', text: 'ENTRADA envía un pulso con CLK = 0. El latch SR del bloque captura lo memoriza: LE = 1 aunque el botón ya se soltó. El conteo sigue en 0: nada cambia hasta el flanco de reloj.',
    run: async a => { a.entry(); }, expect: {q: 0, LE: 1, UP: 1}},
  {title: 'Flanco de reloj', text: 'CLK sube de 0 a 1. Como LE = 1, el control activa UP y los flip-flops JK pasan de 0000 a 0001: el display muestra 1. El mismo flanco consume la solicitud (LE vuelve a 0).',
    run: async a => { a.clock(); }, expect: {q: 1, LE: 0}},
  {title: 'Otra entrada', text: 'Nueva solicitud y nuevo flanco: 0001 → 0010. Cada solicitud aceptada suma exactamente uno por flanco. Estos botones generan pulsos; mantener una entrada física activa durante varios ciclos podría volver a capturarla.',
    run: async (a, w) => { a.entry(); await w(1300); a.clock(); }, expect: {q: 2}},
  {title: 'Sale un auto', text: 'SALIDA captura LS = 1. En el flanco el control activa DN y el contador baja de 2 a 1.',
    run: async (a, w) => { a.exit(); await w(1300); a.clock(); }, expect: {q: 1}},
  {title: 'Entrada y salida a la vez', text: 'LE = LS = 1 en el mismo flanco: el control no activa UP ni DN y el bloque eventos registra CONFLICTO = 1. El aforo se mantiene en 1.',
    run: async (a, w) => { a.both(); await w(1300); a.clock(); }, expect: {q: 1, CONFLICTO: 1}},
  {title: '3 entran y 1 sale', text: 'Llegan tres autos y luego sale uno: cada vehículo tiene su propio pulso y su propio flanco de reloj (1 → 2 → 3 → 4 → 3). El sistema procesa un vehículo por pulso de reloj: si dos pulsaran antes del mismo flanco, el latch sólo guardaría LE = 1 una vez. Este diseño supone una solicitud por carril y ciclo. Una barrera y un reloj rápido ayudan a separar vehículos, pero un montaje físico necesitaría además acondicionar y sincronizar las señales de los sensores; esta simulación no demuestra eso.',
    run: async (a, w) => { for (let i = 0; i < 3; i++) { a.entry(); await w(500); a.clock(); await w(800); } a.exit(); await w(500); a.clock(); },
    expect: {q: 3, LE: 0, LS: 0, CONFLICTO: 0, RECHAZO: 0}},
  {title: 'Rechazo con el estacionamiento vacío', text: 'RESET deja el aforo en 0. Una SALIDA con VACÍO = 1 no puede restar: DN queda en 0 y el flanco marca RECHAZO = 1.',
    run: async (a, w) => { a.reset(); await w(1100); a.exit(); await w(1300); a.clock(); }, expect: {q: 0, RECHAZO: 1}},
  {title: 'Llenar hasta 9', text: 'Nueve entradas seguidas, cada una con su flanco: 1, 2, … 9. Al llegar a 1001 (9) el bloque estado enciende LLENO.',
    run: async (a, w) => { for (let i = 0; i < 9; i++) { a.entry(); await w(260); a.clock(); await w(420); } }, expect: {q: 9, LLENO: 1}},
  {title: 'Rechazo con el estacionamiento lleno', text: 'Con LLENO = 1 una nueva ENTRADA no se cuenta: UP queda en 0, el aforo sigue en 9 y el flanco marca RECHAZO = 1.',
    run: async (a, w) => { a.entry(); await w(1300); a.clock(); }, expect: {q: 9, RECHAZO: 1}},
  {title: 'Fin: reinicio', text: 'RESET vuelve todo a 0. Repite la demo o prueba tú: E entrada, S salida, C reloj, R reset.',
    run: async a => { a.reset(); }, expect: {q: 0, VACIO: 1}},
];

export function createDemo({actions, logic, onState, dwellFor = step => Math.max(6500, step.text.length * 38)}) {
  let index = -1, token = 0, playing = false, running = false, finishedAt = 0, timer = null, fast = false;
  const state = () => ({active: index >= 0, index, total: DEMO_STEPS.length, playing, running, step: DEMO_STEPS[index] ?? null, finishedAt, dwell: index >= 0 ? dwellFor(DEMO_STEPS[index]) : 0});
  const emit = () => onState?.(state());

  function wait(ms, my) {
    return new Promise(resolve => {
      if (fast || ms <= 0) { resolve(my === token); return; }
      setTimeout(() => resolve(my === token), ms);
    });
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing || running || index < 0) return;
    const step = DEMO_STEPS[index];
    timer = setTimeout(() => { if (playing && !running) go(index + 1); }, dwellFor(step));
  }
  async function play(i, my) {
    running = true; emit();
    const w = ms => wait(ms, my);
    await DEMO_STEPS[i].run(actions, async ms => { if (!(await w(ms))) throw Error('cancel'); });
    if (my !== token) return;
    running = false; finishedAt = performance.now(); emit(); schedule();
  }
  /** Ir al paso i. Si no es el siguiente natural, el estado se reconstruye ejecutando al instante
   *  los pasos previos con las mismas acciones (el paso 0 es RESET, así que es determinista). */
  async function go(i) {
    clearTimeout(timer);
    if (i >= DEMO_STEPS.length) { exit(); return; }
    i = Math.max(0, i);
    const my = ++token;
    const contiguous = i === 0 || (i === index + 1 && !running);
    if (!contiguous) {
      actions.quiet(true); fast = true;
      try { for (let k = 0; k < i; k++) await DEMO_STEPS[k].run(actions, async () => {}); }
      finally { fast = false; actions.quiet(false); }
    }
    index = i; running = false;
    try { await play(i, my); } catch (e) { if (e.message !== 'cancel') throw e; }
  }
  function exit() { clearTimeout(timer); token++; index = -1; playing = false; running = false; emit(); }
  return {
    start() { playing = true; go(0); },
    next() { go(index + 1); },
    prev() { go(Math.max(0, index - 1)); },
    toggle() { if (index < 0) { playing = true; go(0); return; } playing = !playing; emit(); schedule(); },
    pause() { playing = false; clearTimeout(timer); emit(); },
    exit,
    state,
    verify(i = index) { const exp = DEMO_STEPS[i]?.expect ?? {}; const s = logic.snapshot(); return Object.entries(exp).every(([k, v]) => s[k] === v); },
  };
}
