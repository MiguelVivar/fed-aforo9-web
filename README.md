# Aforo9 — aplicación 3D offline (v3)

Guía de las mejoras y controles actuales: `docs/USO-v3.md`. Alcance aprobado: `docs/SPEC-v3.md`.

Maqueta didáctica del control de aforo (nueve plazas), Proyecto Integrador 2P de Fundamentos de Electrónica Digital. UNICA · FIS · VII ciclo B.

## Abrir sin instalar ni conectarse

Abra **`index.html` con doble clic** en Edge, Chrome o Firefox con WebGL 2 habilitado. Mantenga `assets/`, `styles.css` y `design.css` junto a `index.html`. No necesita servidor, Node, CDN, fuentes externas ni Internet. `assets/app.js` es un bundle clásico local de Three.js y la aplicación; se versiona deliberadamente para distribuir el artefacto offline. Los logos institucionales proceden de los recursos del primer parcial; no implican una licencia abierta de uso de marca.

## La aplicación

Pantalla completa tipo aplicación (100vw × 100vh, sin scroll de página desde 1024 px). La v3 añade Diseño (4), Dividida (5), cinco escenarios, modo presentador (M), alto contraste (K), calidad gráfica y sonidos (U, apagados por defecto); controles en docs/USO-v3.md. Barra superior con marca y logos, pestañas de vista, indicador de aforo (con `aria-live`), **Demo guiada**, **Traza**, ayuda **?** y pantalla completa.

- **Maqueta 3D** (`1`): la escena ocupa toda el área. Nueve plazas, autos de cuatro carrocerías y nueve colores (ruedas que giran, faros y luces traseras), caseta, barrera, farolas, sombras suaves con mapa acotado. Tótem con display de 7 segmentos y LEDs VACÍO/LLENO/CONFLICTO/RECHAZO conectados a las señales reales. Franja «flujo de señales» en el suelo: pulsadores ENTRADA/SALIDA/CLK → captura → control → contador → bcd_7seg → tótem; un pulso luminoso recorre cada cable **sólo cuando cambia su señal** (ENTRADA, SALIDA, CLK↑, LE, LS, UP, DN, Q, segmentos) y el cable brilla mientras vale 1. Día/noche (farolas y faros encendidos de noche). Cámara: órbita libre y presets Perspectiva, Planta, Caseta y Tótem; modo cinematográfico opcional que sigue al auto que entra o sale y vuelve al preset. Al pasar el cursor por bloques, cables, caseta, barrera, tótem o display aparece una explicación.
- **Circuito** (`2`): contenedor SVG, árbol de subcircuitos, ruta (breadcrumbs), zoom/ajustar, valores en vivo y ayuda. Dibuja el archivo real `circ/Control_Aforo_Estacionamiento.circ` con el motor de `src/circ/`, con halo amarillo en las señales y bloques que cambiaron. Nunca sustituye el circuito por un esquema manual.
- **Cronograma** (`3`): formas de onda en vivo de CLK, ENTRADA, SALIDA, LE, LS, UP, DN, Q3..Q0, Q decimal, LLENO, VACÍO, CONFLICTO y RECHAZO. **Un muestreo por cada cambio lógico: escala de pasos, no tiempo físico.** Rueda = desplazar, Ctrl + rueda o −/+ = zoom, arrastrar = mover, cursor con valores, «En vivo», Limpiar, exportar CSV y PNG.
- **Panel de control** flotante a la derecha (se pliega a una pastilla con `P`): display y Q3..Q0, LE/LS/UP/DN/CLK/RESET, LEDs, ENTRADA, SALIDA, E+S, CLK ↑↓, RESET, reloj manual o automático (0,5–4 Hz, pausa), día/noche, cámara y modo cinematográfico.
- **Demo guiada**: reset → entrada (pausa con LE = 1 antes del reloj) → reloj → otra entrada → salida → conflicto → reset y rechazo en 0 → llenar hasta 9 → rechazo en 9 → reset. Subtítulos grandes, barra de progreso, anterior/siguiente/pausa/salir. Usa exactamente las mismas acciones que el usuario.
- **Traza** (`T`): cajón con cada flanco y RESET (últimas 100 operaciones) y exportación CSV.

