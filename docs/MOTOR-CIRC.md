# Motor del .circ (`src/circ/`)

Re-simulación fiel del archivo `circ/Control_Aforo_Estacionamiento.circ` (guardado por
Logisim-evolution 5.0.0) para la vista **Circuito** de Aforo9 v2. Es ESM puro, sin
dependencias, y funciona igual en el navegador y en node. **No es Logisim ejecutándose**
y no afirma equivalencia temporal con él: reproduce sus resultados estables (vectores nativos).

## Archivos
| Archivo | Contenido |
|---|---|
| `xml.js` | Parser XML mínimo propio (el mismo en navegador y node). |
| `project.js` | `parseProject`: circuitos, componentes (atributos, `facing`, `loc`), cables, textos y `<appear>`; geometría de puertos y cuerpos. |
| `analyze.js` | Conectividad por circuito: redes por cables y túneles, puntos de unión e informe geométrico. |
| `sim.js` | `Simulation`, `listInstances`. |
| `render.js` | `renderCircuit` (SVG vivo, zoom, arrastre, eventos). |
| `describe.js` | Textos breves en español de cada subcircuito y tipo de componente. |
| `vectors.js` | Lector/ejecutor del formato de vectores de prueba de Logisim. |
| `index.js` | Reexporta la API. |

## API
```js
import {parseProject, Simulation, renderCircuit, listInstances, describe} from './circ/index.js';
const project = parseProject(xmlText);              // {circuits: Map, main, order, libs}
const sim = new Simulation(project, 'main');        // opcional: {maxSteps: 1000}
sim.set('ENTRADA', 1).propagate();                  // set no propaga; propagate() devuelve los pasos
sim.get('Q3');                                      // 0 | 1 | 'x' | 'E'
sim.read(['captura', 'latch_LE'], 'Q');             // pin o túnel de una instancia (alias 'latch_SR#1')
sim.read('contador_JK/excitacion', 'J0');           // la ruta también puede ser texto con '/'
sim.segments();                                     // {a..g, dp} del display de 7 segmentos de main
sim.displays(path) / sim.pins() / sim.flipFlops() / sim.inputNames() / sim.outputNames()
const off = sim.onChange(s => …);                   // se llama al final de cada propagate()
sim.reset();                                        // como el reinicio de Logisim: J-K = 0, entradas = 0
const view = renderCircuit(svgEl, sim, ['captura'], {onPoke, onEnter, onHover, grid: true, live: true});
view.update(); view.fit(); view.zoom(1.2); view.getTransform(); view.setTransform({scale, tx, ty});
view.onPoke(label => …);    // clic en un Pin de entrada del circuito raíz (la UI decide qué alterna)
view.onEnter(path => …);    // doble clic en una instancia de subcircuito
view.onHover(info => …);    // {kind, label, instancePath, value} o null al salir
view.destroy();
listInstances(project);     // árbol {id, circuit, label, path, aliases, children}
describe('captura');        // {titulo, texto}
```
Rutas de instancia: etiqueta de la instancia (`latch_LE`, `excitacion`) o, si no tiene,
el nombre del circuito; `nombre#k` (k desde 1, orden del archivo) siempre es alias válido.

## Semántica
- Redes: unión por extremos de cable (y extremos que caen en mitad de un cable), túneles
  con la misma etiqueta dentro del mismo circuito, splitters (bus de 4 bits ↔ bits) y pines
  de subcircuito (`circ-port pin="x,y"` → Pin interno en esa posición).
- Valores 0, 1, `x` (sin fuente, azul) y `E` (error, rojo), con las reglas de
  `Value.and/or/not` de Logisim: una entrada desconocida da error salvo que la anule un
  0 (AND) o un 1 (OR). Dos fuentes distintas en una red dan `E`.
- Propagación iterativa con retardo unitario por componente y conjunto de componentes
  pendientes; si no se estabiliza en `maxSteps` (1000, como `simlimit`) marca `sim.oscillating`.
- J-K: R y S asíncronos (R tiene prioridad), disparo por flanco de subida desde 0 (o de
  bajada si `trigger="falling"`), J/K no definidos no cambian el estado; arrancan en Q = 0.
- Latch SR (NOR realimentadas): sin S ni R desde el arranque queda en `E`, igual que Logisim.
- Vectores: semántica de `TestVectorEvaluator` (reinicio si `seq` = 0, si la fila anterior
  tenía `seq` = 0 o si cambia `set`).
- Colores: 1 `#00d200`, 0 `#006400`, x `#2828ff`, error `#c00000`, bus `#000000` (ancho 4).

## Límites
- Retardo unitario idéntico para todos los componentes (Logisim usa 1 en compuertas y 5 en
  flip-flops): mismos estados estables, pero no se modelan carreras ni tiempos.
- Sólo los componentes que usa este proyecto: Pin, Tunnel, Splitter, AND/OR/NAND/NOR/XOR/NOT,
  J-K, LED, 7 segmentos, display hexadecimal, decodificador BCD (BFH), Text y subcircuitos con
  `<appear>` propio (sin `<appear>` se dibuja una caja simple). Otros se ignoran.
- Formas dibujadas a partir del código de Logisim-evolution; diferencias de ±1–2 px en textos
  y etiquetas (la tipografía del navegador no es la de Java). Las etiquetas de pines se dibujan
  en negro (la GUI de Logisim usa azul en algunas).

## Pruebas
```bash
node --test tests/circ.test.mjs   # vectores, mutaciones, oráculo model.js, geometría, rendimiento, API
node tests/circ-render.mjs        # navegador real (Edge headless): 10 circuitos, interacción, colores
```
Resultados en `tests/results/circ-vectors.json` (1562 correctos, 0 fallos), `circ-mutations.json`,
`circ-oracle.json`, `circ-geometry.json`, `circ-perf.json` y `circ-render.json`. Las capturas del
navegador van a la carpeta temporal del sistema (`CIRC_SHOTS` la cambia).
