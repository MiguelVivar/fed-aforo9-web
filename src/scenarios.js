/**
 * Escenarios rápidos de un clic. Operan SÓLO con logic.pulse / cycle / reset (y set/propagate
 * a través de ellas): la misma simulación del .circ que usan el 3D, el circuito y el cronograma.
 * Cada paso deja una pausa (~700–1200 ms) para que se vea; con movimiento reducido se acelera.
 * Son cancelables (RESET, otra acción del usuario o Esc) y nunca dejan un pulso a medias:
 * cada acción de logic es atómica y la cancelación sólo ocurre en las pausas.
 */
const ENTRY_MS = 750, CLOCK_MS = 1000, FAST_ENTRY_MS = 450, FAST_CLOCK_MS = 700;

/** Lleva el aforo a n con entradas o salidas aceptadas, una por flanco de reloj. */
async function goTo(n, {logic, step, wait}, fast = true) {
  if (logic.snapshot().q == null) { step('RESET (estado indefinido)'); logic.reset(); await wait(CLOCK_MS); }
  const s0 = logic.snapshot();
  if (s0.LE === 1 || s0.LS === 1) { step('Flanco de reloj: se aplica la solicitud que ya estaba capturada'); logic.cycle(); await wait(CLOCK_MS); }
  for (let guard = 0; guard < 12; guard++) {
    const q = logic.snapshot().q;
    if (q === n) return;
    const up = q < n;
    step(`${up ? 'ENTRADA' : 'SALIDA'} y flanco: ${q} → ${up ? q + 1 : q - 1}`);
    logic.pulse(up ? 1 : 0, up ? 0 : 1); await wait(fast ? FAST_ENTRY_MS : ENTRY_MS);
    logic.cycle(); await wait(fast ? FAST_CLOCK_MS : CLOCK_MS);
  }
}

