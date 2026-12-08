/**
 * Modo presentador y alto contraste.
 * - deriveEvent(antes, después): describe el último evento a partir de dos logic.snapshot()
 *   (flanco de subida, RESET o captura de una solicitud). Función pura: se prueba en Node.
 * - createPresenter(): clases `presenter` / `contrast` en <html>, recordadas en localStorage,
 *   y el AVISO grande (aria-live) del último evento.
 */

/** @returns {{kind: string, tone: 'ok'|'warn'|'bad'|'info'|'muted', text: string} | null} */
export function deriveEvent(p, s, {auto = false} = {}) {
  if (!p || !s) return null;
  if (s.RESET === 1 && p.RESET !== 1) return {kind: 'reset', tone: 'info', text: 'RESET → 0'};
  if (s.CLK === 1 && p.CLK !== 1 && s.RESET !== 1) {
    if (s.CONFLICTO === 1) return {kind: 'conflicto', tone: 'warn', text: 'CONFLICTO: entrada y salida a la vez'};
    if (s.RECHAZO === 1) {
      // Entrada con LLENO o salida con VACÍO: lo decide la solicitud capturada antes del flanco.
      const full = p.LE === 1 ? true : p.LS === 1 ? false : p.q === 9;
      return full ? {kind: 'rechazo-lleno', tone: 'bad', text: 'RECHAZO: estacionamiento lleno'}
        : {kind: 'rechazo-vacio', tone: 'bad', text: 'RECHAZO: no hay autos'};
    }
    if (p.q != null && s.q != null && s.q > p.q) return {kind: 'entrada', tone: 'ok', text: `Entró un auto → ${s.q}`};
    if (p.q != null && s.q != null && s.q < p.q) return {kind: 'salida', tone: 'ok', text: `Salió un auto → ${s.q}`};
    if (auto) return null; // con reloj automático los flancos vacíos no tapan el último evento
    return {kind: 'retencion', tone: 'muted', text: `Flanco sin solicitudes: el aforo sigue en ${s.q ?? 'x'}`};
  }
  const le = s.LE === 1 && p.LE !== 1, ls = s.LS === 1 && p.LS !== 1;
  if (le && ls) return {kind: 'solicitud-ambas', tone: 'info', text: 'Solicitudes de entrada y salida registradas (LE=1, LS=1)'};
  if (le) return {kind: 'solicitud-entrada', tone: 'info', text: 'Solicitud de entrada registrada (LE=1)'};
  if (ls) return {kind: 'solicitud-salida', tone: 'info', text: 'Solicitud de salida registrada (LS=1)'};
  return null;
}

const read = (storage, key) => { try { return storage?.getItem(key); } catch { return null; } };
const write = (storage, key, v) => { try { storage?.setItem(key, v); } catch { /* almacenamiento no disponible */ } };

export function createPresenter({root = document.documentElement, banner, bannerText, storage = globalThis.localStorage, onChange} = {}) {
  let presenter = read(storage, 'aforo9.presenter') === '1';
  let contrast = read(storage, 'aforo9.contrast') === '1';
  let last = null, seq = 0;
  function apply() {
    root.classList.toggle('presenter', presenter);
    root.classList.toggle('contrast', contrast);
    onChange?.({presenter, contrast});
  }
  function show(ev) {
    if (!ev) return;
    last = {...ev, seq: ++seq};
    if (!banner) return;
    bannerText.textContent = ev.text;
    banner.dataset.tone = ev.tone; banner.dataset.kind = ev.kind;
    // Reinicia la animación de aparición (sin estilos en línea: sólo clases).
    banner.classList.remove('pop'); void banner.offsetWidth; banner.classList.add('pop');
    banner.hidden = false;
  }
  apply();
  return {
    show,
    setPresenter(on) { presenter = Boolean(on); write(storage, 'aforo9.presenter', presenter ? '1' : '0'); apply(); },
    setContrast(on) { contrast = Boolean(on); write(storage, 'aforo9.contrast', contrast ? '1' : '0'); apply(); },
    state: () => ({presenter, contrast, event: last ? {...last} : null}),
  };
}