### Atajos

| Tecla | Acción | Tecla | Acción |
|---|---|---|---|
| `E` | pulso de ENTRADA | `1` `2` `3` | vistas 3D · Circuito · Cronograma |
| `S` | pulso de SALIDA | `F` | pantalla completa (si el navegador la niega, se indica usar F11) |
| `C` | ciclo de reloj | `Espacio` | pausa/continúa la demo (o el reloj automático) |
| `R` | RESET | `N` / `A` | demo: siguiente / anterior |
| `L` | día / noche | `P` | plegar panel |
| `T` | traza | `?` / `Esc` | ayuda / cerrar |

## Lógica: una sola puerta

`src/logic.js` es la **única** interfaz de la UI con la lógica: `set/get/propagate/read/segments/onChange` más `pulse(E,S)`, `cycle()` y `reset()`. Todas las vistas leen de ahí. El backend activo es el motor del `.circ` de `src/circ/`, con el modelo de ecuaciones como respaldo declarado si falla. `build.mjs` incorpora el XML en el bundle con el loader `.circ: 'text'`, sin fetch y compatible con `connect-src 'none'`.

- Los botones son **pulsos** (la entrada sube y baja con CLK = 0). El reloj automático genera flancos reales vía `logic.js`; si se pulsa con CLK = 1, la solicitud se envía como pulso al bajar el reloj, nunca sostenida, por lo que no se recaptura.
- Mantener una tecla no repite pulsos (se ignora la autorepetición).

## Alcance honesto

**Simulación lógica en el navegador; no hay conexión en vivo con Logisim ni sensores físicos, ni antirrebote.** Los autos representan la ocupación total, no la asignación de plazas; la trayectoria, la barrera y los pulsos de los cables son representación didáctica posterior al flanco. Las ráfagas se representan simultáneamente (sin colisiones); una orden opuesta reorienta el mismo auto, sin duplicarlo. RESET y recarga cancelan trayectorias; movimiento reducido aplica el estado final sin animación ni pulsos. Rechazo, conflicto y retención no inician recorridos. La v1 tenía un banco de pruebas con inyección de estados 10–15 y RESET sostenido; la v2 lo retira de la interfaz porque no es una entrada del circuito (el modelo lo sigue cubriendo en `npm test`).

Las ecuaciones provienen, sin editarlo, de `../generador/logica.py` (`src/equations.json`, con SHA-256) y se contrastan con el modelo Python.

## Desarrollo y verificación

```sh
npm ci
npm test                 # modelo, motor .circ, tablas/mapas y módulos v3
npm run build            # assets/app.js (doble clic) + dist/ (publicación)
npm run test:browser     # Edge real, file:// sin red: lógica, atajos, vistas, demo, reloj, cronograma, panel, día/noche, geometría
npm run test:motion      # mallas/matrices reales de los autos, ruedas, cámara cinematográfica, movimiento reducido
npm run capture          # capturas 1920×1080 y 1366×768 en tests/screenshots/v3/
```

Resultados en `tests/results/` (browser, motion, capture-v3, design y integration-v3). Nuevos comandos: `test:design`, `test:integration` y `test:csp` (véase `docs/USO-v3.md`). Para la publicación: `AFORO_URL=https://fed-aforo9-web.vercel.app npm run test:browser`.

## Publicación y privacidad

Repositorio: `MiguelVivar/fed-aforo9-web` (privado). Vercel como hosting estático; `noindex,nofollow,noarchive` en el HTML y en `X-Robots-Tag`. **Noindex no equivale a autenticación.** Sin secretos ni telemetría. Three.js: licencia MIT en `assets/THREE-LICENSE.txt`; versiones fijadas en `package-lock.json`.
