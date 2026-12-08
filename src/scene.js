import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

/**
 * Maqueta 3D procedural (sin modelos ni texturas remotas).
 * Representación didáctica: los autos muestran el aforo total; no hay sensores por plaza.
 */
const SLOT_X = i => -6.6 + (i < 5 ? i : i - 5) * 3.25;
const SLOT_Z = i => (i < 5 ? -3.7 : 3.7);
const BARRIER_X = -8.7;
const OUTSIDE = new THREE.Vector3(-14, 0, 0);
const TOTEM = {x: 9.9, z: 4.1, yaw: 0.36, scale: 1.3};

export function createParking(host, {onHover, onFollow} = {}) {
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => motionPreference.matches;

  /* ── Renderer, escena, cámara ── */
  const renderer = new THREE.WebGLRenderer({antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.shadowMap.enabled = true;
  // three r187 fusionó PCFSoftShadowMap en PCFShadowMap: la suavidad la da shadow.radius.
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.classList.add('scene-canvas');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.5, 400);
  const controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, {enableDamping: true, dampingFactor: 0.09, enablePan: true, screenSpacePanning: false,
    minDistance: 6, maxDistance: 95, maxPolarAngle: Math.PI / 2.18, minPolarAngle: 0.001, zoomSpeed: 0.8});

  /* ── Cielo y luces (día / noche) ── */
  const skyCanvas = document.createElement('canvas'); skyCanvas.width = 4; skyCanvas.height = 256;
  const skyTexture = new THREE.CanvasTexture(skyCanvas); skyTexture.colorSpace = THREE.SRGBColorSpace;
  scene.background = skyTexture;
  scene.fog = new THREE.Fog('#b8c6c4', 70, 190);
  const hemi = new THREE.HemisphereLight(0xf2f4e6, 0x4a5442, 2.1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1d2, 3.0);
  sun.position.set(-14, 30, 16); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); // mapa acotado: rinde en SwiftShader
  Object.assign(sun.shadow.camera, {left: -24, right: 24, top: 20, bottom: -20, near: 1, far: 80});
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; sun.shadow.radius = 3;
  scene.add(sun); scene.add(sun.target);

  /* ── Utilidades ── */
  const matCache = new Map();
  const mat = (color, o = {}) => {
    const key = color + JSON.stringify(o);
    if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({color, roughness: 0.82, ...o}));
    return matCache.get(key);
  };
  const hoverables = [];
  const tag = (obj, info) => { obj.userData.info = info; hoverables.push(obj); return obj; };
  function box(w, h, d, x, y, z, m, parent = scene, shadow = true) {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o;
  }
  function cyl(rt, rb, h, x, y, z, m, parent = scene, seg = 16) {
    const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
    o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; parent.add(o); return o;
  }
  function textCanvas(lines, {w = 512, h = 128, color = '#e9e6cf', bg = null, font = 'bold', size = 0.56, align = 'center'} = {}) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const draw = (ls = lines, col = color) => {
      const ctx = c.getContext('2d'); ctx.clearRect(0, 0, w, h);
      if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); }
      const arr = Array.isArray(ls) ? ls : [ls];
      ctx.textAlign = align; ctx.textBaseline = 'middle';
      arr.forEach((line, i) => {
        const big = i === 0, px = Math.round(h * (arr.length > 1 ? (big ? size * 0.62 : size * 0.4) : size));
        let fpx = px;
        ctx.font = `${big ? font : '600'} ${fpx}px "Segoe UI", Arial, sans-serif`;
        while (fpx > 8 && ctx.measureText(line).width > w * 0.92) { fpx -= 2; ctx.font = `${big ? font : '600'} ${fpx}px "Segoe UI", Arial, sans-serif`; }
        ctx.fillStyle = big ? col : '#c3c8b8';
        const y = arr.length > 1 ? h * (big ? 0.36 : 0.74) : h / 2;
        ctx.fillText(line, align === 'center' ? w / 2 : align === 'left' ? w * 0.04 : w * 0.96, y);
      });
      tex.needsUpdate = true;
    };
    draw();
    return {tex, draw};
  }
  function plane(w, d, texture, {x = 0, y = 0.03, z = 0, parent = scene, rotX = -Math.PI / 2, transparent = true} = {}) {
    const m = new THREE.MeshBasicMaterial({map: texture, transparent, depthWrite: !transparent, toneMapped: false});
    const o = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); o.rotation.x = rotX; o.position.set(x, y, z); parent.add(o); return o;
  }
  function radialTexture(inner, outer) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, inner); g.addColorStop(1, outer);
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const glowTex = radialTexture('rgba(255,220,150,0.85)', 'rgba(255,200,120,0)');
  const whiteGlow = radialTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)');

  /* ── Terreno, calles y estacionamiento ── */
  const groundMat = new THREE.MeshStandardMaterial({color: '#3a4436', roughness: 1});
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), groundMat);
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.08; ground.receiveShadow = true; scene.add(ground);
  const asphalt = mat('#3d423e', {roughness: 0.95}), concrete = mat('#a9a89a'), sidewalk = mat('#8d8c80');
  const yellow = mat('#e4c251', {emissive: '#3a2f08', emissiveIntensity: 0.25}), paint = mat('#dedcc0'), black = mat('#1e2320');
  box(26.6, 0.06, 16.6, 0, -0.06, 0, sidewalk, scene, false);
  box(24, 0.1, 14, 0, -0.03, 0, asphalt, scene, false);
  box(60, 0.06, 3.8, -41.6, -0.05, 0, asphalt, scene, false);
  box(5.2, 0.065, 160, -20, -0.05, 0, mat('#353a36', {roughness: 0.95}), scene, false);
  for (let z = -78; z < 80; z += 4) box(0.16, 0.01, 1.8, -20, -0.015, z, paint, scene, false);
  for (let x = -38; x < -23; x += 3) box(1.4, 0.01, 0.12, x, -0.015, 0, paint, scene, false);
  const curb = (w, d, x, z) => box(w, 0.14, d, x, 0.05, z, concrete);
  curb(23.7, 0.35, 0, -6.85); curb(23.7, 0.35, 0, 6.85);
  curb(0.35, 5.2, -11.85, -4.4); curb(0.35, 5.2, -11.85, 4.4); curb(0.35, 14, 11.85, 0);

  const slots = [];
  for (let i = 0; i < 9; i++) {
    const upper = i < 5, x = SLOT_X(i), z = SLOT_Z(i);
    box(2.85, 0.012, 0.075, x, 0.03, z + (upper ? -1.95 : 1.95), paint, scene, false);
    for (const dx of [-1.45, 1.45]) box(0.075, 0.012, 4, x + dx, 0.03, z, paint, scene, false);
    box(1.6, 0.13, 0.22, x, 0.08, z + (upper ? -1.55 : 1.55), yellow);
    const num = textCanvas(String(i + 1).padStart(2, '0'), {w: 256, h: 128, color: '#e7e4c8'});
    plane(1.3, 0.65, num.tex, {x, z: z + (upper ? 1.3 : -1.3), y: 0.035});
    const indicator = box(0.9, 0.02, 0.16, x, 0.04, z + (upper ? 2.05 : -2.05), new THREE.MeshStandardMaterial({color: '#7fd18b', emissive: '#1d5a27', emissiveIntensity: 0.6}), scene, false);
    tag(indicator, 'plazas'); slots.push(indicator);
  }
  for (let x = -8; x < 10; x += 2) box(0.9, 0.012, 0.08, x, 0.03, 0, yellow, scene, false);
  const arrow = textCanvas('→', {w: 256, h: 128, color: '#e9e6cf', size: 0.9});
  plane(1.4, 0.8, arrow.tex, {x: -5, z: -0.9}); plane(1.4, 0.8, arrow.tex, {x: 3, z: -0.9});
  const arrowBack = textCanvas('←', {w: 256, h: 128, color: '#e9e6cf', size: 0.9});
  plane(1.4, 0.8, arrowBack.tex, {x: -5, z: 0.9}); plane(1.4, 0.8, arrowBack.tex, {x: 3, z: 0.9});
  const brand = textCanvas('AFORO 9', {w: 1024, h: 128, color: '#e4c251', size: 0.7});
  plane(5.4, 0.68, brand.tex, {x: 2, z: -6.2, y: 0.036});
  for (let z = -1.5; z <= 1.5; z += 0.6) box(1.05, 0.012, 0.28, -10.4, 0.03, z, paint, scene, false);

  /* ── Barrera y caseta ── */
  tag(box(0.6, 1.25, 0.65, BARRIER_X, 0.625, -1.95, yellow), 'barrera');
  box(0.64, 0.17, 0.69, BARRIER_X, 1.31, -1.95, black);
  const barrier = new THREE.Group(); barrier.position.set(BARRIER_X, 1.35, -1.95); scene.add(barrier);
  tag(box(0.14, 0.15, 3.9, 0, 0, 1.95, paint, barrier), 'barrera');
  for (let z = 0.25; z < 3.9; z += 0.7) box(0.16, 0.17, 0.3, 0, 0, z, mat('#c8392f'), barrier);
  const armLamp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshStandardMaterial({color: '#ff4d3d', emissive: '#ff2a1a', emissiveIntensity: 0.4}));
  armLamp.position.set(0, 0.12, 3.8); barrier.add(armLamp);

  const kiosk = new THREE.Group(); kiosk.position.set(-10.2, 0, -4.4); scene.add(kiosk);
  tag(box(2.0, 2.0, 1.9, 0, 1.0, 0, mat('#6f7b68'), kiosk), 'caseta');
  box(2.4, 0.18, 2.3, 0, 2.09, 0, black, kiosk);
  const glassMat = new THREE.MeshStandardMaterial({color: '#2b3d44', roughness: 0.15, metalness: 0.4, emissive: '#000000'});
  tag(box(1.5, 0.7, 0.05, 0, 1.35, 0.96, glassMat, kiosk, false), 'caseta');
  tag(box(0.05, 0.7, 1.2, 1.01, 1.35, 0, glassMat, kiosk, false), 'caseta');
  box(0.6, 1.3, 0.05, -0.55, 0.65, 0.96, mat('#4a5246'), kiosk, false);
  const pSign = textCanvas('P', {w: 128, h: 128, color: '#20251f', bg: '#e4c251', size: 0.8});
  const pMesh = plane(0.9, 0.9, pSign.tex, {x: 0, y: 2.85, z: 0, parent: kiosk, rotX: 0, transparent: false}); pMesh.rotation.y = 0.5;
  box(0.08, 0.7, 0.08, 0, 2.35, -0.05, black, kiosk);
  const kioskSign = textCanvas('CASETA', {w: 512, h: 128, color: '#e4c251', bg: '#1b201c', size: 0.6});
  plane(1.6, 0.4, kioskSign.tex, {x: 0, y: 1.86, z: 0.97, parent: kiosk, rotX: 0, transparent: false});
  for (const z of [2.3, 3.1, 3.9]) { box(0.13, 0.65, 0.13, -8.9, 0.33, z, yellow); box(0.14, 0.12, 0.14, -8.9, 0.42, z, black); }

  /* ── Franja de circuito: pulsadores → captura → control → contador → bcd_7seg → tótem ── */
  const STRIP_Z = 9.7;
  box(26, 0.08, 4.0, -0.9, -0.02, STRIP_Z, mat('#1a1f1b', {roughness: 0.7}), scene, false);
  for (const dz of [-1.98, 1.98]) box(26, 0.012, 0.06, -0.9, 0.025, STRIP_Z + dz, yellow, scene, false);
  const stripTitle = textCanvas('FLUJO DE SEÑALES · del pulsador al display', {w: 1024, h: 96, color: '#e4c251', size: 0.5, align: 'left'});
  plane(9, 0.85, stripTitle.tex, {x: -9.2, z: STRIP_Z + 2.45, y: 0.02});

  const buttons = {};
  const btnPanel = new THREE.Group(); btnPanel.position.set(-12.2, 0, 0); scene.add(btnPanel);
  tag(box(2.3, 0.35, 3.3, 0, 0.17, 9.85, mat('#2e352f'), btnPanel), 'pulsadores');
  for (const [name, short, z, color] of [['ENTRADA', 'E', 8.85, '#f1c84a'], ['SALIDA', 'S', 9.85, '#6fcff5'], ['CLK', 'CLK', 10.85, '#ff8f5e']]) {
    const cap = cyl(0.36, 0.38, 0.22, 0.55, 0.47, z, new THREE.MeshStandardMaterial({color, emissive: color, emissiveIntensity: 0.15, roughness: 0.45}), btnPanel, 20);
    tag(cap, name);
    const lbl = textCanvas(short, {w: 256, h: 128, color: '#f3f0dc', size: 0.7});
    plane(1.1, 0.55, lbl.tex, {x: -0.45, z, y: 0.36, parent: btnPanel});
    buttons[name] = {cap, press: 0};
  }

  for (const [key, x, title, sub] of [['captura', -6.6, 'CAPTURA', 'latch SR'], ['control', -2.2, 'CONTROL', 'UP / DN'],
    ['contador_JK', 2.2, 'CONTADOR', 'flip-flops JK'], ['bcd_7seg', 6.6, 'BCD→7SEG', 'display a–g']]) {
    const g = new THREE.Group(); g.position.set(x, 0, STRIP_Z); scene.add(g);
    tag(box(2.7, 0.5, 2.3, 0, 0.27, 0, mat('#29302a'), g), key);
    box(2.74, 0.05, 2.34, 0, 0.54, 0, mat('#e4c251', {emissive: '#e4c251', emissiveIntensity: 0.05}), g, false);
    const top = textCanvas([title, sub], {w: 512, h: 420, color: '#f6f0cf', bg: '#1d231e', size: 0.5});
    tag(plane(2.56, 2.1, top.tex, {x: 0, y: 0.575, z: 0, parent: g, transparent: false}), key);
    for (const dx of [-1.0, -0.6, -0.2, 0.2, 0.6, 1.0]) for (const dz of [-1.2, 1.2]) box(0.12, 0.1, 0.16, dx, 0.05, dz, mat('#c9ccc4', {metalness: 0.6, roughness: 0.4}), g, false);
  }

  const cableDefs = {
    'cable-E': {pts: [[-11.05, 8.85], [-7.95, 8.85]], color: '#f1c84a', stage: 0},
    'cable-S': {pts: [[-11.05, 9.85], [-7.95, 9.85]], color: '#6fcff5', stage: 0},
    'cable-CLK': {pts: [[-11.05, 10.85], [-9.6, 10.85], [-9.6, 11.3], [2.2, 11.3], [2.2, 10.85]], color: '#ff8f5e', stage: 0},
    'cable-LE': {pts: [[-5.25, 9.1], [-3.55, 9.1]], color: '#f1c84a', stage: 1},
    'cable-LS': {pts: [[-5.25, 10.1], [-3.55, 10.1]], color: '#6fcff5', stage: 1},
    'cable-UP': {pts: [[-0.85, 9.1], [0.85, 9.1]], color: '#9be27a', stage: 2},
    'cable-DN': {pts: [[-0.85, 10.1], [0.85, 10.1]], color: '#ff9f9f', stage: 2},
    'cable-Q': {pts: [[3.55, 9.6], [5.25, 9.6]], color: '#f1c84a', stage: 3, r: 0.12},
    'cable-SEG': {pts: [[7.95, 9.6], [9.9, 9.6], [9.9, 7.2], [TOTEM.x, 4.5]], color: '#f1c84a', stage: 4, r: 0.1},
  };
  const cables = {};
  const pulseGeo = new THREE.SphereGeometry(0.17, 14, 10);
  for (const [key, def] of Object.entries(cableDefs)) {
    const path = new THREE.CurvePath();
    const v = def.pts.map(([x, z]) => new THREE.Vector3(x, z < 7.6 ? 0.18 : 0.08, z));
    for (let i = 1; i < v.length; i++) path.add(new THREE.LineCurve3(v[i - 1], v[i]));
    const tubeMat = new THREE.MeshStandardMaterial({color: '#2f3530', emissive: def.color, emissiveIntensity: 0.05, roughness: 0.5});
    for (let i = 1; i < v.length; i++) {
      const seg = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(v[i - 1], v[i]), 2, def.r || 0.075, 8, false), tubeMat);
      seg.receiveShadow = true; scene.add(seg); tag(seg, key);
      const hit = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(v[i - 1], v[i]), 2, 0.35, 6, false), new THREE.MeshBasicMaterial({visible: false}));
      scene.add(hit); tag(hit, key);
    }
    const pool = Array.from({length: 4}, () => {
      const g = new THREE.Group();
      const core = new THREE.Mesh(pulseGeo, new THREE.MeshBasicMaterial({color: def.color}));
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({map: whiteGlow, color: def.color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9}));
      halo.scale.set(1.3, 1.3, 1); g.add(core, halo); g.visible = false; scene.add(g); return g;
    });
    cables[key] = {...def, path, tubeMat, pool, pulses: [], level: 0, count: 0};
  }

  /* ── Tótem: display de 7 segmentos grande + LEDs ── */
  const totem = new THREE.Group(); totem.position.set(TOTEM.x, 0, TOTEM.z); totem.rotation.y = TOTEM.yaw; totem.scale.setScalar(TOTEM.scale); scene.add(totem);
  for (const dx of [-0.75, 0.75]) box(0.18, 1.0, 0.18, dx, 0.5, 0, black, totem);
  box(2.0, 0.12, 0.7, 0, 0.06, 0, concrete, totem);
  tag(box(3.0, 3.15, 0.45, 0, 2.55, 0, mat('#1b201c'), totem), 'totem');
  box(3.08, 0.08, 0.5, 0, 4.15, 0, yellow, totem);
  const header = textCanvas('AFORO', {w: 512, h: 112, color: '#1b201c', bg: '#e4c251', size: 0.7});
  plane(2.8, 0.42, header.tex, {x: 0, y: 3.83, z: 0.231, parent: totem, rotX: 0, transparent: false});
  const segOff = new THREE.MeshStandardMaterial({color: '#2c3127', emissive: '#000000', roughness: 0.6});
  const segOn = new THREE.MeshStandardMaterial({color: '#ffd24a', emissive: '#ffb81f', emissiveIntensity: 1.6, roughness: 0.4});
  const digit = new THREE.Group(); digit.position.set(-0.78, 2.6, 0.25); totem.add(digit);
  const SW = 0.82, SH = 1.5, T = 0.15;
  const segDefs = {a: [0, SH / 2, SW, T], d: [0, -SH / 2, SW, T], g: [0, 0, SW, T],
    f: [-SW / 2, SH / 4, T, SH / 2 - 0.04], b: [SW / 2, SH / 4, T, SH / 2 - 0.04], e: [-SW / 2, -SH / 4, T, SH / 2 - 0.04], c: [SW / 2, -SH / 4, T, SH / 2 - 0.04]};
  const segMeshes = {};
  for (const [k, [x, y, w, h]] of Object.entries(segDefs)) segMeshes[k] = tag(box(w, h, 0.06, x, y, 0, segOff, digit, false), 'display');
  const leds = {};
  [['VACIO', 'VACÍO', '#3ee06a'], ['LLENO', 'LLENO', '#ff3b30'], ['CONFLICTO', 'CONFLICTO', '#ffb020'], ['RECHAZO', 'RECHAZO', '#ff7a1a']].forEach(([key, label, color], i) => {
    const y = 3.28 - i * 0.43;
    const on = new THREE.MeshStandardMaterial({color, emissive: color, emissiveIntensity: 1.8});
    const off = new THREE.MeshStandardMaterial({color: '#30352d', emissive: '#000', roughness: 0.5});
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), off); led.position.set(0.1, y, 0.24); totem.add(led); tag(led, key);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({map: whiteGlow, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0}));
    halo.scale.set(0.62, 0.62, 1); halo.position.set(0.1, y, 0.32); totem.add(halo);
    const t = textCanvas(label, {w: 512, h: 128, color: '#ecead6', size: 0.72, align: 'left'});
    tag(plane(1.2, 0.3, t.tex, {x: 0.85, y, z: 0.232, parent: totem, rotX: 0}), key);
    leds[key] = {led, on, off, halo};
  });
  const freeText = textCanvas('LIBRES 9', {w: 512, h: 112, color: '#e4c251', bg: '#121512', size: 0.62});
  plane(2.7, 0.5, freeText.tex, {x: 0, y: 1.3, z: 0.231, parent: totem, rotX: 0, transparent: false});

  /* ── Farolas, árboles y mobiliario ── */
  const lamps = [];
  // Luces reales de farola (sólo calidad Alta): se crean al elegir Alta y luego sólo se muestran u ocultan.
  const LAMP_POS = [];
  let lampLights = null;
  const bulbMat = new THREE.MeshStandardMaterial({color: '#fff6dc', emissive: '#ffd890', emissiveIntensity: 0.1});
  const poolMat = new THREE.MeshBasicMaterial({map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0});
  for (const [x, z, dir] of [[-6.5, -7.6, 1], [1.5, -7.6, 1], [9.5, -7.6, 1], [-13.4, 2.6, -1], [12.7, -1.5, 0]]) {
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    cyl(0.07, 0.1, 4.4, 0, 2.2, 0, black, g, 10);
    const ax = dir === 0 ? -0.8 : 0, az = dir === 0 ? 0 : 0.8 * dir;
    box(Math.abs(ax) + 0.08, 0.07, Math.abs(az) + 0.08, ax / 2, 4.38, az / 2, black, g);
    box(0.5, 0.12, 0.32, ax, 4.32, az, black, g);
    const bulb = box(0.4, 0.05, 0.24, ax, 4.25, az, bulbMat, g, false);
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 7.5), poolMat); pool.rotation.x = -Math.PI / 2; pool.position.set(ax, 0.06, az); g.add(pool);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({map: whiteGlow, color: '#ffd890', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0}));
    halo.scale.set(1.6, 1.6, 1); halo.position.set(ax, 4.2, az); g.add(halo);
    lamps.push({bulb, pool, halo});
    LAMP_POS.push(new THREE.Vector3(x + ax, 4.1, z + az));
  }
  const trunk = mat('#6b5640'), leaf = mat('#5f7a4a'), leafDark = mat('#4b6340');
  // Vegetación decorativa: en calidad Baja se oculta (menos geometría y sombras).
  const decor = new THREE.Group(); decor.name = 'decor'; scene.add(decor);
  for (const [x, z, s] of [[-14.2, -6.4, 1], [-14.6, 6.2, 0.9], [14.3, -6.2, 1.1], [14.6, 6.3, 0.95], [-2.5, -9.3, 0.85], [6.5, -9.4, 1]]) {
    cyl(0.12 * s, 0.17 * s, 1.7 * s, x, 0.85 * s, z, trunk, decor, 8);
    for (const [y, r, m] of [[1.9, 0.95, leaf], [2.6, 0.7, leafDark]]) {
      const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), m); crown.position.set(x, y * s, z); crown.castShadow = true; decor.add(crown);
    }
  }
  for (let x = -11; x < 12; x += 2.2) box(1.6, 0.5, 0.6, x, 0.25, -8.6, leafDark, decor);

  /* ── Autos detallados y variados ── */
  const PALETTE = ['#b8322a', '#2f5d8a', '#e6e4dc', '#9ea3a6', '#2b2e31', '#3f6b4a', '#6fa3b8', '#7a2a35', '#c9b48a'];
  const TYPES = ['sedan', 'suv', 'hatch', 'pickup'];
  const glass = new THREE.MeshStandardMaterial({color: '#1c2a33', roughness: 0.12, metalness: 0.55});
  const tire = mat('#161818', {roughness: 0.9}), rim = mat('#c3c6c4', {metalness: 0.7, roughness: 0.35}), trim = mat('#1c1f1e', {roughness: 0.6});
  const plate = mat('#f0efe6');
  const extrude = (pts, depth, material, parent, bevel = 0.05) => {
    const shape = new THREE.Shape(pts.map(([u, y]) => new THREE.Vector2(u, y)));
    const geo = new THREE.ExtrudeGeometry(shape, {depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 4});
    geo.translate(0, 0, -depth / 2); geo.rotateY(-Math.PI / 2);
    const m = new THREE.Mesh(geo, material); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  };
  const SPEC = {
    sedan: {L: 2.9, W: 1.5, r: 0.31, wu: 0.98, body: [[-1.45, .3], [1.45, .3], [1.48, .52], [1.36, .7], [.55, .8], [-1.0, .82], [-1.42, .76], [-1.48, .5]],
      cabin: [[.52, .79], [.06, 1.2], [-.62, 1.2], [-1.0, .81]], roof: [.02, -.6, 1.2], lights: .58},
    suv: {L: 3.05, W: 1.58, r: 0.37, wu: 1.0, body: [[-1.52, .36], [1.52, .36], [1.55, .64], [1.42, .9], [.7, .96], [-1.5, .98], [-1.55, .62]],
      cabin: [[.68, .95], [.3, 1.48], [-1.32, 1.48], [-1.46, .98]], roof: [.26, -1.3, 1.48], lights: .74, rails: true},
    hatch: {L: 2.5, W: 1.46, r: 0.29, wu: 0.82, body: [[-1.25, .28], [1.25, .28], [1.28, .5], [1.16, .68], [.42, .78], [-1.22, .82], [-1.28, .5]],
      cabin: [[.4, .77], [-.02, 1.22], [-1.0, 1.22], [-1.2, .82]], roof: [-.04, -.98, 1.22], lights: .56},
    pickup: {L: 3.3, W: 1.56, r: 0.36, wu: 1.1, body: [[-1.65, .36], [1.65, .36], [1.68, .62], [1.55, .86], [.8, .9], [-1.65, .9], [-1.68, .6]],
      cabin: [[.78, .89], [.42, 1.42], [-.2, 1.42], [-.28, .9]], roof: [.38, -.2, 1.42], lights: .7, bed: true},
  };
  const cars = [], homes = [];
  function makeCar(i) {
    const type = TYPES[i % TYPES.length], sp = SPEC[type], color = PALETTE[i];
    const g = new THREE.Group(); g.name = `auto-${i + 1}`;
    const paintMat = new THREE.MeshStandardMaterial({color, roughness: 0.35, metalness: 0.35});
    tag(extrude(sp.body, sp.W, paintMat, g), 'auto');
    tag(extrude(sp.cabin, sp.W - 0.16, glass, g, 0.04), 'auto');
    const [r0, r1, ry] = sp.roof;
    box(sp.W - 0.12, 0.07, Math.abs(r0 - r1) + 0.06, 0, ry + 0.035, (r0 + r1) / 2, paintMat, g);
    box(sp.W - 0.1, (ry - sp.cabin[0][1]) * 0.92, 0.09, 0, (ry + sp.cabin[0][1]) / 2, (r0 + r1) / 2 + 0.05, paintMat, g, false);
    if (sp.rails) for (const x of [-0.6, 0.6]) box(0.05, 0.06, Math.abs(r0 - r1), x, ry + 0.1, (r0 + r1) / 2, trim, g, false);
    if (sp.bed) {
      for (const x of [-sp.W / 2 + 0.05, sp.W / 2 - 0.05]) box(0.08, 0.3, 1.25, x, 1.05, -1.0, paintMat, g);
      box(sp.W - 0.05, 0.3, 0.08, 0, 1.05, -1.62, paintMat, g); box(sp.W - 0.1, 0.03, 1.25, 0, 0.92, -1.0, trim, g, false);
    }
    const L2 = sp.L / 2;
    box(sp.W + 0.06, 0.16, 0.12, 0, 0.38, L2 + 0.05, trim, g, false);
    box(sp.W + 0.06, 0.16, 0.12, 0, 0.38, -L2 - 0.05, trim, g, false);
    box(0.6, 0.14, 0.05, 0, sp.lights - 0.06, L2 + 0.06, trim, g, false);
    box(0.42, 0.13, 0.03, 0, 0.5, -L2 - 0.07, plate, g, false);
    const head = new THREE.MeshStandardMaterial({color: '#fff8e2', emissive: '#fff1c2', emissiveIntensity: 0.35});
    const tail = new THREE.MeshStandardMaterial({color: '#7a1410', emissive: '#ff2a1a', emissiveIntensity: 0.25});
    for (const x of [-1, 1]) {
      box(0.34, 0.12, 0.05, x * (sp.W / 2 - 0.24), sp.lights, L2 + 0.04, head, g, false);
      box(0.32, 0.12, 0.05, x * (sp.W / 2 - 0.22), sp.lights, -L2 - 0.04, tail, g, false);
      box(0.08, 0.08, 0.16, x * (sp.W / 2 + 0.06), sp.cabin[0][1] + 0.06, sp.cabin[0][0] - 0.12, paintMat, g, false);
    }
    const wheels = [];
    for (const x of [-1, 1]) for (const u of [sp.wu, -sp.wu]) {
      const pivot = new THREE.Group(); pivot.position.set(x * (sp.W / 2 - 0.04), sp.r, u); g.add(pivot);
      const t = new THREE.Mesh(new THREE.CylinderGeometry(sp.r, sp.r, 0.24, 18), tire); t.rotation.z = Math.PI / 2; pivot.add(t);
      const h = new THREE.Mesh(new THREE.CylinderGeometry(sp.r * 0.55, sp.r * 0.55, 0.25, 10), rim); h.rotation.z = Math.PI / 2; pivot.add(h);
      wheels.push(pivot);
    }
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 4.4), new THREE.MeshBasicMaterial({map: glowTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending}));
    beam.rotation.x = -Math.PI / 2; beam.position.set(0, 0.07, L2 + 2.3); g.add(beam);
    Object.assign(g.userData, {aforoCar: true, wheels, r: sp.r, head, tail, beam, type, color});
    scene.add(g); return g;
  }
  for (let i = 0; i < 9; i++) {
    const c = makeCar(i); c.position.set(SLOT_X(i), 0, SLOT_Z(i)); if (i >= 5) c.rotation.y = Math.PI; c.visible = false;
    cars.push(c); homes.push({position: c.position.clone(), rotation: c.rotation.y});
  }

  /* ── Movimiento de autos: una trayectoria reemplazable por auto (sin clones ni temporizadores) ── */
  let targetQ = 0, disposed = false;
  let inset = 0, insetB = 0, preset = 'perspectiva', tween = null, cinematic = false, follow = null, returnAt = 0;
  const motions = new Map();
  function finish(i, entering) {
    const c = cars[i]; c.position.copy(entering ? homes[i].position : OUTSIDE);
    c.rotation.y = entering ? homes[i].rotation : -Math.PI / 2; c.visible = entering; motions.delete(i);
  }
  function synchronize(q) {
    targetQ = q; motions.clear(); barrier.rotation.x = 0;
    cars.forEach((c, i) => { c.position.copy(homes[i].position); c.rotation.y = homes[i].rotation; c.visible = q <= 9 && i < q; });
  }
  function accept(before, after) {
    if (before > 9 || after > 9 || Math.abs(after - before) !== 1) return;
    targetQ = after;
    const entering = after > before, i = entering ? before : after, c = cars[i];
    if (reduced()) { finish(i, entering); return; }
    if (!c.visible) c.position.copy(OUTSIDE);
    const points = [c.position.clone()];
    // Una orden opuesta reorienta el mismo auto desde su posición actual.
    const lane = new THREE.Vector3(c.position.x, 0, 0);
    if (points.at(-1).distanceTo(lane) > 0.001) points.push(lane);
    const end = entering ? homes[i].position : OUTSIDE;
    const turn = new THREE.Vector3(end.x, 0, 0);
    if (points.at(-1).distanceTo(turn) > 0.001) points.push(turn);
    if (points.at(-1).distanceTo(end) > 0.001) points.push(end.clone());
    c.visible = true;
    motions.set(i, {points, entering, start: performance.now() + 250, last: c.position.clone()});
    if (cinematic) follow = {i};
  }
  const fwdTmp = new THREE.Vector3(), dTmp = new THREE.Vector3();
  function animateCars(now) {
    for (const [i, m] of motions) {
      let distance = Math.max(0, now - m.start) * 0.008, done = true;
      for (let j = 1; j < m.points.length; j++) {
        const a = m.points[j - 1], b = m.points[j], length = a.distanceTo(b);
        if (distance < length) {
          cars[i].position.lerpVectors(a, b, distance / length);
          cars[i].rotation.y = Math.abs(b.x - a.x) > 0.001 ? (b.x > a.x ? Math.PI / 2 : -Math.PI / 2) : homes[i].rotation;
          done = false; break;
        }
        distance -= length;
      }
      const c = cars[i], d = c.position.distanceTo(m.last);
      if (d > 0) {
        fwdTmp.set(Math.sin(c.rotation.y), 0, Math.cos(c.rotation.y));
        const sign = Math.sign(fwdTmp.dot(dTmp.copy(c.position).sub(m.last))) || 1;
        for (const w of c.userData.wheels) w.rotation.x += sign * d / c.userData.r;
        m.last.copy(c.position);
      }
      if (done) finish(i, m.entering);
    }
  }
  const settleReduced = () => {
    if (!reduced()) return;
    for (const [i, m] of motions) finish(i, m.entering);
    barrier.rotation.x = 0;
    for (const c of Object.values(cables)) { c.pulses = []; c.pool.forEach(p => { p.visible = false; }); }
  };
  motionPreference.addEventListener('change', settleReduced);

  /* ── Día / noche ── */
  let night = 0, nightTarget = 0;
  const DAY = {sky: ['#7fa3bd', '#cfdad6'], fog: '#c3cfcb', hemi: 2.1, sun: 3.0, sunColor: '#fff1d2', ground: '#3a4436'};
  const NIGHT = {sky: ['#050a18', '#1b2740'], fog: '#0d1424', hemi: 0.5, sun: 0.6, sunColor: '#9fb6ff', ground: '#1a201c'};
  const tmpA = new THREE.Color(), tmpB = new THREE.Color();
  const mix = (a, b, t) => tmpA.set(a).lerp(tmpB.set(b), t).getStyle();
  function applyNight(t) {
    const ctx = skyCanvas.getContext('2d'), grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, mix(DAY.sky[0], NIGHT.sky[0], t)); grad.addColorStop(1, mix(DAY.sky[1], NIGHT.sky[1], t));
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 4, 256); skyTexture.needsUpdate = true;
    scene.fog.color.set(mix(DAY.fog, NIGHT.fog, t));
    hemi.intensity = THREE.MathUtils.lerp(DAY.hemi, NIGHT.hemi, t);
    sun.intensity = THREE.MathUtils.lerp(DAY.sun, NIGHT.sun, t); sun.color.set(mix(DAY.sunColor, NIGHT.sunColor, t));
    groundMat.color.set(mix(DAY.ground, NIGHT.ground, t));
    bulbMat.emissiveIntensity = 0.1 + t * 2.6; poolMat.opacity = t * 0.6;
    for (const l of lamps) l.halo.material.opacity = t * 0.9;
    if (lampLights) for (const l of lampLights) l.intensity = t * 26;
    glassMat.emissive.set('#a88a3c'); glassMat.emissiveIntensity = t * 0.9;
    armLamp.material.emissiveIntensity = 0.4 + t * 1.5;
    for (const c of cars) { c.userData.head.emissiveIntensity = 0.35 + t * 1.8; c.userData.tail.emissiveIntensity = 0.25 + t * 1.4; }
  }
  applyNight(0);

  /* ── Cámara: presets, transición y modo cinematográfico ── */
  // Cada preset define dirección de cámara y una caja de interés; la distancia se calcula
  // proyectando las 8 esquinas para que la caja quepa en el área visible (sin el panel).
  const PRESETS = {
    perspectiva: {dir: [0.3, 0.92, 0.8], box: [[-13.5, 0, -8.6], [12.4, 1.2, 12.2]], margin: 1.0},
    planta: {dir: [0, 1, 0.0001], box: [[-13.5, 0, -8.6], [12.4, 0, 12.2]], margin: 1.02},
    caseta: {dir: [0.78, 0.55, 1.0], box: [[-13.6, 0, -5.6], [-7.6, 2.9, 11.2]], margin: 1.02},
    totem: {dir: [Math.sin(TOTEM.yaw), 0.26, Math.cos(TOTEM.yaw)], box: [[TOTEM.x - 1.9, 1.2, TOTEM.z - 0.3], [TOTEM.x + 1.9, 5.6, TOTEM.z + 0.3]], margin: 1.1},
  };
  function viewSize() { const w = host.clientWidth || 1, h = host.clientHeight || 1; return {w, h, vw: Math.max(1, w - inset), vh: Math.max(1, h - insetB)}; }
  const fitCam = new THREE.PerspectiveCamera();
  function presetPose(name) {
    const p = PRESETS[name], {vw, vh, h} = viewSize();
    const [a, b] = p.box, target = new THREE.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    const dir = new THREE.Vector3(...p.dir).normalize();
    // El fov vertical abarca h + insetB píxeles (view offset); el área útil mide vw × vh.
    const tan0 = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / p.margin, fullH = h + insetB;
    const tanV = tan0 * vh / fullH, tanH = tan0 * vw / fullH;
    const corners = [];
    for (const x of [a[0], b[0]]) for (const y of [a[1], b[1]]) for (const z of [a[2], b[2]]) corners.push(new THREE.Vector3(x, y, z));
    const fits = d => {
      fitCam.position.copy(target).addScaledVector(dir, d); fitCam.lookAt(target); fitCam.updateMatrixWorld();
      const inv = fitCam.matrixWorldInverse;
      return corners.every(c => { const v = c.clone().applyMatrix4(inv); const z = -v.z; return z > 0.5 && Math.abs(v.x / z) <= tanH && Math.abs(v.y / z) <= tanV; });
    };
    let lo = 2, hi = 300;
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (fits(mid)) hi = mid; else lo = mid; }
    return {pos: target.clone().addScaledVector(dir, hi), target};
  }
  function goTo(pos, target, dur = 900) {
    if (reduced() || dur === 0) { camera.position.copy(pos); controls.target.copy(target); camera.lookAt(target); controls.update(); tween = null; return; }
    tween = {p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: target, start: performance.now(), dur};
  }
  function setPreset(name, dur = 900) {
    if (!PRESETS[name]) return;
    preset = name; if (follow) { follow = null; onFollow?.(false); } controls.enabled = true;
    const pose = presetPose(name); goTo(pose.pos, pose.target, dur);
  }
  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const followPos = new THREE.Vector3(), followLook = new THREE.Vector3(), lift = new THREE.Vector3(3.2, 6.2, 4.2);
  function updateCamera(now) {
    if (follow && cinematic && !reduced()) {
      const c = cars[follow.i], m = motions.get(follow.i);
      if (m) {
        if (!follow.on) { follow.on = true; onFollow?.(true); }
        controls.enabled = false; tween = null; returnAt = now + 1200;
        const going = m.points.at(-1).clone().sub(c.position);
        const dir = going.lengthSq() > 0.01 ? going.normalize() : fwdTmp.set(Math.sin(c.rotation.y), 0, Math.cos(c.rotation.y));
        followPos.copy(c.position).addScaledVector(dir, -7.5).add(lift);
        followLook.copy(c.position).addScaledVector(dir, 2.0).setY(0.6);
        camera.position.lerp(followPos, 0.06); controls.target.lerp(followLook, 0.1); camera.lookAt(controls.target);
        return;
      }
      if (now > returnAt) { follow = null; onFollow?.(false); setPreset(preset, 1300); }
      return;
    }
    if (tween) {
      const t = Math.min(1, (now - tween.start) / tween.dur), k = ease(t);
      camera.position.lerpVectors(tween.p0, tween.p1, k); controls.target.lerpVectors(tween.t0, tween.t1, k);
      camera.lookAt(controls.target);
      if (t >= 1) tween = null;
      return;
    }
    controls.update();
  }

  /* ── Calidad gráfica (src/quality.js decide el nivel; aquí sólo se aplica, sin recrear el renderer) ── */
  let quality = {level: 'inicial', shadows: true, shadowMapSize: 1024, maxPixelRatio: 1.75, lampLights: false, decor: true};
  function setQuality(level, cfg) {
    const shadowsChanged = cfg.shadows !== renderer.shadowMap.enabled;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, cfg.maxPixelRatio));
    renderer.shadowMap.enabled = cfg.shadows; sun.castShadow = cfg.shadows;
    if (sun.shadow.mapSize.x !== cfg.shadowMapSize) {
      sun.shadow.mapSize.set(cfg.shadowMapSize, cfg.shadowMapSize);
      sun.shadow.map?.dispose(); sun.shadow.map = null; // se regenera con el nuevo tamaño
    }
    if (cfg.lampLights && !lampLights) {
      lampLights = LAMP_POS.map(p => { const l = new THREE.PointLight(0xffd890, 0, 13, 2); l.position.copy(p); scene.add(l); return l; });
    }
    if (lampLights) for (const l of lampLights) { l.visible = cfg.lampLights; l.intensity = night * 26; }
    decor.visible = cfg.decor;
    // Activar/desactivar sombras cambia los shaders: se marca cada material para recompilar una vez.
    if (shadowsChanged) scene.traverse(o => { const m = o.material; if (m) for (const x of Array.isArray(m) ? m : [m]) x.needsUpdate = true; });
    quality = {level, ...cfg};
    resize();
  }

  /* ── Tamaño: ResizeObserver, DPR acotado, desplazamiento por el panel ── */
  function resize() {
    const {w, h} = viewSize();
    renderer.setSize(w, h, false);
    // Desplaza el centro óptico hacia el área visible (sin el panel ni los subtítulos de la demo).
    const fullW = w + inset, fullH = h + insetB;
    camera.aspect = fullW / fullH;
    if (inset > 0 || insetB > 0) camera.setViewOffset(fullW, fullH, inset, insetB, w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  let lastW = 0, lastH = 0;
  const observer = new ResizeObserver(() => {
    const {w, h} = viewSize(); if (w === lastW && h === lastH) return;
    lastW = w; lastH = h; resize(); if (!follow) setPreset(preset, 0);
  });
  observer.observe(host); resize(); setPreset('perspectiva', 0);

  /* ── Señales → display, LEDs, cables y pulsos (sólo cuando cambian) ── */
  let prev = null;
  const STAGE_MS = 280, PULSE_MS = 900;
  function firePulse(key, delay) {
    const c = cables[key]; c.count++;
    if (reduced()) return;
    c.pulses.push({t0: performance.now() + delay});
    if (c.pulses.length > c.pool.length) c.pulses.shift();
  }
  function update(s) {
    const q = s.q;
    // accepted() ya fijó targetQ para una transición animada; cualquier otro cambio (RESET, demo instantánea) sincroniza.
    if (q == null) { if (targetQ !== 0 || motions.size) synchronize(0); }
    else if (q !== targetQ) synchronize(q);
    slots.forEach((m, i) => { const occ = q != null && q <= 9 && i < q; m.material.color.set(occ ? '#e4c251' : '#7fd18b'); m.material.emissive.set(occ ? '#5a4508' : '#1d5a27'); });
    for (const k of 'abcdefg') segMeshes[k].material = s.segments.includes(k) ? segOn : segOff;
    for (const [k, l] of Object.entries(leds)) { const on = s[k] === 1; l.led.material = on ? l.on : l.off; l.halo.material.opacity = on ? 0.95 : 0; }
    freeText.draw(q == null ? 'Q INDEFINIDO' : q > 9 ? 'INVÁLIDO' : q === 9 ? 'LLENO' : `LIBRES ${9 - q}`, q === 9 ? '#ff6b5e' : '#e4c251');
    const levels = {'cable-E': s.ENTRADA, 'cable-S': s.SALIDA, 'cable-CLK': s.CLK, 'cable-LE': s.LE, 'cable-LS': s.LS, 'cable-UP': s.UP, 'cable-DN': s.DN, 'cable-Q': q ? 1 : 0, 'cable-SEG': s.segments ? 1 : 0};
    for (const [k, c] of Object.entries(cables)) { c.level = levels[k] === 1 ? 1 : 0; c.tubeMat.emissiveIntensity = c.level ? 1.1 : 0.05; c.tubeMat.color.set(c.level ? c.color : '#2f3530'); }
    if (prev) {
      const fired = [];
      if (s.ENTRADA === 1 && prev.ENTRADA !== 1) { fired.push('cable-E'); buttons.ENTRADA.press = 1; }
      if (s.SALIDA === 1 && prev.SALIDA !== 1) { fired.push('cable-S'); buttons.SALIDA.press = 1; }
      if (s.CLK === 1 && prev.CLK !== 1) { fired.push('cable-CLK'); buttons.CLK.press = 1; }
      if (s.LE !== prev.LE) fired.push('cable-LE');
      if (s.LS !== prev.LS) fired.push('cable-LS');
      if (s.UP !== prev.UP) fired.push('cable-UP');
      if (s.DN !== prev.DN) fired.push('cable-DN');
      if (s.q !== prev.q) fired.push('cable-Q');
      if (s.segments !== prev.segments) fired.push('cable-SEG');
      if (fired.length) {
        const base = Math.min(...fired.map(k => cables[k].stage));
        for (const k of fired) firePulse(k, (cables[k].stage - base) * STAGE_MS);
      }
    }
    prev = {...s};
    host.setAttribute('aria-label', `Estacionamiento 3D: ${q != null && q <= 9 ? q : 'estado indefinido'} de 9 plazas ocupadas. Autos, barrera y pulsos son representación didáctica; el aforo cambia en el flanco de reloj.`);
  }
  function animatePulses(now) {
    for (const c of Object.values(cables)) {
      c.pool.forEach(p => { p.visible = false; });
      c.pulses = c.pulses.filter(p => now - p.t0 < PULSE_MS);
      c.pulses.forEach((p, idx) => {
        const u = (now - p.t0) / PULSE_MS; if (u < 0) return;
        const g = c.pool[idx]; g.visible = true; c.path.getPointAt(Math.min(1, u), g.position); g.position.y += 0.12;
      });
    }
    for (const b of Object.values(buttons)) {
      b.press = Math.max(0, b.press - 0.05);
      b.cap.position.y = 0.47 - b.press * 0.12; b.cap.material.emissiveIntensity = 0.15 + b.press * 1.2;
    }
  }

  /* ── Tooltip por raycast ── */
  const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
  let hoverEvt = null, hoverKey = null;
  const onMove = e => { hoverEvt = e; };
  const onLeave = () => { hoverEvt = null; if (hoverKey) { hoverKey = null; onHover?.(null); } };
  renderer.domElement.addEventListener('pointermove', onMove);
  renderer.domElement.addEventListener('pointerleave', onLeave);
  const visibleChain = o => { for (let p = o; p; p = p.parent) if (p.visible === false && !p.userData.info?.startsWith?.('cable')) return false; return true; };
  function pickHover() {
    if (!hoverEvt) return;
    const e = hoverEvt; hoverEvt = null;
    const r = renderer.domElement.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(hoverables, false).find(h => h.object.userData.info.startsWith('cable') || visibleChain(h.object));
    const key = hit ? hit.object.userData.info : null;
    renderer.domElement.style.cursor = key ? 'help' : '';
    if (key || hoverKey) { hoverKey = key; onHover?.(key ? {key, x: e.clientX, y: e.clientY} : null); }
  }

  /* ── Bucle de render (se pausa cuando la vista 3D no es visible) ── */
  let active = true, frames = 0, last = performance.now();
  function frame() {
    if (disposed) return;
    const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (night !== nightTarget) {
      night = reduced() ? nightTarget : THREE.MathUtils.clamp(night + Math.sign(nightTarget - night) * dt * 1.4, 0, 1);
      if (Math.abs(night - nightTarget) < 0.01) night = nightTarget;
      applyNight(night);
    }
    animateCars(now); animatePulses(now);
    for (const [i, c] of cars.entries()) c.userData.beam.material.opacity = motions.has(i) ? 0.6 * night : 0;
    const target = motions.size ? -Math.PI * 0.43 : 0;
    barrier.rotation.x = reduced() ? 0 : THREE.MathUtils.lerp(barrier.rotation.x, target, 0.12);
    updateCamera(now); pickHover();
    renderer.render(scene, camera); frames++;
  }
  renderer.setAnimationLoop(frame);

  return {
    update,
    accepted: accept,
    reset() { synchronize(0); },
    sync(q) { synchronize(q ?? 0); },
    setPreset,
    setCinematic(on) { cinematic = Boolean(on); if (!cinematic && follow) { follow = null; onFollow?.(false); setPreset(preset, 900); } },
    setNight(on, instant = false) { nightTarget = on ? 1 : 0; if (instant || reduced()) { night = nightTarget; applyNight(night); } },
    setInset(px, bottom = 0) { const v = Math.max(0, Math.round(px)), b = Math.max(0, Math.round(bottom)); if (v === inset && b === insetB) return; inset = v; insetB = b; resize(); if (!follow) setPreset(preset, 500); },
    setQuality,
    frameCount: () => frames,
    isActive: () => active,
    glContext: () => renderer.getContext(),
    setActive(on) { if (on === active) return; active = on; renderer.setAnimationLoop(on ? frame : null); if (on) { last = performance.now(); resize(); } },
    stats() {
      return {webgl: renderer.getContext() instanceof WebGL2RenderingContext, drawCalls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
        visibleCars: cars.filter(c => c.visible).length, targetCars: targetQ <= 9 ? targetQ : 0, movingCars: motions.size, slots: slots.length,
        night: nightTarget === 1, nightLevel: night, preset, cinematic, following: Boolean(follow?.on), active, frames,
        pulses: Object.fromEntries(Object.entries(cables).map(([k, c]) => [k, c.count])), activePulses: Object.values(cables).reduce((n, c) => n + c.pulses.length, 0),
        canvas: {w: renderer.domElement.width, h: renderer.domElement.height}, pixelRatio: renderer.getPixelRatio(),
        quality: quality.level, shadows: renderer.shadowMap.enabled, sunCastShadow: sun.castShadow, shadowMapSize: sun.shadow.mapSize.x,
        lampLights: lampLights ? lampLights.filter(l => l.visible).length : 0, decor: decor.visible,
        segments: Object.entries(segMeshes).filter(([, m]) => m.material === segOn).map(([k]) => k).join(''),
        leds: Object.fromEntries(Object.entries(leds).map(([k, l]) => [k, l.led.material === l.on ? 1 : 0])),
        carTypes: cars.map(c => c.userData.type), carColors: cars.map(c => c.userData.color)};
    },
    dispose() {
      disposed = true; motions.clear(); motionPreference.removeEventListener('change', settleReduced); observer.disconnect();
      renderer.domElement.removeEventListener('pointermove', onMove); renderer.domElement.removeEventListener('pointerleave', onLeave);
      controls.dispose(); renderer.setAnimationLoop(null); sun.shadow.map?.dispose(); renderer.dispose();
    },
  };
}
