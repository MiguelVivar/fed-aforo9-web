# Informe de verificación — Aforo9

## Resultado

- **Web publicada:** https://fed-aforo9-web.vercel.app
- **Repositorio privado:** https://github.com/MiguelVivar/fed-aforo9-web
- **Offline:** abrir `06_Web3D/index.html` con doble clic, manteniendo `styles.css` y `assets/`.
- **Artefacto de publicación:** `dist/` generado por `npm run build`.
- **Navegador real:** Microsoft Edge 158.0.4370.33, headless. Proceso separado, cerrado al terminar; no se modificaron servidores ni aplicaciones del usuario.

## Pruebas ejecutadas y evidencia

| Verificación | Resultado | Evidencia |
|---|---|---|
| Modelo JS contra Python | **87/87 pruebas aprobadas** | `model.tap` |
| Estado × solicitudes | 64 combinaciones: Q=0–15 × LE/LS=00,01,10,11; se comparan siguiente estado, CONFLICTO, RECHAZO, J/K y segmentos | `../reference.json`, `../model.test.mjs` |
| Guía académica | 18 casos, incluidos saturación, simultaneidad y RESET | `model.tap` |
| Semántica temporal adicional | 5 pruebas: retención, captura con CLK bajo, RESET asíncrono, indicadores registrados, entrada sostenida y ausencia de doble flanco | `model.tap` |
| Navegación offline real | **51 comprobaciones aprobadas**, `file://`, red desactivada, **0 solicitudes HTTP** | `browser-offline.json` |
| Sitio desplegado real | **50 comprobaciones aprobadas** con el mismo recorrido, incluyendo teclado y touch emulado | `browser-production.json` |
| Responsive | Sin desbordamiento horizontal de página, imágenes rotas ni botones sin nombre a 320, 390, 768, 1024 y 1440 px | JSON de navegador y capturas |
| Render 3D | WebGL 2 real; escena final con 9 plazas, 5 autos visibles, 387 llamadas de dibujo y 6950 triángulos | JSON de navegador + capturas |
| Errores JS | 0 excepciones no capturadas en ambos recorridos | JSON de navegador |
| Publicación | HTTP 200; HTML, JS, CSS y ambos logos coinciden byte a byte/hash con los archivos locales | `production-http.json` |
| No indexación | Meta robots y encabezado HTTP `X-Robots-Tag: noindex, nofollow, noarchive` presentes | `production-http.json` |
| Dependencias | `npm audit`: cero vulnerabilidades informadas al ejecutar | `npm-audit.json` |
| Generador central | Hash SHA-256 sin cambios entre exportación y comprobación posterior | Ver hash abajo |

SHA-256 de `../generador/logica.py`:

```text
5141ab6fd41af89ac4dae77b915c1a55d9bb66192e09a9de3215115d20c17c62
```

El modelo JS evalúa las ecuaciones exportadas y calcula la transición mediante la ecuación característica de los JK. El oráculo de transición utiliza la función Python de alto nivel `paso_reloj`; la tabla exportada permite repetir las pruebas sin disponer del generador padre. No se escribió en el generador ni se crearon allí archivos `__pycache__`.

## Recorrido verificado

Capturar ENTRADA y soltar; observar LE retenido; aplicar CLK; combinar E+S; conservar CONFLICTO hasta otro flanco; RESET; rechazo de salida en 0; diez entradas desde 0 para comprobar saturación en 9; bloqueo de captura con CLK=1; RESET mantenido; inyectar cada estado 10–15 y recuperar 0; modo paso a paso; tecla Enter; cambio a planta; exportación CSV; flujo de entrada mediante touch emulado.

Capturas definitivas en `../screenshots/offline/` y `../screenshots/production/`. Las capturas de 390 y 1440 se inspeccionaron visualmente. Se corrigió el encuadre de cámara para mantener el rótulo, postes y base completos; se volvió a ejecutar el recorrido tras la corrección.

## Cierre: trayectorias reales de entrada y salida

La versión revisada conserva exactamente `index.html`, `styles.css`, `src/model.js` y `src/equations.json`; no modifica el circuito ni el generador padre. Cambian únicamente la representación de vehículos/barrera, su conexión a transiciones aceptadas y las pruebas/documentación del subproyecto web.

