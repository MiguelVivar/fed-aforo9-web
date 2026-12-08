// STUB temporal: lo reemplaza el agente «Diseño» (ver docs/SPEC-v3.md).
// Existe para que el shell (app.js) compile mientras se construye la vista real.
export function mountDesign(container) {
  container.replaceChildren();
  const p = document.createElement('p');
  p.className = 'design-pending';
  p.textContent = 'Vista Diseño en construcción.';
  container.append(p);
  return {update() {}, setActive() {}, destroy() { container.replaceChildren(); }};
}
