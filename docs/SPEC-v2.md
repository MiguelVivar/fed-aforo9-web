# Aforo9 v2 — Especificación (aprobada por Miguel, 2026-12-08)

## Decisiones cerradas
1. **Vista Circuito = el .circ real.** La web incorpora el archivo guardado por Logisim
   (`circ/Control_Aforo_Estacionamiento.circ`, SHA-256 idéntico al de `02_Simulacion/`),
   lo parsea en el navegador, lo dibuja con su geometría exacta (cables, compuertas, túneles,
   pines, textos, apariencias `<appear>` de los subcircuitos) y lo simula en vivo.
   Cables coloreados como Logisim (1 verde claro, 0 verde oscuro, desconocido azul, error rojo,
   bus negro). Zoom, arrastre, «ajustar», y árbol de subcircuitos con instancia viva.
   Verificado contra los 1562 vectores nativos de `generador/vectores/*.txt`.
   Honestidad: es una re-simulación fiel del archivo, no Logisim ejecutándose.
2. **Única fuente de verdad lógica = la simulación del .circ.** El 3D, los indicadores,
   el cronograma y la vista Circuito leen el mismo `Simulation`. `model.js` queda como
   oráculo independiente sólo en pruebas.
3. **Pantalla completa tipo aplicación** (100vw × 100vh, sin scroll de página en escritorio).
   Barra superior con vistas: **3D**, **Circuito**, **Cronograma**. Botón y tecla F para
   Fullscreen API. Logos UNICA/FIS e identidad asfalto/amarillo conservados.
4. **3D mejorado:** autos detallados y variados; día/noche con farolas que encienden;
   sombras suaves; cámara cinematográfica opcional que sigue al auto; caseta con display
   de 7 segmentos grande y LEDs LLENO/VACÍO/CONFLICTO/RECHAZO conectados a señales reales;
   pulsos luminosos por «cables» en el suelo (pulsador → captura → control → contador → display)
   que reflejan cambios reales de señales.
5. **Panel de control flotante y plegable** sobre la escena. Atajos: E entrada, S salida,
   C ciclo de reloj, R reset, F pantalla completa, 1/2/3 vistas, Espacio pausa demo.
6. **Demo guiada** (entrada, salida, conflicto, rechazo en 0, lleno y rechazo en 9, reset)
   con subtítulos, pausa, anterior/siguiente; **reloj automático** de velocidad ajustable
   además del CLK manual; **explicación al pasar el cursor** sobre bloques/señales
   (3D y Circuito).
7. Publicar en la misma URL (Vercel, noindex) y actualizar carpeta/ZIP de avance.
   Informe y presentación no se tocan.

## Restricciones
- Offline por `file://`: sin fetch; el .circ se embebe en el bundle (esbuild loader text).
- CSP actual (`script-src 'self'`, `connect-src 'none'`) se mantiene.
- Sin afirmar sensores reales, conexión en vivo con Logisim, antirrebote ni hardware.
- Texto legible a 1366×768 y 1920×1080 (proyector). Móvil: usable, no prioritario.

## Contrato del motor (`src/circ/`)
```js
import {parseProject, Simulation, renderCircuit, describe} from './circ/index.js';
const project = parseProject(xmlText);          // circuitos, componentes, cables, appear
const sim = new Simulation(project, 'main');
sim.set('ENTRADA', 1); sim.propagate();          // entradas top: ENTRADA SALIDA CLK RESET
sim.get('Q3') /* 0|1|'x'|'E' */;                 // salidas top: Q3..Q0 LE LS LLENO VACIO CONFLICTO RECHAZO
sim.read(['contador_JK'], 'UP');                 // pin/túnel etiquetado dentro de una instancia
sim.segments();                                  // {a..g} del display propio
sim.onChange(fn);                                // notifica tras cada propagate()
const view = renderCircuit(svgEl, sim, ['captura']); // instancia (ruta), vivo
view.update(); view.fit(); view.destroy(); view.onPoke(fn);
```
`instancePath` = lista de etiquetas/nombres de instancia desde `main` (p. ej. `['captura','latch_SR#1']`).
