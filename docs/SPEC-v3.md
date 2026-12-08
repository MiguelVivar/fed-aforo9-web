# Aforo9 v3 — Mejoras de la web (aprobadas por Miguel, 2026-12-08)

Alcance: SOLO la web. No se toca el `.circ`, el informe ni la presentación.
La lógica sigue siendo la simulación del `.circ` (`src/logic.js`, `logic.engine`).

## Decisiones cerradas
1. **Vista «Diseño» (tecla 4)**, en vivo:
   - Tabla de verdad del control (LE, LS, LLENO, VACÍO → UP, DN, CONF, RECH) con la fila activa resaltada.
   - Tabla de transición y excitación JK (Q3..Q0, UP/DN → Q⁺ y J/K de cada FF) con la fila activa resaltada.
   - Mapas de Karnaugh (UP, DN, J/K de cada FF por modo, LLENO, VACÍO y segmentos a–g) con la celda activa marcada y los agrupamientos dibujados; condiciones indiferentes (X) donde el diseño las usó.
   - **Diagrama de estados** 0→9: la transición actual iluminada; los bucles de retención, RECHAZO (0 con salida, 9 con entrada) y CONFLICTO marcados; los estados 10–15 atenuados con su retorno a 0000.
   - **Fuente de los datos:** las tablas se obtienen simulando cada subcircuito del `.circ` (`control`, `estado`, `logica_JK`, `bcd_7seg`) con todas sus combinaciones de entrada. Se contrastan en pruebas con los CSV del analizador nativo de Logisim (`03_Diagramas/logisim/analisis/*_tabla.csv`) y con `src/equations.json`. Los agrupamientos y las X vienen del diseño (`equations.json` / `generador/logica.py`) y se verifican contra la tabla simulada.
2. **Resaltado del camino activo** en la vista Circuito: tras cada acción, las redes que cambiaron de valor se iluminan (halo amarillo que se desvanece) en el subcircuito abierto, y los bloques con señales que cambiaron se marcan. Se desactiva con reduced motion (queda el halo sin animación).
3. **Vista dividida (tecla 5):** 3D a la izquierda y Circuito a la derecha, sincronizados; el panel flotante sigue disponible.
4. **Escenarios rápidos** (un clic, menú en el panel): «3 entran y 1 sale», «Llenar hasta 9», «Conflicto en 5», «Rechazo en 0», «Rechazo en 9». Se ejecutan paso a paso con pausas para que se vean el 3D, el circuito y el cronograma; solo con acciones de `logic` (pulse/cycle/reset). Se añade el paso «3 entran y 1 sale» a la demo guiada.
5. **Modo presentador** (tecla M): textos y números más grandes, aviso grande del último evento («Entró un auto → 3», «RECHAZO: lleno», «CONFLICTO: entrada y salida a la vez»), y **alto contraste** (tecla K). Se implementa con clases en `<html>`: `presenter` y `contrast`; todos los estilos (incluido `design.css`) usan `rem`/variables para escalar.
6. **Calidad gráfica** alta/media/baja + automática (detecta GPU de software o fps bajos y baja la calidad). Recuerda la elección en `localStorage`.
7. **Sonidos opcionales** con WebAudio sintetizado (sin archivos): barrera, clic de reloj, alerta de RECHAZO/CONFLICTO. **Desactivados por defecto**; botón y tecla U.

## Restricciones (las mismas de v2)
- Offline por `file://`, sin fetch; CSP `style-src 'self'`, `connect-src 'none'`: **nada de atributos `style="…"` en HTML generado ni `setAttribute('style')`**; usar clases, `data-*` o CSSOM (`el.style.x = …`). `npm run test:csp` debe pasar.
- Texto legible a 1366×768 y 1920×1080. Sin afirmar sensores reales, conexión en vivo con Logisim ni hardware.

## Contrato entre módulos
```js
// src/design/index.js  (propiedad: agente «Diseño»)
export function mountDesign(container, logic, {tooltip}) // → {update(snapshot), setActive(bool), destroy()}
// Dibuja la vista Diseño completa (pestañas internas: Control · Excitación JK · Karnaugh · Estados).
// No toca index.html/app.js; su CSS va en design.css (enlazado desde index.html por el shell).

// src/circuit-view.js (propiedad: agente «Diseño») — sin cambios de firma:
createCircuitView({logic, els, tooltip}) // → {update(s), setActive(on), path(), hasEngine}
// El resaltado de camino activo se implementa dentro (render.js + circuit-view.js).
```
`logic.snapshot()` incluye Q3..Q0, q, LE, LS, UP, DN, J3..K0, LLENO, VACIO, CONFLICTO, RECHAZO, CLK, RESET, segments, step.
