import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

/** Procedural geometry and canvas textures: no network assets or loaders. */
export function createParking(host){
  const scene=new THREE.Scene();scene.background=new THREE.Color('#232923');
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
  const camera=new THREE.OrthographicCamera(-16,16,10,-10,.1,120);camera.position.set(19,22,25);
  const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,0,0);
  controls.enableDamping=true;controls.enablePan=false;controls.minZoom=.65;controls.maxZoom=1.8;
  controls.maxPolarAngle=Math.PI/2.15;controls.minPolarAngle=.02;controls.enableZoom=false;
  const hemi=new THREE.HemisphereLight(0xf5f4de,0x5b6758,2.4);scene.add(hemi);
  const sun=new THREE.DirectionalLight(0xfff0cd,3.2);sun.position.set(-8,22,12);sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.1,far:60});sun.shadow.bias=-.0004;scene.add(sun);
  const mat=color=>new THREE.MeshStandardMaterial({color,roughness:.85});
  const asphalt=mat('#414642'),concrete=mat('#aaa99a'),yellow=mat('#e4c251'),paint=mat('#dedcc0'),black=mat('#222923'),glass=mat('#57706d');
  const materials={asphalt,concrete,yellow,paint,black,glass};
  function box(w,h,d,x,y,z,m,parent=scene){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
  box(24,.55,14,0,-.45,0,mat('#30362e'));box(23.3,.12,13.3,0,-.1,0,asphalt);
  box(23.7,.12,.35,0,.03,-6.6,concrete);box(23.7,.12,.35,0,.03,6.6,concrete);
  box(.35,.12,13,-11.65,.03,0,concrete);box(.35,.12,13,11.65,.03,0,concrete);
  function label(text,w=256,h=128,color='#dddcc2',bg=null){
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d');
    if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);}ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`bold ${Math.round(h*.52)}px Arial`;ctx.fillText(text,w/2,h/2);
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({map:texture,transparent:!bg,side:THREE.DoubleSide});
  }
  function groundText(text,x,z,w=1.3,d=.65){const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,d),label(text));mesh.rotation.x=-Math.PI/2;mesh.position.set(x,.04,z);scene.add(mesh);return mesh;}
  const slots=[],cars=[];
  function car(color){
    const g=new THREE.Group(),body=mat(color);
    box(1.55,.5,2.75,0,.47,0,body,g);box(1.27,.48,1.5,0,.94,-.1,body,g);
    box(1.29,.38,.64,0,.96,-.66,glass,g);box(1.29,.38,.39,0,.96,.62,glass,g);
    box(1.31,.3,.95,0,1,-.03,glass,g);box(1.3,.08,1.05,0,1.23,-.05,body,g);
    for(const x of [-.78,.78])for(const z of [-.85,.85]){const tire=new THREE.Mesh(new THREE.CylinderGeometry(.29,.29,.2,16),black);tire.rotation.z=Math.PI/2;tire.position.set(x,.3,z);g.add(tire);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.21,12),concrete);hub.rotation.z=Math.PI/2;hub.position.copy(tire.position);g.add(hub);}
    for(const x of [-.5,.5]){box(.3,.14,.04,x,.54,1.39,paint,g);box(.3,.13,.04,x,.54,-1.39,mat('#ad5b46'),g);}
    box(1.25,.12,.08,0,.32,1.4,black,g);scene.add(g);return g;
  }
  const colors=['#bbaa72','#a1b5ac','#b16c53','#d2d0bd','#7b8b6e','#b9a28a','#8f9e9e','#c7b866','#c7c1a9'];
  for(let i=0;i<9;i++){
    const upper=i<5,index=upper?i:i-5,x=-6.6+index*3.25,z=upper?-3.7:3.7;
    box(2.85,.025,.075,x,.025,z+(upper?-1.95:1.95),paint);
    for(const dx of [-1.45,1.45])box(.075,.025,4,x+dx,.025,z,paint);
    box(1.65,.13,.2,x,.1,z+(upper?-1.52:1.52),yellow);
    groundText(String(i+1).padStart(2,'0'),x,z+(upper?1.28:-1.28));
    const indicator=box(.8,.025,.14,x,.03,z+(upper?2.05:-2.05),mat('#94b79a'));slots.push(indicator);
    const vehicle=car(colors[i]);vehicle.position.set(x,0,z);if(!upper)vehicle.rotation.y=Math.PI;vehicle.visible=false;cars.push(vehicle);
  }
  for(let x=-8;x<9;x+=2)box(.9,.022,.07,x,.02,0,yellow);
  groundText('→',-5,0,1.4,.9);groundText('→',5,0,1.4,.9);
  groundText('AFORO 9',1,-6.05,5,.55);
  // Pedestrian crossing and entrance lane.
  for(let z=-1.5;z<=1.5;z+=.6)box(1.05,.025,.28,-10,.03,z,paint);
  box(.6,1.25,.65,-8.7,.625,-1.8,yellow);box(.64,.17,.69,-8.7,1.31,-1.8,black);
  const barrier=new THREE.Group();barrier.position.set(-8.7,1.35,-1.8);scene.add(barrier);
  box(.15,.16,3.7,0,0,1.85,paint,barrier);
  for(let z=.2;z<3.7;z+=.65)box(.17,.18,.28,0,0,z,yellow,barrier);
  // Guard kiosk, entry marker and a physical scoreboard.
  box(1.8,1.85,1.75,-10.1,.925,-4.1,mat('#7b8673'));
  box(1.9,.18,1.9,-10.1,1.94,-4.1,black);box(1.3,.65,.04,-10.1,1.24,-3.21,glass);
  box(.04,.65,1.1,-9.18,1.24,-4.1,glass);
  const parkSign=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.1),label('P',128,128,'#262b23','#e4c251'));
  parkSign.position.set(-10.1,2.8,-4.1);scene.add(parkSign);box(.08,1.2,.08,-10.1,2.15,-4.17,black);
  const board=new THREE.Group();board.position.set(8.1,0,3.7);scene.add(board);
  for(const x of [-1.05,1.05])box(.12,2.5,.12,x,1.25,0,black,board);
  box(3.2,2,.24,0,2.55,0,black,board);
  const boardCanvas=document.createElement('canvas');boardCanvas.width=512;boardCanvas.height=320;
  const boardTexture=new THREE.CanvasTexture(boardCanvas);boardTexture.colorSpace=THREE.SRGBColorSpace;
  const boardFace=new THREE.Mesh(new THREE.PlaneGeometry(3.05,1.9),new THREE.MeshBasicMaterial({map:boardTexture}));boardFace.position.set(0,2.55,.13);board.add(boardFace);
  function paintBoard(q,segments){
    const c=boardCanvas.getContext('2d');c.fillStyle='#20281f';c.fillRect(0,0,512,320);c.fillStyle='#d7d4ad';c.font='26px monospace';c.textAlign='center';c.fillText('AFORO / 09',256,45);
    const rects={a:[219,70,74,12],b:[294,82,12,74],c:[294,171,12,74],d:[219,246,74,12],e:[206,171,12,74],f:[206,82,12,74],g:[219,158,74,12]};
    for(const [s,r] of Object.entries(rects)){c.fillStyle=segments.includes(s)?'#e6c34b':'#3a4330';c.fillRect(...r);}
    c.font='19px monospace';c.fillStyle='#c9d2bd';c.fillText(q>9?'ESTADO INVALIDO':q===9?'LLENO':q===0?'VACIO':'DISPONIBLE',256,293);boardTexture.needsUpdate=true;
  }
  // Low-poly landscaping and bollards establish scale without remote models.
  for(const [x,z] of [[-10.3,5.2],[10.2,-5.2],[10.2,5.3]]){
    box(1.1,.22,1.1,x,.1,z,concrete);box(.17,1.7,.17,x,.9,z,mat('#776348'));
    for(const [y,r] of [[1.9,.9],[2.5,.65]]){const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),mat('#697e50'));crown.position.set(x,y,z);crown.castShadow=true;scene.add(crown);}
  }
  for(const x of [-8.1,8.1]){box(.09,3.5,.09,x,1.75,-6,black);box(1,.12,.4,x,3.5,-5.8,concrete);}
  for(const z of [2.2,3,3.8]){box(.13,.65,.13,-8.8,.33,z,yellow);box(.14,.12,.14,-8.8,.42,z,black);}
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),mat('#232923'));ground.rotation.x=-Math.PI/2;ground.position.y=-.75;ground.receiveShadow=true;scene.add(ground);
  let disposed=false,targetQ=0;
  const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
  const homes=cars.map(c=>({position:c.position.clone(),rotation:c.rotation.y}));
  // One replaceable trajectory per existing car: no timers, clones or stale callbacks.
  const motions=new Map(),outside=new THREE.Vector3(-14,0,0);
  function finish(i,entering){
    const c=cars[i];c.position.copy(entering?homes[i].position:outside);
    c.rotation.y=entering?homes[i].rotation:-Math.PI/2;c.visible=entering;motions.delete(i);
  }
  function synchronize(q){
    targetQ=q;motions.clear();barrier.rotation.x=0;
    cars.forEach((c,i)=>{c.position.copy(homes[i].position);c.rotation.y=homes[i].rotation;c.visible=q<=9&&i<q;});
  }
  function accept(before,after){
    if(before>9||after>9||Math.abs(after-before)!==1)return;
    targetQ=after;
    const entering=after>before,i=entering?before:after,c=cars[i];
    if(motionPreference.matches){finish(i,entering);return;}
    if(!c.visible)c.position.copy(outside);
    const points=[c.position.clone()];
    // Reverse/retarget a burst from the current position, never from an old callback.
    const lane=new THREE.Vector3(c.position.x,0,0);
    if(points.at(-1).distanceTo(lane)>.001)points.push(lane);
    const end=entering?homes[i].position:outside;
    const turn=new THREE.Vector3(end.x,0,0);
    if(points.at(-1).distanceTo(turn)>.001)points.push(turn);
    if(points.at(-1).distanceTo(end)>.001)points.push(end.clone());
    c.visible=true;
    motions.set(i,{points,entering,start:performance.now()+250});
  }
  function animateCars(now){
    for(const [i,m] of motions){
      let distance=Math.max(0,now-m.start)*.008,done=true;
      for(let j=1;j<m.points.length;j++){
        const a=m.points[j-1],b=m.points[j],length=a.distanceTo(b);
        if(distance<length){
          cars[i].position.lerpVectors(a,b,distance/length);
          // Back into each bay, preserving the original parked heading.
          cars[i].rotation.y=Math.abs(b.x-a.x)>.001?(b.x>a.x?Math.PI/2:-Math.PI/2):homes[i].rotation;
          done=false;break;
        }
        distance-=length;
      }
      if(done)finish(i,m.entering);
    }
  }
  const reduceMotion=()=>{if(motionPreference.matches){for(const [i,m] of motions)finish(i,m.entering);barrier.rotation.x=0;}};
  motionPreference.addEventListener('change',reduceMotion);
  const resize=()=>{const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);const span=host.clientWidth<500?17:18.5;camera.left=-span;camera.right=span;camera.top=span*h/w;camera.bottom=-span*h/w;camera.updateProjectionMatrix();};
  const observer=new ResizeObserver(resize);observer.observe(host);resize();
  renderer.setAnimationLoop(()=>{
    if(disposed)return;
    animateCars(performance.now());controls.update();const target=motions.size?-Math.PI*.43:0;
    barrier.rotation.x=motionPreference.matches?0:THREE.MathUtils.lerp(barrier.rotation.x,target,.12);
    renderer.render(scene,camera);
  });
  return {
    update(q,segments){if(q!==targetQ)synchronize(q);slots.forEach((s,i)=>s.material.color.set(q<=9&&i<q?'#e4c251':'#94b79a'));paintBoard(q,segments);host.setAttribute('aria-label',`Estacionamiento 3D: ${q<=9?q:'estado inválido'}, de nueve plazas. Trayectorias y barrera didácticas; el aforo cambia al flanco.`);},
    accepted:accept,
    reset(){synchronize(0);},
    view(top){camera.position.set(...(top?[0,30,.01]:[19,22,25]));camera.zoom=1;controls.target.set(0,0,0);controls.update();},
    stats(){return {webgl:renderer.getContext() instanceof WebGL2RenderingContext,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,visibleCars:cars.filter(c=>c.visible).length,targetCars:targetQ<=9?targetQ:0,movingCars:motions.size,slots:slots.length};},
    dispose(){disposed=true;motions.clear();motionPreference.removeEventListener('change',reduceMotion);observer.disconnect();controls.dispose();renderer.setAnimationLoop(null);renderer.dispose();}
  };
}
