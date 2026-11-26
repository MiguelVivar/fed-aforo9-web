import {Model,bits} from './model.js';
import {createParking} from './scene.js';
const $=id=>document.getElementById(id),m=new Model(),history=[];
let parking=null,step=0,sequence=0;
const segmentPaths={a:'20,8 80,8 88,16 80,24 20,24 12,16',b:'82,26 90,18 96,26 96,70 88,78 80,70',c:'82,90 90,82 96,90 96,134 88,142 80,134',d:'20,136 80,136 88,144 80,152 20,152 12,144',e:'4,90 12,82 20,90 20,134 12,142 4,134',f:'4,26 12,18 20,26 20,70 12,78 4,70',g:'20,72 80,72 88,80 80,88 20,88 12,80'};
$('segments').innerHTML=Object.entries(segmentPaths).map(([s,points])=>`<polygon id="seg-${s}" class="seg" points="${points}"/>`).join('');
$('spaces').innerHTML=Array.from({length:9},(_,i)=>`<span class="space" id="space-${i}">${String(i+1).padStart(2,'0')}</span>`).join('');
try{parking=createParking($('scene'));$('render-label').textContent='WEBGL · LOCAL';}
catch(e){$('scene-error').hidden=false;$('render-label').textContent='3D NO DISPONIBLE';console.error(e);}
function feedback(text){$('feedback').textContent=text;}
function record(action,before,last=null){
  const result=m.RESET||action==='RESET'?'RESET':last?.INV?'RECUPERACIÓN':m.CONF?'CONFLICTO':m.RECH?'RECHAZO':m.q>before?'ENTRADA':m.q<before?'SALIDA':'RETENCIÓN';
  history.unshift({step:++sequence,action,before,after:m.q,LE:last?.LE??0,LS:last?.LS??0,result});history.splice(100);
  if(result==='RESET')parking?.reset();
  else if(last&&m.q!==before&&!last.INV)parking?.accepted(before,m.q);
  $('trace-empty').hidden=true;
  $('trace').innerHTML=history.map(r=>`<tr><td>${String(r.step).padStart(2,'0')}</td><td>${r.action}</td><td>${r.before} → ${r.after}</td><td>${r.LE} / ${r.LS}</td><td>${r.result}</td></tr>`).join('');
}
function signalRow(target,values){$(target).innerHTML=Object.entries(values).map(([k,v])=>`<span class="bit ${v?'active':''}">${k}<strong>${v}</strong></span>`).join('');}
function render(){
  const s=m.signals();$('count').textContent=m.q<=9?m.q:'INV';$('available').textContent=m.q<=9?9-m.q:'—';
  $('bcd').textContent=bits(m.q).join('');$('display').setAttribute('aria-label',`Display: ${m.q<=9?m.q:'patrón indiferente, estado inválido'}`);
  for(const seg of 'abcdefg')$('seg-'+seg).classList.toggle('on',s.segments.includes(seg));
  for(const [id,value] of [['empty',s.VACIO],['full',s.LLENO],['conflict',m.CONF],['reject',m.RECH]]){const el=$('led-'+id);el.classList.toggle('active',Boolean(value));el.querySelector('b').textContent=value;}
  $('clock-state').textContent=`CLK ${m.CLK} · ${m.RESET?'RESET ACTIVO':m.CLK?'CAPTURA BLOQUEADA':'CAPTURA HABILITADA'}`;
  for(let i=0;i<9;i++){const occupied=m.q<=9&&i<m.q;$('space-'+i).classList.toggle('occupied',occupied);$('space-'+i).setAttribute('aria-label',`Plaza ${i+1}: ${m.q>9?'estado inválido':occupied?'ocupada':'libre'}`);}
  signalRow('latches',{E:m.E,S:m.S,LE:m.LE,LS:m.LS});signalRow('control-signals',{UP:s.UP,DN:s.DN,INV:s.INV});
  $('jk').innerHTML=[3,2,1,0].map(i=>`<tr><td>Q${i}</td>${[(m.q>>i)&1,s.jk['J'+i],s.jk['K'+i]].map(v=>`<td class="${v?'one':''}">${v}</td>`).join('')}</tr>`).join('');
  $('hold-reset').textContent=`RESET mantenido: ${m.RESET}`;$('hold-reset').setAttribute('aria-pressed',String(Boolean(m.RESET)));
  $('inject').disabled=Boolean(m.RESET);
  $('phase').textContent=['01 / CAPTURAR SOLICITUD','02 / OBSERVAR LE, LS Y J/K','03 / FLANCO APLICADO · VOLVER A CLK 0'][step];
  parking?.update(m.q,s.segments);
}
function pulse(e,s){
  m.pulse(e,s);if($('mode').value==='step'&&!m.CLK&&!m.RESET)step=1;
  feedback(m.RESET?'Pulso ignorado: RESET está activo.':m.CLK?'Pulso ignorado: CLK = 1 bloquea la captura.':`Solicitud retenida: LE = ${m.LE}, LS = ${m.LS}. El conteo aún es ${m.q}.`);render();
}
function clock(high){const before=m.q,old=m.CLK;m.pins({CLK:high});
  if(!old&&high&&!m.RESET){record('CLK ↑',before,m.last);feedback(`Flanco de subida: ${before} → ${m.q}. ${m.CONF?'CONFLICTO: solicitudes simultáneas.':m.RECH?'RECHAZO: límite de aforo.':m.last?.INV?'Estado inválido recuperado.':'Solicitudes consumidas.'}`);}
  else feedback(high?'CLK permanece alto; no hay un nuevo flanco.':'CLK = 0. Captura habilitada si RESET = 0.');render();
}
$('entry').onclick=()=>pulse(1,0);$('exit').onclick=()=>pulse(0,1);$('both').onclick=()=>pulse(1,1);
$('clock').onclick=()=>{if(m.CLK)m.pins({CLK:0});clock(1);m.pins({CLK:0});step=0;render();};
$('reset').onclick=()=>{const before=m.q;const held=m.RESET;m.reset();if(held)m.pins({RESET:1});record('RESET',before);step=0;feedback('RESET asíncrono: Q = 0000, LE = LS = 0 e indicadores borrados.');render();};
$('mode').onchange=()=>{const guided=$('mode').value==='step';$('step-controls').hidden=!guided;$('clock').hidden=guided;step=m.CLK?2:m.LE||m.LS?1:0;render();};
$('next').onclick=()=>{if(step===0){feedback('Primero envía ENTRADA, SALIDA o E + S para capturar una solicitud.');return;}if(step===1){clock(1);step=2;}else{clock(0);step=0;}render();};
$('rise').onclick=()=>{clock(1);if($('mode').value==='step')step=2;render();};$('fall').onclick=()=>{clock(0);step=0;render();};
$('hold-reset').onclick=()=>{const before=m.q;m.pins({RESET:1-m.RESET});if(m.RESET)record('RESET',before);step=m.CLK?2:0;feedback(m.RESET?'RESET sostenido: captura bloqueada y estado borrado.':'RESET liberado.');render();};
$('inject').onclick=()=>{m.q=Number($('invalid').value);feedback(`Estado ${bits(m.q).join('')} inyectado. INV = 1; aplica un flanco para recuperar 0000.`);render();};
for(const [id,top] of [['view-iso',false],['view-top',true]])$(id).onclick=()=>{parking?.view(top);$('view-iso').setAttribute('aria-pressed',String(!top));$('view-top').setAttribute('aria-pressed',String(top));};
$('download').onclick=()=>{const csv=['paso,accion,q_antes,q_despues,LE,LS,resultado',...history.slice().reverse().map(r=>[r.step,r.action,r.before,r.after,r.LE,r.LS,r.result].join(','))].join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='aforo9-traza.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
render();
// Read-only diagnostics for independent browser evidence. No state setter.
window.aforo9=Object.freeze({snapshot:()=>({q:m.q,LE:m.LE,LS:m.LS,CLK:m.CLK,RESET:m.RESET,CONF:m.CONF,RECH:m.RECH,signals:m.signals(),scene:parking?.stats()??null,history:history.map(r=>({...r}))})});
window.addEventListener('pagehide',()=>parking?.dispose(),{once:true});