- Un recorrido por cada uno de los nueve objetos existentes, con interpolación de coordenadas por el carril y cruce de la barrera; llegada exacta a la plaza original o salida hasta x=-14 antes de ocultarse.
- El conteo cambia al flanco. `targetCars` refleja ese objetivo, `visibleCars` cuenta los objetos realmente visibles y `movingCars` cuenta trayectorias activas. Las pruebas esperan el final antes de comparar ocupación estable.
- RESET cancela incluso una salida cuyo aforo lógico ya es cero. Ráfagas opuestas retoman la posición actual del mismo objeto; no generan clones ni callbacks pendientes. Movimiento reducido se respeta al cargar y al cambiar la preferencia.
- **31 comprobaciones de movimiento offline y 30 en producción aprobadas**, además de **87 pruebas de modelo, 51 de navegador offline y 50 en producción**. Cero errores JS; ambas suites offline usan `file://` con red desactivada y cero solicitudes HTTP.
- Evidencia independiente: `motion-offline.json` y `motion-production.json` contienen UUID, colores, posiciones y matrices de las mallas reales observadas mediante el hook de DevTools de Three.js. Se registra después del render y se prueba el cruce del plano de barrera en ambos sentidos. No se toma `visibleCars` como prueba única. El caso de movimiento falló contra la versión anterior estática: `motion-red.log`.
- Se ejercitaron rechazo vacío/lleno, conflicto, captura sin flanco, RESET durante entrada y salida, RESET mantenido, ráfagas de nueve entradas y 30 pares salida/entrada, convergencia a cinco plazas, inyección inválida, recarga y movimiento reducido. Se conservan exactamente nueve UUID y nueve colores durante las ráfagas.
- Capturas finales de producción renovadas a 320/390/768/1024/1440 px; se inspeccionaron 390/768/1440 y las capturas `entry-moving.png` / `exit-moving.png`. Vista final estable: cinco autos, nueve plazas, 387 llamadas de dibujo y 6950 triángulos.
- `tests/http.mjs` comprueba HTTP 200, meta/encabezado noindex y coincidencia byte a byte/SHA-256 de HTML, JS, CSS y logos publicados con el artefacto local. No se añadió configuración CI; los controles existentes de GitGuardian y Vercel se consultan en la PR.

Las trayectorias son didácticas, no una simulación de tráfico con colisiones: las ráfagas pueden animar varios autos a la vez. Las verificaciones se ejecutaron en Edge headless/SwiftShader, no en GPU física ni Safari móvil.

Incidencias de pruebas corregidas: la emulación de movimiento reducido requiere esperar su evento en vez de suponer 100 ms; la meta robots usa comas sin espacios y el verificador HTTP acepta espacios opcionales. Ninguna requirió alterar el modelo o el HTML.

## Límites y advertencias

- **No hay conexión en vivo a Logisim.** Esta verificación compara la web con el modelo central; no ejecuta el `.circ`. Los ensayos CLI directos de Logisim pertenecen al trabajo del generador central.
- No se prueban sensores, rebotes físicos, cableado ni temporización mecánica. La barrera y los autos son una representación didáctica de cambios de aforo.
- Entradas contratadas como pulsos. Una entrada mantenida puede volver a capturarse al bajar CLK: no se promete un evento por pulsación sostenida.
- Render WebGL ejercitado en Edge headless con permiso de SwiftShader. No es una medición de rendimiento en GPU física; no se verificaron Safari/iPhone físicos, Firefox ni lectores de pantalla.
- La prueba de geometría responsive y nombres accesibles no sustituye una auditoría WCAG completa.
- Noindex es una directiva a buscadores, **no control de acceso**. El repositorio es privado, pero el sitio Vercel es público para quien tenga su URL.

## Incidencias resueltas

- Las lecturas relativas iniciales heredaron un directorio de trabajo diferente; se usaron rutas absolutas para todo el proyecto.
- La prueba inicial falló por ausencia del modelo, antes de implementarlo. La suite final pasó íntegra.
- `git diff --check` detectó espacios del código GLSL incluido por Three.js. Se documentó la exclusión de whitespace únicamente para el bundle generado; no se alteraron los shaders de la dependencia.
- La consulta inicial de un proyecto Vercel inexistente devolvió `project_not_found` y un fallo de cierre del CLI. El despliegue posterior creó el proyecto nuevo y terminó READY, con verificación HTTP y navegador independiente.
- Avisos no bloqueantes: opción CLI `--name` deprecada y aviso de script de instalación de esbuild. El build local y remoto finalizaron correctamente.

## Repetición

Desde `06_Web3D`:

```sh
npm ci
npm test
npm run build
npm run test:browser
AFORO_URL=https://fed-aforo9-web.vercel.app npm run test:browser
```

Para regenerar el oráculo desde el proyecto académico: `python -B tests/export_reference.py`. Solo lee el generador y escribe dentro de esta carpeta.