export const SCENARIOS = [
  {id: 'tres-uno', key: '1', title: '3 entran y 1 sale', short: 'RESET, 3 entradas y 1 salida, una por flanco → 2',
    text: 'Empieza con RESET para que el resultado sea predecible: tres autos entran y uno sale, cada uno con su propio pulso de reloj (0 → 1 → 2 → 3 → 2). El sistema procesa un vehículo por flanco.',
    async run(ctx) {
      const {logic, step, wait} = ctx;
      step('RESET: el aforo empieza en 0'); logic.reset(); await wait(CLOCK_MS);
      for (let i = 1; i <= 3; i++) {
        step(`Auto ${i} pide entrar: ENTRADA → LE = 1`); logic.pulse(1, 0); await wait(ENTRY_MS);
        step(`Flanco de reloj: entra el auto ${i} → ${i}`); logic.cycle(); await wait(CLOCK_MS);
      }
      step('Un auto pide salir: SALIDA → LS = 1'); logic.pulse(0, 1); await wait(ENTRY_MS);
      step('Flanco de reloj: sale un auto → 2'); logic.cycle(); await wait(400);
    },
    expect: {q: 2, LE: 0, LS: 0, CONFLICTO: 0, RECHAZO: 0}},
  {id: 'llenar', key: '2', title: 'Llenar hasta 9', short: 'Entradas desde el aforo actual hasta LLENO',
    text: 'Desde el aforo actual, entradas aceptadas una por flanco hasta 1001 (9): el bloque estado enciende LLENO.',
    async run(ctx) { await goTo(9, ctx); await ctx.wait(400); },
    expect: {q: 9, LLENO: 1}},
  {id: 'conflicto5', key: '3', title: 'Conflicto en 5', short: 'Aforo a 5 y luego ENTRADA + SALIDA juntas',
    text: 'Lleva el aforo a 5 (entradas o salidas, una por flanco) y pulsa ENTRADA y SALIDA a la vez: LE = LS = 1, el control no activa UP ni DN y el flanco marca CONFLICTO. El aforo sigue en 5.',
    async run(ctx) {
      const {logic, step, wait} = ctx;
      await goTo(5, ctx);
      step('ENTRADA y SALIDA a la vez: LE = 1 y LS = 1'); logic.pulse(1, 1); await wait(ENTRY_MS + 300);
      step('Flanco de reloj: CONFLICTO, el aforo se mantiene en 5'); logic.cycle(); await wait(400);
    },
    expect: {q: 5, CONFLICTO: 1, RECHAZO: 0}},
  {id: 'rechazo0', key: '4', title: 'Rechazo en 0', short: 'RESET y una SALIDA con VACÍO = 1',
    text: 'RESET deja el estacionamiento vacío (VACÍO = 1). Una SALIDA no puede restar: DN = 0 y el flanco marca RECHAZO. El aforo sigue en 0.',
    async run(ctx) {
      const {logic, step, wait} = ctx;
      step('RESET: estacionamiento vacío, VACÍO = 1'); logic.reset(); await wait(CLOCK_MS);
      step('Un auto pide salir: LS = 1 con VACÍO = 1'); logic.pulse(0, 1); await wait(ENTRY_MS + 300);
      step('Flanco de reloj: RECHAZO, no hay autos'); logic.cycle(); await wait(400);
    },
    expect: {q: 0, VACIO: 1, RECHAZO: 1, CONFLICTO: 0}},
  {id: 'rechazo9', key: '5', title: 'Rechazo en 9', short: 'Llenar hasta 9 y una ENTRADA más',
    text: 'Llena hasta 9 (LLENO = 1) y pide una entrada más: UP = 0 y el flanco marca RECHAZO. El aforo sigue en 9.',
    async run(ctx) {
      const {logic, step, wait} = ctx;
      await goTo(9, ctx);
      step('Un auto más pide entrar: LE = 1 con LLENO = 1'); logic.pulse(1, 0); await wait(ENTRY_MS + 300);
      step('Flanco de reloj: RECHAZO, estacionamiento lleno'); logic.cycle(); await wait(400);
    },
    expect: {q: 9, LLENO: 1, RECHAZO: 1, CONFLICTO: 0}},
];

export function createScenarios({logic, onState, speed = () => 1}) {
  let token = 0, current = null, stepText = '', steps = 0, last = null;
  const state = () => ({active: Boolean(current), id: current?.id ?? null, title: current?.title ?? null, step: stepText, steps, last: last ? {...last} : null});
  const emit = () => onState?.(state());
  const verify = sc => { const s = logic.snapshot(); return Object.entries(sc.expect).every(([k, v]) => s[k] === v); };

  async function run(id) {
    const sc = SCENARIOS.find(s => s.id === id); if (!sc) return false;
    cancel('replaced');
    const my = ++token;
    current = sc; steps = 0; stepText = 'Preparando…'; emit();
    const wait = ms => new Promise((resolve, reject) => {
      const t = Math.max(0, ms * speed());
      setTimeout(() => (my === token ? resolve() : reject(Error('cancel'))), t);
    });
    const step = text => { if (my !== token) throw Error('cancel'); steps++; stepText = text; emit(); };
    try {
      await sc.run({logic, step, wait});
      if (my !== token) return false;
      const ok = verify(sc);
      last = {id: sc.id, title: sc.title, ok, cancelled: false, q: logic.snapshot().q};
      current = null; stepText = ''; emit();
      return ok;
    } catch (e) {
      if (e.message !== 'cancel') throw e;
      return false;
    }
  }
  function cancel(reason = 'user') {
    if (!current) return false;
    token++;
    last = {id: current.id, title: current.title, ok: false, cancelled: true, reason, q: logic.snapshot().q};
    current = null; stepText = ''; emit();
    return true;
  }
  return {run, cancel, state, verify: id => verify(SCENARIOS.find(s => s.id === id)), active: () => Boolean(current)};
}
