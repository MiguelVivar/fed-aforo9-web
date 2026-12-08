/**
 * Vista Circuito. Dibuja el .circ real mediante el motor (renderCircuit) cuando logic.engine existe.
 * Mientras el motor no esté conectado muestra un estado vacío honesto: nunca un esquema hecho a mano.
 */
import {INFO, infoHTML} from './info.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

export function createCircuitView({logic, els, tooltip}) {
  const engine = logic.engine; // {api, project, sim} | null
  let view = null, path = [], tree = [];

  function setValues(s) {
    const rows = [['ENTRADA', s.ENTRADA], ['SALIDA', s.SALIDA], ['CLK', s.CLK], ['RESET', s.RESET], ['LE', s.LE], ['LS', s.LS], ['UP', s.UP], ['DN', s.DN],
      ['Q3..Q0', [s.Q3, s.Q2, s.Q1, s.Q0].join('')], ['Q', s.q ?? 'x'], ['LLENO', s.LLENO], ['VACIO', s.VACIO], ['CONFLICTO', s.CONFLICTO], ['RECHAZO', s.RECHAZO]];
    els.values.innerHTML = rows.map(([k, v]) => `<div class="val${v === 1 ? ' on' : ''}" data-info="${k === 'Q3..Q0' || k === 'Q' ? 'Q' : k}"><dt>${k === 'VACIO' ? 'VACÍO' : k}</dt><dd>${esc(v)}</dd></div>`).join('');
  }
  function crumbs() {
    const parts = [['main', []], ...path.map((p, i) => [p, path.slice(0, i + 1)])];
    els.crumbs.innerHTML = parts.map(([name, p], i) => i === parts.length - 1
      ? `<span aria-current="page">${esc(name)}</span>`
      : `<button type="button" class="crumb" data-path="${esc(JSON.stringify(p))}">${esc(name)}</button><span aria-hidden="true">›</span>`).join('');
  }
  function normalizeTree(list) {
    // listInstances devuelve un árbol {id, circuit, label, path, children}; se admite también una lista plana.
    if (!Array.isArray(list)) list = list ? [list] : [];
    const out = [];
    const walk = (n, base) => {
      const name = n.label || n.id || n.name || n.circuit || String(n);
      const p = Array.isArray(n.path) ? n.path : [...base, name];
      out.push({name, circuit: n.circuit || n.name || name, path: p, depth: p.length});
      (n.children || []).forEach(ch => walk(ch, p));
    };
    list.forEach(n => walk(n, []));
    return out;
  }
  function renderTree() {
    const items = [{name: 'main', circuit: 'main', path: [], depth: 0}, ...tree.filter(t => t.path.length)];
    els.tree.innerHTML = items.map(t => `<li data-d="${Math.min(4, Number(t.depth) || 0)}"><button type="button" class="tree-item${JSON.stringify(t.path) === JSON.stringify(path) ? ' current' : ''}" data-path="${esc(JSON.stringify(t.path))}" data-info="${esc(t.circuit)}">${esc(t.name)}${t.circuit !== t.name ? ` <small>${esc(t.circuit)}</small>` : ''}</button></li>`).join('');
  }
  function open(p) {
    if (!engine) return;
    path = p; view?.destroy?.();
    els.svg.innerHTML = '';
    view = engine.api.renderCircuit(els.svg, engine.sim, path);
    view.onEnter?.(next => open(Array.isArray(next) ? next : [...path, next]));
    view.onHover?.(info => {
      if (!info) { tooltip.hide(); return; }
      if (typeof info === 'string') { tooltip.show(infoHTML(info) || `<strong>${esc(info)}</strong>`, lastPointer.x, lastPointer.y); return; }
      const name = info.circuit || info.label || info.name || info.kind;
      const label = info.label || info.name || info.kind || '';
      const known = INFO[name] || INFO[String(label).replace(/#\d+$/, '')];
      const d = known ? null : engine.api.describe?.(name) || engine.api.describe?.(info.kind);
      const text = known ? known[1] : d ? (typeof d === 'string' ? d : d.texto || d.text || '') : '';
      const value = info.value != null && info.value !== '' ? ` = ${info.value}` : '';
      tooltip.show(`<strong>${esc(label)}${esc(value)}</strong>${text ? `<span>${esc(text)}</span>` : ''}`, info.x ?? lastPointer.x, info.y ?? lastPointer.y);
    });
    view.fit?.(); fittedSize = canvasSize(); crumbs(); renderTree();
    const name = path.at(-1) || 'main';
    els.help.innerHTML = INFO[name] ? `<strong>${esc(name)}</strong> — ${esc(INFO[name][1])}` : 'Pasa el cursor sobre un componente o cable para ver qué es. Doble clic en un subcircuito para entrar.';
  }
  const lastPointer = {x: 0, y: 0};
  els.svg.addEventListener('pointermove', e => { lastPointer.x = e.clientX; lastPointer.y = e.clientY; });
  els.root.addEventListener('click', e => {
    const b = e.target.closest('[data-path]'); if (b) open(JSON.parse(b.dataset.path));
  });
  function zoom(f) {
    if (!engine || !view) return;
    if (view.zoom) { view.zoom(f); return; }
    const vb = els.svg.viewBox.baseVal; if (!vb || !vb.width) return;
    const cx = vb.x + vb.width / 2, cy = vb.y + vb.height / 2, w = vb.width / f, h = vb.height / f;
    els.svg.setAttribute('viewBox', `${cx - w / 2} ${cy - h / 2} ${w} ${h}`);
  }
  els.zoomIn.onclick = () => zoom(1.25);
  els.zoomOut.onclick = () => zoom(0.8);
  els.fit.onclick = () => { view?.fit?.(); fittedSize = canvasSize(); };

  // Ajuste al tamaño REAL del lienzo: al iniciar la vista está oculta (0×0) y el ajuste sería falso.
  // Se reajusta al mostrarse por primera vez y cuando cambia el tamaño (pantalla completa, panel).
  let fittedSize = '';
  const canvasSize = () => { const r = els.svg.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? `${Math.round(r.width)}x${Math.round(r.height)}` : ''; };
  function refit() { const sz = canvasSize(); if (!view || !sz || sz === fittedSize) return; fittedSize = sz; view.fit?.(); }
  if (typeof ResizeObserver === 'function') new ResizeObserver(() => requestAnimationFrame(refit)).observe(els.svg);
  if (engine) {
    els.empty.hidden = true;
    els.source.textContent = 'Fuente: Control_Aforo_Estacionamiento.circ (re-simulación fiel del archivo, no Logisim en ejecución). Halo amarillo: señales y bloques que cambiaron en la última acción.';
    try { tree = normalizeTree(engine.api.listInstances(engine.project)); } catch { tree = []; }
    open([]);
  } else {
    els.empty.hidden = false;
    els.tree.innerHTML = '<li class="tree-wait">Subcircuitos del archivo (se abrirán cuando cargue el motor):</li>' +
      ['captura', 'latch_SR', 'control', 'estado', 'contador_JK', 'logica_JK', 'eventos', 'bcd_7seg']
        .map(n => `<li><span class="tree-item disabled" data-info="${n}" tabindex="0">${n}</span></li>`).join('');
    crumbs();
    for (const b of [els.zoomIn, els.zoomOut, els.fit]) b.disabled = true;
    els.source.textContent = `Fuente lógica actual: ${logic.source}. Los valores de la derecha son reales; el dibujo del .circ llega con el motor.`;
    els.help.textContent = 'La vista Circuito dibujará el archivo .circ con su geometría exacta. Mientras tanto, los valores de la simulación se actualizan en vivo.';
  }
  return {
    update(s) { setValues(s); view?.update?.(); },
    setActive(on) { if (on) { view?.update?.(); requestAnimationFrame(refit); } },
    path: () => [...path],
    /** Camino activo de la última acción en el subcircuito abierto (ver renderCircuit().changed). */
    changed: () => view?.changed?.() ?? null,
    hasEngine: Boolean(engine),
  };
}
