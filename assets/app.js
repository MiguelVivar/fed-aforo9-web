(()=>{var hm=Object.defineProperty;var dm=(n,e)=>{for(var t in e)hm(n,t,{get:e[t],enumerable:!0})};var En={sourceSHA256:"5141ab6fd41af89ac4dae77b915c1a55d9bb66192e09a9de3215115d20c17c62",up:{J3:{variables:["Q3","Q2","Q1","Q0"],terms:["-111"],expression:"Q2\xB7Q1\xB7Q0"},K3:{variables:["Q3","Q2","Q1","Q0"],terms:["---1"],expression:"Q0"},J2:{variables:["Q3","Q2","Q1","Q0"],terms:["--11"],expression:"Q1\xB7Q0"},K2:{variables:["Q3","Q2","Q1","Q0"],terms:["--11"],expression:"Q1\xB7Q0"},J1:{variables:["Q3","Q2","Q1","Q0"],terms:["0--1"],expression:"Q3'\xB7Q0"},K1:{variables:["Q3","Q2","Q1","Q0"],terms:["---1"],expression:"Q0"},J0:{variables:["Q3","Q2","Q1","Q0"],terms:["----"],expression:"1"},K0:{variables:["Q3","Q2","Q1","Q0"],terms:["----"],expression:"1"}},dn:{J3:{variables:["Q3","Q2","Q1","Q0"],terms:["-000"],expression:"Q2'\xB7Q1'\xB7Q0'"},K3:{variables:["Q3","Q2","Q1","Q0"],terms:["---0"],expression:"Q0'"},J2:{variables:["Q3","Q2","Q1","Q0"],terms:["1--0"],expression:"Q3\xB7Q0'"},K2:{variables:["Q3","Q2","Q1","Q0"],terms:["--00"],expression:"Q1'\xB7Q0'"},J1:{variables:["Q3","Q2","Q1","Q0"],terms:["1--0","-1-0"],expression:"Q3\xB7Q0' + Q2\xB7Q0'"},K1:{variables:["Q3","Q2","Q1","Q0"],terms:["---0"],expression:"Q0'"},J0:{variables:["Q3","Q2","Q1","Q0"],terms:["----"],expression:"1"},K0:{variables:["Q3","Q2","Q1","Q0"],terms:["----"],expression:"1"}},control:{UP:{variables:["LE","LS","LLENO","VAC\xCDO"],terms:["100-"],expression:"LE\xB7LS'\xB7LLENO'"},DN:{variables:["LE","LS","LLENO","VAC\xCDO"],terms:["01-0"],expression:"LE'\xB7LS\xB7VAC\xCDO'"},CONF:{variables:["LE","LS","LLENO","VAC\xCDO"],terms:["11--"],expression:"LE\xB7LS"},RECH:{variables:["LE","LS","LLENO","VAC\xCDO"],terms:["101-","01-1"],expression:"LE\xB7LS'\xB7LLENO + LE'\xB7LS\xB7VAC\xCDO"}},segments:{a:{variables:["Q3","Q2","Q1","Q0"],terms:["1---","--1-","-1-1","-0-0"],expression:"Q3 + Q1 + Q2\xB7Q0 + Q2'\xB7Q0'"},b:{variables:["Q3","Q2","Q1","Q0"],terms:["-0--","--11","--00"],expression:"Q2' + Q1\xB7Q0 + Q1'\xB7Q0'"},c:{variables:["Q3","Q2","Q1","Q0"],terms:["-1--","--0-","---1"],expression:"Q2 + Q1' + Q0"},d:{variables:["Q3","Q2","Q1","Q0"],terms:["1---","-01-","-0-0","--10","-101"],expression:"Q3 + Q2'\xB7Q1 + Q2'\xB7Q0' + Q1\xB7Q0' + Q2\xB7Q1'\xB7Q0"},e:{variables:["Q3","Q2","Q1","Q0"],terms:["-0-0","--10"],expression:"Q2'\xB7Q0' + Q1\xB7Q0'"},f:{variables:["Q3","Q2","Q1","Q0"],terms:["1---","-10-","-1-0","--00"],expression:"Q3 + Q2\xB7Q1' + Q2\xB7Q0' + Q1'\xB7Q0'"},g:{variables:["Q3","Q2","Q1","Q0"],terms:["1---","-10-","-01-","--10"],expression:"Q3 + Q2\xB7Q1' + Q2'\xB7Q1 + Q1\xB7Q0'"}},full:{variables:["Q3","Q2","Q1","Q0"],terms:["1--1"],expression:"Q3\xB7Q0"},empty:{variables:["Q3","Q2","Q1","Q0"],terms:["0000"],expression:"Q3'\xB7Q2'\xB7Q1'\xB7Q0'"},invalid:{variables:["Q3","Q2","Q1","Q0"],terms:["11--","1-1-"],expression:"Q3\xB7Q2 + Q3\xB7Q1"}};var Hc=n=>[3,2,1,0].map(e=>n>>e&1),Ti=(n,e)=>Number(n.terms.some(t=>[...t].every((i,a)=>i==="-"||Number(i)===e[a]))),wo=class{constructor(e=0){this.q=e,this.LE=0,this.LS=0,this.CONF=0,this.RECH=0,this.E=0,this.S=0,this.CLK=0,this.RESET=0,this.last=null}signals(){let e=Hc(this.q),t=Ti(En.invalid,e),i=Ti(En.full,e),a=Ti(En.empty,e),s=Object.fromEntries(Object.entries(En.control).map(([o,l])=>[o,Ti(l,[this.LE,this.LS,i,a])])),r={};for(let o of"3210")r["J"+o]=Number(!t&&(s.UP&&Ti(En.up["J"+o],e)||s.DN&&Ti(En.dn["J"+o],e))),r["K"+o]=Number(t||s.UP&&Ti(En.up["K"+o],e)||s.DN&&Ti(En.dn["K"+o],e));return{v:e,INV:t,LLENO:i,VACIO:a,...s,jk:r,segments:Object.entries(En.segments).filter(([,o])=>Ti(o,e)).map(([o])=>o).join("")}}pins(e){let t=this.CLK;for(let[i,a]of Object.entries(e)){if(!["E","S","CLK","RESET"].includes(i)||![0,1].includes(a))throw Error("Invalid pin");this[i]=a}if(this.RESET){this.q=0,this.LE=0,this.LS=0,this.CONF=0,this.RECH=0,this.last=null;return}if(!t&&this.CLK){let i=this.signals(),a=this.q;this.q=i.v.reduce((s,r,o)=>{let l=3-o,c=i.jk["J"+l],u=i.jk["K"+l];return s<<1|c*(1-r)+(1-u)*r},0),this.CONF=i.INV?0:i.CONF,this.RECH=i.INV?0:i.RECH,this.last={from:a,to:this.q,LE:this.LE,LS:this.LS,...i}}this.CLK?(this.LE=0,this.LS=0):(this.LE|=this.E,this.LS|=this.S)}pulse(e,t){this.pins({E:e,S:t}),this.pins({E:0,S:0})}cycle(){this.pins({CLK:0}),this.pins({CLK:1}),this.pins({CLK:0})}reset(){this.pins({RESET:1}),this.pins({RESET:0})}};var Kc={};dm(Kc,{COLORS:()=>An,DESCRIPTIONS:()=>sd,Simulation:()=>is,analyze:()=>Ai,boundsOf:()=>Wc,childInstances:()=>Ao,describe:()=>ad,listInstances:()=>td,parseProject:()=>Zh,parseVectors:()=>qc,parseXml:()=>Eo,portsOf:()=>To,renderCircuit:()=>nd,runVectors:()=>od,valueColor:()=>rr});var pm={lt:"<",gt:">",amp:"&",quot:'"',apos:"'"};function Yh(n){return n.indexOf("&")<0?n:n.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g,(e,t)=>{if(t[0]==="#"){let i=t[1]==="x"||t[1]==="X"?parseInt(t.slice(2),16):parseInt(t.slice(1),10);return Number.isFinite(i)?String.fromCodePoint(i):e}return pm[t]??e})}function Eo(n){let e={tag:"#document",attrs:{},children:[],text:""},t=[e],i=0,a=n.length;for(;i<a;){let r=n.indexOf("<",i),o=r<0?a:r;if(o>i){let h=n.slice(i,o);h.trim()&&(t[t.length-1].text+=Yh(h))}if(r<0)break;if(n.startsWith("<!--",r)){let h=n.indexOf("-->",r+4);if(h<0)throw new Error("XML: comentario sin cerrar");i=h+3;continue}if(n.startsWith("<?",r)){let h=n.indexOf("?>",r+2);if(h<0)throw new Error("XML: instrucci\xF3n sin cerrar");i=h+2;continue}if(n.startsWith("<![CDATA[",r)){let h=n.indexOf("]]>",r+9);if(h<0)throw new Error("XML: CDATA sin cerrar");t[t.length-1].text+=n.slice(r+9,h),i=h+3;continue}if(n.startsWith("<!",r)){i=n.indexOf(">",r+2)+1;continue}if(n[r+1]==="/"){let h=n.indexOf(">",r),p=n.slice(r+2,h).trim(),g=t.pop();if(!g||g.tag!==p)throw new Error(`XML: cierre </${p}> inesperado (abierto <${g&&g.tag}>)`);i=h+1;continue}let l=r+1;for(;l<a&&!/[\s/>]/.test(n[l]);)l++;let c=n.slice(r+1,l),u={};for(;;){for(;l<a&&/\s/.test(n[l]);)l++;if(n[l]===">"||n[l]==="/")break;let h=l;for(;h<a&&!/[\s=/>]/.test(n[h]);)h++;let p=n.slice(l,h);for(;h<a&&/\s/.test(n[h]);)h++;if(n[h]!=="=")throw new Error(`XML: atributo ${p} sin valor en <${c}>`);for(h++;h<a&&/\s/.test(n[h]);)h++;let g=n[h];if(g!=='"'&&g!=="'")throw new Error(`XML: valor sin comillas en <${c}>`);let T=n.indexOf(g,h+1);u[p]=Yh(n.slice(h+1,T)),l=T+1}let f={tag:c,attrs:u,children:[],text:""};t[t.length-1].children.push(f),n[l]==="/"?i=n.indexOf(">",l)+1:(t.push(f),i=l+1)}if(t.length!==1)throw new Error(`XML: <${t[t.length-1].tag}> sin cerrar`);let s=e.children[0];if(!s)throw new Error("XML vac\xEDo");return s}var Jh={"AND Gate":"AND","OR Gate":"OR","NAND Gate":"NAND","NOR Gate":"NOR","XOR Gate":"XOR","XNOR Gate":"XNOR","NOT Gate":"NOT",Buffer:"BUF"},On=(n,e)=>n+","+e,Vc=n=>{let e=/\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/.exec(n||"");if(!e)throw new Error("loc inv\xE1lida: "+n);return[Number(e[1]),Number(e[2])]};function Gc(n,e,t){switch(n){case"west":return[-e,-t];case"north":return[t,-e];case"south":return[-t,e];default:return[e,t]}}function mm(n,e,t){if(e==null&&t.has(n))return"sub";if(Jh[n])return"gate";switch(n){case"Pin":return"pin";case"Tunnel":return"tunnel";case"Splitter":return"splitter";case"J-K Flip-Flop":return"jk";case"LED":return"led";case"7-Segment Display":return"seg7";case"Hex Digit Display":return"hex";case"BCD_to_7_Segment_decoder":return"bcd7";case"Text":return"text";default:return"unknown"}}function Zh(n){let e=Eo(n);if(e.tag!=="project")throw new Error("No es un proyecto Logisim (<project>)");let t={},i=null,a=[];for(let l of e.children)l.tag==="lib"?t[l.attrs.name]=l.attrs.desc:l.tag==="main"?i=l.attrs.name:l.tag==="circuit"&&a.push(l);let s=new Map;for(let l of a)s.set(l.attrs.name,{name:l.attrs.name,el:l});let r=[];for(let l of a){let c=s.get(l.attrs.name);c.attrs={},c.comps=[],c.wires=[],c.appear=null;for(let u of l.children)if(u.tag==="a")c.attrs[u.attrs.name]=u.attrs.val;else if(u.tag==="wire"){let f=Vc(u.attrs.from),h=Vc(u.attrs.to);c.wires.push({a:f,b:h,i:c.wires.length})}else if(u.tag==="comp"){let f={};for(let g of u.children)g.tag==="a"&&(f[g.attrs.name]=g.attrs.val??g.text);let h=u.attrs.lib??null,p=u.attrs.name;c.comps.push({i:c.comps.length,lib:h,libDesc:h!=null?t[h]:null,name:p,kind:mm(p,h,s),loc:Vc(u.attrs.loc),attrs:f})}else u.tag==="appear"&&(c.appear=gm(u));delete c.el,r.push(c.name)}let o={circuits:s,main:i||r[0],order:r,libs:t};for(let l of s.values())for(let c of l.comps)c.ports=To(c,o),c.bounds=Wc(c,o);return o}function gm(n){let e={shapes:[],ports:[],anchor:null};for(let t of n.children)if(t.tag==="circ-anchor")e.anchor={x:+t.attrs.x,y:+t.attrs.y,facing:t.attrs.facing||"east"};else if(t.tag==="circ-port"){let[i,a]=t.attrs.pin.split(",").map(Number);e.ports.push({dir:t.attrs.dir,pin:[i,a],x:+t.attrs.x,y:+t.attrs.y})}else e.shapes.push({tag:t.tag,attrs:{...t.attrs},text:t.text});return e.anchor||(e.anchor={x:0,y:0,facing:"east"}),e}var xm=n=>Number(n.attrs.size||(n.name==="NOT Gate"||n.name==="Buffer"?30:50)),vm=n=>n==="NAND"||n==="NOR"||n==="XNOR";function ts(n){let e=Jh[n.name],t=xm(n);if(e==="NOT"||e==="BUF")return{op:e,size:t,width:t,inputs:[[-t,0]]};let i=Number(n.attrs.inputs||2),a=t+(vm(e)?10:0)+(e==="XOR"||e==="XNOR"?10:0),s=t===30?10:t===70?30:20,r=[];if(i===2)r.push([-a,-s],[-a,s]);else for(let o=0;o<i;o++)r.push([-a,i===1?0:-s+o*Math.round(2*s/(i-1))]);return{op:e,size:t,width:a,inputs:r}}function ir(n){let e=n.attrs.facing||"east",t=Number(n.attrs.fanout||2),i=Number(n.attrs.incoming||t),a=n.attrs.appear||"left",s=Number(n.attrs.spacing||1)*10,r=a==="center"||a==="legacy"?0:a==="right"?1:-1,o=20,l=6,c;if(e==="north"||e==="south"){let f=e==="north"?1:-1;c={dxEnd0:r===0?s*(((t+1)/2|0)-1):f*r<0?-10:10+s*(t-1),dyEnd0:-f*o,ddx:-s,ddy:0,dxSpine0:f*r*(10+s*(t-1)-1),dySpine0:-f*l,dxSpine1:f*r*l,dySpine1:-f*l,dxEndSpine:0,dyEndSpine:f*(o-l)}}else{let f=e==="west"?-1:1;c={dxEnd0:f*o,dyEnd0:r===0?-s*(t/2|0):f*r>0?10:-(10+s*(t-1)),ddx:0,ddy:s,dxSpine0:f*l,dySpine0:f*r*(10+s*(t-1)-1),dxSpine1:f*l,dySpine1:f*r*l,dxEndSpine:-f*(o-l),dyEndSpine:0}}let u=[];for(let f=0;f<i;f++){let h=n.attrs["bit"+f];h!=null?u.push(h==="none"?-1:Number(h)):u.push(i===t?f:Math.min(t-1,Math.floor(f*t/i)))}return{facing:e,fanout:t,incoming:i,gap:s,...c,bitEnd:u}}function To(n,e){let[t,i]=n.loc,a=n.attrs.facing||null,s=(r,o,l,c,u=1)=>({name:r,x:t+o,y:i+l,dir:c,width:u});switch(n.kind){case"pin":{let r=n.attrs.type==="output"||n.attrs.output==="true";return[s("pin",0,0,r?"in":"out",Number(n.attrs.width||1))]}case"tunnel":return[s("t",0,0,"io",Number(n.attrs.width||1))];case"gate":{let r=ts(n),o=a||"east",l=[s("out",0,0,"out")];return r.inputs.forEach(([c,u],f)=>{let[h,p]=Gc(o,c,u);l.push(s("in"+f,h,p,"in"))}),l}case"jk":return(n.attrs.appearance||"logisim_evolution")==="classic"?[s("J",-40,0,"in"),s("K",-40,20,"in"),s("CLK",-40,10,"in"),s("Q",0,0,"out"),s("nQ",0,20,"out"),s("R",-10,30,"in"),s("S",-30,30,"in")]:[s("J",-10,10,"in"),s("K",-10,30,"in"),s("CLK",-10,50,"in"),s("Q",50,10,"out"),s("nQ",50,50,"out"),s("R",20,60,"in"),s("S",20,0,"in")];case"splitter":{let r=ir(n),o=[s("bus",0,0,"io",r.incoming)];for(let l=0;l<r.fanout;l++){let c=r.bitEnd.filter(u=>u===l).length;o.push(s("e"+l,r.dxEnd0+l*r.ddx,r.dyEnd0+l*r.ddy,"io",c))}return o}case"led":return[s("in",0,0,"in")];case"seg7":{let r=[s("a",20,0,"in"),s("b",30,0,"in"),s("c",20,60,"in"),s("d",10,60,"in"),s("e",0,60,"in"),s("f",10,0,"in"),s("g",0,0,"in")];return n.attrs.decimalPoint!=="false"&&r.push(s("dp",30,60,"in")),r}case"hex":{let r=[s("hex",0,0,"in",4)];return n.attrs.decimalPoint!=="false"&&r.push(s("dp",20,0,"in")),r}case"bcd7":return[s("a",20,0,"out"),s("b",30,0,"out"),s("c",20,60,"out"),s("d",10,60,"out"),s("e",0,60,"out"),s("f",10,0,"out"),s("g",0,0,"out"),s("BCD",10,80,"in",4)];case"sub":{let r=e.circuits.get(n.name),o=r.appear;return o?o.ports.map(l=>{let c=r.comps.find(u=>u.kind==="pin"&&u.loc[0]===l.pin[0]&&u.loc[1]===l.pin[1]);return{name:c&&c.attrs.label||"",pin:l.pin,x:t+l.x-o.anchor.x,y:i+l.y-o.anchor.y,dir:l.dir==="in"?"in":"out",width:c?Number(c.attrs.width||1):1}}):_m(n,r)}default:return[]}}function _m(n,e){let[t,i]=n.loc,a=e.comps.filter(l=>l.kind==="pin"),s=a.filter(l=>l.attrs.type!=="output").sort((l,c)=>l.loc[1]-c.loc[1]),r=a.filter(l=>l.attrs.type==="output").sort((l,c)=>l.loc[1]-c.loc[1]),o=60;return[...s.map((l,c)=>({name:l.attrs.label||"",pin:l.loc,x:t,y:i+c*20,dir:"in",width:1})),...r.map((l,c)=>({name:l.attrs.label||"",pin:l.loc,x:t+o,y:i+c*20,dir:"out",width:1}))]}function Wc(n,e){let[t,i]=n.loc,a=(o,l,c,u)=>({x:o,y:l,w:c,h:u}),s=n.attrs.facing,r=(o,l,c,u,f)=>{let h=Gc(o,l,c),p=Gc(o,l+u,c+f);return a(t+Math.min(h[0],p[0]),i+Math.min(h[1],p[1]),Math.abs(p[0]-h[0]),Math.abs(p[1]-h[1]))};switch(n.kind){case"pin":return r(s||"east",-20,-10,20,20);case"tunnel":{let o=nr(n.attrs.label||"",16,!0)+14;return r(s||"west",-o,-14,o,28)}case"gate":{let o=ts(n);return r(s||"east",-o.width,-o.size/2,o.width,o.size)}case"jk":return a(t-10,i,60,60);case"led":return r(s||"west",-20,-10,20,20);case"seg7":return a(t-5,i,40,60);case"hex":return a(t-15,i-60,40,60);case"bcd7":return a(t-10,i-20,50,100);case"splitter":{let o=n.ports||To(n,e),l=o.map(u=>u.x),c=o.map(u=>u.y);return a(Math.min(...l),Math.min(...c),Math.max(...l)-Math.min(...l)||1,Math.max(...c)-Math.min(...c)||1)}case"text":{let o=ar(n.attrs.font),l=nr(n.attrs.text||"",o.size,o.bold),c=n.attrs.halign||"center",u=c==="left"?t:c==="right"?t-l:t-l/2;return a(u,i-o.size,l,o.size+4)}case"sub":{let l=e.circuits.get(n.name).appear;if(!l)return a(t,i-10,60,Math.max(40,20*(n.ports||[]).length/2+20));let c=1/0,u=1/0,f=-1/0,h=-1/0;for(let p of l.shapes)p.tag==="rect"&&(c=Math.min(c,+p.attrs.x),u=Math.min(u,+p.attrs.y),f=Math.max(f,+p.attrs.x+ +p.attrs.width),h=Math.max(h,+p.attrs.y+ +p.attrs.height));for(let p of l.ports)c=Math.min(c,p.x),f=Math.max(f,p.x),u=Math.min(u,p.y),h=Math.max(h,p.y);return a(t+c-l.anchor.x,i+u-l.anchor.y,f-c,h-u)}default:return a(t-5,i-5,10,10)}}function ar(n){if(!n)return{family:"SansSerif",size:16,bold:!0,italic:!1};let e=n.trim().split(/\s+/),t=Number(e.pop())||12,i=(e.pop()||"plain").toLowerCase();return{family:e.join(" ")||"SansSerif",size:t,bold:i.includes("bold"),italic:i.includes("italic")}}function nr(n,e=12,t=!1){let i=0;for(let a of n)"il.,:;|!'`".includes(a)?i+=.28:"fjrtI()[]".includes(a)?i+=.36:"mwMW".includes(a)?i+=.86:a===" "?i+=.28:a>="A"&&a<="Z"?i+=.68:a>="0"&&a<="9"?i+=.56:i+=.55;return Math.round(i*e*(t?1.07:1))}var jh=(n,e,t)=>{let[i,a]=t.a,[s,r]=t.b;return i===s&&n===i?e>Math.min(a,r)&&e<Math.max(a,r):a===r&&e===a?n>Math.min(i,s)&&n<Math.max(i,s):!1};function Ai(n){if(n._an)return n._an;let e=new Map,t=[],i=[],a=(_,M)=>{let x=On(_,M),w=e.get(x);return w===void 0&&(w=t.length,e.set(x,w),t.push([_,M]),i.push(w)),w},s=_=>{for(;i[_]!==_;)i[_]=i[i[_]],_=i[_];return _},r=(_,M)=>{_=s(_),M=s(M),_!==M&&(i[_]=M)},o=new Map;for(let _ of n.wires){r(a(..._.a),a(..._.b));for(let M of[_.a,_.b])o.set(On(...M),(o.get(On(...M))||0)+1)}let l=new Map;for(let _ of n.comps)for(let M of _.ports){a(M.x,M.y);let x=On(M.x,M.y);l.has(x)||l.set(x,[]),l.get(x).push({c:_,p:M})}let c=[];for(let _=0;_<t.length;_++){let[M,x]=t[_];for(let w of n.wires)jh(M,x,w)&&(r(_,a(...w.a)),c.push({x:M,y:x,wire:w.i}),o.set(On(M,x),(o.get(On(M,x))||0)+2))}let u=new Map;for(let _ of n.comps)if(_.kind==="tunnel"){let M=_.attrs.label||"";u.has(M)||u.set(M,[]),u.get(M).push(_)}for(let _ of u.values())for(let M=1;M<_.length;M++)r(a(..._[0].loc),a(..._[M].loc));let f=new Map,h=t.map((_,M)=>{let x=s(M);return f.has(x)||f.set(x,f.size),f.get(x)}),p=f.size,g=new Array(p).fill(1);for(let _ of n.comps)for(let M of _.ports){let x=h[e.get(On(M.x,M.y))];M.width>g[x]&&_.kind!=="tunnel"&&(g[x]=M.width)}let T=(_,M)=>{let x=e.get(On(_,M));return x===void 0?-1:h[x]},m=n.wires.map(_=>T(..._.a)),d=n.comps.map(_=>_.ports.map(M=>T(M.x,M.y))),b=[];for(let[_,M]of o)if(M>=3){let[x,w]=_.split(",").map(Number);b.push({x,y:w,g:T(x,w)})}let y={danglingWireEnds:[],unconnectedPorts:[],midJoins:c,lonelyTunnels:[]};for(let[_,M]of o)if(M===1&&!l.has(_)){let[x,w]=_.split(",").map(Number);y.danglingWireEnds.push({x,y:w})}let v=n.comps.map(_=>_.ports.map(M=>{let x=On(M.x,M.y),w=o.has(x)||n.wires.some(C=>jh(M.x,M.y,C)),L=(l.get(x)||[]).filter(C=>C.c!==_).length;return!w&&!L&&y.unconnectedPorts.push({comp:_.name,label:_.attrs.label||"",port:M.name,x:M.x,y:M.y,kind:_.kind}),!!(w||L)}));for(let[_,M]of u)M.length<2&&y.lonelyTunnels.push({label:_,x:M[0].loc[0],y:M[0].loc[1]});return n._an={nGroups:p,groupOf:T,groupWidth:g,wireGroup:m,compPortGroups:d,compPortConnected:v,dots:b,report:y,tunnels:u},n._an}var Ut=0,Xt=1,Tn=2,xn=3,Qc=[0,1,"x","E"];var bm=n=>n===1||n===!0||n==="1"?Xt:n===0||n===!1||n==="0"?Ut:n==="E"||n==="e"?xn:Tn,$c=0,ns=1,ed=2,ym=[63,6,91,79,102,109,125,7,127,111];function Ao(n,e){let t=e.comps.filter(o=>o.kind==="sub"),i=t.map(o=>(o.attrs.label||"").trim()||o.name),a=new Map;for(let o of i)a.set(o,(a.get(o)||0)+1);let s=new Map,r=new Map;return t.map((o,l)=>{let c=i[l],u=(s.get(c)||0)+1;s.set(c,u);let f=(r.get(o.name)||0)+1;r.set(o.name,f);let h=a.get(c)>1?`${c}#${u}`:c,p=new Set([h,`${o.name}#${f}`]);return(o.attrs.label||"").trim()&&p.add(o.attrs.label.trim()),t.filter(g=>g.name===o.name).length===1&&p.add(o.name),{comp:o,id:h,aliases:[...p]}})}function td(n,e=n.main){let t=(i,a,s,r,o)=>{let l=n.circuits.get(i);return{id:s,circuit:i,label:r,path:a,aliases:o,children:Ao(n,l).map(c=>t(c.comp.name,[...a,c.id],c.id,c.comp.attrs.label||"",c.aliases))}};return t(e,[],e,"",[e])}var Sm=n=>Array.isArray(n)?n:String(n||"").split("/").filter(Boolean),is=class{constructor(e,t=e.main,i={}){if(!e.circuits.has(t))throw new Error("Circuito inexistente: "+t);this.project=e,this.rootName=t,this.maxSteps=i.maxSteps||1e3,this._listeners=new Set,this._build(),this.reset()}_build(){let e=[],t=()=>(e.push(e.length),e.length-1),i=b=>{for(;e[b]!==b;)e[b]=e[e[b]],b=e[b];return b},a=(b,y)=>{b=i(b),y=i(y),b!==y&&(e[b]=y)},s=[],r=[],o=new Map,l=b=>(r.push({net:b}),r.length-1),c=this.project,u=(b,y,v)=>{let _=c.circuits.get(b),M=Ai(_),x=M.groupWidth.map(L=>Array.from({length:L},t)),w={path:y,circuit:b,circ:_,groupNets:x,children:[],byId:new Map,displays:[],pins:new Map};for(let L of _.comps){let C=M.compPortGroups[L.i],N=k=>x[C[k]];switch(L.kind){case"pin":{let k=L.attrs.label||"",Q=L.attrs.type==="output"||L.attrs.output==="true";w.pins.set(k,{g:C[0],out:Q,comp:L});let P=v&&v.get(On(...L.loc));if(P)N(0).forEach((V,J)=>P[J]!==void 0&&a(V,P[J]));else if(!v&&!Q){let V=l(N(0)[0]);o.set(k,{slot:V,net:N(0)[0],comp:L})}break}case"splitter":{let k=ir(L),Q=new Array(k.fanout).fill(0);k.bitEnd.forEach((P,V)=>{if(P<0)return;let J=N(0)[V],$=N(P+1)[Q[P]++];J!==void 0&&$!==void 0&&a(J,$)});break}case"gate":{let k=ts(L),Q=M.compPortConnected[L.i],P=[];for(let V=1;V<L.ports.length;V++)Q[V]&&P.push(N(V)[0]);s.push({t:$c,op:k.op,ins:P,slot:l(N(0)[0]),name:y.join("/")+":"+L.name+"@"+L.loc});break}case"jk":{let k=Q=>N(L.ports.findIndex(P=>P.name===Q))[0];s.push({t:ns,J:k("J"),K:k("K"),C:k("CLK"),R:k("R"),S:k("S"),slotQ:l(k("Q")),slotN:l(k("nQ")),q:Ut,last:Ut,label:L.attrs.label||"",path:y,falling:L.attrs.trigger==="falling"});break}case"bcd7":{let k="abcdefg".split("").map(Q=>l(N(L.ports.findIndex(P=>P.name===Q))[0]));s.push({t:ed,ins:N(7).slice(),outs:k});break}case"led":case"seg7":case"hex":w.displays.push({comp:L,kind:L.kind});break;case"sub":{let k=c.circuits.get(L.name),Q=new Map;L.ports.forEach((J,$)=>{J.pin&&Q.set(On(...J.pin),N($))});let P=Ao(c,_).find(J=>J.comp===L),V=u(L.name,[...y,P.id],Q);V.comp=L,V.id=P.id,V.aliases=P.aliases,w.children.push(V);for(let J of P.aliases)w.byId.set(J,V);break}default:break}}return w};this.rootInst=u(this.rootName,[],null);let f=new Int32Array(e.length).fill(-1),h=0,p=b=>{let y=i(b);return f[y]<0&&(f[y]=h++),f[y]};for(let b=0;b<e.length;b++)p(b);let g=b=>b===void 0?-1:f[i(b)],T=b=>{b.groupNets=b.groupNets.map(y=>y.map(g)),b.children.forEach(T)};T(this.rootInst);for(let b of r)b.net=g(b.net);for(let b of s)if(b.t===$c)b.ins=b.ins.map(g);else if(b.t===ns)for(let y of["J","K","C","R","S"])b[y]=g(b[y]);else b.t===ed&&(b.ins=b.ins.map(g));for(let b of o.values())b.net=g(b.net);this.nNets=h,this.comps=s,this.slotNet=Int32Array.from(r.map(b=>b.net)),this.inputs=o;let m=Array.from({length:h},()=>[]);r.forEach((b,y)=>b.net>=0&&m[b.net].push(y)),this.netDrivers=m;let d=Array.from({length:h},()=>[]);s.forEach((b,y)=>{let v=b.t===ns?[b.J,b.K,b.C,b.R,b.S]:b.ins;for(let _ of new Set(v))_>=0&&d[_].push(y)}),this.netReaders=d,this.netVal=new Uint8Array(h),this.slotVal=new Uint8Array(r.length),this._mark=new Uint8Array(s.length),this._dirty=[]}reset(){this.netVal.fill(Tn),this.slotVal.fill(Tn);for(let e of this.comps)e.t===ns&&(e.q=Ut,e.last=Ut);for(let e of this.inputs.values())this.slotVal[e.slot]=Ut;for(let e=0;e<this.nNets;e++)this.netVal[e]=this._combine(e);return this._dirty=this.comps.map((e,t)=>t),this._mark.fill(1),this.oscillating=!1,this.propagate(),this}_combine(e){let t=this.netDrivers[e],i=Tn;for(let a=0;a<t.length;a++){let s=this.slotVal[t[a]];s!==Tn&&(i===Tn?i=s:(i!==s||s===xn)&&(i=xn))}return i}_markReaders(e){let t=this.netReaders[e];for(let i=0;i<t.length;i++){let a=t[i];this._mark[a]||(this._mark[a]=1,this._dirty.push(a))}}set(e,t){let i=this.inputs.get(e);if(!i)throw new Error(`"${e}" no es un pin de entrada de ${this.rootName}`);this.slotVal[i.slot]=bm(t);let a=this._combine(i.net);return a!==this.netVal[i.net]&&(this.netVal[i.net]=a,this._markReaders(i.net)),this}propagate(){let e=this.netVal,t=this.slotVal,i=this.slotNet,a=0,s=[];for(;this._dirty.length;){if(++a>this.maxSteps){this.oscillating=!0;for(let o of this._dirty)this._mark[o]=0;this._dirty=[];break}let r=this._dirty;this._dirty=[],s.length=0;for(let o=0;o<r.length;o++){let l=r[o];this._mark[l]=0;let c=this.comps[l];if(c.t===$c){let u=Mm(c.op,c.ins,e);t[c.slot]!==u&&s.push(c.slot,u)}else if(c.t===ns){let u=c.C>=0?e[c.C]:Tn,f=c.falling?c.last===Xt&&u===Ut:c.last===Ut&&u===Xt;if(c.last=u,c.R>=0&&e[c.R]===Xt)c.q=Ut;else if(c.S>=0&&e[c.S]===Xt)c.q=Xt;else if(f){let p=c.J>=0?e[c.J]:Tn,g=c.K>=0?e[c.K]:Tn;(p===Ut||p===Xt)&&(g===Ut||g===Xt)&&(c.q=p===Ut?g===Ut?c.q:Ut:g===Ut?Xt:c.q===Xt?Ut:Xt)}let h=c.q===Xt?Ut:c.q===Ut?Xt:xn;t[c.slotQ]!==c.q&&s.push(c.slotQ,c.q),t[c.slotN]!==h&&s.push(c.slotN,h)}else{let u=0,f=!0;for(let h=0;h<4;h++){let p=c.ins[h]>=0?e[c.ins[h]]:Tn;if(p>1){f=!1;break}u|=p<<h}for(let h=0;h<7;h++){let p=f&&u<10?ym[u]>>h&1:Tn;t[c.outs[h]]!==p&&s.push(c.outs[h],p)}}}for(let o=0;o<s.length;o+=2)t[s[o]]=s[o+1];for(let o=0;o<s.length;o+=2){let l=i[s[o]];if(l<0)continue;let c=this._combine(l);c!==e[l]&&(e[l]=c,this._markReaders(l))}}this.lastSteps=a;for(let r of this._listeners)try{r(this)}catch(o){console.error(o)}return a}onChange(e){return this._listeners.add(e),()=>this._listeners.delete(e)}instance(e=[]){let t=this.rootInst;for(let i of Sm(e)){let a=t.byId.get(i);if(!a)throw new Error(`Instancia "${i}" no existe en ${t.circuit}`);t=a}return t}netRaw(e){return e<0?Tn:this.netVal[e]}netValue(e){return Qc[this.netRaw(e)]}groupState(e,t){let i=e.groupNets[t];if(i.length===1){let r=this.netRaw(i[0]);return{width:1,raw:r,bits:[r]}}let a=i.map(r=>this.netRaw(r)),s=a.some(r=>r===xn)?xn:a.every(r=>r===Tn)?Tn:0;return{width:i.length,raw:s,bits:a,bus:!0}}_groupPublic(e,t){let i=this.groupState(e,t);return i.width===1?Qc[i.raw]:i.bits.every(a=>a<=1)?i.bits.reduce((a,s,r)=>a|s<<r,0):i.bits.some(a=>a===xn)?"E":"x"}read(e,t){let i=this.instance(e),a=i.pins.get(t);if(a)return this._groupPublic(i,a.g);let s=Ai(i.circ),r=s.tunnels.get(t);if(r)return this._groupPublic(i,s.compPortGroups[r[0].i][0]);throw new Error(`No hay pin ni t\xFAnel "${t}" en ${i.circuit}`)}get(e){return this.read([],e)}pins(){let e={inputs:{},outputs:{}};for(let[t,i]of this.rootInst.pins)(i.out?e.outputs:e.inputs)[t]=this._groupPublic(this.rootInst,i.g);return e}inputNames(){return[...this.inputs.keys()]}outputNames(){return[...this.rootInst.pins].filter(([,e])=>e.out).map(([e])=>e)}segments(e=[]){let t=this.instance(e),i=t.displays.find(r=>r.kind==="seg7");if(!i)return null;let a=Ai(t.circ),s={};return i.comp.ports.forEach((r,o)=>{s[r.name]=this._groupPublic(t,a.compPortGroups[i.comp.i][o])}),s}displays(e=[]){let t=this.instance(e),i=Ai(t.circ);return t.displays.map(a=>{let s={};return a.comp.ports.forEach((r,o)=>{s[r.name]=this._groupPublic(t,i.compPortGroups[a.comp.i][o])}),{kind:a.kind,label:a.comp.attrs.label||"",loc:a.comp.loc,color:a.comp.attrs.color||null,values:s}})}flipFlops(){return this.comps.filter(e=>e.t===ns).map(e=>({path:e.path,label:e.label,q:Qc[e.q]}))}};function Mm(n,e,t){switch(n){case"NOT":{let i=t[e[0]];return i===Ut?Xt:i===Xt?Ut:xn}case"BUF":{let i=t[e[0]];return i<=1?i:xn}case"AND":case"NAND":{let i=!1,a=!0;for(let r=0;r<e.length;r++){let o=t[e[r]];o===Ut?i=!0:o!==Xt&&(a=!1)}let s=i?Ut:a&&e.length?Xt:xn;return n==="AND"||s===xn?s:1-s}case"OR":case"NOR":{let i=!1,a=!0;for(let r=0;r<e.length;r++){let o=t[e[r]];o===Xt?i=!0:o!==Ut&&(a=!1)}let s=i?Xt:a&&e.length?Ut:xn;return n==="OR"||s===xn?s:1-s}case"XOR":case"XNOR":{let i=Ut;for(let a=0;a<e.length;a++){let s=t[e[a]];if(s>1)return xn;i^=s}return n==="XOR"?i:1-i}default:return xn}}var wm="http://www.w3.org/2000/svg",An={one:"#00d200",zero:"#006400",unknown:"#2828ff",error:"#c00000",bus:"#000000",nil:"#808080"},sr='Arial, "Liberation Sans", Helvetica, sans-serif';function rr(n,e){return n===3?An.error:n===2?An.unknown:e?An.bus:n===1?An.one:An.zero}var Em={east:0,south:90,west:180,north:-90},Tm=[[3,8,19,4],[23,10,4,19],[23,30,4,19],[3,47,19,4],[-2,30,4,19],[-2,10,4,19],[3,28,19,4]],Am=[63,6,91,79,102,109,125,7,127,111,119,124,57,94,121,113],as=n=>n===0?"0":n===1?"1":n===3?"E":"x";function Ye(n,e,t,i){let a=t.ownerDocument.createElementNS(wm,n);for(let s in e)e[s]!==void 0&&e[s]!==null&&a.setAttribute(s,e[s]);return i!==void 0&&(a.textContent=i),t.appendChild(a),a}function nd(n,e,t=[],i={}){let a=e.instance(t),s=a.path.slice(),r=a.circ,o=Ai(r),l=n.ownerDocument;n.replaceChildren(),n.setAttribute("class",((n.getAttribute("class")||"").replace(/\bcirc-view\b/g,"")+" circ-view").trim()),n.style.touchAction="none",n.style.userSelect="none";let c="cv"+Math.random().toString(36).slice(2,8),u=Ye("defs",{},n),f=Ye("pattern",{id:c+"g",width:10,height:10,patternUnits:"userSpaceOnUse"},u);Ye("rect",{x:0,y:0,width:1,height:1,fill:"#c8c8c8"},f);let h=Ye("g",{class:"circ-viewport"},n),p=Ye("text",{x:-1e5,y:-1e5,"font-family":sr,visibility:"hidden"},n),g=(F,q,ce)=>{p.setAttribute("font-size",q),p.setAttribute("font-weight",ce?"bold":"normal"),p.textContent=F;let le=0;try{le=p.getComputedTextLength()}catch{le=0}return le>0?le:nr(F,q,ce)},T=1/0,m=1/0,d=-1/0,b=-1/0,y=(F,q,ce,le)=>{T=Math.min(T,F),m=Math.min(m,q),d=Math.max(d,ce),b=Math.max(b,le)};for(let F of r.wires)y(Math.min(F.a[0],F.b[0]),Math.min(F.a[1],F.b[1]),Math.max(F.a[0],F.b[0]),Math.max(F.a[1],F.b[1]));for(let F of r.comps){let q=F.bounds;y(q.x,q.y,q.x+q.w,q.y+q.h)}Number.isFinite(T)||(T=m=0,d=b=100);let v=i.grid===!1?null:Ye("rect",{x:Math.floor(T/10)*10-200,y:Math.floor(m/10)*10-200,width:d-T+600,height:b-m+600,fill:`url(#${c}g)`,"pointer-events":"none"},h),_={text:Ye("g",{class:"circ-texts"},h),halo:Ye("g",{class:"circ-halos","pointer-events":"none"},h),wires:Ye("g",{class:"circ-wires","stroke-linecap":"square"},h),comps:Ye("g",{class:"circ-comps","font-family":sr},h),dots:Ye("g",{class:"circ-dots","pointer-events":"none"},h)},M=new Map,x=[],w=[],L=(F,q,ce="stroke")=>{F<0||(M.has(F)||M.set(F,[]),M.get(F).push({el:q,prop:ce}))},C=(F,q)=>(F.setAttribute("data-hit",w.length),w.push(q),F),N=F=>{for(let q of r.comps)if((q.kind==="pin"||q.kind==="tunnel")&&o.compPortGroups[q.i][0]===F)return q.attrs.label||"";return""},k=F=>F>=0&&o.groupWidth[F]>1,Q=new Map,P=[];r.wires.forEach((F,q)=>{let ce=o.wireGroup[q],le=k(ce);if(ce>=0){let S=Ye("line",{x1:F.a[0],y1:F.a[1],x2:F.b[0],y2:F.b[1],"stroke-width":14,class:"circ-halo-line",opacity:0},_.halo);Q.has(ce)||Q.set(ce,[]),Q.get(ce).push(S)}let Fe=Ye("line",{x1:F.a[0],y1:F.a[1],x2:F.b[0],y2:F.b[1],"stroke-width":le?4:3,stroke:An.nil},_.wires);L(ce,Fe);let E=Ye("line",{x1:F.a[0],y1:F.a[1],x2:F.b[0],y2:F.b[1],"stroke-width":10,stroke:"transparent","pointer-events":"stroke"},_.wires);C(E,{kind:"wire",g:ce})});for(let F of o.dots){let q=k(F.g);L(F.g,Ye("circle",{cx:F.x,cy:F.y,r:q?6:5,fill:An.nil},_.dots),"fill")}let V=(F,q,ce,le,Fe,E,S=3)=>{let U=Ye("line",{x1:ce,y1:le,x2:Fe,y2:E,"stroke-width":S,stroke:An.nil},F);return L(q,U),U},J=(F,q,ce)=>{let le=F.attrs.label;if(!le)return;let Fe=ce||ar(F.attrs.labelfont),E=F.attrs.labelloc||q,S=F.bounds,U,ie,X="middle",me="central";E==="west"?(U=S.x-3,ie=S.y+S.h/2,X="end"):E==="east"?(U=S.x+S.w+2,ie=S.y+S.h/2,X="start"):E==="south"?(U=S.x+S.w/2,ie=S.y+S.h+2,me="hanging"):E==="center"?(U=S.x+S.w/2,ie=S.y+S.h/2):(U=S.x+S.w/2,ie=S.y-3,me="auto"),Ye("text",{x:U,y:ie,"font-size":Fe.size,"font-weight":Fe.bold?"bold":"normal","text-anchor":X,"dominant-baseline":me,fill:"#000"},_.comps,le);let fe=nr(le,Fe.size,Fe.bold),K=X==="end"?U-fe:X==="middle"?U-fe/2:U;y(K,ie-Fe.size,K+fe,ie+Fe.size)};for(let F of r.comps){let q=o.compPortGroups[F.i],[ce,le]=F.loc,Fe=F.attrs.facing;switch(F.kind){case"gate":{let E=ts(F),U=Ye("g",{transform:`translate(${ce},${le}) rotate(${Em[Fe||"east"]||0})`,class:"circ-gate"},_.comps),ie=E.width,X=E.size/2,me=E.op,fe=me==="NAND"||me==="NOR"||me==="XNOR"||me==="NOT",K=fe?-10:0,ne={fill:"transparent",stroke:"#000","stroke-width":2,"stroke-linejoin":"round"};if(me==="NOT"||me==="BUF")Ye("path",{d:`M${K},0 L${-E.size+1},-7 V7 Z`,...ne},U),V(U,q[1],-E.size,0,-E.size+1,0,2);else if(me==="AND"||me==="NAND"){let I=E.size,se=X;Ye("path",{d:`M${K-I},${-X} H${K-se} A${se},${X} 0 0,1 ${K-se},${X} H${K-I} Z`,...ne},U)}else{let I=K-E.size,se=E.size/50,ae=me==="XOR"||me==="XNOR",be=I;Ye("path",{d:`M${K},0 Q${K-20*se},${-X} ${be},${-X} Q${be+13*se},0 ${be},${X} Q${K-20*se},${X} ${K},0 Z`,...ne},U),ae&&Ye("path",{d:`M${be-10},${-X} Q${be+3*se},0 ${be-10},${X}`,...ne},U),E.inputs.forEach(([Me,Te],Ge)=>{let it=(Te/X+1)/2,Ee=be+2*it*(1-it)*13*se;Ee-Me>.5&&V(U,q[Ge+1],Me,Te,Ee,Te,3)})}fe&&Ye("circle",{cx:-5,cy:0,r:4.5,...ne},U);let Se=Ye("rect",{x:-ie,y:-X,width:ie,height:2*X,fill:"transparent",stroke:"none"},U);C(Se,{kind:"gate",op:me,comp:F,g:q[0]});break}case"pin":{let E=F.attrs.type==="output"||F.attrs.output==="true",S=F.bounds,U=S.x+S.w/2,ie=S.y+S.h/2,X=Ye("g",{class:"circ-pin"},_.comps),me=Number(F.attrs.width||1)>1;E?me?Ye("rect",{x:S.x+1,y:S.y+1,width:18,height:18,rx:3,fill:"#fff",stroke:"#000","stroke-width":2},X):Ye("circle",{cx:U,cy:ie,r:9,fill:"#fff",stroke:"#000","stroke-width":2},X):Ye("rect",{x:S.x+1,y:S.y+1,width:18,height:18,fill:"#fff",stroke:"#000","stroke-width":2},X);let fe=E?null:Ye("ellipse",{cx:U,cy:ie,rx:5.5,ry:6.5,fill:An.nil},X),K=Ye("text",{x:U,y:ie+.5,"font-size":12,"font-weight":"bold","text-anchor":"middle","dominant-baseline":"central",fill:E?"#000":"#fff"},X,""),ne=q[0];x.push(()=>{let I=e.groupState(a,ne),se=I.width>1&&I.bits.every(ae=>ae<=1)?I.bits.reduce((ae,be,Me)=>ae|be<<Me,0).toString(16):as(I.raw);K.textContent!==se&&(K.textContent=se),fe&&fe.setAttribute("fill",rr(I.raw,I.bus))});let Se=!E&&s.length===0&&e.inputs.has(F.attrs.label||"");Se&&(X.style.cursor="pointer"),C(X,{kind:"pin",comp:F,g:ne,out:E,poke:Se}),J(F,E?"east":"west");break}case"tunnel":{let E=F.attrs.label||"",S=ar(F.attrs.labelfont),U=Math.max(8,g(E,S.size,S.bold)+6),ie=Fe||"west",X,me,fe=le;ie==="west"?(X=`M${ce},${le} L${ce+4},${le-10} V${le-14} H${ce+4+U} V${le+14} H${ce+4} V${le+10} Z`,me=ce+4+U/2):ie==="east"?(X=`M${ce},${le} L${ce-4},${le-10} V${le-14} H${ce-4-U} V${le+14} H${ce-4} V${le+10} Z`,me=ce-4-U/2):ie==="north"?(X=`M${ce},${le} L${ce-10},${le+4} H${ce-U/2-4} V${le+32} H${ce+U/2+4} V${le+4} H${ce+10} Z`,me=ce,fe=le+18):(X=`M${ce},${le} L${ce-10},${le-4} H${ce-U/2-4} V${le-32} H${ce+U/2+4} V${le-4} H${ce+10} Z`,me=ce,fe=le-18);let K=Ye("path",{d:X,fill:"#fff","fill-opacity":.01,stroke:"#000","stroke-width":2,"stroke-linejoin":"miter"},_.comps);Ye("text",{x:me,y:fe+1,"font-size":S.size,"font-weight":S.bold?"bold":"normal","text-anchor":"middle","dominant-baseline":"central",fill:"#000","pointer-events":"none"},_.comps,E),C(K,{kind:"tunnel",comp:F,g:q[0]});break}case"splitter":{let E=ir(F),S=Ye("g",{class:"circ-splitter"},_.comps);for(let ie=0;ie<E.fanout;ie++){let X=ce+E.dxEnd0+ie*E.ddx,me=le+E.dyEnd0+ie*E.ddy;V(S,q[ie+1],X,me,X+E.dxEndSpine,me+E.dyEndSpine,3);let fe=E.ddy!==0;Ye("text",{x:fe?(X+(X+E.dxEndSpine))/2:X+3,y:fe?me-3:(me+me+E.dyEndSpine)/2,"font-size":7,"text-anchor":"middle",fill:"#000"},S,String(ie))}let U=Ye("polyline",{points:`${ce+E.dxSpine0},${le+E.dySpine0} ${ce+E.dxSpine1},${le+E.dySpine1} ${ce},${le}`,fill:"none","stroke-width":4,stroke:An.bus,"stroke-linejoin":"round"},S);L(q[0],U),C(Ye("rect",{x:F.bounds.x,y:F.bounds.y,width:F.bounds.w,height:F.bounds.h,fill:"transparent"},S),{kind:"splitter",comp:F,g:q[0]});break}case"jk":{let E=Ye("g",{class:"circ-jk"},_.comps),S=K=>q[F.ports.findIndex(ne=>ne.name===K)];V(E,S("J"),ce-10,le+10,ce,le+10),V(E,S("K"),ce-10,le+30,ce,le+30),V(E,S("CLK"),ce-10,le+50,ce-1,le+50,2),V(E,S("Q"),ce+40,le+10,ce+50,le+10);let U=Ye("rect",{x:ce,y:le,width:40,height:60,fill:"#fff",stroke:"#000","stroke-width":2},E);Ye("path",{d:`M${ce+1},${le+46} L${ce+8},${le+50} L${ce+1},${le+54}`,fill:"none",stroke:"#000","stroke-width":2},E),Ye("circle",{cx:ce+45,cy:le+50,r:5,fill:"#fff",stroke:"#000","stroke-width":2},E);let ie=(K,ne,Se,I="#000")=>Ye("text",{x:K,y:ne,"font-size":12,fill:I},E,Se);ie(ce+6,le+15,"J"),ie(ce+4,le+35,"K"),ie(ce+27,le+15,"Q"),ie(ce+16,le+16,"S","#999"),ie(ce+16,le+57,"R","#999");let X=Ye("circle",{cx:ce+20,cy:le+30,r:7,fill:An.nil},E),me=Ye("text",{x:ce+20,y:le+30.5,"font-size":11,"font-weight":"bold","text-anchor":"middle","dominant-baseline":"central",fill:"#fff","pointer-events":"none"},E,""),fe=S("Q");x.push(()=>{let K=e.groupState(a,fe).raw,ne=as(K);me.textContent!==ne&&(me.textContent=ne),X.setAttribute("fill",rr(K,!1))}),F.attrs.label&&Ye("text",{x:ce+20,y:le-3,"font-size":16,"font-weight":"bold","text-anchor":"middle",fill:"#000"},E,F.attrs.label),C(E,{kind:"jk",comp:F,g:fe});break}case"led":{let E=F.bounds,S=F.attrs.color||"#f00000",U=F.attrs.offcolor||"#404040",ie=Ye("circle",{cx:E.x+E.w/2,cy:E.y+E.h/2,r:9.5,fill:U,stroke:"#000","stroke-width":2},_.comps),X=q[0];x.push(()=>ie.setAttribute("fill",e.groupState(a,X).raw===1?S:U)),J(F,"center"),C(ie,{kind:"led",comp:F,g:X});break}case"seg7":case"hex":{let E=F.bounds,S=F.attrs.color||"#f00000",U=F.attrs.offcolor||"#dcdcdc",ie=Ye("g",{class:"circ-"+F.kind},_.comps),X=Ye("rect",{x:E.x,y:E.y,width:E.w,height:E.h,fill:F.attrs.bg||"#fff",stroke:"#000","stroke-width":2},ie),me=E.x+5,fe=E.y,K=Tm.map(([I,se,ae,be])=>Ye("rect",{x:me+I,y:fe+se,width:ae,height:be,fill:U},ie)),ne=F.ports.findIndex(I=>I.name==="dp"),Se=ne>=0?Ye("circle",{cx:me+30.5,cy:fe+50.5,r:2.5,fill:U},ie):null;if(F.kind==="seg7"){let I="abcdefg".split("").map(se=>q[F.ports.findIndex(ae=>ae.name===se)]);x.push(()=>{I.forEach((se,ae)=>K[ae].setAttribute("fill",e.groupState(a,se).raw===1?S:U)),Se&&Se.setAttribute("fill",e.groupState(a,q[ne]).raw===1?S:U)})}else{let I=q[0];x.push(()=>{let se=e.groupState(a,I),be=se.bits.every(Te=>Te<=1)?se.bits.reduce((Te,Ge,it)=>Te|Ge<<it,0):-1,Me=be>=0?Am[be&15]:0;K.forEach((Te,Ge)=>Te.setAttribute("fill",Me>>Ge&1?S:U)),Se&&Se.setAttribute("fill",e.groupState(a,q[ne]).raw===1?S:U)})}C(ie,{kind:F.kind,comp:F,g:q[0]});break}case"bcd7":{let E=F.bounds,S=Ye("g",{class:"circ-bcd7"},_.comps),U=Ye("rect",{x:E.x,y:E.y,width:E.w,height:E.h,fill:"#fff",stroke:"#000","stroke-width":2},S);Ye("rect",{x:E.x+5,y:E.y+20,width:E.w-10,height:E.h-40,fill:"none",stroke:"#000","stroke-width":1},S),Ye("text",{x:ce+10,y:le+72,"font-size":10,"text-anchor":"middle",fill:"#000"},S,"BCD"),C(S,{kind:"bcd7",comp:F,g:q[7]});break}case"text":{let E=ar(F.attrs.font),S=F.attrs.halign||"center",U=F.attrs.valign||"base",ie=String(F.attrs.text||"").split(`
`),X=U==="top"?"hanging":U==="center"||U==="middle"?"central":U==="bottom"?"text-after-edge":"alphabetic";ie.forEach((me,fe)=>{let K=Ye("text",{x:ce,y:le+fe*E.size*1.2,"font-size":E.size,"font-weight":E.bold?"bold":"normal","font-style":E.italic?"italic":"normal","text-anchor":S==="left"?"start":S==="right"?"end":"middle","dominant-baseline":X,fill:F.attrs.color||"#000","font-family":sr},_.text,me);K.style.whiteSpace="pre"});break}case"sub":{let S=e.project.circuits.get(F.name).appear,U=a.children.find(fe=>fe.comp===F),ie=Ye("g",{class:"circ-sub","data-instance":U?U.id:F.name},_.comps);if(ie.style.cursor="zoom-in",U){let fe=F.bounds,K=new Set,ne=I=>{for(let se of I.groupNets)for(let ae of se)ae>=0&&K.add(ae);I.children.forEach(ne)};ne(U);let Se=Ye("rect",{x:fe.x-8,y:fe.y-8,width:fe.w+16,height:fe.h+16,rx:8,class:"circ-sub-halo",opacity:0,"data-instance":U.id},_.halo);P.push({el:Se,id:U.id,nets:Int32Array.from(K)})}if(S){let fe=Ye("g",{transform:`translate(${ce-S.anchor.x},${le-S.anchor.y})`},ie);for(let K of S.shapes){let ne={...K.attrs};ne["font-family"]&&(ne["font-family"]=ne["font-family"].replace(/\bSansSerif\b/g,sr)),K.tag==="text"?(ne["font-family"]=ne["font-family"]||sr,Ye("text",ne,fe,K.text)):Ye(K.tag,ne,fe)}}else{let fe=F.bounds;Ye("rect",{x:fe.x,y:fe.y,width:fe.w,height:fe.h,fill:"#fff",stroke:"#000","stroke-width":2},ie),Ye("text",{x:fe.x+fe.w/2,y:fe.y+12,"font-size":12,"text-anchor":"middle","font-weight":"bold"},ie,F.name)}F.ports.forEach((fe,K)=>L(q[K],Ye("circle",{cx:fe.x,cy:fe.y,r:2,fill:An.nil},ie),"fill")),J(F,"north");let X=F.bounds,me=Ye("rect",{x:X.x,y:X.y,width:X.w,height:X.h,fill:"transparent"},ie);C(me,{kind:"sub",comp:F,child:U});break}default:break}}let $=new Map,ge=i.highlight!==!1,j=null,pe="chg-b",ue=!1,Ce=[],Ne={nets:0,groups:[],subs:[]};function oe(){let F=e.netVal;if(!j||j.length!==F.length){j=Uint8Array.from(F);return}let q=new Uint8Array(F.length),ce=0;for(let E=0;E<F.length;E++)F[E]!==j[E]&&(q[E]=1,ce++);if(j.set(F),!ce)return;let le=[],Fe=[];for(let E of Q.keys())a.groupNets[E].some(S=>S>=0&&q[S])&&le.push(E);for(let E of P)for(let S=0;S<E.nets.length;S++)if(q[E.nets[S]]){Fe.push(E);break}if(!(!le.length&&!Fe.length)){if(!ue){for(let E of Ce)E.classList.remove("chg-a","chg-b");Ce=[],pe=pe==="chg-a"?"chg-b":"chg-a",ue=!0,Ne={nets:0,groups:[],subs:[]},Promise.resolve().then(()=>{ue=!1})}Ne.nets+=ce;for(let E of le){Ne.groups.includes(E)||Ne.groups.push(E);for(let S of Q.get(E))S.classList.remove("chg-a","chg-b"),S.classList.add(pe),Ce.push(S)}for(let E of Fe)Ne.subs.includes(E.id)||Ne.subs.push(E.id),E.el.classList.remove("chg-a","chg-b"),E.el.classList.add(pe),Ce.push(E.el)}}function Le(){for(let[F,q]of M){let ce=e.groupState(a,F),le=rr(ce.raw,ce.bus);if($.get(F)!==le){$.set(F,le);for(let{el:Fe,prop:E}of q)Fe.setAttribute(E,le)}}for(let F of x)F();ge&&oe()}Le();let ke=i.live===!1?null:e.onChange(Le),Ve=1,Ae=0,He=0,mt=()=>h.setAttribute("transform",`translate(${Ae},${He}) scale(${Ve})`),We=()=>{let F=n.getBoundingClientRect?n.getBoundingClientRect():null,q=F&&F.width||n.clientWidth||800,ce=F&&F.height||n.clientHeight||600;return[q,ce]};function rt(F=24){let[q,ce]=We(),le=d-T||1,Fe=b-m||1;Ve=Math.min((q-2*F)/le,(ce-2*F)/Fe,i.maxFitScale||2.5),Ae=(q-le*Ve)/2-T*Ve,He=(ce-Fe*Ve)/2-m*Ve,mt()}function je(F,q,ce){let le=Math.min(8,Math.max(.05,Ve*F)),Fe=le/Ve;Ae=q-(q-Ae)*Fe,He=ce-(ce-He)*Fe,Ve=le,mt()}rt();let de={poke:new Set,enter:new Set,hover:new Set};i.onPoke&&de.poke.add(i.onPoke),i.onEnter&&de.enter.add(i.onEnter),i.onHover&&de.hover.add(i.onHover);let ye=(F,q)=>{for(let ce of de[F])try{ce(q)}catch(le){console.error(le)}},R=F=>{if(!F)return null;let q=ce=>ce>=0&&ce!==void 0?as(e.groupState(a,ce).raw):null;switch(F.kind){case"wire":return{kind:"wire",label:N(F.g),instancePath:s,value:(()=>{let ce=e.groupState(a,F.g);return ce.width>1?ce.bits.map(as).reverse().join(""):as(ce.raw)})()};case"sub":return{kind:"sub",label:F.child?F.child.id:F.comp.name,circuit:F.comp.name,instancePath:F.child?F.child.path:s,value:null};case"gate":return{kind:"gate",label:F.op,instancePath:s,value:q(F.g)};default:return{kind:F.kind,label:F.comp.attrs.label||F.comp.name,instancePath:s,value:q(F.g),direction:F.kind==="pin"?F.out?"salida":"entrada":void 0}}},G=F=>{let q=F.target&&F.target.closest?F.target.closest("[data-hit]"):null;return q?w[Number(q.getAttribute("data-hit"))]:null},O=null,he=null,ve=F=>{let q=n.getBoundingClientRect();return[F.clientX-q.left,F.clientY-q.top]},De=F=>{F.preventDefault();let[q,ce]=ve(F);je(Math.exp(-F.deltaY*.0015),q,ce)},Oe=F=>{F.button===0&&(O={x:F.clientX,y:F.clientY,tx:Ae,ty:He,moved:!1,id:F.pointerId})},nt=F=>{if(O){let ce=F.clientX-O.x,le=F.clientY-O.y;if(!O.moved&&Math.hypot(ce,le)>4){O.moved=!0;try{n.setPointerCapture(O.id)}catch{}n.style.cursor="grabbing"}if(O.moved){Ae=O.tx+ce,He=O.ty+le,mt();return}}let q=G(F);q!==he&&(he=q,ye("hover",R(q)))},H=F=>{let q=O&&O.moved;if(O=null,n.style.cursor="",q)return;let ce=G(F);ce&&ce.kind==="pin"&&ce.poke&&ye("poke",ce.comp.attrs.label||"")},Lt=F=>{let q=G(F);q&&q.kind==="sub"&&q.child&&ye("enter",q.child.path.slice())},ut=()=>{he&&(he=null,ye("hover",null))};return i.interactive!==!1&&(n.addEventListener("wheel",De,{passive:!1}),n.addEventListener("pointerdown",Oe),n.addEventListener("pointermove",nt),n.addEventListener("pointerup",H),n.addEventListener("dblclick",Lt),n.addEventListener("pointerleave",ut)),{svg:n,path:s,instance:a,circuit:r.name,update:Le,fit:rt,zoom(F){let[q,ce]=We();je(F,q/2,ce/2)},getTransform:()=>({scale:Ve,tx:Ae,ty:He}),setTransform(F){Ve=F.scale??Ve,Ae=F.tx??Ae,He=F.ty??He,mt()},bounds:()=>({x:T,y:m,w:d-T,h:b-m}),changed:()=>({nets:Ne.nets,groups:Ne.groups.slice(),subs:Ne.subs.slice(),lit:Ce.length}),onPoke(F){return de.poke.add(F),()=>de.poke.delete(F)},onEnter(F){return de.enter.add(F),()=>de.enter.delete(F)},onHover(F){return de.hover.add(F),()=>de.hover.delete(F)},destroy(){ke&&ke(),n.removeEventListener("wheel",De),n.removeEventListener("pointerdown",Oe),n.removeEventListener("pointermove",nt),n.removeEventListener("pointerup",H),n.removeEventListener("dblclick",Lt),n.removeEventListener("pointerleave",ut),n.replaceChildren()}}}var Xc={main:{titulo:"Sistema completo (main)",texto:"Circuito principal del control de aforo (capacidad 9). Encadena captura \u2192 control \u2192 contador J-K m\xF3dulo 10 \u2192 decodificador BCD a 7 segmentos, con los indicadores LLENO, VAC\xCDO, CONFLICTO y RECHAZO. Entradas: ENTRADA, SALIDA, CLK y RESET."},captura:{titulo:"A. Captura de solicitudes",texto:"Dos latches SR (NOR) guardan las solicitudes ENTRADA y SALIDA mientras CLK = 0 (LE y LS). HAB = (CLK + RESET)' habilita el registro y BORRA = CLK + RESET las libera despu\xE9s del flanco; S = R = 1 nunca ocurre."},latch_SR:{titulo:"Latch SR con compuertas NOR",texto:"Dos NOR realimentadas: Q = (R + nQ)' y nQ = (S + Q)'. S = 1 pone Q = 1, R = 1 pone Q = 0 y S = R = 0 retiene el valor. Es memoria as\xEDncrona: depende de la realimentaci\xF3n, no de un reloj."},control:{titulo:"B. Control",texto:"L\xF3gica combinacional que decide la acci\xF3n a partir de LE, LS, LLENO y VAC\xCDO: UP = LE\xB7LS'\xB7LLENO', DN = LE'\xB7LS\xB7VACIO', CONF = LE\xB7LS y RECH = LE\xB7LS'\xB7LLENO + LE'\xB7LS\xB7VACIO."},estado:{titulo:"Estados extremos",texto:"Detecta los extremos del conteo: LLENO = Q3\xB7Q0 (estado 9) y VAC\xCDO = Q3'\xB7Q2'\xB7Q1'\xB7Q0' (estado 0), simplificados con indiferencias 1010-1111."},contador_JK:{titulo:"C. Contador J-K m\xF3dulo 10",texto:"Contador s\xEDncrono ascendente/descendente de 4 flip-flops J-K disparados por flanco de subida de CLK. RESET as\xEDncrono lleva el estado a 0000. Con UP = DN = 0 el estado se retiene."},logica_JK:{titulo:"L\xF3gica de excitaci\xF3n J-K",texto:"Calcula J y K de cada flip-flop: Ji = INV'\xB7(UP\xB7Ji\u2191 + DN\xB7Ji\u2193) y Ki = INV + UP\xB7Ki\u2191 + DN\xB7Ki\u2193. INV = Q3\xB7(Q2 + Q1) lleva los estados inv\xE1lidos 1010-1111 hacia 0000."},eventos:{titulo:"Registro de eventos",texto:"Dos J-K usados como biestable D (J = X, K = X') guardan CONFLICTO y RECHAZO en el flanco de CLK; se mantienen hasta el siguiente flanco o hasta RESET."},bcd_7seg:{titulo:"D. Decodificador BCD a 7 segmentos",texto:"Convierte Q3..Q0 (0-9) en los segmentos a..g de un display de c\xE1todo com\xFAn (1 enciende). Ecuaciones minimizadas con mapas de Karnaugh e indiferencias 1010-1111."},contraste_bcd:{titulo:"Contraste del decodificador",texto:"Compara el decodificador propio (a..g) con el decodificador BCD integrado de Logisim (ia..ig); para 0-9 ambas salidas deben coincidir."}},id={AND:"Compuerta AND: su salida vale 1 s\xF3lo si todas sus entradas valen 1.",OR:"Compuerta OR: su salida vale 1 si alguna entrada vale 1.",NOR:"Compuerta NOR: OR negada; vale 1 s\xF3lo si todas sus entradas valen 0.",NAND:"Compuerta NAND: AND negada.",XOR:"Compuerta XOR: vale 1 si las entradas son distintas.",NOT:"Inversor (NOT): entrega el complemento de su entrada.",jk:"Flip-flop J-K con flanco de subida: 00 retiene, 01 pone 0, 10 pone 1, 11 conmuta. R pone 0 de forma as\xEDncrona.",pin:"Pin del circuito: entrada o salida del bloque.",tunnel:"T\xFAnel: conecta todos los puntos con la misma etiqueta dentro de este circuito, sin dibujar el cable.",splitter:"Splitter: re\xFAne 4 cables de 1 bit en un bus de 4 bits (o los separa).",led:"LED indicador: se enciende con 1.",seg7:"Display de 7 segmentos: cada entrada a..g enciende su segmento con 1.",hex:"Display hexadecimal de Logisim: muestra el valor del bus de 4 bits.",bcd7:"Decodificador BCD a 7 segmentos integrado de Logisim (biblioteca BFH).",wire:"Cable: verde claro = 1, verde oscuro = 0, azul = sin valor, rojo = error, negro = bus.",text:"Texto de documentaci\xF3n del circuito."};function ad(n){if(!n)return null;let e=String(n).replace(/#\d+$/,"");if(Xc[e])return{...Xc[e]};let t=e.replace(/ Gate$/,"");return id[t]?{titulo:e,texto:id[t]}:null}var sd=Xc;function qc(n){let e=n.split(/\r?\n/).map(o=>o.replace(/#.*$/,"").trim()).filter(Boolean),t=e.shift().split(/\s+/),i=t.indexOf("<set>"),a=t.indexOf("<seq>"),s=t.map((o,l)=>({i:l,name:o.replace(/\[\d+\]$/,""),width:Number((/\[(\d+)\]$/.exec(o)||[])[1]||1)})).filter(o=>o.i!==i&&o.i!==a),r=e.map((o,l)=>{let c=o.split(/\s+/);if(c.length!==t.length)throw new Error(`Fila ${l+1}: ${c.length} columnas, se esperaban ${t.length}`);return{values:s.map(u=>c[u.i]),set:i>=0?Number(c[i]):0,seq:a>=0?Number(c[a]):0}});return{columns:s.map(o=>o.name),widths:s.map(o=>o.width),rows:r}}var rd=n=>/^[xX]$/.test(n)?{dontCare:!0}:/^0x/i.test(n)?{v:parseInt(n.slice(2),16)}:/^[01]+$/.test(n)?{v:parseInt(n,2)}:{v:Number(n)};function od(n,e,t,i={}){let a=qc(t),s=i.sim||new is(n,e),r=new Set(s.inputNames()),o=new Set(s.outputNames());for(let p of a.columns)if(!r.has(p)&&!o.has(p))throw new Error(`Columna ${p} sin Pin en ${e}`);let l=0,c=0,u=-1,f=0,h=[];return a.rows.forEach((p,g)=>{let T=p.seq===0||f===0||p.set!==u;u=p.set,f=p.seq,T&&s.reset(),a.columns.forEach((d,b)=>{if(r.has(d)){let y=rd(p.values[b]);y.dontCare||s.set(d,y.v)}}),s.propagate();let m=[];a.columns.forEach((d,b)=>{if(!o.has(d))return;let y=rd(p.values[b]);if(y.dontCare)return;let v=s.get(d);(s.oscillating||v!==y.v)&&m.push({column:d,expected:y.v,got:s.oscillating?"oscila":v})}),m.length?(c++,h.length<(i.maxFailures??20)&&h.push({row:g+1,set:p.set,seq:p.seq,bad:m})):l++}),{root:e,rows:a.rows.length,pass:l,fail:c,failures:h}}var ld=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>\r
<project source="5.0.0" version="1.0">\r
  This file is intended to be loaded by Logisim-evolution v5.0.0(https://github.com/logisim-evolution/).\r
\r
  <lib desc="#Wiring" name="0">\r
    <tool name="Pin">\r
      <a name="appearance" val="classic"/>\r
    </tool>\r
  </lib>\r
  <lib desc="#Gates" name="1"/>\r
  <lib desc="#Plexers" name="2"/>\r
  <lib desc="#Arithmetic" name="3"/>\r
  <lib desc="#Memory" name="4"/>\r
  <lib desc="#I/O" name="5"/>\r
  <lib desc="#Base" name="6"/>\r
  <lib desc="#BFH-Praktika" name="7"/>\r
  <main name="main"/>\r
  <options>\r
    <a name="gateUndefined" val="ignore"/>\r
    <a name="simlimit" val="1000"/>\r
    <a name="simrand" val="0"/>\r
  </options>\r
  <mappings>\r
    <tool map="Button2" name="Poke Tool"/>\r
    <tool map="Button3" name="Menu Tool"/>\r
    <tool map="Ctrl Button1" name="Menu Tool"/>\r
  </mappings>\r
  <toolbar>\r
    <tool name="Poke Tool"/>\r
    <tool name="Edit Tool"/>\r
    <tool name="Wiring Tool"/>\r
    <tool name="Text Tool"/>\r
    <sep/>\r
    <tool name="Pin"/>\r
    <tool name="Pin">\r
      <a name="facing" val="west"/>\r
      <a name="type" val="output"/>\r
    </tool>\r
    <sep/>\r
    <tool name="NOT Gate"/>\r
    <tool name="AND Gate"/>\r
    <tool name="OR Gate"/>\r
    <tool name="XOR Gate"/>\r
    <tool name="NAND Gate"/>\r
    <tool name="NOR Gate"/>\r
    <sep/>\r
    <tool name="D Flip-Flop"/>\r
    <tool name="Register"/>\r
  </toolbar>\r
  <circuit name="main">\r
    <a name="appearance" val="logisim_evolution"/>\r
    <a name="circuit" val="main"/>\r
    <a name="circuitnamedboxfixedsize" val="true"/>\r
    <a name="simulationFrequency" val="1.0"/>\r
    <comp lib="0" loc="(1070,260)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(1070,290)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(1070,540)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(1070,570)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(1070,760)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(1070,780)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(1070,800)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(1070,820)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(1230,760)" name="Tunnel">\r
      <a name="label" val="LLENO"/>\r
    </comp>\r
    <comp lib="0" loc="(1230,780)" name="Tunnel">\r
      <a name="label" val="VACIO"/>\r
    </comp>\r
    <comp lib="0" loc="(1280,480)" name="Tunnel">\r
      <a name="label" val="CONFLICTO"/>\r
    </comp>\r
    <comp lib="0" loc="(1280,510)" name="Tunnel">\r
      <a name="label" val="RECHAZO"/>\r
    </comp>\r
    <comp lib="0" loc="(1300,200)" name="Tunnel">\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(1300,230)" name="Tunnel">\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(1300,260)" name="Tunnel">\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(1300,290)" name="Tunnel">\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(1540,210)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(1540,260)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(1540,310)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(1540,360)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(1540,410)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="LE"/>\r
    </comp>\r
    <comp lib="0" loc="(1540,460)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="LS"/>\r
    </comp>\r
    <comp lib="0" loc="(1540,510)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="LLENO"/>\r
    </comp>\r
    <comp lib="0" loc="(1540,560)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="VACIO"/>\r
    </comp>\r
    <comp lib="0" loc="(1540,610)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CONFLICTO"/>\r
    </comp>\r
    <comp lib="0" loc="(1540,660)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="RECHAZO"/>\r
    </comp>\r
    <comp lib="0" loc="(1660,210)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="Q3"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1660,260)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="Q2"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1660,310)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="Q1"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1660,360)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="Q0"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1660,410)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="LE"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1660,460)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="LS"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1660,510)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="LLENO"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1660,560)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="VACIO"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1660,610)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="CONFLICTO"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1660,660)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="RECHAZO"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1870,230)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(1870,250)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(1870,270)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(1870,290)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(1900,580)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(1900,600)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(1950,570)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(1950,590)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(200,200)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="ENTRADA"/>\r
    </comp>\r
    <comp lib="0" loc="(200,230)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="SALIDA"/>\r
    </comp>\r
    <comp lib="0" loc="(200,400)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(200,460)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(2000,560)" name="Splitter">\r
      <a name="facing" val="west"/>\r
      <a name="fanout" val="4"/>\r
      <a name="incoming" val="4"/>\r
    </comp>\r
    <comp lib="0" loc="(260,400)" name="Tunnel">\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(260,460)" name="Tunnel">\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(330,260)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(330,290)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(520,140)" name="Tunnel">\r
      <a name="label" val="LE"/>\r
    </comp>\r
    <comp lib="0" loc="(550,330)" name="Tunnel">\r
      <a name="label" val="LS"/>\r
    </comp>\r
    <comp lib="0" loc="(670,260)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="LLENO"/>\r
    </comp>\r
    <comp lib="0" loc="(670,290)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="VACIO"/>\r
    </comp>\r
    <comp lib="5" loc="(1600,430)" name="LED">\r
      <a name="color" val="#1e6fd9"/>\r
      <a name="labelfont" val="SansSerif bold 12"/>\r
    </comp>\r
    <comp lib="5" loc="(1600,480)" name="LED">\r
      <a name="color" val="#1e6fd9"/>\r
      <a name="labelfont" val="SansSerif bold 12"/>\r
    </comp>\r
    <comp lib="5" loc="(1600,530)" name="LED">\r
      <a name="color" val="#e0201b"/>\r
      <a name="labelfont" val="SansSerif bold 12"/>\r
    </comp>\r
    <comp lib="5" loc="(1600,580)" name="LED">\r
      <a name="color" val="#1fa83a"/>\r
      <a name="labelfont" val="SansSerif bold 12"/>\r
    </comp>\r
    <comp lib="5" loc="(1600,630)" name="LED">\r
      <a name="color" val="#ffb000"/>\r
      <a name="labelfont" val="SansSerif bold 12"/>\r
    </comp>\r
    <comp lib="5" loc="(1600,680)" name="LED">\r
      <a name="color" val="#ff6a00"/>\r
      <a name="labelfont" val="SansSerif bold 12"/>\r
    </comp>\r
    <comp lib="5" loc="(2180,260)" name="7-Segment Display">\r
      <a name="offcolor" val="#e6e6e6"/>\r
    </comp>\r
    <comp lib="5" loc="(2180,560)" name="Hex Digit Display"/>\r
    <comp lib="6" loc="(1470,175)" name="Text">\r
      <a name="font" val="SansSerif bold 13"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Indicadores"/>\r
    </comp>\r
    <comp lib="6" loc="(1880,480)" name="Text">\r
      <a name="font" val="SansSerif bold 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Contraste: display hexadecimal de Logisim"/>\r
    </comp>\r
    <comp lib="6" loc="(1880,640)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="(Sesi\xF3n 8: splitter de 4 bits + display hexadecimal)"/>\r
    </comp>\r
    <comp lib="6" loc="(2140,180)" name="Text">\r
      <a name="font" val="SansSerif bold 13"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="DISPLAY"/>\r
    </comp>\r
    <comp lib="6" loc="(60,50)" name="Text">\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Sistema digital de control de aforo de un estacionamiento (capacidad: 9 veh\xEDculos)"/>\r
    </comp>\r
    <comp lib="6" loc="(60,70)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="A. Captura (latches SR)  -&gt;  B. Control  -&gt;  C. Contador J-K m\xF3dulo 10  -&gt;  D. Decodificador BCD-7 segmentos y display"/>\r
    </comp>\r
    <comp lib="6" loc="(60,700)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Uso: RESET = 1 y luego 0 para iniciar.  Solicitar con CLK = 0 (ENTRADA o SALIDA en 1 y luego 0);"/>\r
    </comp>\r
    <comp lib="6" loc="(60,720)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="un pulso de CLK (0 -&gt; 1 -&gt; 0) atiende la solicitud retenida en el latch y la libera."/>\r
    </comp>\r
    <comp lib="6" loc="(60,740)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="CONFLICTO: ENTRADA y SALIDA a la vez -&gt; el conteo no cambia.   RECHAZO: ENTRADA con 9 o SALIDA con 0."/>\r
    </comp>\r
    <comp loc="(1100,200)" name="contador_JK"/>\r
    <comp loc="(1100,480)" name="eventos"/>\r
    <comp loc="(1100,760)" name="estado"/>\r
    <comp loc="(1900,230)" name="bcd_7seg"/>\r
    <comp loc="(360,200)" name="captura"/>\r
    <comp loc="(700,200)" name="control"/>\r
    <wire from="(1070,260)" to="(1100,260)"/>\r
    <wire from="(1070,290)" to="(1100,290)"/>\r
    <wire from="(1070,540)" to="(1100,540)"/>\r
    <wire from="(1070,570)" to="(1100,570)"/>\r
    <wire from="(1070,760)" to="(1100,760)"/>\r
    <wire from="(1070,780)" to="(1100,780)"/>\r
    <wire from="(1070,800)" to="(1100,800)"/>\r
    <wire from="(1070,820)" to="(1100,820)"/>\r
    <wire from="(1200,760)" to="(1230,760)"/>\r
    <wire from="(1200,780)" to="(1230,780)"/>\r
    <wire from="(1250,480)" to="(1280,480)"/>\r
    <wire from="(1250,510)" to="(1280,510)"/>\r
    <wire from="(1270,200)" to="(1300,200)"/>\r
    <wire from="(1270,230)" to="(1300,230)"/>\r
    <wire from="(1270,260)" to="(1300,260)"/>\r
    <wire from="(1270,290)" to="(1300,290)"/>\r
    <wire from="(1540,210)" to="(1660,210)"/>\r
    <wire from="(1540,260)" to="(1660,260)"/>\r
    <wire from="(1540,310)" to="(1660,310)"/>\r
    <wire from="(1540,360)" to="(1660,360)"/>\r
    <wire from="(1540,410)" to="(1580,410)"/>\r
    <wire from="(1540,460)" to="(1580,460)"/>\r
    <wire from="(1540,510)" to="(1580,510)"/>\r
    <wire from="(1540,560)" to="(1580,560)"/>\r
    <wire from="(1540,610)" to="(1580,610)"/>\r
    <wire from="(1540,660)" to="(1580,660)"/>\r
    <wire from="(1580,410)" to="(1580,430)"/>\r
    <wire from="(1580,410)" to="(1660,410)"/>\r
    <wire from="(1580,430)" to="(1600,430)"/>\r
    <wire from="(1580,460)" to="(1580,480)"/>\r
    <wire from="(1580,460)" to="(1660,460)"/>\r
    <wire from="(1580,480)" to="(1600,480)"/>\r
    <wire from="(1580,510)" to="(1580,530)"/>\r
    <wire from="(1580,510)" to="(1660,510)"/>\r
    <wire from="(1580,530)" to="(1600,530)"/>\r
    <wire from="(1580,560)" to="(1580,580)"/>\r
    <wire from="(1580,560)" to="(1660,560)"/>\r
    <wire from="(1580,580)" to="(1600,580)"/>\r
    <wire from="(1580,610)" to="(1580,630)"/>\r
    <wire from="(1580,610)" to="(1660,610)"/>\r
    <wire from="(1580,630)" to="(1600,630)"/>\r
    <wire from="(1580,660)" to="(1580,680)"/>\r
    <wire from="(1580,660)" to="(1660,660)"/>\r
    <wire from="(1580,680)" to="(1600,680)"/>\r
    <wire from="(1870,230)" to="(1900,230)"/>\r
    <wire from="(1870,250)" to="(1900,250)"/>\r
    <wire from="(1870,270)" to="(1900,270)"/>\r
    <wire from="(1870,290)" to="(1900,290)"/>\r
    <wire from="(1900,580)" to="(1980,580)"/>\r
    <wire from="(1900,600)" to="(1980,600)"/>\r
    <wire from="(1950,570)" to="(1980,570)"/>\r
    <wire from="(1950,590)" to="(1980,590)"/>\r
    <wire from="(200,200)" to="(360,200)"/>\r
    <wire from="(200,230)" to="(360,230)"/>\r
    <wire from="(200,400)" to="(260,400)"/>\r
    <wire from="(200,460)" to="(260,460)"/>\r
    <wire from="(2000,560)" to="(2180,560)"/>\r
    <wire from="(2010,230)" to="(2040,230)"/>\r
    <wire from="(2010,250)" to="(2060,250)"/>\r
    <wire from="(2010,270)" to="(2080,270)"/>\r
    <wire from="(2010,290)" to="(2100,290)"/>\r
    <wire from="(2010,310)" to="(2080,310)"/>\r
    <wire from="(2010,330)" to="(2060,330)"/>\r
    <wire from="(2010,350)" to="(2040,350)"/>\r
    <wire from="(2040,200)" to="(2040,230)"/>\r
    <wire from="(2040,200)" to="(2210,200)"/>\r
    <wire from="(2040,350)" to="(2040,380)"/>\r
    <wire from="(2040,380)" to="(2200,380)"/>\r
    <wire from="(2060,210)" to="(2060,250)"/>\r
    <wire from="(2060,210)" to="(2200,210)"/>\r
    <wire from="(2060,330)" to="(2060,370)"/>\r
    <wire from="(2060,370)" to="(2190,370)"/>\r
    <wire from="(2080,220)" to="(2080,270)"/>\r
    <wire from="(2080,220)" to="(2190,220)"/>\r
    <wire from="(2080,310)" to="(2080,360)"/>\r
    <wire from="(2080,360)" to="(2180,360)"/>\r
    <wire from="(2100,230)" to="(2100,290)"/>\r
    <wire from="(2100,230)" to="(2180,230)"/>\r
    <wire from="(2180,230)" to="(2180,260)"/>\r
    <wire from="(2180,320)" to="(2180,360)"/>\r
    <wire from="(2190,220)" to="(2190,260)"/>\r
    <wire from="(2190,320)" to="(2190,370)"/>\r
    <wire from="(2200,210)" to="(2200,260)"/>\r
    <wire from="(2200,320)" to="(2200,380)"/>\r
    <wire from="(2210,200)" to="(2210,260)"/>\r
    <wire from="(330,260)" to="(360,260)"/>\r
    <wire from="(330,290)" to="(360,290)"/>\r
    <wire from="(470,200)" to="(500,200)"/>\r
    <wire from="(470,230)" to="(530,230)"/>\r
    <wire from="(500,140)" to="(500,200)"/>\r
    <wire from="(500,140)" to="(520,140)"/>\r
    <wire from="(500,200)" to="(700,200)"/>\r
    <wire from="(530,230)" to="(530,330)"/>\r
    <wire from="(530,230)" to="(700,230)"/>\r
    <wire from="(530,330)" to="(550,330)"/>\r
    <wire from="(670,260)" to="(700,260)"/>\r
    <wire from="(670,290)" to="(700,290)"/>\r
    <wire from="(810,200)" to="(1100,200)"/>\r
    <wire from="(810,230)" to="(1100,230)"/>\r
    <wire from="(810,260)" to="(890,260)"/>\r
    <wire from="(810,290)" to="(860,290)"/>\r
    <wire from="(860,290)" to="(860,510)"/>\r
    <wire from="(860,510)" to="(1100,510)"/>\r
    <wire from="(890,260)" to="(890,480)"/>\r
    <wire from="(890,480)" to="(1100,480)"/>\r
  </circuit>\r
  <circuit name="captura">\r
    <a name="appearance" val="custom"/>\r
    <a name="circuit" val="captura"/>\r
    <a name="circuitnamedboxfixedsize" val="true"/>\r
    <a name="simulationFrequency" val="1.0"/>\r
    <appear>\r
      <rect fill="#fffbea" height="180" stroke="#1f1f1f" stroke-width="2" width="110" x="200" y="160"/>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="12" font-weight="bold" text-anchor="middle" x="255" y="172">Captura</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="200">ENTRADA</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="230">SALIDA</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="260">CLK</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="290">RESET</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="200">LE</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="230">LS</text>\r
      <circ-anchor facing="east" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,120" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,160" x="200" y="230"/>\r
      <circ-port dir="in" pin="160,200" x="200" y="260"/>\r
      <circ-port dir="in" pin="160,240" x="200" y="290"/>\r
      <circ-port dir="out" pin="1040,140" x="310" y="200"/>\r
      <circ-port dir="out" pin="1040,300" x="310" y="230"/>\r
    </appear>\r
    <comp lib="0" loc="(1040,140)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="LE"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1040,300)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="LS"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(160,120)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="ENTRADA"/>\r
    </comp>\r
    <comp lib="0" loc="(160,160)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="SALIDA"/>\r
    </comp>\r
    <comp lib="0" loc="(160,200)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(160,240)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(280,120)" name="Tunnel">\r
      <a name="label" val="ENTRADA"/>\r
    </comp>\r
    <comp lib="0" loc="(280,160)" name="Tunnel">\r
      <a name="label" val="SALIDA"/>\r
    </comp>\r
    <comp lib="0" loc="(280,200)" name="Tunnel">\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(280,240)" name="Tunnel">\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(480,110)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(480,150)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(490,200)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(490,240)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(490,290)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="ENTRADA"/>\r
    </comp>\r
    <comp lib="0" loc="(490,330)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="HAB"/>\r
    </comp>\r
    <comp lib="0" loc="(490,380)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="SALIDA"/>\r
    </comp>\r
    <comp lib="0" loc="(490,420)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="HAB"/>\r
    </comp>\r
    <comp lib="0" loc="(580,130)" name="Tunnel">\r
      <a name="label" val="HAB"/>\r
    </comp>\r
    <comp lib="0" loc="(580,220)" name="Tunnel">\r
      <a name="label" val="BORRA"/>\r
    </comp>\r
    <comp lib="0" loc="(580,310)" name="Tunnel">\r
      <a name="label" val="SE"/>\r
    </comp>\r
    <comp lib="0" loc="(580,400)" name="Tunnel">\r
      <a name="label" val="SS"/>\r
    </comp>\r
    <comp lib="0" loc="(840,140)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="SE"/>\r
    </comp>\r
    <comp lib="0" loc="(840,160)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="BORRA"/>\r
    </comp>\r
    <comp lib="0" loc="(840,300)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="SS"/>\r
    </comp>\r
    <comp lib="0" loc="(840,320)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="BORRA"/>\r
    </comp>\r
    <comp lib="1" loc="(560,130)" name="NOR Gate"/>\r
    <comp lib="1" loc="(560,220)" name="OR Gate"/>\r
    <comp lib="1" loc="(560,310)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,400)" name="AND Gate"/>\r
    <comp lib="6" loc="(40,30)" name="Text">\r
      <a name="halign" val="left"/>\r
      <a name="text" val="A. Captura de solicitudes (latches SR)"/>\r
    </comp>\r
    <comp lib="6" loc="(40,470)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="HAB = (CLK + RESET)'      BORRA = CLK + RESET"/>\r
    </comp>\r
    <comp lib="6" loc="(40,490)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="S_LE = ENTRADA \xB7 HAB      S_LS = SALIDA \xB7 HAB      R = BORRA"/>\r
    </comp>\r
    <comp lib="6" loc="(40,50)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="La solicitud se registra con CLK = 0 y se libera con CLK = 1, despu\xE9s del flanco que la atendi\xF3."/>\r
    </comp>\r
    <comp lib="6" loc="(40,510)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="S \xB7 R = ENTRADA \xB7 (CLK+RESET)' \xB7 (CLK+RESET) = 0  -&gt;  la condici\xF3n prohibida S = R = 1 no puede ocurrir"/>\r
    </comp>\r
    <comp loc="(880,140)" name="latch_SR">\r
      <a name="label" val="latch_LE"/>\r
    </comp>\r
    <comp loc="(880,300)" name="latch_SR">\r
      <a name="label" val="latch_LS"/>\r
    </comp>\r
    <wire from="(160,120)" to="(280,120)"/>\r
    <wire from="(160,160)" to="(280,160)"/>\r
    <wire from="(160,200)" to="(280,200)"/>\r
    <wire from="(160,240)" to="(280,240)"/>\r
    <wire from="(480,110)" to="(500,110)"/>\r
    <wire from="(480,150)" to="(500,150)"/>\r
    <wire from="(490,200)" to="(510,200)"/>\r
    <wire from="(490,240)" to="(510,240)"/>\r
    <wire from="(490,290)" to="(510,290)"/>\r
    <wire from="(490,330)" to="(510,330)"/>\r
    <wire from="(490,380)" to="(510,380)"/>\r
    <wire from="(490,420)" to="(510,420)"/>\r
    <wire from="(560,130)" to="(580,130)"/>\r
    <wire from="(560,220)" to="(580,220)"/>\r
    <wire from="(560,310)" to="(580,310)"/>\r
    <wire from="(560,400)" to="(580,400)"/>\r
    <wire from="(840,140)" to="(880,140)"/>\r
    <wire from="(840,160)" to="(880,160)"/>\r
    <wire from="(840,300)" to="(880,300)"/>\r
    <wire from="(840,320)" to="(880,320)"/>\r
    <wire from="(980,140)" to="(1040,140)"/>\r
    <wire from="(980,300)" to="(1040,300)"/>\r
  </circuit>\r
  <circuit name="latch_SR">\r
    <a name="appearance" val="custom"/>\r
    <a name="circuit" val="latch_SR"/>\r
    <a name="circuitnamedboxfixedsize" val="true"/>\r
    <a name="simulationFrequency" val="1.0"/>\r
    <appear>\r
      <rect fill="#fffbea" height="80" stroke="#1f1f1f" stroke-width="2" width="100" x="200" y="170"/>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="12" font-weight="bold" text-anchor="middle" x="250" y="182">Latch SR</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="200">S</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="220">R</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="294" y="200">Q</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="294" y="220">nQ</text>\r
      <circ-anchor facing="east" x="200" y="200"/>\r
      <circ-port dir="in" pin="180,240" x="200" y="200"/>\r
      <circ-port dir="in" pin="180,80" x="200" y="220"/>\r
      <circ-port dir="out" pin="400,100" x="300" y="200"/>\r
      <circ-port dir="out" pin="400,220" x="300" y="220"/>\r
    </appear>\r
    <comp lib="0" loc="(180,240)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="S"/>\r
    </comp>\r
    <comp lib="0" loc="(180,80)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="R"/>\r
    </comp>\r
    <comp lib="0" loc="(400,100)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="Q"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(400,220)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="nQ"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="1" loc="(300,100)" name="NOR Gate"/>\r
    <comp lib="1" loc="(300,220)" name="NOR Gate"/>\r
    <comp lib="6" loc="(100,10)" name="Text">\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Latch SR con compuertas NOR (activo en alto)"/>\r
    </comp>\r
    <comp lib="6" loc="(100,300)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Q = (R + nQ)'     nQ = (S + Q)'"/>\r
    </comp>\r
    <comp lib="6" loc="(100,320)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="S=0 R=0: retiene   S=1 R=0: Q=1   S=0 R=1: Q=0   S=R=1: prohibida"/>\r
    </comp>\r
    <wire from="(120,200)" to="(240,200)"/>\r
    <wire from="(120,40)" to="(120,200)"/>\r
    <wire from="(120,40)" to="(320,40)"/>\r
    <wire from="(180,240)" to="(240,240)"/>\r
    <wire from="(180,80)" to="(240,80)"/>\r
    <wire from="(220,120)" to="(220,160)"/>\r
    <wire from="(220,120)" to="(240,120)"/>\r
    <wire from="(220,160)" to="(330,160)"/>\r
    <wire from="(300,100)" to="(320,100)"/>\r
    <wire from="(300,220)" to="(330,220)"/>\r
    <wire from="(320,100)" to="(400,100)"/>\r
    <wire from="(320,40)" to="(320,100)"/>\r
    <wire from="(330,160)" to="(330,220)"/>\r
    <wire from="(330,220)" to="(400,220)"/>\r
  </circuit>\r
  <circuit name="control">\r
    <a name="appearance" val="custom"/>\r
    <a name="circuit" val="control"/>\r
    <a name="circuitnamedboxfixedsize" val="true"/>\r
    <a name="simulationFrequency" val="1.0"/>\r
    <appear>\r
      <rect fill="#fffbea" height="180" stroke="#1f1f1f" stroke-width="2" width="110" x="200" y="160"/>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="12" font-weight="bold" text-anchor="middle" x="255" y="172">Control</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="200">LE</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="230">LS</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="260">LLENO</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="290">VACIO</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="200">UP</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="230">DN</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="260">CONF</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="290">RECH</text>\r
      <circ-anchor facing="east" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,110" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,170" x="200" y="230"/>\r
      <circ-port dir="in" pin="160,230" x="200" y="260"/>\r
      <circ-port dir="in" pin="160,290" x="200" y="290"/>\r
      <circ-port dir="out" pin="880,140" x="310" y="200"/>\r
      <circ-port dir="out" pin="880,230" x="310" y="230"/>\r
      <circ-port dir="out" pin="880,320" x="310" y="260"/>\r
      <circ-port dir="out" pin="880,450" x="310" y="290"/>\r
    </appear>\r
    <comp lib="0" loc="(160,110)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="LE"/>\r
    </comp>\r
    <comp lib="0" loc="(160,170)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="LS"/>\r
    </comp>\r
    <comp lib="0" loc="(160,230)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="LLENO"/>\r
    </comp>\r
    <comp lib="0" loc="(160,290)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="VACIO"/>\r
    </comp>\r
    <comp lib="0" loc="(280,110)" name="Tunnel">\r
      <a name="label" val="LE"/>\r
    </comp>\r
    <comp lib="0" loc="(280,140)" name="Tunnel">\r
      <a name="label" val="nLE"/>\r
    </comp>\r
    <comp lib="0" loc="(280,170)" name="Tunnel">\r
      <a name="label" val="LS"/>\r
    </comp>\r
    <comp lib="0" loc="(280,200)" name="Tunnel">\r
      <a name="label" val="nLS"/>\r
    </comp>\r
    <comp lib="0" loc="(280,230)" name="Tunnel">\r
      <a name="label" val="LLENO"/>\r
    </comp>\r
    <comp lib="0" loc="(280,260)" name="Tunnel">\r
      <a name="label" val="nLLENO"/>\r
    </comp>\r
    <comp lib="0" loc="(280,290)" name="Tunnel">\r
      <a name="label" val="VACIO"/>\r
    </comp>\r
    <comp lib="0" loc="(280,320)" name="Tunnel">\r
      <a name="label" val="nVACIO"/>\r
    </comp>\r
    <comp lib="0" loc="(470,120)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="LE"/>\r
    </comp>\r
    <comp lib="0" loc="(470,160)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nLS"/>\r
    </comp>\r
    <comp lib="0" loc="(470,210)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nLE"/>\r
    </comp>\r
    <comp lib="0" loc="(470,250)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="LS"/>\r
    </comp>\r
    <comp lib="0" loc="(560,140)" name="Tunnel">\r
      <a name="label" val="SOLO_E"/>\r
    </comp>\r
    <comp lib="0" loc="(560,230)" name="Tunnel">\r
      <a name="label" val="SOLO_S"/>\r
    </comp>\r
    <comp lib="0" loc="(700,390)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="SOLO_E"/>\r
    </comp>\r
    <comp lib="0" loc="(700,430)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="LLENO"/>\r
    </comp>\r
    <comp lib="0" loc="(700,470)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="SOLO_S"/>\r
    </comp>\r
    <comp lib="0" loc="(700,510)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="VACIO"/>\r
    </comp>\r
    <comp lib="0" loc="(790,120)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="SOLO_E"/>\r
    </comp>\r
    <comp lib="0" loc="(790,160)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nLLENO"/>\r
    </comp>\r
    <comp lib="0" loc="(790,210)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="SOLO_S"/>\r
    </comp>\r
    <comp lib="0" loc="(790,250)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nVACIO"/>\r
    </comp>\r
    <comp lib="0" loc="(790,300)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="LE"/>\r
    </comp>\r
    <comp lib="0" loc="(790,340)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="LS"/>\r
    </comp>\r
    <comp lib="0" loc="(880,140)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="UP"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(880,230)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="DN"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(880,320)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="CONF"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(880,450)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="RECH"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="1" loc="(250,140)" name="NOT Gate"/>\r
    <comp lib="1" loc="(250,200)" name="NOT Gate"/>\r
    <comp lib="1" loc="(250,260)" name="NOT Gate"/>\r
    <comp lib="1" loc="(250,320)" name="NOT Gate"/>\r
    <comp lib="1" loc="(540,140)" name="AND Gate"/>\r
    <comp lib="1" loc="(540,230)" name="AND Gate"/>\r
    <comp lib="1" loc="(770,410)" name="AND Gate"/>\r
    <comp lib="1" loc="(770,490)" name="AND Gate"/>\r
    <comp lib="1" loc="(860,140)" name="AND Gate"/>\r
    <comp lib="1" loc="(860,230)" name="AND Gate"/>\r
    <comp lib="1" loc="(860,320)" name="AND Gate"/>\r
    <comp lib="1" loc="(860,450)" name="OR Gate"/>\r
    <comp lib="6" loc="(40,30)" name="Text">\r
      <a name="halign" val="left"/>\r
      <a name="text" val="B. Control: tabla de verdad de LE, LS, LLENO y VACIO"/>\r
    </comp>\r
    <comp lib="6" loc="(40,50)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Pol\xEDtica del equipo: solicitudes simult\xE1neas -&gt; no cambia y CONFLICTO; no atendible -&gt; RECHAZO."/>\r
    </comp>\r
    <comp lib="6" loc="(40,560)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="UP = LE\xB7LS'\xB7LLENO'   DN = LE'\xB7LS\xB7VACIO'   CONF = LE\xB7LS"/>\r
    </comp>\r
    <comp lib="6" loc="(40,580)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="RECH = LE\xB7LS'\xB7LLENO + LE'\xB7LS\xB7VACIO"/>\r
    </comp>\r
    <comp lib="6" loc="(40,600)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="SOLO_E = LE\xB7LS'  y  SOLO_S = LE'\xB7LS se comparten entre UP/RECH y DN/RECH"/>\r
    </comp>\r
    <wire from="(160,110)" to="(190,110)"/>\r
    <wire from="(160,170)" to="(190,170)"/>\r
    <wire from="(160,230)" to="(190,230)"/>\r
    <wire from="(160,290)" to="(190,290)"/>\r
    <wire from="(190,110)" to="(190,140)"/>\r
    <wire from="(190,110)" to="(280,110)"/>\r
    <wire from="(190,140)" to="(220,140)"/>\r
    <wire from="(190,170)" to="(190,200)"/>\r
    <wire from="(190,170)" to="(280,170)"/>\r
    <wire from="(190,200)" to="(220,200)"/>\r
    <wire from="(190,230)" to="(190,260)"/>\r
    <wire from="(190,230)" to="(280,230)"/>\r
    <wire from="(190,260)" to="(220,260)"/>\r
    <wire from="(190,290)" to="(190,320)"/>\r
    <wire from="(190,290)" to="(280,290)"/>\r
    <wire from="(190,320)" to="(220,320)"/>\r
    <wire from="(250,140)" to="(280,140)"/>\r
    <wire from="(250,200)" to="(280,200)"/>\r
    <wire from="(250,260)" to="(280,260)"/>\r
    <wire from="(250,320)" to="(280,320)"/>\r
    <wire from="(470,120)" to="(490,120)"/>\r
    <wire from="(470,160)" to="(490,160)"/>\r
    <wire from="(470,210)" to="(490,210)"/>\r
    <wire from="(470,250)" to="(490,250)"/>\r
    <wire from="(540,140)" to="(560,140)"/>\r
    <wire from="(540,230)" to="(560,230)"/>\r
    <wire from="(700,390)" to="(720,390)"/>\r
    <wire from="(700,430)" to="(720,430)"/>\r
    <wire from="(700,470)" to="(720,470)"/>\r
    <wire from="(700,510)" to="(720,510)"/>\r
    <wire from="(770,410)" to="(800,410)"/>\r
    <wire from="(770,490)" to="(800,490)"/>\r
    <wire from="(790,120)" to="(810,120)"/>\r
    <wire from="(790,160)" to="(810,160)"/>\r
    <wire from="(790,210)" to="(810,210)"/>\r
    <wire from="(790,250)" to="(810,250)"/>\r
    <wire from="(790,300)" to="(810,300)"/>\r
    <wire from="(790,340)" to="(810,340)"/>\r
    <wire from="(800,410)" to="(800,430)"/>\r
    <wire from="(800,430)" to="(810,430)"/>\r
    <wire from="(800,470)" to="(800,490)"/>\r
    <wire from="(800,470)" to="(810,470)"/>\r
    <wire from="(860,140)" to="(880,140)"/>\r
    <wire from="(860,230)" to="(880,230)"/>\r
    <wire from="(860,320)" to="(880,320)"/>\r
    <wire from="(860,450)" to="(880,450)"/>\r
  </circuit>\r
  <circuit name="estado">\r
    <a name="appearance" val="custom"/>\r
    <a name="circuit" val="estado"/>\r
    <a name="circuitnamedboxfixedsize" val="true"/>\r
    <a name="simulationFrequency" val="1.0"/>\r
    <appear>\r
      <rect fill="#fffbea" height="120" stroke="#1f1f1f" stroke-width="2" width="100" x="200" y="170"/>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="12" font-weight="bold" text-anchor="middle" x="250" y="182">Estado</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="200">Q3</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="220">Q2</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="240">Q1</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="260">Q0</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="294" y="200">LLENO</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="294" y="220">VACIO</text>\r
      <circ-anchor facing="east" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,100" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,140" x="200" y="220"/>\r
      <circ-port dir="in" pin="160,180" x="200" y="240"/>\r
      <circ-port dir="in" pin="160,220" x="200" y="260"/>\r
      <circ-port dir="out" pin="640,130" x="300" y="200"/>\r
      <circ-port dir="out" pin="640,260" x="300" y="220"/>\r
    </appear>\r
    <comp lib="0" loc="(160,100)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(160,140)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(160,180)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(160,220)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(280,100)" name="Tunnel">\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(280,140)" name="Tunnel">\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(280,180)" name="Tunnel">\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(280,220)" name="Tunnel">\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(450,200)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(450,240)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(450,280)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(450,320)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(550,110)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(550,150)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(640,130)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="LLENO"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(640,260)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="VACIO"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="1" loc="(530,220)" name="NOR Gate"/>\r
    <comp lib="1" loc="(530,300)" name="NOR Gate"/>\r
    <comp lib="1" loc="(620,130)" name="AND Gate"/>\r
    <comp lib="1" loc="(620,260)" name="AND Gate"/>\r
    <comp lib="6" loc="(40,30)" name="Text">\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Estados extremos: LLENO y VACIO"/>\r
    </comp>\r
    <comp lib="6" loc="(40,330)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="LLENO = Q3\xB7Q0   (mapa con indiferencias 1010-1111)"/>\r
    </comp>\r
    <comp lib="6" loc="(40,350)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="VACIO = Q3'\xB7Q2'\xB7Q1'\xB7Q0' = (Q3 + Q2)' \xB7 (Q1 + Q0)'   (De Morgan)"/>\r
    </comp>\r
    <wire from="(160,100)" to="(280,100)"/>\r
    <wire from="(160,140)" to="(280,140)"/>\r
    <wire from="(160,180)" to="(280,180)"/>\r
    <wire from="(160,220)" to="(280,220)"/>\r
    <wire from="(450,200)" to="(470,200)"/>\r
    <wire from="(450,240)" to="(470,240)"/>\r
    <wire from="(450,280)" to="(470,280)"/>\r
    <wire from="(450,320)" to="(470,320)"/>\r
    <wire from="(530,220)" to="(560,220)"/>\r
    <wire from="(530,300)" to="(560,300)"/>\r
    <wire from="(550,110)" to="(570,110)"/>\r
    <wire from="(550,150)" to="(570,150)"/>\r
    <wire from="(560,220)" to="(560,240)"/>\r
    <wire from="(560,240)" to="(570,240)"/>\r
    <wire from="(560,280)" to="(560,300)"/>\r
    <wire from="(560,280)" to="(570,280)"/>\r
    <wire from="(620,130)" to="(640,130)"/>\r
    <wire from="(620,260)" to="(640,260)"/>\r
  </circuit>\r
  <circuit name="contador_JK">\r
    <a name="appearance" val="custom"/>\r
    <a name="circuit" val="contador_JK"/>\r
    <a name="circuitnamedboxfixedsize" val="true"/>\r
    <a name="simulationFrequency" val="1.0"/>\r
    <appear>\r
      <rect fill="#fffbea" height="180" stroke="#1f1f1f" stroke-width="2" width="170" x="200" y="160"/>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="12" font-weight="bold" text-anchor="middle" x="285" y="172">Contador JK mod 10</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="200">UP</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="230">DN</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="260">CLK</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="290">RESET</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="364" y="200">Q3</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="364" y="230">Q2</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="364" y="260">Q1</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="364" y="290">Q0</text>\r
      <circ-anchor facing="east" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,130" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,170" x="200" y="230"/>\r
      <circ-port dir="in" pin="160,210" x="200" y="260"/>\r
      <circ-port dir="in" pin="160,250" x="200" y="290"/>\r
      <circ-port dir="out" pin="1180,120" x="370" y="200"/>\r
      <circ-port dir="out" pin="1180,230" x="370" y="230"/>\r
      <circ-port dir="out" pin="1180,340" x="370" y="260"/>\r
      <circ-port dir="out" pin="1180,450" x="370" y="290"/>\r
    </appear>\r
    <comp lib="0" loc="(1030,190)" name="Tunnel">\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(1030,300)" name="Tunnel">\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(1030,410)" name="Tunnel">\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(1030,520)" name="Tunnel">\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(1080,140)" name="Tunnel">\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(1080,250)" name="Tunnel">\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(1080,360)" name="Tunnel">\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(1080,470)" name="Tunnel">\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(1180,120)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="Q3"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1180,230)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="Q2"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1180,340)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="Q1"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1180,450)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="Q0"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(160,130)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="UP"/>\r
    </comp>\r
    <comp lib="0" loc="(160,170)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="DN"/>\r
    </comp>\r
    <comp lib="0" loc="(160,210)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(160,250)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(280,130)" name="Tunnel">\r
      <a name="label" val="UP"/>\r
    </comp>\r
    <comp lib="0" loc="(280,170)" name="Tunnel">\r
      <a name="label" val="DN"/>\r
    </comp>\r
    <comp lib="0" loc="(280,210)" name="Tunnel">\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(280,250)" name="Tunnel">\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(490,130)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="UP"/>\r
    </comp>\r
    <comp lib="0" loc="(490,150)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="DN"/>\r
    </comp>\r
    <comp lib="0" loc="(490,170)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(490,190)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(490,210)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(490,230)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(650,130)" name="Tunnel">\r
      <a name="label" val="J3"/>\r
    </comp>\r
    <comp lib="0" loc="(650,150)" name="Tunnel">\r
      <a name="label" val="K3"/>\r
    </comp>\r
    <comp lib="0" loc="(650,170)" name="Tunnel">\r
      <a name="label" val="J2"/>\r
    </comp>\r
    <comp lib="0" loc="(650,190)" name="Tunnel">\r
      <a name="label" val="K2"/>\r
    </comp>\r
    <comp lib="0" loc="(650,210)" name="Tunnel">\r
      <a name="label" val="J1"/>\r
    </comp>\r
    <comp lib="0" loc="(650,230)" name="Tunnel">\r
      <a name="label" val="K1"/>\r
    </comp>\r
    <comp lib="0" loc="(650,250)" name="Tunnel">\r
      <a name="label" val="J0"/>\r
    </comp>\r
    <comp lib="0" loc="(650,270)" name="Tunnel">\r
      <a name="label" val="K0"/>\r
    </comp>\r
    <comp lib="0" loc="(940,120)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="J3"/>\r
    </comp>\r
    <comp lib="0" loc="(940,140)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="K3"/>\r
    </comp>\r
    <comp lib="0" loc="(940,160)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(940,230)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="J2"/>\r
    </comp>\r
    <comp lib="0" loc="(940,250)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="K2"/>\r
    </comp>\r
    <comp lib="0" loc="(940,270)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(940,340)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="J1"/>\r
    </comp>\r
    <comp lib="0" loc="(940,360)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="K1"/>\r
    </comp>\r
    <comp lib="0" loc="(940,380)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(940,450)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="J0"/>\r
    </comp>\r
    <comp lib="0" loc="(940,470)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="K0"/>\r
    </comp>\r
    <comp lib="0" loc="(940,490)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="4" loc="(980,110)" name="J-K Flip-Flop">\r
      <a name="appearance" val="logisim_evolution"/>\r
      <a name="label" val="FF3"/>\r
    </comp>\r
    <comp lib="4" loc="(980,220)" name="J-K Flip-Flop">\r
      <a name="appearance" val="logisim_evolution"/>\r
      <a name="label" val="FF2"/>\r
    </comp>\r
    <comp lib="4" loc="(980,330)" name="J-K Flip-Flop">\r
      <a name="appearance" val="logisim_evolution"/>\r
      <a name="label" val="FF1"/>\r
    </comp>\r
    <comp lib="4" loc="(980,440)" name="J-K Flip-Flop">\r
      <a name="appearance" val="logisim_evolution"/>\r
      <a name="label" val="FF0"/>\r
    </comp>\r
    <comp lib="6" loc="(40,30)" name="Text">\r
      <a name="halign" val="left"/>\r
      <a name="text" val="C. Contador s\xEDncrono m\xF3dulo 10 ascendente/descendente con flip-flops J-K"/>\r
    </comp>\r
    <comp lib="6" loc="(40,50)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Flanco de subida de CLK; RESET as\xEDncrono lleva el estado a 0000."/>\r
    </comp>\r
    <comp lib="6" loc="(40,590)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Tabla caracter\xEDstica J-K: 00 retiene, 01 pone 0, 10 pone 1, 11 conmuta (Sesi\xF3n 9)."/>\r
    </comp>\r
    <comp lib="6" loc="(40,610)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Secuencia \u2191: 0000 \u2192 0001 \u2192 \u2026 \u2192 1001 \u2192 0000.   Secuencia \u2193: 1001 \u2192 1000 \u2192 \u2026 \u2192 0000 \u2192 1001."/>\r
    </comp>\r
    <comp lib="6" loc="(40,630)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="UP y DN nunca valen 1 a la vez (lo garantiza el bloque de control); con UP = DN = 0, J = K = 0 y el estado se retiene."/>\r
    </comp>\r
    <comp loc="(520,130)" name="logica_JK">\r
      <a name="label" val="excitacion"/>\r
    </comp>\r
    <wire from="(1000,170)" to="(1000,190)"/>\r
    <wire from="(1000,190)" to="(1030,190)"/>\r
    <wire from="(1000,280)" to="(1000,300)"/>\r
    <wire from="(1000,300)" to="(1030,300)"/>\r
    <wire from="(1000,390)" to="(1000,410)"/>\r
    <wire from="(1000,410)" to="(1030,410)"/>\r
    <wire from="(1000,500)" to="(1000,520)"/>\r
    <wire from="(1000,520)" to="(1030,520)"/>\r
    <wire from="(1030,120)" to="(1060,120)"/>\r
    <wire from="(1030,230)" to="(1060,230)"/>\r
    <wire from="(1030,340)" to="(1060,340)"/>\r
    <wire from="(1030,450)" to="(1060,450)"/>\r
    <wire from="(1060,120)" to="(1060,140)"/>\r
    <wire from="(1060,120)" to="(1180,120)"/>\r
    <wire from="(1060,140)" to="(1080,140)"/>\r
    <wire from="(1060,230)" to="(1060,250)"/>\r
    <wire from="(1060,230)" to="(1180,230)"/>\r
    <wire from="(1060,250)" to="(1080,250)"/>\r
    <wire from="(1060,340)" to="(1060,360)"/>\r
    <wire from="(1060,340)" to="(1180,340)"/>\r
    <wire from="(1060,360)" to="(1080,360)"/>\r
    <wire from="(1060,450)" to="(1060,470)"/>\r
    <wire from="(1060,450)" to="(1180,450)"/>\r
    <wire from="(1060,470)" to="(1080,470)"/>\r
    <wire from="(160,130)" to="(280,130)"/>\r
    <wire from="(160,170)" to="(280,170)"/>\r
    <wire from="(160,210)" to="(280,210)"/>\r
    <wire from="(160,250)" to="(280,250)"/>\r
    <wire from="(490,130)" to="(520,130)"/>\r
    <wire from="(490,150)" to="(520,150)"/>\r
    <wire from="(490,170)" to="(520,170)"/>\r
    <wire from="(490,190)" to="(520,190)"/>\r
    <wire from="(490,210)" to="(520,210)"/>\r
    <wire from="(490,230)" to="(520,230)"/>\r
    <wire from="(630,130)" to="(650,130)"/>\r
    <wire from="(630,150)" to="(650,150)"/>\r
    <wire from="(630,170)" to="(650,170)"/>\r
    <wire from="(630,190)" to="(650,190)"/>\r
    <wire from="(630,210)" to="(650,210)"/>\r
    <wire from="(630,230)" to="(650,230)"/>\r
    <wire from="(630,250)" to="(650,250)"/>\r
    <wire from="(630,270)" to="(650,270)"/>\r
    <wire from="(940,120)" to="(970,120)"/>\r
    <wire from="(940,140)" to="(970,140)"/>\r
    <wire from="(940,160)" to="(970,160)"/>\r
    <wire from="(940,230)" to="(970,230)"/>\r
    <wire from="(940,250)" to="(970,250)"/>\r
    <wire from="(940,270)" to="(970,270)"/>\r
    <wire from="(940,340)" to="(970,340)"/>\r
    <wire from="(940,360)" to="(970,360)"/>\r
    <wire from="(940,380)" to="(970,380)"/>\r
    <wire from="(940,450)" to="(970,450)"/>\r
    <wire from="(940,470)" to="(970,470)"/>\r
    <wire from="(940,490)" to="(970,490)"/>\r
  </circuit>\r
  <circuit name="logica_JK">\r
    <a name="appearance" val="custom"/>\r
    <a name="circuit" val="logica_JK"/>\r
    <a name="circuitnamedboxfixedsize" val="true"/>\r
    <a name="simulationFrequency" val="1.0"/>\r
    <appear>\r
      <rect fill="#fffbea" height="200" stroke="#1f1f1f" stroke-width="2" width="110" x="200" y="170"/>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="12" font-weight="bold" text-anchor="middle" x="255" y="182">L\xF3gica J-K</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="200">UP</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="220">DN</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="240">Q3</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="260">Q2</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="280">Q1</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="300">Q0</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="200">J3</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="220">K3</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="240">J2</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="260">K2</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="280">J1</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="300">K1</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="320">J0</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="340">K0</text>\r
      <circ-anchor facing="east" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,110" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,150" x="200" y="220"/>\r
      <circ-port dir="in" pin="160,190" x="200" y="240"/>\r
      <circ-port dir="in" pin="160,250" x="200" y="260"/>\r
      <circ-port dir="in" pin="160,310" x="200" y="280"/>\r
      <circ-port dir="in" pin="160,370" x="200" y="300"/>\r
      <circ-port dir="out" pin="1220,1160" x="310" y="320"/>\r
      <circ-port dir="out" pin="1220,1250" x="310" y="340"/>\r
      <circ-port dir="out" pin="1220,130" x="310" y="200"/>\r
      <circ-port dir="out" pin="1220,330" x="310" y="220"/>\r
      <circ-port dir="out" pin="1220,370" x="310" y="300"/>\r
      <circ-port dir="out" pin="1220,530" x="310" y="240"/>\r
      <circ-port dir="out" pin="1220,730" x="310" y="260"/>\r
      <circ-port dir="out" pin="1220,930" x="310" y="280"/>\r
    </appear>\r
    <comp lib="0" loc="(1030,110)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nINV"/>\r
    </comp>\r
    <comp lib="0" loc="(1030,1140)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nINV"/>\r
    </comp>\r
    <comp lib="0" loc="(1030,1180)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="MOV"/>\r
    </comp>\r
    <comp lib="0" loc="(1030,1230)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="INV"/>\r
    </comp>\r
    <comp lib="0" loc="(1030,1270)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="MOV"/>\r
    </comp>\r
    <comp lib="0" loc="(1030,310)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="INV"/>\r
    </comp>\r
    <comp lib="0" loc="(1030,510)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nINV"/>\r
    </comp>\r
    <comp lib="0" loc="(1030,710)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="INV"/>\r
    </comp>\r
    <comp lib="0" loc="(1030,910)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nINV"/>\r
    </comp>\r
    <comp lib="0" loc="(1220,1160)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="J0"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1220,1250)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="K0"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1220,130)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="J3"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1220,330)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="K3"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1220,370)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="K1"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1220,530)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="J2"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1220,730)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="K2"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1220,930)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="J1"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(160,110)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="UP"/>\r
    </comp>\r
    <comp lib="0" loc="(160,150)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="DN"/>\r
    </comp>\r
    <comp lib="0" loc="(160,190)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(160,250)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(160,310)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(160,370)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(280,110)" name="Tunnel">\r
      <a name="label" val="UP"/>\r
    </comp>\r
    <comp lib="0" loc="(280,150)" name="Tunnel">\r
      <a name="label" val="DN"/>\r
    </comp>\r
    <comp lib="0" loc="(280,190)" name="Tunnel">\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(280,220)" name="Tunnel">\r
      <a name="label" val="nQ3"/>\r
    </comp>\r
    <comp lib="0" loc="(280,250)" name="Tunnel">\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(280,280)" name="Tunnel">\r
      <a name="label" val="nQ2"/>\r
    </comp>\r
    <comp lib="0" loc="(280,310)" name="Tunnel">\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(280,340)" name="Tunnel">\r
      <a name="label" val="nQ1"/>\r
    </comp>\r
    <comp lib="0" loc="(280,370)" name="Tunnel">\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(280,400)" name="Tunnel">\r
      <a name="label" val="nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(400,470)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(400,510)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(400,680)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ2"/>\r
    </comp>\r
    <comp lib="0" loc="(400,720)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ1"/>\r
    </comp>\r
    <comp lib="0" loc="(400,830)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(400,870)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(490,110)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(490,150)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,200)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(490,240)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,290)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(490,330)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,380)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ3"/>\r
    </comp>\r
    <comp lib="0" loc="(490,420)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,540)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,590)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ1"/>\r
    </comp>\r
    <comp lib="0" loc="(490,630)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,750)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,800)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(490,920)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="UP"/>\r
    </comp>\r
    <comp lib="0" loc="(490,960)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="DN"/>\r
    </comp>\r
    <comp lib="0" loc="(520,1000)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="INV"/>\r
    </comp>\r
    <comp lib="0" loc="(580,1000)" name="Tunnel">\r
      <a name="label" val="nINV"/>\r
    </comp>\r
    <comp lib="0" loc="(580,130)" name="Tunnel">\r
      <a name="label" val="Q1Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,220)" name="Tunnel">\r
      <a name="label" val="Q2nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,310)" name="Tunnel">\r
      <a name="label" val="Q3nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,400)" name="Tunnel">\r
      <a name="label" val="nQ3Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,520)" name="Tunnel">\r
      <a name="label" val="Q2Q1Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,610)" name="Tunnel">\r
      <a name="label" val="nQ1nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,730)" name="Tunnel">\r
      <a name="label" val="nQ2nQ1nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,820)" name="Tunnel">\r
      <a name="label" val="INV"/>\r
    </comp>\r
    <comp lib="0" loc="(580,940)" name="Tunnel">\r
      <a name="label" val="MOV"/>\r
    </comp>\r
    <comp lib="0" loc="(760,1050)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(760,1090)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(850,1020)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="DN"/>\r
    </comp>\r
    <comp lib="0" loc="(850,140)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="UP"/>\r
    </comp>\r
    <comp lib="0" loc="(850,180)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2Q1Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(850,220)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="DN"/>\r
    </comp>\r
    <comp lib="0" loc="(850,260)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ2nQ1nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(850,340)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="UP"/>\r
    </comp>\r
    <comp lib="0" loc="(850,380)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(850,420)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="DN"/>\r
    </comp>\r
    <comp lib="0" loc="(850,460)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(850,540)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="UP"/>\r
    </comp>\r
    <comp lib="0" loc="(850,580)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(850,620)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="DN"/>\r
    </comp>\r
    <comp lib="0" loc="(850,660)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(850,740)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="UP"/>\r
    </comp>\r
    <comp lib="0" loc="(850,780)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(850,820)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="DN"/>\r
    </comp>\r
    <comp lib="0" loc="(850,860)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ1nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(850,940)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="UP"/>\r
    </comp>\r
    <comp lib="0" loc="(850,980)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ3Q0"/>\r
    </comp>\r
    <comp lib="1" loc="(1010,1000)" name="OR Gate"/>\r
    <comp lib="1" loc="(1010,200)" name="OR Gate"/>\r
    <comp lib="1" loc="(1010,400)" name="OR Gate"/>\r
    <comp lib="1" loc="(1010,600)" name="OR Gate"/>\r
    <comp lib="1" loc="(1010,800)" name="OR Gate"/>\r
    <comp lib="1" loc="(1100,1160)" name="AND Gate"/>\r
    <comp lib="1" loc="(1100,1250)" name="OR Gate"/>\r
    <comp lib="1" loc="(1100,130)" name="AND Gate"/>\r
    <comp lib="1" loc="(1100,330)" name="OR Gate"/>\r
    <comp lib="1" loc="(1100,530)" name="AND Gate"/>\r
    <comp lib="1" loc="(1100,730)" name="OR Gate"/>\r
    <comp lib="1" loc="(1100,930)" name="AND Gate"/>\r
    <comp lib="1" loc="(250,220)" name="NOT Gate"/>\r
    <comp lib="1" loc="(250,280)" name="NOT Gate"/>\r
    <comp lib="1" loc="(250,340)" name="NOT Gate"/>\r
    <comp lib="1" loc="(250,400)" name="NOT Gate"/>\r
    <comp lib="1" loc="(470,490)" name="AND Gate"/>\r
    <comp lib="1" loc="(470,700)" name="AND Gate"/>\r
    <comp lib="1" loc="(470,850)" name="OR Gate"/>\r
    <comp lib="1" loc="(560,1000)" name="NOT Gate"/>\r
    <comp lib="1" loc="(560,130)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,220)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,310)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,400)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,520)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,610)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,730)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,820)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,940)" name="OR Gate"/>\r
    <comp lib="1" loc="(830,1070)" name="OR Gate"/>\r
    <comp lib="1" loc="(920,1040)" name="AND Gate"/>\r
    <comp lib="1" loc="(920,160)" name="AND Gate"/>\r
    <comp lib="1" loc="(920,240)" name="AND Gate"/>\r
    <comp lib="1" loc="(920,360)" name="AND Gate"/>\r
    <comp lib="1" loc="(920,440)" name="AND Gate"/>\r
    <comp lib="1" loc="(920,560)" name="AND Gate"/>\r
    <comp lib="1" loc="(920,640)" name="AND Gate"/>\r
    <comp lib="1" loc="(920,760)" name="AND Gate"/>\r
    <comp lib="1" loc="(920,840)" name="AND Gate"/>\r
    <comp lib="1" loc="(920,960)" name="AND Gate"/>\r
    <comp lib="6" loc="(40,1330)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="J3\u2191 = Q2\xB7Q1\xB7Q0      K3\u2191 = Q0         J3\u2193 = Q2'\xB7Q1'\xB7Q0'         K3\u2193 = Q0'"/>\r
    </comp>\r
    <comp lib="6" loc="(40,1350)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="J2\u2191 = Q1\xB7Q0         K2\u2191 = Q1\xB7Q0      J2\u2193 = Q3\xB7Q0'              K2\u2193 = Q1'\xB7Q0'"/>\r
    </comp>\r
    <comp lib="6" loc="(40,1370)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="J1\u2191 = Q3'\xB7Q0        K1\u2191 = Q0         J1\u2193 = Q3\xB7Q0' + Q2\xB7Q0'     K1\u2193 = Q0'"/>\r
    </comp>\r
    <comp lib="6" loc="(40,1395)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="J0\u2191 = 1             K0\u2191 = 1          J0\u2193 = 1                   K0\u2193 = 1"/>\r
    </comp>\r
    <comp lib="6" loc="(40,1415)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="INV = Q3\xB7Q2 + Q3\xB7Q1 = Q3\xB7(Q2 + Q1)    MOV = UP + DN    K3 = K1 = INV + UP\xB7Q0 + DN\xB7Q0'"/>\r
    </comp>\r
    <comp lib="6" loc="(40,30)" name="Text">\r
      <a name="halign" val="left"/>\r
      <a name="text" val="C. L\xF3gica de excitaci\xF3n J-K del contador m\xF3dulo 10 ascendente/descendente"/>\r
    </comp>\r
    <comp lib="6" loc="(40,50)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Ji = INV'\xB7(UP\xB7Ji\u2191 + DN\xB7Ji\u2193)     Ki = INV + UP\xB7Ki\u2191 + DN\xB7Ki\u2193     (INV corrige 1010-1111 hacia 0000)"/>\r
    </comp>\r
    <wire from="(1010,1000)" to="(1040,1000)"/>\r
    <wire from="(1010,200)" to="(1040,200)"/>\r
    <wire from="(1010,400)" to="(1040,400)"/>\r
    <wire from="(1010,600)" to="(1040,600)"/>\r
    <wire from="(1010,800)" to="(1040,800)"/>\r
    <wire from="(1030,110)" to="(1050,110)"/>\r
    <wire from="(1030,1140)" to="(1050,1140)"/>\r
    <wire from="(1030,1180)" to="(1050,1180)"/>\r
    <wire from="(1030,1230)" to="(1050,1230)"/>\r
    <wire from="(1030,1270)" to="(1050,1270)"/>\r
    <wire from="(1030,310)" to="(1050,310)"/>\r
    <wire from="(1030,510)" to="(1050,510)"/>\r
    <wire from="(1030,710)" to="(1050,710)"/>\r
    <wire from="(1030,910)" to="(1050,910)"/>\r
    <wire from="(1040,150)" to="(1040,200)"/>\r
    <wire from="(1040,150)" to="(1050,150)"/>\r
    <wire from="(1040,350)" to="(1040,400)"/>\r
    <wire from="(1040,350)" to="(1050,350)"/>\r
    <wire from="(1040,550)" to="(1040,600)"/>\r
    <wire from="(1040,550)" to="(1050,550)"/>\r
    <wire from="(1040,750)" to="(1040,800)"/>\r
    <wire from="(1040,750)" to="(1050,750)"/>\r
    <wire from="(1040,950)" to="(1040,1000)"/>\r
    <wire from="(1040,950)" to="(1050,950)"/>\r
    <wire from="(1100,1160)" to="(1220,1160)"/>\r
    <wire from="(1100,1250)" to="(1220,1250)"/>\r
    <wire from="(1100,130)" to="(1220,130)"/>\r
    <wire from="(1100,330)" to="(1120,330)"/>\r
    <wire from="(1100,530)" to="(1220,530)"/>\r
    <wire from="(1100,730)" to="(1220,730)"/>\r
    <wire from="(1100,930)" to="(1220,930)"/>\r
    <wire from="(1120,330)" to="(1120,370)"/>\r
    <wire from="(1120,330)" to="(1220,330)"/>\r
    <wire from="(1120,370)" to="(1220,370)"/>\r
    <wire from="(160,110)" to="(280,110)"/>\r
    <wire from="(160,150)" to="(280,150)"/>\r
    <wire from="(160,190)" to="(190,190)"/>\r
    <wire from="(160,250)" to="(190,250)"/>\r
    <wire from="(160,310)" to="(190,310)"/>\r
    <wire from="(160,370)" to="(190,370)"/>\r
    <wire from="(190,190)" to="(190,220)"/>\r
    <wire from="(190,190)" to="(280,190)"/>\r
    <wire from="(190,220)" to="(220,220)"/>\r
    <wire from="(190,250)" to="(190,280)"/>\r
    <wire from="(190,250)" to="(280,250)"/>\r
    <wire from="(190,280)" to="(220,280)"/>\r
    <wire from="(190,310)" to="(190,340)"/>\r
    <wire from="(190,310)" to="(280,310)"/>\r
    <wire from="(190,340)" to="(220,340)"/>\r
    <wire from="(190,370)" to="(190,400)"/>\r
    <wire from="(190,370)" to="(280,370)"/>\r
    <wire from="(190,400)" to="(220,400)"/>\r
    <wire from="(250,220)" to="(280,220)"/>\r
    <wire from="(250,280)" to="(280,280)"/>\r
    <wire from="(250,340)" to="(280,340)"/>\r
    <wire from="(250,400)" to="(280,400)"/>\r
    <wire from="(400,470)" to="(420,470)"/>\r
    <wire from="(400,510)" to="(420,510)"/>\r
    <wire from="(400,680)" to="(420,680)"/>\r
    <wire from="(400,720)" to="(420,720)"/>\r
    <wire from="(400,830)" to="(420,830)"/>\r
    <wire from="(400,870)" to="(420,870)"/>\r
    <wire from="(470,490)" to="(500,490)"/>\r
    <wire from="(470,700)" to="(500,700)"/>\r
    <wire from="(470,850)" to="(500,850)"/>\r
    <wire from="(490,110)" to="(510,110)"/>\r
    <wire from="(490,150)" to="(510,150)"/>\r
    <wire from="(490,200)" to="(510,200)"/>\r
    <wire from="(490,240)" to="(510,240)"/>\r
    <wire from="(490,290)" to="(510,290)"/>\r
    <wire from="(490,330)" to="(510,330)"/>\r
    <wire from="(490,380)" to="(510,380)"/>\r
    <wire from="(490,420)" to="(510,420)"/>\r
    <wire from="(490,540)" to="(510,540)"/>\r
    <wire from="(490,590)" to="(510,590)"/>\r
    <wire from="(490,630)" to="(510,630)"/>\r
    <wire from="(490,750)" to="(510,750)"/>\r
    <wire from="(490,800)" to="(510,800)"/>\r
    <wire from="(490,920)" to="(510,920)"/>\r
    <wire from="(490,960)" to="(510,960)"/>\r
    <wire from="(500,490)" to="(500,500)"/>\r
    <wire from="(500,500)" to="(510,500)"/>\r
    <wire from="(500,700)" to="(500,710)"/>\r
    <wire from="(500,710)" to="(510,710)"/>\r
    <wire from="(500,840)" to="(500,850)"/>\r
    <wire from="(500,840)" to="(510,840)"/>\r
    <wire from="(520,1000)" to="(530,1000)"/>\r
    <wire from="(560,1000)" to="(580,1000)"/>\r
    <wire from="(560,130)" to="(580,130)"/>\r
    <wire from="(560,220)" to="(580,220)"/>\r
    <wire from="(560,310)" to="(580,310)"/>\r
    <wire from="(560,400)" to="(580,400)"/>\r
    <wire from="(560,520)" to="(580,520)"/>\r
    <wire from="(560,610)" to="(580,610)"/>\r
    <wire from="(560,730)" to="(580,730)"/>\r
    <wire from="(560,820)" to="(580,820)"/>\r
    <wire from="(560,940)" to="(580,940)"/>\r
    <wire from="(760,1050)" to="(780,1050)"/>\r
    <wire from="(760,1090)" to="(780,1090)"/>\r
    <wire from="(830,1070)" to="(860,1070)"/>\r
    <wire from="(850,1020)" to="(870,1020)"/>\r
    <wire from="(850,140)" to="(870,140)"/>\r
    <wire from="(850,180)" to="(870,180)"/>\r
    <wire from="(850,220)" to="(870,220)"/>\r
    <wire from="(850,260)" to="(870,260)"/>\r
    <wire from="(850,340)" to="(870,340)"/>\r
    <wire from="(850,380)" to="(870,380)"/>\r
    <wire from="(850,420)" to="(870,420)"/>\r
    <wire from="(850,460)" to="(870,460)"/>\r
    <wire from="(850,540)" to="(870,540)"/>\r
    <wire from="(850,580)" to="(870,580)"/>\r
    <wire from="(850,620)" to="(870,620)"/>\r
    <wire from="(850,660)" to="(870,660)"/>\r
    <wire from="(850,740)" to="(870,740)"/>\r
    <wire from="(850,780)" to="(870,780)"/>\r
    <wire from="(850,820)" to="(870,820)"/>\r
    <wire from="(850,860)" to="(870,860)"/>\r
    <wire from="(850,940)" to="(870,940)"/>\r
    <wire from="(850,980)" to="(870,980)"/>\r
    <wire from="(860,1060)" to="(860,1070)"/>\r
    <wire from="(860,1060)" to="(870,1060)"/>\r
    <wire from="(920,1040)" to="(950,1040)"/>\r
    <wire from="(920,160)" to="(950,160)"/>\r
    <wire from="(920,240)" to="(950,240)"/>\r
    <wire from="(920,360)" to="(950,360)"/>\r
    <wire from="(920,440)" to="(950,440)"/>\r
    <wire from="(920,560)" to="(950,560)"/>\r
    <wire from="(920,640)" to="(950,640)"/>\r
    <wire from="(920,760)" to="(950,760)"/>\r
    <wire from="(920,840)" to="(950,840)"/>\r
    <wire from="(920,960)" to="(950,960)"/>\r
    <wire from="(950,1020)" to="(950,1040)"/>\r
    <wire from="(950,1020)" to="(960,1020)"/>\r
    <wire from="(950,160)" to="(950,180)"/>\r
    <wire from="(950,180)" to="(960,180)"/>\r
    <wire from="(950,220)" to="(950,240)"/>\r
    <wire from="(950,220)" to="(960,220)"/>\r
    <wire from="(950,360)" to="(950,380)"/>\r
    <wire from="(950,380)" to="(960,380)"/>\r
    <wire from="(950,420)" to="(950,440)"/>\r
    <wire from="(950,420)" to="(960,420)"/>\r
    <wire from="(950,560)" to="(950,580)"/>\r
    <wire from="(950,580)" to="(960,580)"/>\r
    <wire from="(950,620)" to="(950,640)"/>\r
    <wire from="(950,620)" to="(960,620)"/>\r
    <wire from="(950,760)" to="(950,780)"/>\r
    <wire from="(950,780)" to="(960,780)"/>\r
    <wire from="(950,820)" to="(950,840)"/>\r
    <wire from="(950,820)" to="(960,820)"/>\r
    <wire from="(950,960)" to="(950,980)"/>\r
    <wire from="(950,980)" to="(960,980)"/>\r
  </circuit>\r
  <circuit name="eventos">\r
    <a name="appearance" val="custom"/>\r
    <a name="circuit" val="eventos"/>\r
    <a name="circuitnamedboxfixedsize" val="true"/>\r
    <a name="simulationFrequency" val="1.0"/>\r
    <appear>\r
      <rect fill="#fffbea" height="180" stroke="#1f1f1f" stroke-width="2" width="150" x="200" y="160"/>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="12" font-weight="bold" text-anchor="middle" x="275" y="172">Eventos</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="200">CONF</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="230">RECH</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="260">CLK</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="290">RESET</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="344" y="200">CONFLICTO</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="344" y="230">RECHAZO</text>\r
      <circ-anchor facing="east" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,120" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,180" x="200" y="230"/>\r
      <circ-port dir="in" pin="160,240" x="200" y="260"/>\r
      <circ-port dir="in" pin="160,280" x="200" y="290"/>\r
      <circ-port dir="out" pin="770,120" x="350" y="200"/>\r
      <circ-port dir="out" pin="770,250" x="350" y="230"/>\r
    </appear>\r
    <comp lib="0" loc="(160,120)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="CONF"/>\r
    </comp>\r
    <comp lib="0" loc="(160,180)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="RECH"/>\r
    </comp>\r
    <comp lib="0" loc="(160,240)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(160,280)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(280,120)" name="Tunnel">\r
      <a name="label" val="CONF"/>\r
    </comp>\r
    <comp lib="0" loc="(280,150)" name="Tunnel">\r
      <a name="label" val="nCONF"/>\r
    </comp>\r
    <comp lib="0" loc="(280,180)" name="Tunnel">\r
      <a name="label" val="RECH"/>\r
    </comp>\r
    <comp lib="0" loc="(280,210)" name="Tunnel">\r
      <a name="label" val="nRECH"/>\r
    </comp>\r
    <comp lib="0" loc="(280,240)" name="Tunnel">\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(280,280)" name="Tunnel">\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(580,120)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CONF"/>\r
    </comp>\r
    <comp lib="0" loc="(580,140)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nCONF"/>\r
    </comp>\r
    <comp lib="0" loc="(580,160)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(580,250)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="RECH"/>\r
    </comp>\r
    <comp lib="0" loc="(580,270)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nRECH"/>\r
    </comp>\r
    <comp lib="0" loc="(580,290)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="CLK"/>\r
    </comp>\r
    <comp lib="0" loc="(670,190)" name="Tunnel">\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(670,320)" name="Tunnel">\r
      <a name="label" val="RESET"/>\r
    </comp>\r
    <comp lib="0" loc="(770,120)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="CONFLICTO"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(770,250)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="RECHAZO"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="1" loc="(250,150)" name="NOT Gate"/>\r
    <comp lib="1" loc="(250,210)" name="NOT Gate"/>\r
    <comp lib="4" loc="(620,110)" name="J-K Flip-Flop">\r
      <a name="appearance" val="logisim_evolution"/>\r
      <a name="label" val="FF_CONF"/>\r
    </comp>\r
    <comp lib="4" loc="(620,240)" name="J-K Flip-Flop">\r
      <a name="appearance" val="logisim_evolution"/>\r
      <a name="label" val="FF_RECH"/>\r
    </comp>\r
    <comp lib="6" loc="(40,30)" name="Text">\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Registro de eventos del \xFAltimo pulso (J-K como biestable D)"/>\r
    </comp>\r
    <comp lib="6" loc="(40,420)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="CONFLICTO y RECHAZO muestran la decisi\xF3n tomada en el \xFAltimo flanco de CLK"/>\r
    </comp>\r
    <comp lib="6" loc="(40,440)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="y se mantienen hasta el siguiente flanco o hasta RESET."/>\r
    </comp>\r
    <comp lib="6" loc="(40,50)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="J = X, K = X' : en el flanco el biestable copia X (Sesi\xF3n 9: el J-K imita al D)."/>\r
    </comp>\r
    <wire from="(160,120)" to="(190,120)"/>\r
    <wire from="(160,180)" to="(190,180)"/>\r
    <wire from="(160,240)" to="(280,240)"/>\r
    <wire from="(160,280)" to="(280,280)"/>\r
    <wire from="(190,120)" to="(190,150)"/>\r
    <wire from="(190,120)" to="(280,120)"/>\r
    <wire from="(190,150)" to="(220,150)"/>\r
    <wire from="(190,180)" to="(190,210)"/>\r
    <wire from="(190,180)" to="(280,180)"/>\r
    <wire from="(190,210)" to="(220,210)"/>\r
    <wire from="(250,150)" to="(280,150)"/>\r
    <wire from="(250,210)" to="(280,210)"/>\r
    <wire from="(580,120)" to="(610,120)"/>\r
    <wire from="(580,140)" to="(610,140)"/>\r
    <wire from="(580,160)" to="(610,160)"/>\r
    <wire from="(580,250)" to="(610,250)"/>\r
    <wire from="(580,270)" to="(610,270)"/>\r
    <wire from="(580,290)" to="(610,290)"/>\r
    <wire from="(640,170)" to="(640,190)"/>\r
    <wire from="(640,190)" to="(670,190)"/>\r
    <wire from="(640,300)" to="(640,320)"/>\r
    <wire from="(640,320)" to="(670,320)"/>\r
    <wire from="(670,120)" to="(770,120)"/>\r
    <wire from="(670,250)" to="(770,250)"/>\r
  </circuit>\r
  <circuit name="bcd_7seg">\r
    <a name="appearance" val="custom"/>\r
    <a name="circuit" val="bcd_7seg"/>\r
    <a name="circuitnamedboxfixedsize" val="true"/>\r
    <a name="simulationFrequency" val="1.0"/>\r
    <appear>\r
      <rect fill="#fffbea" height="180" stroke="#1f1f1f" stroke-width="2" width="110" x="200" y="170"/>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="12" font-weight="bold" text-anchor="middle" x="255" y="182">BCD a 7 seg</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="200">Q3</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="220">Q2</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="240">Q1</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="start" x="206" y="260">Q0</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="200">b</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="220">a</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="240">f</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="260">g</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="280">e</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="300">d</text>\r
      <text dominant-baseline="central" font-family="SansSerif" font-size="11" text-anchor="end" x="304" y="320">c</text>\r
      <circ-anchor facing="east" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,110" x="200" y="200"/>\r
      <circ-port dir="in" pin="160,150" x="200" y="220"/>\r
      <circ-port dir="in" pin="160,210" x="200" y="240"/>\r
      <circ-port dir="in" pin="160,270" x="200" y="260"/>\r
      <circ-port dir="out" pin="1040,1040" x="310" y="260"/>\r
      <circ-port dir="out" pin="1040,170" x="310" y="220"/>\r
      <circ-port dir="out" pin="1040,330" x="310" y="200"/>\r
      <circ-port dir="out" pin="1040,450" x="310" y="320"/>\r
      <circ-port dir="out" pin="1040,650" x="310" y="300"/>\r
      <circ-port dir="out" pin="1040,740" x="310" y="280"/>\r
      <circ-port dir="out" pin="1040,870" x="310" y="240"/>\r
    </appear>\r
    <comp lib="0" loc="(1040,1040)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="g"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1040,170)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="a"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1040,330)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="b"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1040,450)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="c"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1040,650)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="d"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1040,740)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="e"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(1040,870)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="f"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(160,110)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(160,150)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(160,210)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(160,270)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(280,110)" name="Tunnel">\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(280,150)" name="Tunnel">\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(280,180)" name="Tunnel">\r
      <a name="label" val="nQ2"/>\r
    </comp>\r
    <comp lib="0" loc="(280,210)" name="Tunnel">\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(280,240)" name="Tunnel">\r
      <a name="label" val="nQ1"/>\r
    </comp>\r
    <comp lib="0" loc="(280,270)" name="Tunnel">\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(280,300)" name="Tunnel">\r
      <a name="label" val="nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(400,830)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(400,870)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ1"/>\r
    </comp>\r
    <comp lib="0" loc="(490,110)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(490,150)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,200)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(490,240)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,290)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(490,330)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,380)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(490,420)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,470)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(490,510)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ1"/>\r
    </comp>\r
    <comp lib="0" loc="(490,560)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ2"/>\r
    </comp>\r
    <comp lib="0" loc="(490,600)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(490,650)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ1"/>\r
    </comp>\r
    <comp lib="0" loc="(490,690)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,740)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ2"/>\r
    </comp>\r
    <comp lib="0" loc="(490,780)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(490,900)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,130)" name="Tunnel">\r
      <a name="label" val="Q1Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,220)" name="Tunnel">\r
      <a name="label" val="Q2Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,310)" name="Tunnel">\r
      <a name="label" val="Q1nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,400)" name="Tunnel">\r
      <a name="label" val="Q2nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,490)" name="Tunnel">\r
      <a name="label" val="Q2nQ1"/>\r
    </comp>\r
    <comp lib="0" loc="(580,580)" name="Tunnel">\r
      <a name="label" val="nQ2Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(580,670)" name="Tunnel">\r
      <a name="label" val="nQ1nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,760)" name="Tunnel">\r
      <a name="label" val="nQ2nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(580,880)" name="Tunnel">\r
      <a name="label" val="Q2nQ1Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(770,520)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(770,560)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ2Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(770,600)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ2nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(770,640)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(860,1020)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2nQ1"/>\r
    </comp>\r
    <comp lib="0" loc="(860,1060)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ2Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(860,110)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(860,1100)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(860,150)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(860,190)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(860,230)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ2nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(860,280)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ2"/>\r
    </comp>\r
    <comp lib="0" loc="(860,320)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(860,400)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(860,440)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ1"/>\r
    </comp>\r
    <comp lib="0" loc="(860,810)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(860,850)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2nQ1"/>\r
    </comp>\r
    <comp lib="0" loc="(860,890)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(860,930)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ1nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(860,980)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(950,350)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ1nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(950,470)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(950,670)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2nQ1Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(950,720)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="nQ2nQ0"/>\r
    </comp>\r
    <comp lib="0" loc="(950,760)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1nQ0"/>\r
    </comp>\r
    <comp lib="1" loc="(1020,1040)" name="OR Gate"/>\r
    <comp lib="1" loc="(1020,170)" name="OR Gate"/>\r
    <comp lib="1" loc="(1020,330)" name="OR Gate"/>\r
    <comp lib="1" loc="(1020,450)" name="OR Gate"/>\r
    <comp lib="1" loc="(1020,650)" name="OR Gate"/>\r
    <comp lib="1" loc="(1020,740)" name="OR Gate"/>\r
    <comp lib="1" loc="(1020,870)" name="OR Gate"/>\r
    <comp lib="1" loc="(250,180)" name="NOT Gate"/>\r
    <comp lib="1" loc="(250,240)" name="NOT Gate"/>\r
    <comp lib="1" loc="(250,300)" name="NOT Gate"/>\r
    <comp lib="1" loc="(470,850)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,130)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,220)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,310)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,400)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,490)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,580)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,670)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,760)" name="AND Gate"/>\r
    <comp lib="1" loc="(560,880)" name="AND Gate"/>\r
    <comp lib="1" loc="(840,540)" name="OR Gate"/>\r
    <comp lib="1" loc="(840,620)" name="OR Gate"/>\r
    <comp lib="1" loc="(930,1000)" name="OR Gate"/>\r
    <comp lib="1" loc="(930,1080)" name="OR Gate"/>\r
    <comp lib="1" loc="(930,130)" name="OR Gate"/>\r
    <comp lib="1" loc="(930,210)" name="OR Gate"/>\r
    <comp lib="1" loc="(930,300)" name="OR Gate"/>\r
    <comp lib="1" loc="(930,420)" name="OR Gate"/>\r
    <comp lib="1" loc="(930,580)" name="OR Gate"/>\r
    <comp lib="1" loc="(930,830)" name="OR Gate"/>\r
    <comp lib="1" loc="(930,910)" name="OR Gate"/>\r
    <comp lib="6" loc="(40,1160)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="a = Q3 + Q1 + Q2\xB7Q0 + Q2'\xB7Q0'"/>\r
    </comp>\r
    <comp lib="6" loc="(40,1180)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="b = Q2' + Q1\xB7Q0 + Q1'\xB7Q0'"/>\r
    </comp>\r
    <comp lib="6" loc="(40,1200)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="c = Q2 + Q1' + Q0"/>\r
    </comp>\r
    <comp lib="6" loc="(40,1225)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="d = Q3 + Q2'\xB7Q1 + Q2'\xB7Q0' + Q1\xB7Q0' + Q2\xB7Q1'\xB7Q0"/>\r
    </comp>\r
    <comp lib="6" loc="(40,1245)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="e = Q2'\xB7Q0' + Q1\xB7Q0'"/>\r
    </comp>\r
    <comp lib="6" loc="(40,1270)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="f = Q3 + Q2\xB7Q1' + Q2\xB7Q0' + Q1'\xB7Q0'"/>\r
    </comp>\r
    <comp lib="6" loc="(40,1290)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="g = Q3 + Q2\xB7Q1' + Q2'\xB7Q1 + Q1\xB7Q0'"/>\r
    </comp>\r
    <comp lib="6" loc="(40,30)" name="Text">\r
      <a name="halign" val="left"/>\r
      <a name="text" val="D. Decodificador BCD a 7 segmentos (mapas de Karnaugh con indiferencias 1010-1111)"/>\r
    </comp>\r
    <comp lib="6" loc="(40,50)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="C\xE1todo com\xFAn: 1 enciende el segmento. T\xE9rminos producto compartidos entre segmentos."/>\r
    </comp>\r
    <wire from="(1020,1040)" to="(1040,1040)"/>\r
    <wire from="(1020,170)" to="(1040,170)"/>\r
    <wire from="(1020,330)" to="(1040,330)"/>\r
    <wire from="(1020,450)" to="(1040,450)"/>\r
    <wire from="(1020,650)" to="(1040,650)"/>\r
    <wire from="(1020,740)" to="(1040,740)"/>\r
    <wire from="(1020,870)" to="(1040,870)"/>\r
    <wire from="(160,110)" to="(280,110)"/>\r
    <wire from="(160,150)" to="(190,150)"/>\r
    <wire from="(160,210)" to="(190,210)"/>\r
    <wire from="(160,270)" to="(190,270)"/>\r
    <wire from="(190,150)" to="(190,180)"/>\r
    <wire from="(190,150)" to="(280,150)"/>\r
    <wire from="(190,180)" to="(220,180)"/>\r
    <wire from="(190,210)" to="(190,240)"/>\r
    <wire from="(190,210)" to="(280,210)"/>\r
    <wire from="(190,240)" to="(220,240)"/>\r
    <wire from="(190,270)" to="(190,300)"/>\r
    <wire from="(190,270)" to="(280,270)"/>\r
    <wire from="(190,300)" to="(220,300)"/>\r
    <wire from="(250,180)" to="(280,180)"/>\r
    <wire from="(250,240)" to="(280,240)"/>\r
    <wire from="(250,300)" to="(280,300)"/>\r
    <wire from="(400,830)" to="(420,830)"/>\r
    <wire from="(400,870)" to="(420,870)"/>\r
    <wire from="(470,850)" to="(500,850)"/>\r
    <wire from="(490,110)" to="(510,110)"/>\r
    <wire from="(490,150)" to="(510,150)"/>\r
    <wire from="(490,200)" to="(510,200)"/>\r
    <wire from="(490,240)" to="(510,240)"/>\r
    <wire from="(490,290)" to="(510,290)"/>\r
    <wire from="(490,330)" to="(510,330)"/>\r
    <wire from="(490,380)" to="(510,380)"/>\r
    <wire from="(490,420)" to="(510,420)"/>\r
    <wire from="(490,470)" to="(510,470)"/>\r
    <wire from="(490,510)" to="(510,510)"/>\r
    <wire from="(490,560)" to="(510,560)"/>\r
    <wire from="(490,600)" to="(510,600)"/>\r
    <wire from="(490,650)" to="(510,650)"/>\r
    <wire from="(490,690)" to="(510,690)"/>\r
    <wire from="(490,740)" to="(510,740)"/>\r
    <wire from="(490,780)" to="(510,780)"/>\r
    <wire from="(490,900)" to="(510,900)"/>\r
    <wire from="(500,850)" to="(500,860)"/>\r
    <wire from="(500,860)" to="(510,860)"/>\r
    <wire from="(560,130)" to="(580,130)"/>\r
    <wire from="(560,220)" to="(580,220)"/>\r
    <wire from="(560,310)" to="(580,310)"/>\r
    <wire from="(560,400)" to="(580,400)"/>\r
    <wire from="(560,490)" to="(580,490)"/>\r
    <wire from="(560,580)" to="(580,580)"/>\r
    <wire from="(560,670)" to="(580,670)"/>\r
    <wire from="(560,760)" to="(580,760)"/>\r
    <wire from="(560,880)" to="(580,880)"/>\r
    <wire from="(770,520)" to="(790,520)"/>\r
    <wire from="(770,560)" to="(790,560)"/>\r
    <wire from="(770,600)" to="(790,600)"/>\r
    <wire from="(770,640)" to="(790,640)"/>\r
    <wire from="(840,540)" to="(870,540)"/>\r
    <wire from="(840,620)" to="(870,620)"/>\r
    <wire from="(860,1020)" to="(880,1020)"/>\r
    <wire from="(860,1060)" to="(880,1060)"/>\r
    <wire from="(860,110)" to="(880,110)"/>\r
    <wire from="(860,1100)" to="(880,1100)"/>\r
    <wire from="(860,150)" to="(880,150)"/>\r
    <wire from="(860,190)" to="(880,190)"/>\r
    <wire from="(860,230)" to="(880,230)"/>\r
    <wire from="(860,280)" to="(880,280)"/>\r
    <wire from="(860,320)" to="(880,320)"/>\r
    <wire from="(860,400)" to="(880,400)"/>\r
    <wire from="(860,440)" to="(880,440)"/>\r
    <wire from="(860,810)" to="(880,810)"/>\r
    <wire from="(860,850)" to="(880,850)"/>\r
    <wire from="(860,890)" to="(880,890)"/>\r
    <wire from="(860,930)" to="(880,930)"/>\r
    <wire from="(860,980)" to="(880,980)"/>\r
    <wire from="(870,540)" to="(870,560)"/>\r
    <wire from="(870,560)" to="(880,560)"/>\r
    <wire from="(870,600)" to="(870,620)"/>\r
    <wire from="(870,600)" to="(880,600)"/>\r
    <wire from="(930,1000)" to="(960,1000)"/>\r
    <wire from="(930,1080)" to="(960,1080)"/>\r
    <wire from="(930,130)" to="(960,130)"/>\r
    <wire from="(930,210)" to="(960,210)"/>\r
    <wire from="(930,300)" to="(960,300)"/>\r
    <wire from="(930,420)" to="(960,420)"/>\r
    <wire from="(930,580)" to="(960,580)"/>\r
    <wire from="(930,830)" to="(960,830)"/>\r
    <wire from="(930,910)" to="(960,910)"/>\r
    <wire from="(950,350)" to="(970,350)"/>\r
    <wire from="(950,470)" to="(970,470)"/>\r
    <wire from="(950,670)" to="(970,670)"/>\r
    <wire from="(950,720)" to="(970,720)"/>\r
    <wire from="(950,760)" to="(970,760)"/>\r
    <wire from="(960,1000)" to="(960,1020)"/>\r
    <wire from="(960,1020)" to="(970,1020)"/>\r
    <wire from="(960,1060)" to="(960,1080)"/>\r
    <wire from="(960,1060)" to="(970,1060)"/>\r
    <wire from="(960,130)" to="(960,150)"/>\r
    <wire from="(960,150)" to="(970,150)"/>\r
    <wire from="(960,190)" to="(960,210)"/>\r
    <wire from="(960,190)" to="(970,190)"/>\r
    <wire from="(960,300)" to="(960,310)"/>\r
    <wire from="(960,310)" to="(970,310)"/>\r
    <wire from="(960,420)" to="(960,430)"/>\r
    <wire from="(960,430)" to="(970,430)"/>\r
    <wire from="(960,580)" to="(960,630)"/>\r
    <wire from="(960,630)" to="(970,630)"/>\r
    <wire from="(960,830)" to="(960,850)"/>\r
    <wire from="(960,850)" to="(970,850)"/>\r
    <wire from="(960,890)" to="(960,910)"/>\r
    <wire from="(960,890)" to="(970,890)"/>\r
  </circuit>\r
  <circuit name="contraste_bcd">\r
    <a name="appearance" val="logisim_evolution"/>\r
    <a name="circuit" val="contraste_bcd"/>\r
    <a name="circuitnamedboxfixedsize" val="true"/>\r
    <a name="simulationFrequency" val="1.0"/>\r
    <comp lib="0" loc="(160,110)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(160,150)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(160,190)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(160,230)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(280,110)" name="Tunnel">\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(280,150)" name="Tunnel">\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(280,190)" name="Tunnel">\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(280,230)" name="Tunnel">\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(530,130)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="0" loc="(530,150)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(530,170)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(530,190)" name="Tunnel">\r
      <a name="facing" val="east"/>\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(730,130)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="b"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(730,150)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="a"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(730,170)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="f"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(730,190)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="g"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(730,210)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="e"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(730,230)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="d"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(730,250)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="c"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(850,540)" name="Splitter">\r
      <a name="fanout" val="4"/>\r
      <a name="incoming" val="4"/>\r
    </comp>\r
    <comp lib="0" loc="(890,500)" name="Tunnel">\r
      <a name="label" val="Q0"/>\r
    </comp>\r
    <comp lib="0" loc="(890,520)" name="Tunnel">\r
      <a name="label" val="Q2"/>\r
    </comp>\r
    <comp lib="0" loc="(900,330)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="ig"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(900,350)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="if"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(900,370)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="ia"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(900,390)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="ib"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(900,450)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="ic"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(900,600)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="id"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(900,640)" name="Pin">\r
      <a name="appearance" val="classic"/>\r
      <a name="facing" val="west"/>\r
      <a name="label" val="ie"/>\r
      <a name="labelloc" val="east"/>\r
      <a name="type" val="output"/>\r
    </comp>\r
    <comp lib="0" loc="(940,510)" name="Tunnel">\r
      <a name="label" val="Q1"/>\r
    </comp>\r
    <comp lib="0" loc="(940,530)" name="Tunnel">\r
      <a name="label" val="Q3"/>\r
    </comp>\r
    <comp lib="6" loc="(40,30)" name="Text">\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Contraste: decodificador propio frente al decodificador integrado de Logisim"/>\r
    </comp>\r
    <comp lib="6" loc="(40,720)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="Para 0-9, cada salida a..g del decodificador propio debe coincidir con ia..ig del integrado."/>\r
    </comp>\r
    <comp lib="6" loc="(40,740)" name="Text">\r
      <a name="font" val="SansSerif plain 12"/>\r
      <a name="halign" val="left"/>\r
      <a name="text" val="El vector de prueba contraste_bcd.txt lo comprueba en las 10 combinaciones BCD."/>\r
    </comp>\r
    <comp lib="7" loc="(760,430)" name="BCD_to_7_Segment_decoder"/>\r
    <comp loc="(560,130)" name="bcd_7seg"/>\r
    <wire from="(160,110)" to="(280,110)"/>\r
    <wire from="(160,150)" to="(280,150)"/>\r
    <wire from="(160,190)" to="(280,190)"/>\r
    <wire from="(160,230)" to="(280,230)"/>\r
    <wire from="(530,130)" to="(560,130)"/>\r
    <wire from="(530,150)" to="(560,150)"/>\r
    <wire from="(530,170)" to="(560,170)"/>\r
    <wire from="(530,190)" to="(560,190)"/>\r
    <wire from="(670,130)" to="(730,130)"/>\r
    <wire from="(670,150)" to="(730,150)"/>\r
    <wire from="(670,170)" to="(730,170)"/>\r
    <wire from="(670,190)" to="(730,190)"/>\r
    <wire from="(670,210)" to="(730,210)"/>\r
    <wire from="(670,230)" to="(730,230)"/>\r
    <wire from="(670,250)" to="(730,250)"/>\r
    <wire from="(730,490)" to="(730,640)"/>\r
    <wire from="(730,490)" to="(760,490)"/>\r
    <wire from="(730,640)" to="(900,640)"/>\r
    <wire from="(740,500)" to="(740,600)"/>\r
    <wire from="(740,500)" to="(770,500)"/>\r
    <wire from="(740,600)" to="(900,600)"/>\r
    <wire from="(760,330)" to="(760,430)"/>\r
    <wire from="(760,330)" to="(900,330)"/>\r
    <wire from="(770,350)" to="(770,430)"/>\r
    <wire from="(770,350)" to="(900,350)"/>\r
    <wire from="(770,490)" to="(770,500)"/>\r
    <wire from="(770,510)" to="(770,540)"/>\r
    <wire from="(770,540)" to="(850,540)"/>\r
    <wire from="(780,370)" to="(780,430)"/>\r
    <wire from="(780,370)" to="(900,370)"/>\r
    <wire from="(780,490)" to="(840,490)"/>\r
    <wire from="(790,390)" to="(790,430)"/>\r
    <wire from="(790,390)" to="(900,390)"/>\r
    <wire from="(840,450)" to="(840,490)"/>\r
    <wire from="(840,450)" to="(900,450)"/>\r
    <wire from="(870,500)" to="(890,500)"/>\r
    <wire from="(870,510)" to="(940,510)"/>\r
    <wire from="(870,520)" to="(890,520)"/>\r
    <wire from="(870,530)" to="(940,530)"/>\r
  </circuit>\r
</project>\r
`;var Rm="circ";function Lm(){let n=Kc,e=n.parseProject(ld),t=new n.Simulation(e,"main");return{kind:"circ",source:"Control_Aforo_Estacionamiento.circ",engine:{api:n,project:e,sim:t},set:(i,a)=>t.set(i,a),propagate:()=>t.propagate(),get:i=>t.get(i),read:(i,a)=>t.read(i,a),segments:()=>t.segments(),onChange:i=>t.onChange(i)}}var cd={ENTRADA:"E",SALIDA:"S",CLK:"CLK",RESET:"RESET"};function ud(){let n=new wo,e={},t=new Set,i=()=>{let s=n.signals(),[r,o,l,c]=Hc(n.q);return{Q3:r,Q2:o,Q1:l,Q0:c,LE:n.LE,LS:n.LS,LLENO:s.LLENO,VACIO:s.VACIO,CONFLICTO:n.CONF,RECHAZO:n.RECH,ENTRADA:n.E,SALIDA:n.S,CLK:n.CLK,RESET:n.RESET,s}},a=(s,r)=>{let o=i(),l=o.s;return["UP","DN","INV"].includes(r)?l[r]:/^[JK][0-3]$/.test(r)?l.jk[r]:r==="CONF"?n.CONF:r==="RECH"?n.RECH:r in o&&r!=="s"?o[r]:"x"};return{kind:"model",source:"modelo de ecuaciones (src/model.js)",engine:null,set(s,r){if(!(s in cd))throw Error(`Entrada desconocida: ${s}`);if(r!==0&&r!==1)throw Error(`Valor inv\xE1lido para ${s}`);e[cd[s]]=r},propagate(){let s={...e};for(let r of Object.keys(e))delete e[r];Object.keys(s).length&&n.pins(s);for(let r of t)r()},get:s=>{let r=i();return s in r&&s!=="s"?r[s]:"x"},read:(s,r)=>a(s.at(-1),r),segments(){let s=n.signals().segments;return Object.fromEntries([..."abcdefg"].map(r=>[r,s.includes(r)?1:0]))},onChange(s){return t.add(s),()=>t.delete(s)}}}var Pm={UP:[["control"],"UP"],DN:[["control"],"DN"],...Object.fromEntries([3,2,1,0].flatMap(n=>[[`J${n}`,[["contador_JK"],`J${n}`]],[`K${n}`,[["contador_JK"],`K${n}`]]]))},Im=["ENTRADA","SALIDA","CLK","RESET"],Nm=["Q3","Q2","Q1","Q0","LE","LS","LLENO","VACIO","CONFLICTO","RECHAZO"],or=n=>n===1||n===0?n:n===!0?1:n===!1?0:n;function hd(){let n;try{n=Rm==="circ"?Lm():ud()}catch(r){console.error("Motor .circ no disponible; se usa el modelo de ecuaciones.",r),n=ud()}let e=new Set,t=0,i=null;function a(){let r={};for(let c of[...Im,...Nm])r[c]=or(n.get(c));for(let[c,[u,f]]of Object.entries(Pm))try{r[c]=or(n.read(u,f))}catch{r[c]="x"}let o=[r.Q3,r.Q2,r.Q1,r.Q0];r.q=o.every(c=>c===0||c===1)?o.reduce((c,u)=>c*2+u,0):null;let l=n.segments()||{};return r.segments=[..."abcdefg"].filter(c=>or(l[c])===1).join(""),r.step=t,r}n.onChange(()=>{t++,i=a();for(let r of e)r(i)});let s={kind:n.kind,source:n.source,engine:n.engine,set:(r,o)=>n.set(r,o),propagate:()=>n.propagate(),get:r=>or(n.get(r)),read:(r,o)=>or(n.read(r,o)),segments:()=>n.segments(),onChange(r){return e.add(r),()=>e.delete(r)},snapshot:()=>i??a(),q:()=>(i??a()).q,pulse(r,o){s.set("ENTRADA",r?1:0),s.set("SALIDA",o?1:0),s.propagate(),s.set("ENTRADA",0),s.set("SALIDA",0),s.propagate()},rise(){s.set("CLK",1),s.propagate()},fall(){s.set("CLK",0),s.propagate()},cycle(){s.get("CLK")===1&&s.fall(),s.rise(),s.fall()},reset(){s.set("RESET",1),s.propagate(),s.set("RESET",0),s.propagate()}};return i=a(),s.reset(),s}var ha={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},da={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xd=0,Iu=1,qd=2;var Ua=1,Kd=2,zs=3,fa=0,yn=1,gi=2,Fa=0,ks=1,zi=2,Nu=3,Du=4,Yd=5;var Ba=100,Jd=101,Zd=102,jd=103,ef=104,tf=200,nf=201,af=202,sf=203,Ou=204,Uu=205,rf=206,of=207,lf=208,cf=209,uf=210,hf=211,df=212,ff=213,pf=214,tl=0,nl=1,il=2,Ms=3,al=4,sl=5,rl=6,ol=7,Fu=0,mf=1,gf=2,xi=0,Bu=1,zu=2,ku=3,Hu=4,Vu=5,Gu=6,Wu=7;var Qu=300,za=301,Hs=302,Ul=303,Fl=304,ll=1e3,di=1001,cl=1002,an=1003,xf=1004;var to=1005;var _n=1006,Bl=1007;var ki=1008;var Rn=1009,$u=1010,Xu=1011,Vs=1012,zl=1013,ti=1014,ni=1015,ii=1016,kl=1017,Hl=1018,ka=1020,qu=35902,Ku=35899,Yu=1021,Ju=1022,ai=1023,Oi=1026,Hi=1027,Zu=1028,Vl=1029,pa=1030,Gl=1031;var Wl=1033,no=33776,io=33777,ao=33778,so=33779,Ql=35840,$l=35841,Xl=35842,ql=35843,Kl=36196,Yl=37492,Jl=37496,Zl=37488,jl=37489,ro=37490,ec=37491,tc=37808,nc=37809,ic=37810,ac=37811,sc=37812,rc=37813,oc=37814,lc=37815,cc=37816,uc=37817,hc=37818,dc=37819,fc=37820,pc=37821,mc=36492,gc=36494,xc=36495,vc=36283,_c=36284,oo=36285,bc=36286;var yr=2300,ul=2301,jo=2302,bu=2303,yu=2400,Su=2401,Mu=2402;var vf=3200;var yc=0,_f=1,Vi="",nn="srgb",Sr="srgb-linear",Mr="linear",At="srgb";var el=7680;var bf=519,yf=512,Sf=513,Mf=514,ju=515,wf=516,Ef=517,eh=518,th=519,nh=35044;var ih="300 es",Qn=2e3,ws=2001;function Dm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Om(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tf(){let n=wr("canvas");return n.style.display="block",n}var dd={},Es=null;function Er(...n){let e="THREE."+n.shift();Es?Es("log",e,...n):console.log(e,...n)}function Af(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=Af(n);let e="THREE."+n.shift();if(Es)Es("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function tt(...n){n=Af(n);let e="THREE."+n.shift();if(Es)Es("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function gr(...n){let e=n.join(" ");e in dd||(dd[e]=!0,et(...n))}function Cf(n,e,t){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Rf={[tl]:tl,[il]:rl,[al]:al,[Ms]:sl,[nl]:nl,[rl]:il,[ol]:ol,[sl]:Ms},ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fd=1234567,xr=Math.PI/180,Ts=180/Math.PI;function Gi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function ah(n,e){return(n%e+e)%e}function Um(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function Fm(n,e,t){return n!==e?(t-n)/(e-n):0}function vr(n,e,t){return(1-t)*n+t*e}function Bm(n,e,t,i){return vr(n,e,1-Math.exp(-t*i))}function zm(n,e=1){return e-Math.abs(ah(n,e*2)-e)}function km(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Hm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Vm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gm(n,e){return n+Math.random()*(e-n)}function Wm(n){return n*(.5-Math.random())}function Qm(n){n!==void 0&&(fd=n);let e=fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $m(n){return n*xr}function Xm(n){return n*Ts}function qm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Km(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function sh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ym(n,e,t,i,a){let s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),c=s((e+i)/2),u=r((e+i)/2),f=s((e-i)/2),h=r((e-i)/2),p=s((i-e)/2),g=r((i-e)/2);switch(a){case"XYX":n.set(o*u,l*f,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Sc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rh(n,e){if(e.constructor===Float32Array)return n;let t=Sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function oh(n,e){if(e.constructor===Float32Array)return n;let t=Sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Wi={DEG2RAD:xr,RAD2DEG:Ts,generateUUID:Gi,clamp:ft,euclideanModulo:ah,mapLinear:Um,inverseLerp:Fm,lerp:vr,damp:Bm,pingpong:zm,smoothstep:km,smootherstep:Hm,randInt:Vm,randFloat:Gm,randFloatSpread:Wm,seededRandom:Qm,degToRad:$m,radToDeg:Xm,isPowerOfTwo:qm,ceilPowerOfTwo:Km,floorPowerOfTwo:sh,setQuaternionFromProperEuler:Ym,normalize:oh,denormalize:rh},we=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,s,r,o){let l=i[a+0],c=i[a+1],u=i[a+2],f=i[a+3],h=s[r+0],p=s[r+1],g=s[r+2],T=s[r+3];if(f!==T||l!==h||c!==p||u!==g){let m=l*h+c*p+u*g+f*T;m<0&&(h=-h,p=-p,g=-g,T=-T,m=-m);let d=1-o;if(m<.9995){let b=Math.acos(m),y=Math.sin(b);d=Math.sin(d*b)/y,o=Math.sin(o*b)/y,l=l*d+h*o,c=c*d+p*o,u=u*d+g*o,f=f*d+T*o}else{l=l*d+h*o,c=c*d+p*o,u=u*d+g*o,f=f*d+T*o;let b=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=b,c*=b,u*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,a,s,r){let o=i[a],l=i[a+1],c=i[a+2],u=i[a+3],f=s[r],h=s[r+1],p=s[r+2],g=s[r+3];return e[t]=o*g+u*f+l*p-c*h,e[t+1]=l*g+u*h+c*f-o*p,e[t+2]=c*g+u*p+o*h-l*f,e[t+3]=u*g-o*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(a/2),f=o(s/2),h=l(i/2),p=l(a/2),g=l(s/2);switch(r){case"XYZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"YZX":this._x=h*u*f+c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f-h*p*g;break;case"XZY":this._x=h*u*f-c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f+h*p*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(r-a)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(s-c)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(r-a)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*o+a*c-s*l,this._y=a*u+r*l+s*o-i*c,this._z=s*u+r*c+i*l-a*o,this._w=r*u-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*a,this.y=s[1]*t+s[4]*i+s[7]*a,this.z=s[2]*t+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*a-o*i),u=2*(o*t-s*a),f=2*(s*i-r*t);return this.x=t+l*c+r*f-o*u,this.y=i+l*u+o*c-s*f,this.z=a+l*f+s*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a,this.y=s[1]*t+s[5]*i+s[9]*a,this.z=s[2]*t+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new B,pd=new zn,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,l,c)}set(e,t,i,a,s,r,o,l,c){let u=this.elements;return u[0]=e,u[1]=a,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],g=i[8],T=a[0],m=a[3],d=a[6],b=a[1],y=a[4],v=a[7],_=a[2],M=a[5],x=a[8];return s[0]=r*T+o*b+l*_,s[3]=r*m+o*y+l*M,s[6]=r*d+o*v+l*x,s[1]=c*T+u*b+f*_,s[4]=c*m+u*y+f*M,s[7]=c*d+u*v+f*x,s[2]=h*T+p*b+g*_,s[5]=h*m+p*y+g*M,s[8]=h*d+p*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-i*s*u+i*o*l+a*s*c-a*r*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*r-o*c,h=o*l-u*s,p=c*s-r*l,g=t*f+i*h+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/g;return e[0]=f*T,e[1]=(a*c-u*i)*T,e[2]=(o*i-a*r)*T,e[3]=h*T,e[4]=(u*t-a*l)*T,e[5]=(a*s-o*t)*T,e[6]=p*T,e[7]=(i*l-c*t)*T,e[8]=(r*t-i*s)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jc.makeScale(e,t)),this}rotate(e){return gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jc.makeRotation(-e)),this}translate(e,t){return gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jc=new ct,md=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jm(){let n={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===At&&(a.r=Di(a.r),a.g=Di(a.g),a.b=Di(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===At&&(a.r=Ss(a.r),a.g=Ss(a.g),a.b=Ss(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Vi?Mr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sr]:{primaries:e,whitePoint:i,transfer:Mr,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:i,transfer:At,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var _t=Jm();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ss,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ss===void 0&&(ss=wr("canvas")),ss.width=e.width,ss.height=e.height;let a=ss.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=ss}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Di(s[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zm=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Zc(a[r].image)):s.push(Zc(a[r]))}else s=Zc(a);i.url=s}return t||(e.images[this.uuid]=i),i}};function Zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var jm=0,jc=new B,bn=class n extends ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=di,a=di,s=_n,r=ki,o=ai,l=Rn,c=n.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Gi(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ll:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ll:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Qu;bn.DEFAULT_ANISOTROPY=1;var Bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],g=l[9],T=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-T)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+T)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(p+1)/2,_=(d+1)/2,M=(u+h)/4,x=(f+T)/4,w=(g+m)/4;return y>v&&y>_?y<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(y),a=M/i,s=x/i):v>_?v<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(v),i=M/a,s=w/a):_<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(_),i=x/s,a=w/s),this.set(i,a,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(f-T)*(f-T)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-T)/b,this.z=(h-u)/b,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let a=i.count;for(let s=0;s<a;s++)this.textures[s]=new bn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new As(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends dl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Tr=class extends bn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=an,this.minFilter=an,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends bn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=an,this.minFilter=an,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var It=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,a,s,r,o,l,c,u,f,h,p,g,T,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,l,c,u,f,h,p,g,T,m)}set(e,t,i,a,s,r,o,l,c,u,f,h,p,g,T,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=a,d[1]=s,d[5]=r,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=T,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,a=1/rs.setFromMatrixColumn(e,0).length(),s=1/rs.setFromMatrixColumn(e,1).length(),r=1/rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=r*u,p=r*f,g=o*u,T=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=h-T*c,t[9]=-o*l,t[2]=T-h*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,g=c*u,T=c*f;t[0]=h+T*o,t[4]=g*o-p,t[8]=r*c,t[1]=r*f,t[5]=r*u,t[9]=-o,t[2]=p*o-g,t[6]=T+h*o,t[10]=r*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,g=c*u,T=c*f;t[0]=h-T*o,t[4]=-r*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=r*u,t[9]=T-h*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let h=r*u,p=r*f,g=o*u,T=o*f;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+T,t[1]=l*f,t[5]=T*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let h=r*l,p=r*c,g=o*l,T=o*c;t[0]=l*u,t[4]=T-h*f,t[8]=g*f+p,t[1]=f,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+g,t[10]=h-T*f}else if(e.order==="XZY"){let h=r*l,p=r*c,g=o*l,T=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+T,t[5]=r*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*u,t[10]=T*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(e0,e,t0)}lookAt(e,t,i){let a=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Zi.crossVectors(i,Un),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Zi.crossVectors(i,Un)),Zi.normalize(),Co.crossVectors(Un,Zi),a[0]=Zi.x,a[4]=Co.x,a[8]=Un.x,a[1]=Zi.y,a[5]=Co.y,a[9]=Un.y,a[2]=Zi.z,a[6]=Co.z,a[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],g=i[2],T=i[6],m=i[10],d=i[14],b=i[3],y=i[7],v=i[11],_=i[15],M=a[0],x=a[4],w=a[8],L=a[12],C=a[1],N=a[5],k=a[9],Q=a[13],P=a[2],V=a[6],J=a[10],$=a[14],ge=a[3],j=a[7],pe=a[11],ue=a[15];return s[0]=r*M+o*C+l*P+c*ge,s[4]=r*x+o*N+l*V+c*j,s[8]=r*w+o*k+l*J+c*pe,s[12]=r*L+o*Q+l*$+c*ue,s[1]=u*M+f*C+h*P+p*ge,s[5]=u*x+f*N+h*V+p*j,s[9]=u*w+f*k+h*J+p*pe,s[13]=u*L+f*Q+h*$+p*ue,s[2]=g*M+T*C+m*P+d*ge,s[6]=g*x+T*N+m*V+d*j,s[10]=g*w+T*k+m*J+d*pe,s[14]=g*L+T*Q+m*$+d*ue,s[3]=b*M+y*C+v*P+_*ge,s[7]=b*x+y*N+v*V+_*j,s[11]=b*w+y*k+v*J+_*pe,s[15]=b*L+y*Q+v*$+_*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],T=e[7],m=e[11],d=e[15],b=l*p-c*h,y=o*p-c*f,v=o*h-l*f,_=r*p-c*u,M=r*h-l*u,x=r*f-o*u;return t*(T*b-m*y+d*v)-i*(g*b-m*_+d*M)+a*(g*y-T*_+d*x)-s*(g*v-T*M+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],a=e[8],s=e[1],r=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-o*c)-i*(s*u-o*l)+a*(s*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],T=e[13],m=e[14],d=e[15],b=t*o-i*r,y=t*l-a*r,v=t*c-s*r,_=i*l-a*o,M=i*c-s*o,x=a*c-s*l,w=u*T-f*g,L=u*m-h*g,C=u*d-p*g,N=f*m-h*T,k=f*d-p*T,Q=h*d-p*m,P=b*Q-y*k+v*N+_*C-M*L+x*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/P;return e[0]=(o*Q-l*k+c*N)*V,e[1]=(a*k-i*Q-s*N)*V,e[2]=(T*x-m*M+d*_)*V,e[3]=(h*M-f*x-p*_)*V,e[4]=(l*C-r*Q-c*L)*V,e[5]=(t*Q-a*C+s*L)*V,e[6]=(m*v-g*x-d*y)*V,e[7]=(u*x-h*v+p*y)*V,e[8]=(r*k-o*C+c*w)*V,e[9]=(i*C-t*k-s*w)*V,e[10]=(g*M-T*v+d*b)*V,e[11]=(f*v-u*M-p*b)*V,e[12]=(o*L-r*N-l*w)*V,e[13]=(t*N-i*L+a*w)*V,e[14]=(T*y-g*_-m*b)*V,e[15]=(u*_-f*y+h*b)*V,this}scale(e){let t=this.elements,i=e.x,a=e.y,s=e.z;return t[0]*=i,t[4]*=a,t[8]*=s,t[1]*=i,t[5]*=a,t[9]*=s,t[2]*=i,t[6]*=a,t[10]*=s,t[3]*=i,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),s=1-i,r=e.x,o=e.y,l=e.z,c=s*r,u=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+i,u*l-a*r,0,c*l-a*o,u*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,u=r+r,f=o+o,h=s*c,p=s*u,g=s*f,T=r*u,m=r*f,d=o*f,b=l*c,y=l*u,v=l*f,_=i.x,M=i.y,x=i.z;return a[0]=(1-(T+d))*_,a[1]=(p+v)*_,a[2]=(g-y)*_,a[3]=0,a[4]=(p-v)*M,a[5]=(1-(h+d))*M,a[6]=(m+b)*M,a[7]=0,a[8]=(g+y)*x,a[9]=(m-b)*x,a[10]=(1-(h+T))*x,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let r=rs.set(a[0],a[1],a[2]).length(),o=rs.set(a[4],a[5],a[6]).length(),l=rs.set(a[8],a[9],a[10]).length();s<0&&(r=-r),Yn.copy(this);let c=1/r,u=1/o,f=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,t.setFromRotationMatrix(Yn),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,a,s,r,o=Qn,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-a),h=(t+e)/(t-e),p=(i+a)/(i-a),g,T;if(l)g=s/(r-s),T=r*s/(r-s);else if(o===Qn)g=-(r+s)/(r-s),T=-2*r*s/(r-s);else if(o===ws)g=-r/(r-s),T=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,s,r,o=Qn,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-a),h=-(t+e)/(t-e),p=-(i+a)/(i-a),g,T;if(l)g=1/(r-s),T=r/(r-s);else if(o===Qn)g=-2/(r-s),T=-(r+s)/(r-s);else if(o===ws)g=-1/(r-s),T=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},rs=new B,Yn=new It,e0=new B(0,0,0),t0=new B(1,1,1),Zi=new B,Co=new B,Un=new B,xd=new It,vd=new zn,Ui=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],u=a[9],f=a[2],h=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ft(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},n0=0,_d=new B,os=new zn,Ci=new It,Ro=new B,lr=new B,i0=new B,a0=new zn,bd=new B(1,0,0),yd=new B(0,1,0),Sd=new B(0,0,1),Md={type:"added"},s0={type:"removed"},ls={type:"childadded",child:null},eu={type:"childremoved",child:null},ln=class n extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Ui,i=new zn,a=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new It},normalMatrix:{value:new ct}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return _d.copy(e).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ro.copy(e):Ro.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(lr,Ro,this.up):Ci.lookAt(Ro,lr,this.up),this.quaternion.setFromRotationMatrix(Ci),a&&(Ci.extractRotation(a.matrixWorld),os.setFromRotationMatrix(Ci),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Md),ls.child=e,this.dispatchEvent(ls),ls.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(s0),eu.child=e,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Md),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,i0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,a0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*a,s[13]+=i-s[1]*t-s[5]*i-s[9]*a,s[14]+=a-s[2]*t-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),f=r(e.shapes),h=r(e.skeletons),p=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=a,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new B(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},r0={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,s=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let T of e.hand.values()){let m=t.getJointPose(T,i),d=this._getHandJoint(c,T);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r0)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function tu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ht=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=_t.workingColorSpace){if(e=ah(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=tu(r,s,e+1/3),this.g=tu(r,s,e),this.b=tu(r,s,e-1/3)}return _t.colorSpaceToWorking(this,a),this}setStyle(e,t=nn){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let i=Lf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return _t.workingToColorSpace(un.copy(this),e),Math.round(ft(un.r*255,0,255))*65536+Math.round(ft(un.g*255,0,255))*256+Math.round(ft(un.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(un.copy(this),t);let i=un.r,a=un.g,s=un.b,r=Math.max(i,a,s),o=Math.min(i,a,s),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let f=r-o;switch(c=u<=.5?f/(r+o):f/(2-r-o),r){case i:l=(a-s)/f+(a<s?6:0);break;case a:l=(s-i)/f+2;break;case s:l=(i-a)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=nn){_t.workingToColorSpace(un.copy(this),e);let t=un.r,i=un.g,a=un.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Lo);let i=vr(ji.h,Lo.h,t),a=vr(ji.s,Lo.s,t),s=vr(ji.l,Lo.l,t);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*a,this.g=s[1]*t+s[4]*i+s[7]*a,this.b=s[2]*t+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new ht;ht.NAMES=Lf;var Ar=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ht(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new B,Ri=new B,nu=new B,Li=new B,cs=new B,us=new B,wd=new B,iu=new B,au=new B,su=new B,ru=new Bt,ou=new Bt,lu=new Bt,Ni=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Jn.subVectors(e,t),a.cross(Jn);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,i,a,s){Jn.subVectors(a,t),Ri.subVectors(i,t),nu.subVectors(e,t);let r=Jn.dot(Jn),o=Jn.dot(Ri),l=Jn.dot(nu),c=Ri.dot(Ri),u=Ri.dot(nu),f=r*c-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(c*l-o*u)*h,g=(r*u-o*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,a,s,r,o,l){return this.getBarycoord(e,t,i,a,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Li.x),l.addScaledVector(r,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(e,t,i,a,s,r){return ru.setScalar(0),ou.setScalar(0),lu.setScalar(0),ru.fromBufferAttribute(e,t),ou.fromBufferAttribute(e,i),lu.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(ru,s.x),r.addScaledVector(ou,s.y),r.addScaledVector(lu,s.z),r}static isFrontFacing(e,t,i,a){return Jn.subVectors(i,t),Ri.subVectors(e,t),Jn.cross(Ri).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Jn.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,s=this.c,r,o;cs.subVectors(a,i),us.subVectors(s,i),iu.subVectors(e,i);let l=cs.dot(iu),c=us.dot(iu);if(l<=0&&c<=0)return t.copy(i);au.subVectors(e,a);let u=cs.dot(au),f=us.dot(au);if(u>=0&&f<=u)return t.copy(a);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(i).addScaledVector(cs,r);su.subVectors(e,s);let p=cs.dot(su),g=us.dot(su);if(g>=0&&p<=g)return t.copy(s);let T=p*c-l*g;if(T<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(us,o);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return wd.subVectors(s,a),o=(f-u)/(f-u+(p-g)),t.copy(a).addScaledVector(wd,o);let d=1/(m+T+h);return r=T*d,o=h*d,t.copy(i).addScaledVector(cs,r).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ia=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Zn):Zn.fromBufferAttribute(s,r),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),Io.subVectors(this.max,cr),hs.subVectors(e.a,cr),ds.subVectors(e.b,cr),fs.subVectors(e.c,cr),ea.subVectors(ds,hs),ta.subVectors(fs,ds),Ea.subVectors(hs,fs);let t=[0,-ea.z,ea.y,0,-ta.z,ta.y,0,-Ea.z,Ea.y,ea.z,0,-ea.x,ta.z,0,-ta.x,Ea.z,0,-Ea.x,-ea.y,ea.x,0,-ta.y,ta.x,0,-Ea.y,Ea.x,0];return!cu(t,hs,ds,fs,Io)||(t=[1,0,0,0,1,0,0,0,1],!cu(t,hs,ds,fs,Io))?!1:(No.crossVectors(ea,ta),t=[No.x,No.y,No.z],cu(t,hs,ds,fs,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new B,new B,new B,new B,new B,new B,new B,new B],Zn=new B,Po=new ia,hs=new B,ds=new B,fs=new B,ea=new B,ta=new B,Ea=new B,cr=new B,Io=new B,No=new B,Ta=new B;function cu(n,e,t,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){Ta.fromArray(n,s);let o=a.x*Math.abs(Ta.x)+a.y*Math.abs(Ta.y)+a.z*Math.abs(Ta.z),l=e.dot(Ta),c=t.dot(Ta),u=i.dot(Ta);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Qt=new B,Do=new we,o0=0,jn=class extends ei{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nh,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):oh(e,this.array)}};var Rr=class extends jn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lr=class extends jn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Nt=class extends jn{constructor(e,t,i){super(new Float32Array(e),t,i)}},l0=new ia,ur=new B,uu=new B,Ls=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):l0.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(ur,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(uu)),this.expandByPoint(ur.copy(e.center).sub(uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},c0=0,Wn=new It,hu=new ln,ps=new B,Fn=new ia,hr=new ia,tn=new B,Cn=class n extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dm(e)?Lr:Rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,s=e.length;a<s;a++){let r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Nt(i,3))}else{let i=Math.min(e.length,t.count);for(let a=0;a<i;a++){let s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let s=t[i];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Fn.min,hr.min),Fn.expandByPoint(tn),tn.addVectors(Fn.max,hr.max),Fn.expandByPoint(tn)):(Fn.expandByPoint(hr.min),Fn.expandByPoint(hr.max))}Fn.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)tn.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(tn));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)tn.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(e,c),tn.add(ps)),a=Math.max(a,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new jn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new B,l[L]=new B;let u=new B,f=new B,h=new B,p=new we,g=new we,T=new we,m=new B,d=new B;function b(L,C,N){c[L]=c[C]=c[N]=1,u.fromBufferAttribute(i,L),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,N),p.fromBufferAttribute(s,L),g.fromBufferAttribute(s,C),T.fromBufferAttribute(s,N),f.sub(u),h.sub(u),g.sub(p),T.sub(p);let k=1/(g.x*T.y-T.x*g.y);isFinite(k)&&(m.copy(f).multiplyScalar(T.y).addScaledVector(h,-g.y).multiplyScalar(k),d.copy(h).multiplyScalar(g.x).addScaledVector(f,-T.x).multiplyScalar(k),o[L].add(m),o[C].add(m),o[N].add(m),l[L].add(d),l[C].add(d),l[N].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,C=y.length;L<C;++L){let N=y[L],k=N.start,Q=N.count;for(let P=k,V=k+Q;P<V;P+=3)b(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new B,_=new B,M=new B,x=new B;function w(L){M.fromBufferAttribute(a,L),x.copy(M);let C=o[L];v.copy(C),v.sub(M.multiplyScalar(M.dot(C))).normalize(),_.crossVectors(x,C);let k=_.dot(l[L])<0?-1:1;r.setXYZW(L,v.x,v.y,v.z,k)}for(let L=0,C=i.count;L<C;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new jn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let a=new B,s=new B,r=new B,o=new B,l=new B,c=new B,u=new B,f=new B;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),T=e.getX(h+1),m=e.getX(h+2);a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,T),r.fromBufferAttribute(t,m),u.subVectors(r,s),f.subVectors(a,s),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(T,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)a.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),u.subVectors(r,s),f.subVectors(a,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let T=0,m=l.length;T<m;T++){o.isInterleavedBufferAttribute?p=l[T]*o.data.stride+o.offset:p=l[T]*u;for(let d=0;d<u;d++)h[g++]=c[p++]}return new jn(h,u,f)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(a[l]=u,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let a=e.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(i,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ed(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Gi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var vn=new B,Pr=class n{constructor(e,t,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=a,this._normalizationScale=e!==void 0?Sc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new jn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):oh(e,this.data.array)}},du=new B,u0=new B,h0=new ct,Bn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=du.subVectors(i,t).cross(u0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(du),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||h0.getNormalMatrix(e),a=this.coplanarPoint(du).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},d0=0,Fi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=ks,this.side=fa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=Uu,this.blendEquation=Ba,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=el,this.stencilZFail=el,this.stencilZPass=el,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(t){let s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Bn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new we().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},aa=class extends Fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ms,dr=new B,gs=new B,xs=new B,vs=new we,fr=new we,Pf=new It,Oo=new B,pr=new B,Uo=new B,Td=new we,fu=new we,Ad=new we,La=class extends ln{constructor(e=new aa){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new Cn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pl(t,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new Pr(i,3,0,!1)),ms.setAttribute("uv",new Pr(i,2,3,!1))}this.geometry=ms,this.material=e,this.center=new we(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),Pf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-xs.z);let i=this.material.rotation,a,s;i!==0&&(s=Math.cos(i),a=Math.sin(i));let r=this.center;Fo(Oo.set(-.5,-.5,0),xs,r,gs,a,s),Fo(pr.set(.5,-.5,0),xs,r,gs,a,s),Fo(Uo.set(.5,.5,0),xs,r,gs,a,s),Td.set(0,0),fu.set(1,0),Ad.set(1,1);let o=e.ray.intersectTriangle(Oo,pr,Uo,!1,dr);if(o===null&&(Fo(pr.set(-.5,.5,0),xs,r,gs,a,s),fu.set(0,1),o=e.ray.intersectTriangle(Oo,Uo,pr,!1,dr),o===null))return;let l=e.ray.origin.distanceTo(dr);l<e.near||l>e.far||t.push({distance:l,point:dr.clone(),uv:Ni.getInterpolation(dr,Oo,pr,Uo,Td,fu,Ad,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Fo(n,e,t,i,a,s){vs.subVectors(n,t).addScalar(.5).multiply(i),a!==void 0?(fr.x=s*vs.x-a*vs.y,fr.y=a*vs.x+s*vs.y):fr.copy(vs),n.copy(e),n.x+=fr.x,n.y+=fr.y,n.applyMatrix4(Pf)}var Ii=new B,pu=new B,Bo=new B,zo=new B,Pa=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){pu.copy(e).add(t).multiplyScalar(.5),Bo.copy(t).sub(e).normalize(),zo.copy(this.origin).sub(pu);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Bo),o=zo.dot(this.direction),l=-zo.dot(Bo),c=zo.lengthSq(),u=Math.abs(1-r*r),f,h,p,g;if(u>0)if(f=r*l-o,h=r*o-l,g=s*u,f>=0)if(h>=-g)if(h<=g){let T=1/u;f*=T,h*=T,p=f*(f+r*h+2*o)+h*(r*f+h+2*l)+c}else h=s,f=Math.max(0,-(r*h+o)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(r*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-r*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(r*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=r>0?-s:s,f=Math.max(0,-(r*h+o)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),a&&a.copy(pu).addScaledVector(Bo,h),p}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let i=Ii.dot(this.direction),a=Ii.dot(Ii)-i*i,s=e.radius*e.radius;if(a>s)return null;let r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,s,r,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,a=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,a=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,r=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,r=(e.min.y-h.y)*u),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,a,s){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-r.x,h=e.y-r.y,p=e.z-r.z,g=t.x-r.x,T=t.y-r.y,m=t.z-r.z,d=i.x-r.x,b=i.y-r.y,y=i.z-r.z,v=Math.abs(l),_=Math.abs(c),M=Math.abs(u),x,w,L,C,N,k,Q,P,V,J,$,ge;if(v>=_&&v>=M?(L=l,k=f,V=g,ge=d,l>=0?(x=c,w=u,C=h,N=p,Q=T,P=m,J=b,$=y):(x=u,w=c,C=p,N=h,Q=m,P=T,J=y,$=b)):_>=M?(L=c,k=h,V=T,ge=b,c>=0?(x=u,w=l,C=p,N=f,Q=m,P=g,J=y,$=d):(x=l,w=u,C=f,N=p,Q=g,P=m,J=d,$=y)):(L=u,k=p,V=m,ge=y,u>=0?(x=l,w=c,C=f,N=h,Q=g,P=T,J=d,$=b):(x=c,w=l,C=h,N=f,Q=T,P=g,J=b,$=d)),L===0)return null;let j=x/L,pe=w/L,ue=1/L,Ce=C-j*k,Ne=N-pe*k,oe=Q-j*V,Le=P-pe*V,ke=J-j*ge,Ve=$-pe*ge,Ae=ke*Le-Ve*oe,He=Ce*Ve-Ne*ke,mt=oe*Ne-Le*Ce;if(a){if(Ae<0||He<0||mt<0)return null}else if((Ae<0||He<0||mt<0)&&(Ae>0||He>0||mt>0))return null;let We=Ae+He+mt;if(We===0)return null;let rt=ue*(Ae*k+He*V+mt*ge);return(We>0?rt<0:rt>0)?null:this.at(rt/We,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fi=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cd=new It,Aa=new Pa,ko=new Ls,Rd=new B,Ho=new B,Vo=new B,Go=new B,mu=new B,Wo=new B,Ld=new B,Qo=new B,Dt=class extends ln{constructor(e=new Cn,t=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let o=this.morphTargetInfluences;if(s&&o){Wo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],f=s[l];u!==0&&(mu.fromBufferAttribute(f,e),r?Wo.addScaledVector(mu,u):Wo.addScaledVector(mu.sub(t),u))}t.add(Wo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(s),Aa.copy(e.ray).recast(e.near),!(ko.containsPoint(Aa.origin)===!1&&(Aa.intersectSphere(ko,Rd)===null||Aa.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Cd.copy(s).invert(),Aa.copy(e.ray).applyMatrix4(Cd),!(i.boundingBox!==null&&Aa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Aa)))}_computeIntersections(e,t,i){let a,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,T=h.length;g<T;g++){let m=h[g],d=r[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,_=y;v<_;v+=3){let M=o.getX(v),x=o.getX(v+1),w=o.getX(v+2);a=$o(this,d,e,i,c,u,f,M,x,w),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let g=Math.max(0,p.start),T=Math.min(o.count,p.start+p.count);for(let m=g,d=T;m<d;m+=3){let b=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);a=$o(this,r,e,i,c,u,f,b,y,v),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,T=h.length;g<T;g++){let m=h[g],d=r[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,_=y;v<_;v+=3){let M=v,x=v+1,w=v+2;a=$o(this,d,e,i,c,u,f,M,x,w),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let g=Math.max(0,p.start),T=Math.min(l.count,p.start+p.count);for(let m=g,d=T;m<d;m+=3){let b=m,y=m+1,v=m+2;a=$o(this,r,e,i,c,u,f,b,y,v),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}};function f0(n,e,t,i,a,s,r,o){let l;if(e.side===yn?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,e.side===fa,o),l===null)return null;Qo.copy(o),Qo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Qo);return c<t.near||c>t.far?null:{distance:c,point:Qo.clone(),object:n}}function $o(n,e,t,i,a,s,r,o,l,c){n.getVertexPosition(o,Ho),n.getVertexPosition(l,Vo),n.getVertexPosition(c,Go);let u=f0(n,e,t,i,Ho,Vo,Go,Ld);if(u){let f=new B;Ni.getBarycoord(Ld,Ho,Vo,Go,f),a&&(u.uv=Ni.getInterpolatedAttribute(a,o,l,c,f,new we)),s&&(u.uv1=Ni.getInterpolatedAttribute(s,o,l,c,f,new we)),r&&(u.normal=Ni.getInterpolatedAttribute(r,o,l,c,f,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new B,materialIndex:0};Ni.getNormal(Ho,Vo,Go,h.normal),u.face=h,u.barycoord=f}return u}var ml=class extends bn{constructor(e=null,t=1,i=1,a,s,r,o,l,c=an,u=an,f,h){super(null,r,o,l,c,u,a,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ca=new Ls,p0=new we(.5,.5),Xo=new B,sa=class{constructor(e=new Bn,t=new Bn,i=new Bn,a=new Bn,s=new Bn,r=new Bn){this.planes=[e,t,i,a,s,r]}set(e,t,i,a,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn,i=!1){let a=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],p=s[7],g=s[8],T=s[9],m=s[10],d=s[11],b=s[12],y=s[13],v=s[14],_=s[15];if(a[0].setComponents(c-r,p-u,d-g,_-b).normalize(),a[1].setComponents(c+r,p+u,d+g,_+b).normalize(),a[2].setComponents(c+o,p+f,d+T,_+y).normalize(),a[3].setComponents(c-o,p-f,d-T,_-y).normalize(),i)a[4].setComponents(l,h,m,v).normalize(),a[5].setComponents(c-l,p-h,d-m,_-v).normalize();else if(a[4].setComponents(c-l,p-h,d-m,_-v).normalize(),t===Qn)a[5].setComponents(c+l,p+h,d+m,_+v).normalize();else if(t===ws)a[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ca.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ca.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ca)}intersectsSprite(e){Ca.center.set(0,0,0);let t=p0.distanceTo(e.center);return Ca.radius=.7071067811865476+t,Ca.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ca)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(Xo.x=a.normal.x>0?e.max.x:e.min.x,Xo.y=a.normal.y>0?e.max.y:e.min.y,Xo.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new It,gl=class n{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){let s=t[a];Pd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new sa),i[a].setFromProjectionMatrix(Pd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new sa),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ir=class extends bn{constructor(e=[],t=za,i,a,s,r,o,l,c,u){super(e,t,i,a,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ia=class extends bn{constructor(e,t,i,a,s,r,o,l,c){super(e,t,i,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends bn{constructor(e,t,i=ti,a,s,r,o=an,l=an,c,u=Oi,f=1){if(u!==Oi&&u!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,a,s,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Nr=class extends Bi{constructor(e,t=ti,i=za,a,s,r=an,o=an,l,c=Oi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,a,s,r,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Dr=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ra=class n extends Cn{constructor(e=1,t=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};let o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,i,t,e,r,s,0),g("z","y","x",1,-1,i,t,-e,r,s,1),g("x","z","y",1,1,e,i,t,a,r,2),g("x","z","y",1,-1,e,i,-t,a,r,3),g("x","y","z",1,-1,e,t,i,a,s,4),g("x","y","z",-1,-1,e,t,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(f,2));function g(T,m,d,b,y,v,_,M,x,w,L){let C=v/x,N=_/w,k=v/2,Q=_/2,P=M/2,V=x+1,J=w+1,$=0,ge=0,j=new B;for(let pe=0;pe<J;pe++){let ue=pe*N-Q;for(let Ce=0;Ce<V;Ce++){let Ne=Ce*C-k;j[T]=Ne*b,j[m]=ue*y,j[d]=P,c.push(j.x,j.y,j.z),j[T]=0,j[m]=0,j[d]=M>0?1:-1,u.push(j.x,j.y,j.z),f.push(Ce/x),f.push(1-pe/w),$+=1}}for(let pe=0;pe<w;pe++)for(let ue=0;ue<x;ue++){let Ce=h+ue+V*pe,Ne=h+ue+V*(pe+1),oe=h+(ue+1)+V*(pe+1),Le=h+(ue+1)+V*pe;l.push(Ce,Ne,Le),l.push(Ne,oe,Le),ge+=6}o.addGroup(p,ge,L),p+=ge,h+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Na=class n extends Cn{constructor(e=1,t=1,i=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),s=Math.floor(s);let u=[],f=[],h=[],p=[],g=0,T=[],m=i/2,d=0;b(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(p,2));function b(){let v=new B,_=new B,M=0,x=(t-e)/i;for(let w=0;w<=s;w++){let L=[],C=w/s,N=C*(t-e)+e;for(let k=0;k<=a;k++){let Q=k/a,P=Q*l+o,V=Math.sin(P),J=Math.cos(P);_.x=N*V,_.y=-C*i+m,_.z=N*J,f.push(_.x,_.y,_.z),v.set(V,x,J).normalize(),h.push(v.x,v.y,v.z),p.push(Q,1-C),L.push(g++)}T.push(L)}for(let w=0;w<a;w++)for(let L=0;L<s;L++){let C=T[L][w],N=T[L+1][w],k=T[L+1][w+1],Q=T[L][w+1];(e>0||L!==0)&&(u.push(C,N,Q),M+=3),(t>0||L!==s-1)&&(u.push(N,k,Q),M+=3)}c.addGroup(d,M,0),d+=M}function y(v){let _=g,M=new we,x=new B,w=0,L=v===!0?e:t,C=v===!0?1:-1;for(let k=1;k<=a;k++)f.push(0,m*C,0),h.push(0,C,0),p.push(.5,.5),g++;let N=g;for(let k=0;k<=a;k++){let P=k/a*l+o,V=Math.cos(P),J=Math.sin(P);x.x=L*J,x.y=m*C,x.z=L*V,f.push(x.x,x.y,x.z),h.push(0,C,0),M.x=V*.5+.5,M.y=J*.5*C+.5,p.push(M.x,M.y),g++}for(let k=0;k<a;k++){let Q=_+k,P=N+k;v===!0?u.push(P,P+1,Q):u.push(P+1,P,Q),w+=3}c.addGroup(d,w,v===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xl=class n extends Cn{constructor(e=[],t=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:a};let s=[],r=[];o(a),c(i),u(),this.setAttribute("position",new Nt(s,3)),this.setAttribute("normal",new Nt(s.slice(),3)),this.setAttribute("uv",new Nt(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new B,v=new B,_=new B;for(let M=0;M<t.length;M+=3)p(t[M+0],y),p(t[M+1],v),p(t[M+2],_),l(y,v,_,b)}function l(b,y,v,_){let M=_+1,x=[];for(let w=0;w<=M;w++){x[w]=[];let L=b.clone().lerp(v,w/M),C=y.clone().lerp(v,w/M),N=M-w;for(let k=0;k<=N;k++)k===0&&w===M?x[w][k]=L:x[w][k]=L.clone().lerp(C,k/N)}for(let w=0;w<M;w++)for(let L=0;L<2*(M-w)-1;L++){let C=Math.floor(L/2);L%2===0?(h(x[w][C+1]),h(x[w+1][C]),h(x[w][C])):(h(x[w][C+1]),h(x[w+1][C+1]),h(x[w+1][C]))}}function c(b){let y=new B;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(b),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function u(){let b=new B;for(let y=0;y<s.length;y+=3){b.x=s[y+0],b.y=s[y+1],b.z=s[y+2];let v=m(b)/2/Math.PI+.5,_=d(b)/Math.PI+.5;r.push(v,1-_)}g(),f()}function f(){for(let b=0;b<r.length;b+=6){let y=r[b+0],v=r[b+2],_=r[b+4],M=Math.max(y,v,_),x=Math.min(y,v,_);M>.9&&x<.1&&(y<.2&&(r[b+0]+=1),v<.2&&(r[b+2]+=1),_<.2&&(r[b+4]+=1))}}function h(b){s.push(b.x,b.y,b.z)}function p(b,y){let v=b*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let b=new B,y=new B,v=new B,_=new B,M=new we,x=new we,w=new we;for(let L=0,C=0;L<s.length;L+=9,C+=6){b.set(s[L+0],s[L+1],s[L+2]),y.set(s[L+3],s[L+4],s[L+5]),v.set(s[L+6],s[L+7],s[L+8]),M.set(r[C+0],r[C+1]),x.set(r[C+2],r[C+3]),w.set(r[C+4],r[C+5]),_.copy(b).add(y).add(v).divideScalar(3);let N=m(_);T(M,C+0,b,N),T(x,C+2,y,N),T(w,C+4,v,N)}}function T(b,y,v,_){_<0&&b.x===1&&(r[y]=b.x-1),v.x===0&&v.z===0&&(r[y]=_/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,a=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),s+=i.distanceTo(a),t.push(s),a=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),a=0,s=i.length,r;t?r=t:r=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),c=i[a]-r,c<0)o=a+1;else if(c>0)l=a-1;else{l=a;break}if(a=l,i[a]===r)return a/(s-1);let u=i[a],h=i[a+1]-u,p=(r-u)/h;return(a+p)/(s-1)}getTangent(e,t){let a=e-1e-4,s=e+1e-4;a<0&&(a=0),s>1&&(s=1);let r=this.getPoint(a),o=this.getPoint(s),l=t||(r.isVector2?new we:new B);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,a=[],s=[],r=[],o=new B,l=new It;for(let p=0;p<=e;p++){let g=p/e;a[p]=this.getTangentAt(g,new B)}s[0]=new B,r[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(a[0].x),f=Math.abs(a[0].y),h=Math.abs(a[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(a[0],i).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(a[p-1],a[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ft(a[p-1].dot(a[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}r[p].crossVectors(a[p],s[p])}if(t===!0){let p=Math.acos(ft(s[0].dot(s[e]),-1,1));p/=e,a[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(a[g],p*g)),r[g].crossVectors(a[g],s[g])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ps=class extends Hn{constructor(e=0,t=0,i=1,a=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new we){let i=t,a=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vl=class extends Ps{constructor(e,t,i,a,s,r){super(e,t,i,i,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let n=0,e=0,t=0,i=0;function a(s,r,o,l){n=s,e=o,t=-3*s+3*r-2*o-l,i=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){a(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,u,f){let h=(r-s)/c-(o-s)/(c+u)+(o-r)/u,p=(o-r)/u-(l-r)/(u+f)+(l-o)/f;h*=u,p*=u,a(r,o,h,p)},calc:function(s){let r=s*s,o=r*s;return n+e*s+t*r+i*o}}}var Id=new B,Nd=new B,gu=new lh,xu=new lh,vu=new lh,_l=class extends Hn{constructor(e=[],t=!1,i="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=a}getPoint(e,t=new B){let i=t,a=this.points,s=a.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=a[(o-1)%s]:(Nd.subVectors(a[0],a[1]).add(a[0]),c=Nd);let f=a[o%s],h=a[(o+1)%s];if(this.closed||o+2<s?u=a[(o+2)%s]:(Id.subVectors(a[s-1],a[s-2]).add(a[s-1]),u=Id),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),T=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);T<1e-4&&(T=1),g<1e-4&&(g=T),m<1e-4&&(m=T),gu.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,T,m),xu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,T,m),vu.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,T,m)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),xu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),vu.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(gu.calc(l),xu.calc(l),vu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new B().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dd(n,e,t,i,a){let s=(i-e)*.5,r=(a-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+r)*l+(-3*t+3*i-2*s-r)*o+s*n+t}function m0(n,e){let t=1-n;return t*t*e}function g0(n,e){return 2*(1-n)*n*e}function x0(n,e){return n*n*e}function _r(n,e,t,i){return m0(n,e)+g0(n,t)+x0(n,i)}function v0(n,e){let t=1-n;return t*t*t*e}function _0(n,e){let t=1-n;return 3*t*t*n*e}function b0(n,e){return 3*(1-n)*n*n*e}function y0(n,e){return n*n*n*e}function br(n,e,t,i,a){return v0(n,e)+_0(n,t)+b0(n,i)+y0(n,a)}var Or=class extends Hn{constructor(e=new we,t=new we,i=new we,a=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new we){let i=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(br(e,a.x,s.x,r.x,o.x),br(e,a.y,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bl=class extends Hn{constructor(e=new B,t=new B,i=new B,a=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new B){let i=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(br(e,a.x,s.x,r.x,o.x),br(e,a.y,s.y,r.y,o.y),br(e,a.z,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ur=class extends Hn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends Hn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends Hn{constructor(e=new we,t=new we,i=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new we){let i=t,a=this.v0,s=this.v1,r=this.v2;return i.set(_r(e,a.x,s.x,r.x),_r(e,a.y,s.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends Hn{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,a=this.v0,s=this.v1,r=this.v2;return i.set(_r(e,a.x,s.x,r.x),_r(e,a.y,s.y,r.y),_r(e,a.z,s.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let i=t,a=this.points,s=(a.length-1)*e,r=Math.floor(s),o=s-r,l=a[r===0?r:r-1],c=a[r],u=a[r>a.length-2?a.length-1:r+1],f=a[r>a.length-3?a.length-1:r+2];return i.set(Dd(o,l.x,c.x,u.x,f.x),Dd(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new we().fromArray(a))}return this}},yl=Object.freeze({__proto__:null,ArcCurve:vl,CatmullRomCurve3:_l,CubicBezierCurve:Or,CubicBezierCurve3:bl,EllipseCurve:Ps,LineCurve:Ur,LineCurve3:oa,QuadraticBezierCurve:Fr,QuadraticBezierCurve3:Br,SplineCurve:zr}),Is=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),a=this.getCurveLengths(),s=0;for(;s<a.length;){if(a[s]>=i){let r=a[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,a=this.curves.length;i<a;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let a=0,s=this.curves;a<s.length;a++){let r=s[a],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(new yl[a.type]().fromJSON(a))}return this.cacheLengths=null,this}},kr=class extends Is{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ur(this.currentPoint.clone(),new we(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,a){let s=new Fr(this.currentPoint.clone(),new we(e,t),new we(i,a));return this.curves.push(s),this.currentPoint.set(i,a),this}bezierCurveTo(e,t,i,a,s,r){let o=new Or(this.currentPoint.clone(),new we(e,t),new we(i,a),new we(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new zr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,a,s,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,a,s,r),this}absarc(e,t,i,a,s,r){return this.absellipse(e,t,i,i,a,s,r),this}ellipse(e,t,i,a,s,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,a,s,r,o,l),this}absellipse(e,t,i,a,s,r,o,l){let c=new Ps(e,t,i,a,s,r,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ns=class extends kr{constructor(e){super(e),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,a=this.holes.length;i<a;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(new kr().fromJSON(a))}return this}};function S0(n,e,t=2){let i=e&&e.length,a=i?e[0]*t:n.length,s=If(n,0,a,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,l,c;if(i&&(s=A0(n,e,s,t)),n.length>80*t){o=n[0],l=n[1];let u=o,f=l;for(let h=t;h<a;h+=t){let p=n[h],g=n[h+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Hr(s,r,t,o,l,c,0),r}function If(n,e,t,i,a){let s;if(a===B0(n,e,t,i)>0)for(let r=e;r<t;r+=i)s=Od(r/i|0,n[r],n[r+1],s);else for(let r=t-i;r>=e;r-=i)s=Od(r/i|0,n[r],n[r+1],s);return s&&Ds(s,s.next)&&(Gr(s),s=s.next),s}function Da(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ds(t,t.next)||zt(t.prev,t,t.next)===0)){if(Gr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Hr(n,e,t,i,a,s,r){if(!n)return;!r&&s&&I0(n,i,a,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?w0(n,i,a,s):M0(n)){e.push(l.i,n.i,c.i),Gr(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=E0(Da(n),e),Hr(n,e,t,i,a,s,2)):r===2&&T0(n,e,t,i,a,s):Hr(Da(n),e,t,i,a,s,1);break}}}function M0(n){let e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;let a=e.x,s=t.x,r=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(a,s,r),f=Math.min(o,l,c),h=Math.max(a,s,r),p=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&mr(a,o,s,l,r,c,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function w0(n,e,t,i){let a=n.prev,s=n,r=n.next;if(zt(a,s,r)>=0)return!1;let o=a.x,l=s.x,c=r.x,u=a.y,f=s.y,h=r.y,p=Math.min(o,l,c),g=Math.min(u,f,h),T=Math.max(o,l,c),m=Math.max(u,f,h),d=wu(p,g,e,t,i),b=wu(T,m,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=d&&v&&v.z<=b;){if(y.x>=p&&y.x<=T&&y.y>=g&&y.y<=m&&y!==a&&y!==r&&mr(o,u,l,f,c,h,y.x,y.y)&&zt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=T&&v.y>=g&&v.y<=m&&v!==a&&v!==r&&mr(o,u,l,f,c,h,v.x,v.y)&&zt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=T&&y.y>=g&&y.y<=m&&y!==a&&y!==r&&mr(o,u,l,f,c,h,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=b;){if(v.x>=p&&v.x<=T&&v.y>=g&&v.y<=m&&v!==a&&v!==r&&mr(o,u,l,f,c,h,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function E0(n,e){let t=n;do{let i=t.prev,a=t.next.next;!Ds(i,a)&&Df(i,t,t.next,a)&&Vr(i,a)&&Vr(a,i)&&(e.push(i.i,t.i,a.i),Gr(t),Gr(t.next),t=n=a),t=t.next}while(t!==n);return Da(t)}function T0(n,e,t,i,a,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&O0(r,o)){let l=Of(r,o);r=Da(r,r.next),l=Da(l,l.next),Hr(r,e,t,i,a,s,0),Hr(l,e,t,i,a,s,0);return}o=o.next}r=r.next}while(r!==n)}function A0(n,e,t,i){let a=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*i,l=s<r-1?e[s+1]*i:n.length,c=If(n,o,l,i,!1);c===c.next&&(c.steiner=!0),a.push(D0(c))}a.sort(C0);for(let s=0;s<a.length;s++)t=R0(a[s],t);return t}function C0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=i-a}return t}function R0(n,e){let t=L0(n,e);if(!t)return e;let i=Of(t,n);return Da(i,i.next),Da(t,t.next)}function L0(n,e){let t=e,i=n.x,a=n.y,s=-1/0,r;if(Ds(n,t))return t;do{if(Ds(n,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,r=t.x<t.next.x?t:t.next,f===i))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,u=1/0;t=r;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Nf(a<c?i:s,a,l,c,a<c?s:i,a,t.x,t.y)){let f=Math.abs(a-t.y)/(i-t.x);Vr(t,n)&&(f<u||f===u&&(t.x>r.x||t.x===r.x&&P0(r,t)))&&(r=t,u=f)}t=t.next}while(t!==o);return r}function P0(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function I0(n,e,t,i){let a=n;do a.z===0&&(a.z=wu(a.x,a.y,e,t,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==n);a.prevZ.nextZ=null,a.prevZ=null,N0(a)}function N0(n){let e,t=1;do{let i=n,a;n=null;let s=null;for(e=0;i;){e++;let r=i,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,l--),s?s.nextZ=a:n=a,a.prevZ=s,s=a;i=r}s.nextZ=null,t*=2}while(e>1);return n}function wu(n,e,t,i,a){return n=(n-t)*a|0,e=(e-i)*a|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function D0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Nf(n,e,t,i,a,s,r,o){return(a-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(a-r)*(i-o)}function mr(n,e,t,i,a,s,r,o){return!(n===r&&e===o)&&Nf(n,e,t,i,a,s,r,o)}function O0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!U0(n,e)&&(Vr(n,e)&&Vr(e,n)&&F0(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||Ds(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ds(n,e){return n.x===e.x&&n.y===e.y}function Df(n,e,t,i){let a=Ko(zt(n,e,t)),s=Ko(zt(n,e,i)),r=Ko(zt(t,i,n)),o=Ko(zt(t,i,e));return!!(a!==s&&r!==o||a===0&&qo(n,t,e)||s===0&&qo(n,i,e)||r===0&&qo(t,n,i)||o===0&&qo(t,e,i))}function qo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ko(n){return n>0?1:n<0?-1:0}function U0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Df(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Vr(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function F0(n,e){let t=n,i=!1,a=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&a<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Of(n,e){let t=Eu(n.i,n.x,n.y),i=Eu(e.i,e.x,e.y),a=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=a,a.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Od(n,e,t,i){let a=Eu(n,e,t);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Gr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Eu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B0(n,e,t,i){let a=0;for(let s=e,r=t-i;s<t;s+=i)a+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return a}var Tu=class{static triangulate(e,t,i=2){return S0(e,t,i)}},Ra=class n{static area(e){let t=e.length,i=0;for(let a=t-1,s=0;s<t;a=s++)i+=e[a].x*e[s].y-e[s].x*e[a].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],a=[],s=[];Ud(e),Fd(i,e);let r=e.length;t.forEach(Ud);for(let l=0;l<t.length;l++)a.push(r),r+=t[l].length,Fd(i,t[l]);let o=Tu.triangulate(i,a);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Ud(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Fd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Wr=class n extends Cn{constructor(e=new Ns([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,a=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];r(c)}this.setAttribute("position",new Nt(a,3)),this.setAttribute("uv",new Nt(s,2)),this.computeVertexNormals();function r(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:z0,y,v=!1,_,M,x,w;if(d){y=d.getSpacedPoints(u),v=!0,h=!1;let de=d.isCatmullRomCurve3?d.closed:!1;_=d.computeFrenetFrames(u,de),M=new B,x=new B,w=new B}h||(m=0,p=0,g=0,T=0);let L=o.extractPoints(c),C=L.shape,N=L.holes;if(!Ra.isClockWise(C)){C=C.reverse();for(let de=0,ye=N.length;de<ye;de++){let R=N[de];Ra.isClockWise(R)&&(N[de]=R.reverse())}}function Q(de){let R=10000000000000001e-36,G=de[0];for(let O=1;O<=de.length;O++){let he=O%de.length,ve=de[he],De=ve.x-G.x,Oe=ve.y-G.y,nt=De*De+Oe*Oe,H=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(G.x),Math.abs(G.y)),Lt=R*H*H;if(nt<=Lt){de.splice(he,1),O--;continue}G=ve}}Q(C),N.forEach(Q);let P=N.length,V=C;for(let de=0;de<P;de++){let ye=N[de];C=C.concat(ye)}function J(de,ye,R){return ye||tt("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(ye,R)}let $=C.length;function ge(de,ye,R){let G,O,he,ve=de.x-ye.x,De=de.y-ye.y,Oe=R.x-de.x,nt=R.y-de.y,H=ve*ve+De*De,Lt=ve*nt-De*Oe;if(Math.abs(Lt)>Number.EPSILON){let ut=Math.sqrt(H),F=Math.sqrt(Oe*Oe+nt*nt),q=ye.x-De/ut,ce=ye.y+ve/ut,le=R.x-nt/F,Fe=R.y+Oe/F,E=((le-q)*nt-(Fe-ce)*Oe)/(ve*nt-De*Oe);G=q+ve*E-de.x,O=ce+De*E-de.y;let S=G*G+O*O;if(S<=2)return new we(G,O);he=Math.sqrt(S/2)}else{let ut=!1;ve>Number.EPSILON?Oe>Number.EPSILON&&(ut=!0):ve<-Number.EPSILON?Oe<-Number.EPSILON&&(ut=!0):Math.sign(De)===Math.sign(nt)&&(ut=!0),ut?(G=-De,O=ve,he=Math.sqrt(H)):(G=ve,O=De,he=Math.sqrt(H/2))}return new we(G/he,O/he)}let j=[];for(let de=0,ye=V.length,R=ye-1,G=de+1;de<ye;de++,R++,G++)R===ye&&(R=0),G===ye&&(G=0),j[de]=ge(V[de],V[R],V[G]);let pe=[],ue,Ce=j.concat();for(let de=0,ye=P;de<ye;de++){let R=N[de];ue=[];for(let G=0,O=R.length,he=O-1,ve=G+1;G<O;G++,he++,ve++)he===O&&(he=0),ve===O&&(ve=0),ue[G]=ge(R[G],R[he],R[ve]);pe.push(ue),Ce=Ce.concat(ue)}let Ne;if(m===0)Ne=Ra.triangulateShape(V,N);else{let de=[],ye=[];for(let R=0;R<m;R++){let G=R/m,O=p*Math.cos(G*Math.PI/2),he=g*Math.sin(G*Math.PI/2)+T;for(let ve=0,De=V.length;ve<De;ve++){let Oe=J(V[ve],j[ve],he);He(Oe.x,Oe.y,-O),G===0&&de.push(Oe)}for(let ve=0,De=P;ve<De;ve++){let Oe=N[ve];ue=pe[ve];let nt=[];for(let H=0,Lt=Oe.length;H<Lt;H++){let ut=J(Oe[H],ue[H],he);He(ut.x,ut.y,-O),G===0&&nt.push(ut)}G===0&&ye.push(nt)}}Ne=Ra.triangulateShape(de,ye)}let oe=Ne.length,Le=g+T;for(let de=0;de<$;de++){let ye=h?J(C[de],Ce[de],Le):C[de];v?(x.copy(_.normals[0]).multiplyScalar(ye.x),M.copy(_.binormals[0]).multiplyScalar(ye.y),w.copy(y[0]).add(x).add(M),He(w.x,w.y,w.z)):He(ye.x,ye.y,0)}for(let de=1;de<=u;de++)for(let ye=0;ye<$;ye++){let R=h?J(C[ye],Ce[ye],Le):C[ye];v?(x.copy(_.normals[de]).multiplyScalar(R.x),M.copy(_.binormals[de]).multiplyScalar(R.y),w.copy(y[de]).add(x).add(M),He(w.x,w.y,w.z)):He(R.x,R.y,f/u*de)}for(let de=m-1;de>=0;de--){let ye=de/m,R=p*Math.cos(ye*Math.PI/2),G=g*Math.sin(ye*Math.PI/2)+T;for(let O=0,he=V.length;O<he;O++){let ve=J(V[O],j[O],G);He(ve.x,ve.y,f+R)}for(let O=0,he=N.length;O<he;O++){let ve=N[O];ue=pe[O];for(let De=0,Oe=ve.length;De<Oe;De++){let nt=J(ve[De],ue[De],G);v?He(nt.x,nt.y+y[u-1].y,y[u-1].x+R):He(nt.x,nt.y,f+R)}}}ke(),Ve();function ke(){let de=a.length/3;if(h){let ye=0,R=$*ye;for(let G=0;G<oe;G++){let O=Ne[G];mt(O[2]+R,O[1]+R,O[0]+R)}ye=u+m*2,R=$*ye;for(let G=0;G<oe;G++){let O=Ne[G];mt(O[0]+R,O[1]+R,O[2]+R)}}else{for(let ye=0;ye<oe;ye++){let R=Ne[ye];mt(R[2],R[1],R[0])}for(let ye=0;ye<oe;ye++){let R=Ne[ye];mt(R[0]+$*u,R[1]+$*u,R[2]+$*u)}}i.addGroup(de,a.length/3-de,0)}function Ve(){let de=a.length/3,ye=0;Ae(V,ye),ye+=V.length;for(let R=0,G=N.length;R<G;R++){let O=N[R];Ae(O,ye),ye+=O.length}i.addGroup(de,a.length/3-de,1)}function Ae(de,ye){let R=de.length;for(;--R>=0;){let G=R,O=R-1;O<0&&(O=de.length-1);for(let he=0,ve=u+m*2;he<ve;he++){let De=$*he,Oe=$*(he+1),nt=ye+G+De,H=ye+O+De,Lt=ye+O+Oe,ut=ye+G+Oe;We(nt,H,Lt,ut)}}}function He(de,ye,R){l.push(de),l.push(ye),l.push(R)}function mt(de,ye,R){rt(de),rt(ye),rt(R);let G=a.length/3,O=b.generateTopUV(i,a,G-3,G-2,G-1);je(O[0]),je(O[1]),je(O[2])}function We(de,ye,R,G){rt(de),rt(ye),rt(G),rt(ye),rt(R),rt(G);let O=a.length/3,he=b.generateSideWallUV(i,a,O-6,O-3,O-2,O-1);je(he[0]),je(he[1]),je(he[3]),je(he[1]),je(he[2]),je(he[3])}function rt(de){a.push(l[de*3+0]),a.push(l[de*3+1]),a.push(l[de*3+2])}function je(de){s.push(de.x),s.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return k0(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new yl[a.type]().fromJSON(a)),new n(i,e.options)}},z0={generateTopUV:function(n,e,t,i,a){let s=e[t*3],r=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[a*3],u=e[a*3+1];return[new we(s,r),new we(o,l),new we(c,u)]},generateSideWallUV:function(n,e,t,i,a,s){let r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[a*3],p=e[a*3+1],g=e[a*3+2],T=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new we(r,1-l),new we(c,1-f),new we(h,1-g),new we(T,1-d)]:[new we(o,1-l),new we(u,1-f),new we(p,1-g),new we(m,1-d)]}};function k0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,a=n.length;i<a;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qr=class n extends xl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var pi=class n extends Cn{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let s=e/2,r=t/2,o=Math.floor(i),l=Math.floor(a),c=o+1,u=l+1,f=e/o,h=t/l,p=[],g=[],T=[],m=[];for(let d=0;d<u;d++){let b=d*h-r;for(let y=0;y<c;y++){let v=y*f-s;g.push(v,-b,0),T.push(0,0,1),m.push(y/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<o;b++){let y=b+c*d,v=b+c*(d+1),_=b+1+c*(d+1),M=b+1+c*d;p.push(y,v,M),p.push(v,_,M)}this.setIndex(p),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(T,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Oa=class n extends Cn{constructor(e=1,t=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,u=[],f=new B,h=new B,p=[],g=[],T=[],m=[];for(let d=0;d<=i;d++){let b=[],y=d/i,v=r+y*o,_=e*Math.cos(v),M=Math.sqrt(e*e-_*_),x=0;d===0&&r===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let L=w/t,C=a+L*s;f.x=-M*Math.cos(C),f.y=_,f.z=M*Math.sin(C),g.push(f.x,f.y,f.z),h.copy(f).normalize(),T.push(h.x,h.y,h.z),m.push(L+x,1-y),b.push(c++)}u.push(b)}for(let d=0;d<i;d++)for(let b=0;b<t;b++){let y=u[d][b+1],v=u[d][b],_=u[d+1][b],M=u[d+1][b+1];(d!==0||r>0)&&p.push(y,v,M),(d!==i-1||l<Math.PI)&&p.push(v,_,M)}this.setIndex(p),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(T,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Os=class n extends Cn{constructor(e=new Br(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:a,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new B,l=new B,c=new we,u=new B,f=[],h=[],p=[],g=[];T(),this.setIndex(g),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(p,2));function T(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),b(),d()}function m(y){u=e.getPointAt(y/t,u);let v=r.normals[y],_=r.binormals[y];for(let M=0;M<=a;M++){let x=M/a*Math.PI*2,w=Math.sin(x),L=-Math.cos(x);l.x=L*v.x+w*_.x,l.y=L*v.y+w*_.y,l.z=L*v.z+w*_.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let y=1;y<=t;y++)for(let v=1;v<=a;v++){let _=(a+1)*(y-1)+(v-1),M=(a+1)*y+(v-1),x=(a+1)*y+v,w=(a+1)*(y-1)+v;g.push(_,M,w),g.push(M,x,w)}}function b(){for(let y=0;y<=t;y++)for(let v=0;v<=a;v++)c.x=y/t,c.y=v/a,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ha(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];if(Bd(a))a.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(Bd(a[0])){let s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][i]=s}else e[t][i]=a.slice();else e[t][i]=a}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=Ha(n[t]);for(let a in i)e[a]=i[a]}return e}function Bd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function H0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ch(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Uf={clone:Ha,merge:hn},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ha(e.uniforms),this.uniformsGroups=H0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new ht().setHex(a.value);break;case"v2":this.uniforms[i].value=new we().fromArray(a.value);break;case"v3":this.uniforms[i].value=new B().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Bt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new ct().fromArray(a.value);break;case"m4":this.uniforms[i].value=new It().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sl=class extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$t=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ml=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _s(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var la=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],s=t[i-1];n:{e:{let r;t:{i:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=a,a=t[++i],e<a)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=s,s=t[--i-1],e>=s)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(a=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,a)}return this.interpolate_(i,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=i[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends la{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(e,t,i){let a=this.parameterPositions,s=e-2,r=e+1,o=a[s],l=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case Su:s=e,o=2*t-i;break;case Mu:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Su:r=e,l=2*i-t;break;case Mu:r=1,l=i+a[1]-a[0];break;default:r=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=r*u}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-t)/(a-t),T=g*g,m=T*g,d=-h*m+2*h*T-h*g,b=(1+h)*m+(-1.5-2*h)*T+(-.5+h)*g+1,y=(-1-p)*m+(1.5+p)*T+.5*g,v=p*m-p*T;for(let _=0;_!==o;++_)s[_]=d*r[u+_]+b*r[c+_]+y*r[l+_]+v*r[f+_];return s}},Tl=class extends la{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(a-t),f=1-u;for(let h=0;h!==o;++h)s[h]=r[c+h]*f+r[l+h]*u;return s}},Al=class extends la{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Cl=class extends la{interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(i-t)/(a-t),T=1-g;for(let m=0;m!==o;++m)s[m]=r[c+m]*T+r[l+m]*g;return s}let h=o*2,p=e-1;for(let g=0;g!==o;++g){let T=r[c+g],m=r[l+g],d=p*h+g*2,b=f[d],y=f[d+1],v=e*h+g*2,_=u[v],M=u[v+1],x=Q0(i,t,b,_,a);s[g]=Ff(x,T,y,M,m)}return s}};function Ff(n,e,t,i,a){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*a}function W0(n,e,t,i,a){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(a-i)}function Q0(n,e,t,i,a){let s=(n-e)/(a-e);for(let r=0;r<8;r++){let o=Ff(s,e,t,i,a)-n;if(Math.abs(o)<1e-10)break;let l=W0(s,e,t,i,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Vn=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_s(t,this.TimeBufferType),this.values=_s(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_s(e.times,Array),values:_s(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),Yo(e.settings)&&(i.settings={inTangents:_s(e.settings.inTangents,Array),outTangents:_s(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case ul:t=this.InterpolantFactoryMethodLinear;break;case jo:t=this.InterpolantFactoryMethodSmooth;break;case bu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;Yo(this.settings)&&(zd(this.settings.inTangents,e),zd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;Yo(this.settings)&&(kd(this.settings.inTangents,e),kd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,s=0,r=a-1;for(;s!==a&&i[s]<e;)++s;for(;r!==-1&&i[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,s=i.length;s===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){tt("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(a!==void 0&&Om(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===jo,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(a)l=!0;else{let f=o*i,h=f-i,p=f+i;for(let g=0;g!==i;++g){let T=t[f+g];if(T!==t[h+g]||T!==t[p+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let f=o*i,h=r*i;for(let p=0;p!==i;++p)t[h+p]=t[f+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,Yo(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function zd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function kd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=ul;var ca=class extends Vn{constructor(e,t,i){super(e,t,i)}};ca.prototype.ValueTypeName="bool";ca.prototype.ValueBufferType=Array;ca.prototype.DefaultInterpolation=yr;ca.prototype.InterpolantFactoryMethodLinear=void 0;ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Vn{constructor(e,t,i,a){super(e,t,i,a)}};Rl.prototype.ValueTypeName="color";var Ll=class extends Vn{constructor(e,t,i,a){super(e,t,i,a)}};Ll.prototype.ValueTypeName="number";var Pl=class extends la{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(a-t),c=e*o;for(let u=c+o;c!==u;c+=4)zn.slerpFlat(s,0,r,c-o,r,c,l);return s}},$r=class extends Vn{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends Vn{constructor(e,t,i){super(e,t,i)}};ua.prototype.ValueTypeName="string";ua.prototype.ValueBufferType=Array;ua.prototype.DefaultInterpolation=yr;ua.prototype.InterpolantFactoryMethodLinear=void 0;ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Vn{constructor(e,t,i,a){super(e,t,i,a)}};Il.prototype.ValueTypeName="vector";var Nl=class{constructor(e,t,i){let a=this,s=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&a.onStart!==void 0&&a.onStart(u,r,o),s=!0},this.itemEnd=function(u){r++,a.onProgress!==void 0&&a.onProgress(u,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new Nl,Dl=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,s){i.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=class extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xr=class extends Us{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_u=new It,Hd=new B,Vd=new B,qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hd),Vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){_u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(_u,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,c=a?a.y/s.y:0;e.coordinateSystem===ws||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jo=new B,Zo=new zn,hi=new B,Kr=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jo,Zo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Zo,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Jo,Zo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Zo,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},na=new B,Gd=new we,Wd=new we,on=class extends Kr{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){na.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(na.x,na.y).multiplyScalar(-e/na.z),na.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(na.x,na.y).multiplyScalar(-e/na.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Wd),t.subVectors(Wd,Gd)}setViewOffset(e,t,i,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xr*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,s=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Au=class extends qr{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Yr=class extends Us{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new Au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Jr=class extends Kr{constructor(e=-1,t=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=i-e,r=i+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cu=class extends qr{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends Us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var bs=-90,ys=1,Fs=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new on(bs,ys,e,t);a.layers=this.layers,this.add(a);let s=new on(bs,ys,e,t);s.layers=this.layers,this.add(s);let r=new on(bs,ys,e,t);r.layers=this.layers,this.add(r);let o=new on(bs,ys,e,t);o.layers=this.layers,this.add(o);let l=new on(bs,ys,e,t);l.layers=this.layers,this.add(l);let c=new on(bs,ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,s,r,o,l]=t;for(let c of t)this.remove(c);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let T=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=T,e.setRenderTarget(i,5,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ol=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uh="\\[\\]\\.:\\/",$0=new RegExp("["+uh+"]","g"),hh="[^"+uh+"]",X0="[^"+uh.replace("\\.","")+"]",q0=/((?:WC+[\/:])*)/.source.replace("WC",hh),K0=/(WCOD+)?/.source.replace("WCOD",X0),Y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),Z0=new RegExp("^"+q0+K0+Y0+J0+"$"),j0=["material","materials","bones","map"],Ru=class{constructor(e,t,i){let a=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=i.length;a!==s;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($0,"")}static parseTrackName(e){let t=Z0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=i.nodeName.substring(a+1);j0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[a];if(r===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Ru;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jb=new Float32Array(1);var Qd=new It,jr=class{constructor(e,t,i=0,a=1/0){this.ray=new Pa(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(e,t=!0,i=[]){return Lu(e,this,i,t),i.sort($d),i}intersectObjects(e,t=!0,i=[]){for(let a=0,s=e.length;a<s;a++)Lu(e[a],this,i,t);return i.sort($d),i}};function $d(n,e){return n.distance-e.distance}function Lu(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Lu(s[r],e,t,!0)}}var Bs=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Pu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=a,this}};var eo=class extends ei{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function dh(n,e,t,i){let a=eg(i);switch(t){case Yu:return n*e;case Zu:return n*e/a.components*a.byteLength;case Vl:return n*e/a.components*a.byteLength;case pa:return n*e*2/a.components*a.byteLength;case Gl:return n*e*2/a.components*a.byteLength;case Ju:return n*e*3/a.components*a.byteLength;case ai:return n*e*4/a.components*a.byteLength;case Wl:return n*e*4/a.components*a.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ao:case so:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:case ql:return Math.max(n,16)*Math.max(e,8)/4;case Ql:case Xl:return Math.max(n,8)*Math.max(e,8)/2;case Kl:case Yl:case Zl:case jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jl:case ro:case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oo:case bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eg(n){switch(n){case Rn:case $u:return{byteLength:1,components:1};case Vs:case Xu:case ii:return{byteLength:2,components:1};case kl:case Hl:return{byteLength:2,components:4};case ti:case zl:case ni:return{byteLength:4,components:1};case qu:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rp(){let n=null,e=!1,t=null,i=null;function a(s,r){i=n.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ng(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){let g=f[h],T=f[p];T.start<=g.start+g.count+1?g.count=Math.max(g.count,T.start+T.count-g.start):(++h,f[h]=T)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){let T=f[p];n.bufferSubData(c,T.start*u.BYTES_PER_ELEMENT,u,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}var ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,xg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ag=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,qg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ex=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ix=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ax=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,dx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ex=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Px=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Hx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,uv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,xv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_v=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,yv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ev=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Av=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ov=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:ig,alphahash_pars_fragment:ag,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:og,alphatest_pars_fragment:lg,aomap_fragment:cg,aomap_pars_fragment:ug,batching_pars_vertex:hg,batching_vertex:dg,begin_vertex:fg,beginnormal_vertex:pg,bsdfs:mg,iridescence_fragment:gg,bumpmap_pars_fragment:xg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:bg,clipping_planes_vertex:yg,color_fragment:Sg,color_pars_fragment:Mg,color_pars_vertex:wg,color_vertex:Eg,common:Tg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Cg,displacementmap_vertex:Rg,emissivemap_fragment:Lg,emissivemap_pars_fragment:Pg,colorspace_fragment:Ig,colorspace_pars_fragment:Ng,envmap_fragment:Dg,envmap_common_pars_fragment:Og,envmap_pars_fragment:Ug,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:qg,envmap_vertex:Bg,fog_vertex:zg,fog_pars_vertex:kg,fog_fragment:Hg,fog_pars_fragment:Vg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Wg,lights_lambert_fragment:Qg,lights_lambert_pars_fragment:$g,lights_pars_begin:Xg,lights_toon_fragment:Kg,lights_toon_pars_fragment:Yg,lights_phong_fragment:Jg,lights_phong_pars_fragment:Zg,lights_physical_fragment:jg,lights_physical_pars_fragment:ex,lights_fragment_begin:tx,lights_fragment_maps:nx,lights_fragment_end:ix,lightprobes_pars_fragment:ax,logdepthbuf_fragment:sx,logdepthbuf_pars_fragment:rx,logdepthbuf_pars_vertex:ox,logdepthbuf_vertex:lx,map_fragment:cx,map_pars_fragment:ux,map_particle_fragment:hx,map_particle_pars_fragment:dx,metalnessmap_fragment:fx,metalnessmap_pars_fragment:px,morphinstance_vertex:mx,morphcolor_vertex:gx,morphnormal_vertex:xx,morphtarget_pars_vertex:vx,morphtarget_vertex:_x,normal_fragment_begin:bx,normal_fragment_maps:yx,normal_pars_fragment:Sx,normal_pars_vertex:Mx,normal_vertex:wx,normalmap_pars_fragment:Ex,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:Ax,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Rx,opaque_fragment:Lx,packing:Px,premultiplied_alpha_fragment:Ix,project_vertex:Nx,dithering_fragment:Dx,dithering_pars_fragment:Ox,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Fx,shadowmap_pars_fragment:Bx,shadowmap_pars_vertex:zx,shadowmap_vertex:kx,shadowmask_pars_fragment:Hx,skinbase_vertex:Vx,skinning_pars_vertex:Gx,skinning_vertex:Wx,skinnormal_vertex:Qx,specularmap_fragment:$x,specularmap_pars_fragment:Xx,tonemapping_fragment:qx,tonemapping_pars_fragment:Kx,transmission_fragment:Yx,transmission_pars_fragment:Jx,uv_pars_fragment:Zx,uv_pars_vertex:jx,uv_vertex:ev,worldpos_vertex:tv,background_vert:nv,background_frag:iv,backgroundCube_vert:av,backgroundCube_frag:sv,cube_vert:rv,cube_frag:ov,depth_vert:lv,depth_frag:cv,distance_vert:uv,distance_frag:hv,equirect_vert:dv,equirect_frag:fv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:xv,meshlambert_vert:vv,meshlambert_frag:_v,meshmatcap_vert:bv,meshmatcap_frag:yv,meshnormal_vert:Sv,meshnormal_frag:Mv,meshphong_vert:wv,meshphong_frag:Ev,meshphysical_vert:Tv,meshphysical_frag:Av,meshtoon_vert:Cv,meshtoon_frag:Rv,points_vert:Lv,points_frag:Pv,shadow_vert:Iv,shadow_frag:Nv,sprite_vert:Dv,sprite_frag:Ov},ze={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},_i={basic:{uniforms:hn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:hn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:hn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:hn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:hn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new ht(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:hn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:hn([ze.points,ze.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:hn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:hn([ze.common,ze.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:hn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:hn([ze.sprite,ze.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:hn([ze.common,ze.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:hn([ze.lights,ze.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};_i.physical={uniforms:hn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Mc={r:0,b:0,g:0},Uv=new It,op=new ct;op.set(-1,0,0,0,1,0,0,0,1);function Fv(n,e,t,i,a,s){let r=new ht(0),o=a===!0?0:1,l,c,u=null,f=0,h=null;function p(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let v=b.backgroundBlurriness>0;y=e.get(y,v)}return y}function g(b){let y=!1,v=p(b);v===null?m(r,o):v&&v.isColor&&(m(v,1),y=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(b,y){let v=p(y);v&&v.isCubeTexture?(c===void 0&&(c=new Dt(new ra(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Ha(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(op),c.material.toneMapped=_t.getTransfer(v.colorSpace)!==At,(u!==v||f!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Dt(new pi(2,2),new mi({name:"BackgroundMaterial",uniforms:Ha(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:fa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=_t.getTransfer(v.colorSpace)!==At,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,y){b.getRGB(Mc,ch(n)),t.buffers.color.setClear(Mc.r,Mc.g,Mc.b,y,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,y=1){r.set(b),o=y,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(r,o)},render:g,addToRenderList:T,dispose:d}}function Bv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=h(null),s=a,r=!1;function o(N,k,Q,P,V){let J=!1,$=f(N,P,Q,k);s!==$&&(s=$,c(s.object)),J=p(N,P,Q,V),J&&g(N,P,Q,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,v(N,k,Q,P),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function f(N,k,Q,P){let V=P.wireframe===!0,J=i[k.id];J===void 0&&(J={},i[k.id]=J);let $=N.isInstancedMesh===!0?N.id:0,ge=J[$];ge===void 0&&(ge={},J[$]=ge);let j=ge[Q.id];j===void 0&&(j={},ge[Q.id]=j);let pe=j[V];return pe===void 0&&(pe=h(l()),j[V]=pe),pe}function h(N){let k=[],Q=[],P=[];for(let V=0;V<t;V++)k[V]=0,Q[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:Q,attributeDivisors:P,object:N,attributes:{},index:null}}function p(N,k,Q,P){let V=s.attributes,J=k.attributes,$=0,ge=Q.getAttributes();for(let j in ge)if(ge[j].location>=0){let ue=V[j],Ce=J[j];if(Ce===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Ce=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Ce=N.instanceColor)),ue===void 0||ue.attribute!==Ce||Ce&&ue.data!==Ce.data)return!0;$++}return s.attributesNum!==$||s.index!==P}function g(N,k,Q,P){let V={},J=k.attributes,$=0,ge=Q.getAttributes();for(let j in ge)if(ge[j].location>=0){let ue=J[j];ue===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(ue=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(ue=N.instanceColor));let Ce={};Ce.attribute=ue,ue&&ue.data&&(Ce.data=ue.data),V[j]=Ce,$++}s.attributes=V,s.attributesNum=$,s.index=P}function T(){let N=s.newAttributes;for(let k=0,Q=N.length;k<Q;k++)N[k]=0}function m(N){d(N,0)}function d(N,k){let Q=s.newAttributes,P=s.enabledAttributes,V=s.attributeDivisors;Q[N]=1,P[N]===0&&(n.enableVertexAttribArray(N),P[N]=1),V[N]!==k&&(n.vertexAttribDivisor(N,k),V[N]=k)}function b(){let N=s.newAttributes,k=s.enabledAttributes;for(let Q=0,P=k.length;Q<P;Q++)k[Q]!==N[Q]&&(n.disableVertexAttribArray(Q),k[Q]=0)}function y(N,k,Q,P,V,J,$){$===!0?n.vertexAttribIPointer(N,k,Q,V,J):n.vertexAttribPointer(N,k,Q,P,V,J)}function v(N,k,Q,P){T();let V=P.attributes,J=Q.getAttributes(),$=k.defaultAttributeValues;for(let ge in J){let j=J[ge];if(j.location>=0){let pe=V[ge];if(pe===void 0&&(ge==="instanceMatrix"&&N.instanceMatrix&&(pe=N.instanceMatrix),ge==="instanceColor"&&N.instanceColor&&(pe=N.instanceColor)),pe!==void 0){let ue=pe.normalized,Ce=pe.itemSize,Ne=e.get(pe);if(Ne===void 0)continue;let oe=Ne.buffer,Le=Ne.type,ke=Ne.bytesPerElement,Ve=Le===n.INT||Le===n.UNSIGNED_INT||pe.gpuType===zl;if(pe.isInterleavedBufferAttribute){let Ae=pe.data,He=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,mt=pe.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let We=0;We<j.locationSize;We++)d(j.location+We,Ae.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let We=0;We<j.locationSize;We++)m(j.location+We);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let We=0;We<j.locationSize;We++)y(j.location+We,Ce/j.locationSize,Le,ue,He*ke,(mt+Ce/j.locationSize*We)*ke,Ve)}else{if(pe.isInstancedBufferAttribute){for(let Ae=0;Ae<j.locationSize;Ae++)d(j.location+Ae,pe.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ae=0;Ae<j.locationSize;Ae++)m(j.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Ae=0;Ae<j.locationSize;Ae++)y(j.location+Ae,Ce/j.locationSize,Le,ue,Ce*ke,Ce/j.locationSize*Ae*ke,Ve)}}else if($!==void 0){let ue=$[ge];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(j.location,ue);break;case 3:n.vertexAttrib3fv(j.location,ue);break;case 4:n.vertexAttrib4fv(j.location,ue);break;default:n.vertexAttrib1fv(j.location,ue)}}}}b()}function _(){L();for(let N in i){let k=i[N];for(let Q in k){let P=k[Q];for(let V in P){let J=P[V];for(let $ in J)u(J[$].object),delete J[$];delete P[V]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let k=i[N.id];for(let Q in k){let P=k[Q];for(let V in P){let J=P[V];for(let $ in J)u(J[$].object),delete J[$];delete P[V]}}delete i[N.id]}function x(N){for(let k in i){let Q=i[k];for(let P in Q){let V=Q[P];if(V[N.id]===void 0)continue;let J=V[N.id];for(let $ in J)u(J[$].object),delete J[$];delete V[N.id]}}}function w(N){for(let k in i){let Q=i[k],P=N.isInstancedMesh===!0?N.id:0,V=Q[P];if(V!==void 0){for(let J in V){let $=V[J];for(let ge in $)u($[ge].object),delete $[ge];delete V[J]}delete Q[P],Object.keys(Q).length===0&&delete i[k]}}}function L(){C(),r=!0,s!==a&&(s=a,c(s.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:T,enableAttribute:m,disableUnusedAttributes:b}}function zv(n,e,t){let i;function a(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function kv(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(x){return!(x!==ai&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Rn&&x!==ni&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:T,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,maxSamples:_,samples:M}}function Hv(n){let e=this,t=null,i=0,a=!1,s=!1,r=new Bn,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||a;return a=h,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,T=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!a||g===null||g.length===0||s&&!m)s?u(null):c();else{let b=s?0:i,y=b*4,v=d.clippingState||null;l.value=v,v=u(g,h,y,p);for(let _=0;_!==y;++_)v[_]=t[_];d.clippingState=v,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,g){let T=f!==null?f.length:0,m=null;if(T!==0){if(m=l.value,g!==!0||m===null){let d=p+T*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,v=p;y!==T;++y,v+=4)r.copy(f[y]).applyMatrix4(b,o),r.normal.toArray(m,v),m[v+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,m}}var uo=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Ir(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new ra(5,5,5),s=new mi({name:"CubemapFromEquirect",uniforms:Ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Fa});s.uniforms.tEquirect.value=t;let r=new Dt(a,s),o=t.minFilter;return t.minFilter===ki&&(t.minFilter=_n),new Fs(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}},zf=256,Vv=3,Gv=20,lp=256,cp=16,Wv=3,Qv=new B,$v=new ht,Ec=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new Dt(new ra(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){let{size:r=256,position:o=Qv}=s,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor($v));let m=new Fs(i,a,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=g,e.background=T,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zf,sh(e))}_fromTexture(e,t){e.mapping===za||e.mapping===Hs?this._setSize(e.image.length===0?zf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=kf(e,!1,!1),i=Math.log2(e)-Vv;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===za||e.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xv(),this._integrationMaterial=qv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/cp);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-Wv)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(lp*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Kv());let i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(s,0,i)}};function kf(n,e,t){return new uo(n,{minFilter:ki,generateMipmaps:e,type:ii,colorSpace:Sr,depthBuffer:t})}function ho(n,e,t){return new mi({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:yn,blending:Fa,depthTest:!1,depthWrite:!1})}function Xv(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qv(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kv(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hf(){return ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vf(){return ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Yv(n){let e=new WeakMap,t=new WeakMap,i=null;function a(h,p=!1){return h==null?null:p?r(h):s(h)}function s(h){if(h&&h.isTexture){let p=h.mapping;if(p===Ul||p===Fl)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let T=new uo(g.height);return T.fromEquirectangularTexture(n,h),e.set(h,T),h.addEventListener("dispose",c),o(T.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===Ul||p===Fl,T=p===za||p===Hs;if(g||T){let m=t.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Ec(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return g&&b&&b.height>0||T&&b&&l(b)?(i===null&&(i=new Ec(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,p){return p===Ul?h.mapping=za:p===Fl&&(h.mapping=Hs),h}function l(h){let p=0,g=6;for(let T=0;T<g;T++)h[T]!==void 0&&p++;return p===g}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function Jv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&gr("WebGLRenderer: "+i+" extension not supported."),a}}}function Zv(n,e,t,i){let a={},s=new WeakMap,r=new FinalizationRegistry(g=>delete a[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete a[g.id],r.unregister(g);let T=s.get(g);T&&(e.remove(T),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,T){return a[T.id]!==void 0||(T.addEventListener("dispose",o),a[T.id]=new WeakRef(T),r.register(T,T.id,T),t.memory.geometries++),T}function u(g){let T=g.attributes;for(let m in T)e.update(T[m],n.ARRAY_BUFFER)}function f(g){let T=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let b=T!==null?T.array.length:m.array.length/3-1,y=m.count>=65535?Lr:Rr,v=new y(Math.ceil(b/3)*6,1),_=v.array;if(T!==null){let x=T.array;d=T.version;for(let w=0,L=0;w<b;w+=3){let C=x[w+0],N=x[w+1],k=x[w+2];_[L++]=C,_[L++]=N,_[L++]=N,_[L++]=k,_[L++]=k,_[L++]=C}}else{d=m.version;for(let x=0,w=0;x<b;x+=3){let L=x+0,C=x+1,N=x+2;_[w++]=L,_[w++]=C,_[w++]=C,_[w++]=N,_[w++]=N,_[w++]=L}}v.version=d;let M=s.get(g);M&&e.remove(M),s.set(g,v)}function h(g){let T=s.get(g);if(T){let m=g.index;m!==null&&T.version<m.version&&f(g)}else f(g);return s.get(g)}function p(){for(let g in a){let T=a[g].deref();T!==void 0&&l(T)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function jv(n,e,t){let i;function a(f){i=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*r),t.update(h,i,1)}function c(f,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,f*r,p),t.update(h,i,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,p);let T=0;for(let m=0;m<p;m++)T+=h[m];t.update(T,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function e_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:tt("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function t_(n,e,t){let i=new WeakMap,a=new Bt;function s(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let L=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),T===!0&&(y=3);let v=o.attributes.position.count*y,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*_*4*f),x=new Tr(M,v,_,f);x.type=ni,x.needsUpdate=!0;let w=y*4;for(let C=0;C<f;C++){let N=m[C],k=d[C],Q=b[C],P=v*_*4*C;for(let V=0;V<N.count;V++){let J=V*w;p===!0&&(a.fromBufferAttribute(N,V),M[P+J+0]=a.x,M[P+J+1]=a.y,M[P+J+2]=a.z,M[P+J+3]=0),g===!0&&(a.fromBufferAttribute(k,V),M[P+J+4]=a.x,M[P+J+5]=a.y,M[P+J+6]=a.z,M[P+J+7]=0),T===!0&&(a.fromBufferAttribute(Q,V),M[P+J+8]=a.x,M[P+J+9]=a.y,M[P+J+10]=a.z,M[P+J+11]=Q.itemSize===4?a.w:1)}}h={count:f,texture:x,size:new we(v,_)},i.set(o,h),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let T=0;T<c.length;T++)p+=c[T];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function n_(n,e,t,i,a){let s=new WeakMap;function r(c){let u=a.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}var i_={[Bu]:"LINEAR_TONE_MAPPING",[zu]:"REINHARD_TONE_MAPPING",[ku]:"CINEON_TONE_MAPPING",[Hu]:"ACES_FILMIC_TONE_MAPPING",[Gu]:"AGX_TONE_MAPPING",[Wu]:"NEUTRAL_TONE_MAPPING",[Vu]:"CUSTOM_TONE_MAPPING"};function a_(n,e,t,i,a,s){let r=new kn(e,t,{type:n,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Cn;u.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let f=new Sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Dt(u,f),p=new Jr(-1,1,1,-1,0,1),g=null,T=null,m=!1,d,b=null,y=[],v=!1;this.setSize=function(_,M){r.setSize(_,M),o!==null&&o.setSize(_,M),l!==null&&l.setSize(_,M);for(let x=0;x<y.length;x++){let w=y[x];w.setSize&&w.setSize(_,M)}},this.setEffects=function(_){y=_,v=y.length>0&&y[0].isRenderPass===!0;let M=r.width,x=r.height;y.length>0&&o===null&&(o=new kn(M,x,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new kn(M,x,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let w=a===!0&&y.some(L=>L.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&c===null&&(c=new Bi(M,x),s===!0&&(c.format=Hi,c.type=ka)),r.dispose(),r.depthTexture=w?c:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let L=0;L<y.length;L++){let C=y[L];C.setSize&&C.setSize(M,x),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(_,M){if(m||_.toneMapping===xi&&y.length===0)return!1;if(b=M,M!==null){let x=M.width,w=M.height;(r.width!==x||r.height!==w)&&this.setSize(x,w)}return v===!1&&_.setRenderTarget(r),d=_.toneMapping,_.toneMapping=xi,!0},this.hasRenderPass=function(){return v},this.end=function(_,M){_.toneMapping=d,m=!0;let x=r,w=o;for(let L=0;L<y.length;L++){let C=y[L];C.enabled!==!1&&(C.render(_,w,x,M),C.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(g!==_.outputColorSpace||T!==_.toneMapping){g=_.outputColorSpace,T=_.toneMapping,f.defines={},_t.getTransfer(g)===At&&(f.defines.SRGB_TRANSFER="");let L=i_[T];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,_.setRenderTarget(b),_.render(h,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var up=new bn,hp=new Bi(1,1),dp=new Nr(1),fp=new Tr,pp=new fl,mp=new Ir,Gf=[],Wf=[],Qf=new Float32Array(16),$f=new Float32Array(9),Xf=new Float32Array(4);function Ws(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,s=Gf[a];if(s===void 0&&(s=new Float32Array(a),Gf[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ac(n,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function s_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function c_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,i))return;Xf.set(i),n.uniformMatrix2fv(this.addr,!1,Xf),Yt(t,i)}}function u_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,i))return;$f.set(i),n.uniformMatrix3fv(this.addr,!1,$f),Yt(t,i)}}function h_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,i))return;Qf.set(i),n.uniformMatrix4fv(this.addr,!1,Qf),Yt(t,i)}}function d_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function g_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function Cc(n){return n.version===0&&(n.compareFunction=th,n.needsUpdate=!0),n}function b_(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?s=Cc(hp):s=up,t.setTexture2D(e||s,a)}function y_(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||pp,a)}function S_(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Cc(dp):s=mp,t.setTextureCube(e||s,a)}function M_(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||fp,a)}function w_(n){switch(n){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return l_;case 35674:return c_;case 35675:return u_;case 35676:return h_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return v_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return M_}}function E_(n,e){n.uniform1fv(this.addr,e)}function T_(n,e){let t=Ws(e,this.size,2);n.uniform2fv(this.addr,t)}function A_(n,e){let t=Ws(e,this.size,3);n.uniform3fv(this.addr,t)}function C_(n,e){let t=Ws(e,this.size,4);n.uniform4fv(this.addr,t)}function R_(n,e){let t=Ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function L_(n,e){let t=Ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function P_(n,e){let t=Ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function I_(n,e){n.uniform1iv(this.addr,e)}function N_(n,e){n.uniform2iv(this.addr,e)}function D_(n,e){n.uniform3iv(this.addr,e)}function O_(n,e){n.uniform4iv(this.addr,e)}function U_(n,e){n.uniform1uiv(this.addr,e)}function F_(n,e){n.uniform2uiv(this.addr,e)}function B_(n,e){n.uniform3uiv(this.addr,e)}function z_(n,e){n.uniform4uiv(this.addr,e)}function k_(n,e,t){let i=this.cache,a=e.length,s=Ac(t,a);Kt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=Cc(hp):r=up;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function H_(n,e,t){let i=this.cache,a=e.length,s=Ac(t,a);Kt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||pp,s[r])}function V_(n,e,t){let i=this.cache,a=e.length,s=Ac(t,a);Kt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Cc(dp):r=mp;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function G_(n,e,t){let i=this.cache,a=e.length,s=Ac(t,a);Kt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||fp,s[r])}function W_(n){switch(n){case 5126:return E_;case 35664:return T_;case 35665:return A_;case 35666:return C_;case 35674:return R_;case 35675:return L_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return N_;case 35668:case 35672:return D_;case 35669:case 35673:return O_;case 5125:return U_;case 36294:return F_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}var mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=w_(t.type)}},gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W_(t.type)}},xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let s=0,r=a.length;s!==r;++s){let o=a[s];o.setValue(e,t[o.id],i)}}},fh=/(\w+)(\])?(\[|\.)?/g;function qf(n,e){n.seq.push(e),n.map[e.id]=e}function Q_(n,e,t){let i=n.name,a=i.length;for(fh.lastIndex=0;;){let s=fh.exec(i),r=fh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){qf(t,c===void 0?new mh(o,n,e):new gh(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new xh(o),qf(t,f)),t=f}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Q_(o,l,this)}let a=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){let s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,s=e.length;a!==s;++a){let r=e[a];r.id in t&&i.push(r)}return i}};function Kf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $_=37297,X_=0;function q_(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var Yf=new ct;function K_(n){_t._getMatrix(Yf,_t.workingColorSpace,n);let e=`mat3( ${Yf.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(n)){case Mr:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+q_(n.getShaderSource(e),o)}else return s}function Y_(n,e){let t=K_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J_={[Bu]:"Linear",[zu]:"Reinhard",[ku]:"Cineon",[Hu]:"ACESFilmic",[Gu]:"AgX",[Wu]:"Neutral",[Vu]:"Custom"};function Z_(n,e){let t=J_[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new B;function j_(){_t.getLuminanceCoefficients(wc);let n=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function t1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function n1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let s=n.getActiveAttrib(e,a),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function co(n){return n!==""}function Zf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(n){return n.replace(i1,a1)}function a1(n,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vh(t)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(n){return n.replace(s1,r1)}function r1(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function tp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var o1={[Ua]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function l1(n){return o1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c1={[Hs]:"ENVMAP_MODE_REFRACTION"};function u1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":c1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h1={[Fu]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function d1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":h1[n.combine]||"ENVMAP_BLENDING_NONE"}function f1(n,e,t,i){let a=n.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,l=l1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=u1(t),f=d1(t),h=e1(t),p=t1(s),g=a.createProgram(),T,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(co).join(`
`),T.length>0&&(T+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(co).join(`
`),m.length>0&&(m+=`
`)):(T=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),m=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?pt.tonemapping_pars_fragment:"",t.toneMapping!==xi?Z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Y_("linearToOutputTexel",t.outputColorSpace),j_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),r=vh(r),r=Zf(r,t),r=jf(r,t),o=vh(o),o=Zf(o,t),o=jf(o,t),r=ep(r),o=ep(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,T=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,m=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=d+T+r,y=d+m+o,v=Kf(a,a.VERTEX_SHADER,b),_=Kf(a,a.FRAGMENT_SHADER,y);a.attachShader(g,v),a.attachShader(g,_),t.index0AttributeName!==void 0?a.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function M(C){if(n.debug.checkShaderErrors){let N=a.getProgramInfoLog(g)||"",k=a.getShaderInfoLog(v)||"",Q=a.getShaderInfoLog(_)||"",P=N.trim(),V=k.trim(),J=Q.trim(),$=!0,ge=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,g,v,_);else{let j=Jf(a,v,"vertex"),pe=Jf(a,_,"fragment");tt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+j+`
`+pe)}else P!==""?et("WebGLProgram: Program Info Log:",P):(V===""||J==="")&&(ge=!1);ge&&(C.diagnostics={runnable:$,programLog:P,vertexShader:{log:V,prefix:T},fragmentShader:{log:J,prefix:m}})}a.deleteShader(v),a.deleteShader(_),x=new Gs(a,g),w=n1(a,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=a.getProgramParameter(g,$_)),L},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=_,this}var p1=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bh(e),t.set(e,i)),i}},bh=class{constructor(e){this.id=p1++,this.code=e,this.usedTimes=0}};function m1(n){return n===pa||n===ro||n===oo}function g1(n,e,t,i,a,s){let r=new Cs,o=new _h,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,L,C,N,k){let Q=C.fog,P=N.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=e.get(x.envMap||V,J),ge=h[x.type],j=i.precision;x.precision!==null&&(j=i.getMaxPrecision(x.precision),j!==x.precision&&et("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let pe=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ue=pe!==void 0?pe.length:0,Ce=0;P.morphAttributes.position!==void 0&&(Ce=1),P.morphAttributes.normal!==void 0&&(Ce=2),P.morphAttributes.color!==void 0&&(Ce=3);let Ne,oe,Le,ke;if(ge){let Re=_i[ge];Ne=Re.vertexShader,oe=Re.fragmentShader}else{Ne=x.vertexShader,oe=x.fragmentShader;let Re=o.getVertexShaderStage(x),bt=o.getFragmentShaderStage(x);o.update(x,Re,bt),Le=Re.id,ke=bt.id}let Ve=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),He=N.isInstancedMesh===!0,mt=N.isBatchedMesh===!0,We=!!x.map,rt=!!x.matcap,je=!!$,de=je&&$.isPMREMTexture===!0,ye=!!x.aoMap,R=!!x.lightMap,G=!!x.bumpMap&&x.wireframe===!1,O=!!x.normalMap,he=!!x.displacementMap,ve=!!x.emissiveMap,De=!!x.metalnessMap,Oe=!!x.roughnessMap,nt=x.anisotropy>0,H=x.clearcoat>0,Lt=x.diffuseRoughness>0,ut=x.dispersion>0,F=x.retroreflectivity>0,q=x.iridescence>0,ce=x.sheen>0,le=x.transmission>0,Fe=nt&&!!x.anisotropyMap,E=H&&!!x.clearcoatMap,S=H&&!!x.clearcoatNormalMap,U=H&&!!x.clearcoatRoughnessMap,ie=Lt&&!!x.diffuseRoughnessMap,X=q&&!!x.iridescenceMap,me=q&&!!x.iridescenceThicknessMap,fe=ce&&!!x.sheenColorMap,K=ce&&!!x.sheenRoughnessMap,ne=!!x.specularMap,Se=!!x.specularColorMap,I=!!x.specularIntensityMap,se=le&&!!x.transmissionMap,ae=le&&!!x.thicknessMap,be=!!x.gradientMap,Me=!!x.alphaMap,Te=x.alphaTest>0,Ge=!!x.alphaHash,it=!!x.extensions,Ee=xi;x.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(Ee=n.toneMapping);let Je=de?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,at={shaderID:ge,shaderType:x.type,shaderName:x.name,vertexShader:Ne,fragmentShader:oe,defines:x.defines,customVertexShaderID:Le,customFragmentShaderID:ke,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:mt,batchingColor:mt&&N._colorsTexture!==null,instancing:He,instancingColor:He&&N.instanceColor!==null,instancingMorph:He&&N.morphTexture!==null,outputColorSpace:Ve===null?n.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:rt,envMap:je,envMapMode:je&&$.mapping,envMapPMREM:de,envMapMaxLod:de?Je.length-1:null,envMapSize:de?Je[0].width:null,aoMap:ye,lightMap:R,bumpMap:G,normalMap:O,displacementMap:he,emissiveMap:ve,normalMapObjectSpace:O&&x.normalMapType===_f,normalMapTangentSpace:O&&x.normalMapType===yc,packedNormalMap:O&&x.normalMapType===yc&&m1(x.normalMap.format),metalnessMap:De,roughnessMap:Oe,anisotropy:nt,anisotropyMap:Fe,clearcoat:H,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:U,diffuseRoughness:Lt,diffuseRoughnessMap:ie,dispersion:ut,retroreflection:F,iridescence:q,iridescenceMap:X,iridescenceThicknessMap:me,sheen:ce,sheenColorMap:fe,sheenRoughnessMap:K,specularMap:ne,specularColorMap:Se,specularIntensityMap:I,transmission:le,transmissionMap:se,thicknessMap:ae,gradientMap:be,opaque:x.transparent===!1&&x.blending===ks&&x.alphaToCoverage===!1,alphaMap:Me,alphaTest:Te,alphaHash:Ge,combine:x.combine,mapUv:We&&p(x.map.channel),aoMapUv:ye&&p(x.aoMap.channel),lightMapUv:R&&p(x.lightMap.channel),bumpMapUv:G&&p(x.bumpMap.channel),normalMapUv:O&&p(x.normalMap.channel),displacementMapUv:he&&p(x.displacementMap.channel),emissiveMapUv:ve&&p(x.emissiveMap.channel),metalnessMapUv:De&&p(x.metalnessMap.channel),roughnessMapUv:Oe&&p(x.roughnessMap.channel),anisotropyMapUv:Fe&&p(x.anisotropyMap.channel),clearcoatMapUv:E&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:X&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(x.sheenRoughnessMap.channel),specularMapUv:ne&&p(x.specularMap.channel),specularColorMapUv:Se&&p(x.specularColorMap.channel),specularIntensityMapUv:I&&p(x.specularIntensityMap.channel),transmissionMapUv:se&&p(x.transmissionMap.channel),thicknessMapUv:ae&&p(x.thicknessMap.channel),alphaMapUv:Me&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(O||nt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(We||Me),fog:!!Q,useFog:x.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&O===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ce,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(Re=>Re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ee,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&_t.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:ve&&x.emissiveMap.isVideoTexture===!0&&_t.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gi,flipSided:x.side===yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:it&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&x.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function T(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)w.push(L),w.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(w,x),d(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function d(x,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function b(x){let w=h[x.type],L;if(w){let C=_i[w];L=Uf.clone(C.uniforms)}else L=x.uniforms;return L}function y(x,w){let L=u.get(w);return L!==void 0?++L.usedTimes:(L=new f1(n,w,x,a),c.push(L),u.set(w,L)),L}function v(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function _(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:T,getUniforms:b,acquireProgram:y,releaseProgram:v,releaseShaderCache:_,programs:c,dispose:M}}function x1(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function v1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function np(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ip(){let n=[],e=0,t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,g,T,m,d){let b=n[e];return b===void 0?(b={id:h.id,object:h,geometry:p,material:g,materialVariant:r(h),groupOrder:T,renderOrder:h.renderOrder,z:m,group:d},n[e]=b):(b.id=h.id,b.object=h,b.geometry=p,b.material=g,b.materialVariant=r(h),b.groupOrder=T,b.renderOrder=h.renderOrder,b.z=m,b.group=d),e++,b}function l(h,p,g,T,m,d,b){b.reversedDepth===!0&&(m=-m);let y=o(h,p,g,T,m,d);g.transmission>0?i.push(y):g.transparent===!0?a.push(y):t.push(y)}function c(h,p,g,T,m,d){let b=o(h,p,g,T,m,d);g.transmission>0?i.unshift(b):g.transparent===!0?a.unshift(b):t.unshift(b)}function u(h,p){t.length>1&&t.sort(h||v1),i.length>1&&i.sort(p||np),a.length>1&&a.sort(p||np)}function f(){for(let h=e,p=n.length;h<p;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:l,unshift:c,finish:f,sort:u}}function _1(){let n=new WeakMap;function e(i,a){let s=n.get(i),r;return s===void 0?(r=new ip,n.set(i,[r])):a>=s.length?(r=new ip,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function b1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new ht};break;case"SpotLight":t={position:new B,direction:new B,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function y1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var S1=0;function M1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function w1(n){let e=new b1,t=y1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let a=new B,s=new It,r=new It;function o(c){let u=0,f=0,h=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,g=0,T=0,m=0,d=0,b=0,y=0,v=0,_=0,M=0,x=0,w=0,L=0,C=0;c.sort(M1);for(let k=0,Q=c.length;k<Q;k++){let P=c[k],V=P.color,J=P.intensity,$=P.distance,ge=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===pa?ge=P.shadow.map.texture:ge=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=V.r*J,f+=V.g*J,h+=V.b*J;else if(P.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(P.sh.coefficients[j],J);C++}else if(P.isSunLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let pe=P.shadow,ue=t.get(P);ue.shadowIntensity=pe.intensity,ue.shadowBias=pe.bias,ue.shadowNormalBias=pe.normalBias,ue.shadowRadius=pe.radius,ue.shadowMapSize.copy(pe.mapSize).multiply(pe.getFrameExtents()),i.sunShadow[g]=ue,i.sunShadowMap[g]=ge;let Ce=pe.getViewportCount();for(let Ne=0;Ne<Ce;Ne++)i.sunShadowMatrix[T+Ne]=pe.getMatrix(Ne),i.sunShadowCascade[T+Ne]=pe._cascadeData[Ne];T+=Ce,g++}i.sun[p]=j,p++}else if(P.isDirectionalLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let pe=P.shadow,ue=t.get(P);ue.shadowIntensity=pe.intensity,ue.shadowBias=pe.bias,ue.shadowNormalBias=pe.normalBias,ue.shadowRadius=pe.radius,ue.shadowMapSize=pe.mapSize,i.directionalShadow[m]=ue,i.directionalShadowMap[m]=ge,i.directionalShadowMatrix[m]=P.shadow.matrix,_++}i.directional[m]=j,m++}else if(P.isSpotLight){let j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(V).multiplyScalar(J),j.distance=$,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[b]=j;let pe=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,pe.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[b]=pe.matrix,P.castShadow){let ue=t.get(P);ue.shadowIntensity=pe.intensity,ue.shadowBias=pe.bias,ue.shadowNormalBias=pe.normalBias,ue.shadowRadius=pe.radius,ue.shadowMapSize=pe.mapSize,i.spotShadow[b]=ue,i.spotShadowMap[b]=ge,x++}b++}else if(P.isRectAreaLight){let j=e.get(P);j.color.copy(V).multiplyScalar(J),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=j,y++}else if(P.isPointLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let pe=P.shadow,ue=t.get(P);ue.shadowIntensity=pe.intensity,ue.shadowBias=pe.bias,ue.shadowNormalBias=pe.normalBias,ue.shadowRadius=pe.radius,ue.shadowMapSize=pe.mapSize,ue.shadowCameraNear=pe.camera.near,ue.shadowCameraFar=pe.camera.far,i.pointShadow[d]=ue,i.pointShadowMap[d]=ge,i.pointShadowMatrix[d]=P.shadow.matrix,M++}i.point[d]=j,d++}else if(P.isHemisphereLight){let j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(J),j.groundColor.copy(P.groundColor).multiplyScalar(J),i.hemi[v]=j,v++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2):(i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let N=i.hash;(N.sunLength!==p||N.directionalLength!==m||N.pointLength!==d||N.spotLength!==b||N.rectAreaLength!==y||N.hemiLength!==v||N.numSunShadows!==g||N.numDirectionalShadows!==_||N.numPointShadows!==M||N.numSpotShadows!==x||N.numSpotMaps!==w||N.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=m,i.spot.length=b,i.rectArea.length=y,i.point.length=d,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-L,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,N.sunLength=p,N.directionalLength=m,N.pointLength=d,N.spotLength=b,N.rectAreaLength=y,N.hemiLength=v,N.numSunShadows=g,N.numDirectionalShadows=_,N.numPointShadows=M,N.numSpotShadows=x,N.numSpotMaps=w,N.numLightProbes=C,i.version=S1++)}function l(c,u){let f=0,h=0,p=0,g=0,T=0,m=0,d=u.matrixWorldInverse;for(let b=0,y=c.length;b<y;b++){let v=c[b];if(v.isSunLight){let _=i.sun[f];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(d),f++}else if(v.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(d),h++}else if(v.isSpotLight){let _=i.spot[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(d),_.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(d),g++}else if(v.isRectAreaLight){let _=i.rectArea[T];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(d),r.identity(),s.copy(v.matrixWorld),s.premultiply(d),r.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),T++}else if(v.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(d),p++}else if(v.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:i}}function ap(n){let e=new w1(n),t=[],i=[],a=[];function s(f){u.camera=f,t.length=0,i.length=0,a.length=0}function r(f){f.isLightProbeGrid?a.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),a.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function E1(n){let e=new WeakMap;function t(a,s=0){let r=e.get(a),o;return r===void 0?(o=new ap(n),e.set(a,[o])):s>=r.length?(o=new ap(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,C1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],R1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],sp=new It,lo=new B,ph=new B;function L1(n,e,t){let i=new sa,a=new we,s=new we,r=new Bt,o=new Ml,l=new wl,c={},u=t.maxTextureSize,f={[fa]:yn,[yn]:fa,[gi]:gi},h=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:T1,fragmentShader:A1}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Cn;g.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Dt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ua;let d=this.type;this.render=function(M,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Kd&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ua);let L=n.getRenderTarget(),C=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Fa),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Q=d!==this.type;Q&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=M.length;P<V;P++){let J=M[P],$=J.shadow;if($===void 0){et("WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;a.copy($.mapSize);let ge=$.getFrameExtents();a.multiply(ge),s.copy($.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/ge.x),a.x=s.x*ge.x,$.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/ge.y),a.y=s.y*ge.y,$.mapSize.y=s.y));let j=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=j,$.map===null||Q===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===zs){if(J.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new kn(a.x,a.y,{format:pa,type:ii,minFilter:_n,magFilter:_n,generateMipmaps:!1}),$.map.texture.name=J.name+".shadowMap",$.map.depthTexture=new Bi(a.x,a.y,ni),$.map.depthTexture.name=J.name+".shadowMapDepth",$.map.depthTexture.format=Oi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=an,$.map.depthTexture.magFilter=an}else J.isPointLight?($.map=new uo(a.x),$.map.depthTexture=new Nr(a.x,ti)):($.map=new kn(a.x,a.y),$.map.depthTexture=new Bi(a.x,a.y,ti)),$.map.depthTexture.name=J.name+".shadowMap",$.map.depthTexture.format=Oi,this.type===Ua?($.map.depthTexture.compareFunction=j?eh:ju,$.map.depthTexture.minFilter=_n,$.map.depthTexture.magFilter=_n):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=an,$.map.depthTexture.magFilter=an);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==a.x||$.map.height!==a.y)&&$.map.setSize(a.x,a.y);let pe=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();J.isPointLight!==!0&&$.updateMatrices(J,w);let ue=($.camera.layers.mask&4294967294)!==0?$.camera.layers:w.layers;for(let Ce=0;Ce<pe;Ce++){let Ne=$.getCamera(Ce);if(J.isPointLight){let oe=$.camera,Le=$.matrix,ke=J.distance||oe.far;ke!==oe.far&&(oe.far=ke,oe.updateProjectionMatrix()),lo.setFromMatrixPosition(J.matrixWorld),oe.position.copy(lo),ph.copy(oe.position),ph.add(C1[Ce]),oe.up.copy(R1[Ce]),oe.lookAt(ph),oe.updateMatrixWorld(),Le.makeTranslation(-lo.x,-lo.y,-lo.z),sp.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),$._frustum.setFromProjectionMatrix(sp,oe.coordinateSystem,oe.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget($.map),n.clear());let oe=$.getViewport(Ce);r.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),k.viewport(r)}i=$.getFrustum(Ce),v(x,w,Ne,J,ue,this.type)}$.isPointLightShadow!==!0&&this.type===zs&&b($,w),$.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(L,C,N)};function b(M,x){let w=e.update(T);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new kn(a.x,a.y,{format:pa,type:ii}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,w,h,T,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,w,p,T,null)}function y(M,x,w,L){let C=null,N=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)C=N;else if(C=w.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=C.uuid,Q=x.uuid,P=c[k];P===void 0&&(P={},c[k]=P);let V=P[Q];V===void 0&&(V=C.clone(),P[Q]=V,x.addEventListener("dispose",_)),C=V}if(C.visible=x.visible,C.wireframe=x.wireframe,L===zs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=n.properties.get(C);k.light=w}return C}function v(M,x,w,L,C,N){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===zs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let P=e.update(M),V=M.material;if(Array.isArray(V)){let J=P.groups;for(let $=0,ge=J.length;$<ge;$++){let j=J[$],pe=V[j.materialIndex];if(pe&&pe.visible){let ue=y(M,pe,L,N);M.onBeforeShadow(n,M,x,w,P,ue,j),n.renderBufferDirect(w,null,P,ue,M,j),M.onAfterShadow(n,M,x,w,P,ue,j)}}}else if(V.visible){let J=y(M,V,L,N);M.onBeforeShadow(n,M,x,w,P,J,null),n.renderBufferDirect(w,null,P,J,M,null),M.onAfterShadow(n,M,x,w,P,J,null)}}let Q=M.children;for(let P=0,V=Q.length;P<V;P++)v(Q[P],x,w,L,C,N)}function _(M){M.target.removeEventListener("dispose",_);for(let w in c){let L=c[w],C=M.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function P1(n,e){function t(){let I=!1,se=new Bt,ae=null,be=new Bt(0,0,0,0);return{setMask:function(Me){ae!==Me&&!I&&(n.colorMask(Me,Me,Me,Me),ae=Me)},setLocked:function(Me){I=Me},setClear:function(Me,Te,Ge,it,Ee){Ee===!0&&(Me*=it,Te*=it,Ge*=it),se.set(Me,Te,Ge,it),be.equals(se)===!1&&(n.clearColor(Me,Te,Ge,it),be.copy(se))},reset:function(){I=!1,ae=null,be.set(-1,0,0,0)}}}function i(){let I=!1,se=!1,ae=null,be=null,Me=null;return{setReversed:function(Te){if(se!==Te){let Ge=e.get("EXT_clip_control");Te?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),se=Te;let it=Me;Me=null,this.setClear(it)}},getReversed:function(){return se},setTest:function(Te){Te?Ae(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(Te){ae!==Te&&!I&&(n.depthMask(Te),ae=Te)},setFunc:function(Te){if(se&&(Te=Rf[Te]),be!==Te){switch(Te){case tl:n.depthFunc(n.NEVER);break;case nl:n.depthFunc(n.ALWAYS);break;case il:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case al:n.depthFunc(n.EQUAL);break;case sl:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Te}},setLocked:function(Te){I=Te},setClear:function(Te){Me!==Te&&(Me=Te,se&&(Te=1-Te),n.clearDepth(Te))},reset:function(){I=!1,ae=null,be=null,Me=null,se=!1}}}function a(){let I=!1,se=null,ae=null,be=null,Me=null,Te=null,Ge=null,it=null,Ee=null;return{setTest:function(Je){I||(Je?Ae(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Je){se!==Je&&!I&&(n.stencilMask(Je),se=Je)},setFunc:function(Je,at,Re){(ae!==Je||be!==at||Me!==Re)&&(n.stencilFunc(Je,at,Re),ae=Je,be=at,Me=Re)},setOp:function(Je,at,Re){(Te!==Je||Ge!==at||it!==Re)&&(n.stencilOp(Je,at,Re),Te=Je,Ge=at,it=Re)},setLocked:function(Je){I=Je},setClear:function(Je){Ee!==Je&&(n.clearStencil(Je),Ee=Je)},reset:function(){I=!1,se=null,ae=null,be=null,Me=null,Te=null,Ge=null,it=null,Ee=null}}}let s=new t,r=new i,o=new a,l={},c=new WeakMap,u={},f={},h={},p=new WeakMap,g=[],T=null,m=!1,d=null,b=null,y=null,v=null,_=null,M=null,x=null,w=new ht(0,0,0),L=0,C=!1,N=null,k=null,Q=null,P=null,V=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ge=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=ge>=1):j.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=ge>=2);let pe=null,ue={},Ce=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),oe=new Bt().fromArray(Ce),Le=new Bt().fromArray(Ne);function ke(I,se,ae,be){let Me=new Uint8Array(4),Te=n.createTexture();n.bindTexture(I,Te),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<ae;Ge++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(se+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Te}let Ve={};Ve[n.TEXTURE_2D]=ke(n.TEXTURE_2D,n.TEXTURE_2D,1),Ve[n.TEXTURE_CUBE_MAP]=ke(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[n.TEXTURE_2D_ARRAY]=ke(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ve[n.TEXTURE_3D]=ke(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Ae(n.DEPTH_TEST),r.setFunc(Ms),G(!1),O(Iu),Ae(n.CULL_FACE),ye(Fa);function Ae(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function He(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function mt(I,se){return h[I]!==se?(n.bindFramebuffer(I,se),h[I]=se,I===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=se),I===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=se),!0):!1}function We(I,se){let ae=g,be=!1;if(I){ae=p.get(se),ae===void 0&&(ae=[],p.set(se,ae));let Me=I.textures;if(ae.length!==Me.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,Ge=Me.length;Te<Ge;Te++)ae[Te]=n.COLOR_ATTACHMENT0+Te;ae.length=Me.length,be=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,be=!0);be&&n.drawBuffers(ae)}function rt(I){return T!==I?(n.useProgram(I),T=I,!0):!1}let je={[Ba]:n.FUNC_ADD,[Jd]:n.FUNC_SUBTRACT,[Zd]:n.FUNC_REVERSE_SUBTRACT};je[jd]=n.MIN,je[ef]=n.MAX;let de={[tf]:n.ZERO,[nf]:n.ONE,[af]:n.SRC_COLOR,[Ou]:n.SRC_ALPHA,[uf]:n.SRC_ALPHA_SATURATE,[lf]:n.DST_COLOR,[rf]:n.DST_ALPHA,[sf]:n.ONE_MINUS_SRC_COLOR,[Uu]:n.ONE_MINUS_SRC_ALPHA,[cf]:n.ONE_MINUS_DST_COLOR,[of]:n.ONE_MINUS_DST_ALPHA,[hf]:n.CONSTANT_COLOR,[df]:n.ONE_MINUS_CONSTANT_COLOR,[ff]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(I,se,ae,be,Me,Te,Ge,it,Ee,Je){if(I===Fa){m===!0&&(He(n.BLEND),m=!1);return}if(m===!1&&(Ae(n.BLEND),m=!0),I!==Yd){if(I!==d||Je!==C){if((b!==Ba||_!==Ba)&&(n.blendEquation(n.FUNC_ADD),b=Ba,_=Ba),Je)switch(I){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zi:n.blendFunc(n.ONE,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Du:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:tt("WebGLState: Invalid blending: ",I);break}else switch(I){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nu:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Du:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",I);break}y=null,v=null,M=null,x=null,w.set(0,0,0),L=0,d=I,C=Je}return}Me=Me||se,Te=Te||ae,Ge=Ge||be,(se!==b||Me!==_)&&(n.blendEquationSeparate(je[se],je[Me]),b=se,_=Me),(ae!==y||be!==v||Te!==M||Ge!==x)&&(n.blendFuncSeparate(de[ae],de[be],de[Te],de[Ge]),y=ae,v=be,M=Te,x=Ge),(it.equals(w)===!1||Ee!==L)&&(n.blendColor(it.r,it.g,it.b,Ee),w.copy(it),L=Ee),d=I,C=!1}function R(I,se){I.side===gi?He(n.CULL_FACE):Ae(n.CULL_FACE);let ae=I.side===yn;se&&(ae=!ae),G(ae),I.blending===ks&&I.transparent===!1?ye(Fa):ye(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),s.setMask(I.colorWrite);let be=I.stencilWrite;o.setTest(be),be&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ve(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Ae(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function G(I){N!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),N=I)}function O(I){I!==Xd?(Ae(n.CULL_FACE),I!==k&&(I===Iu?n.cullFace(n.BACK):I===qd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),k=I}function he(I){I!==Q&&($&&n.lineWidth(I),Q=I)}function ve(I,se,ae){I?(Ae(n.POLYGON_OFFSET_FILL),(P!==se||V!==ae)&&(P=se,V=ae,r.getReversed()&&(se=-se,ae=-ae),n.polygonOffset(se,ae))):He(n.POLYGON_OFFSET_FILL)}function De(I){I?Ae(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function Oe(I){I===void 0&&(I=n.TEXTURE0+J-1),pe!==I&&(n.activeTexture(I),pe=I)}function nt(I,se,ae){ae===void 0&&(pe===null?ae=n.TEXTURE0+J-1:ae=pe);let be=ue[ae];be===void 0&&(be={type:void 0,texture:void 0},ue[ae]=be),(be.type!==I||be.texture!==se)&&(pe!==ae&&(n.activeTexture(ae),pe=ae),n.bindTexture(I,se||Ve[I]),be.type=I,be.texture=se)}function H(){let I=ue[pe];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Lt(){try{n.compressedTexImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function ut(){try{n.compressedTexImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function F(){try{n.texSubImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function q(){try{n.texSubImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function le(){try{n.compressedTexSubImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function Fe(){try{n.texStorage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function E(){try{n.texStorage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function S(){try{n.texImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function U(){try{n.texImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function ie(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function X(I,se){f[I]!==se&&(n.pixelStorei(I,se),f[I]=se)}function me(I){oe.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),oe.copy(I))}function fe(I){Le.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Le.copy(I))}function K(I,se){let ae=c.get(se);ae===void 0&&(ae=new WeakMap,c.set(se,ae));let be=ae.get(I);be===void 0&&(be=n.getUniformBlockIndex(se,I.name),n.uniformBlockBinding(se,be,be),ae.set(I,be))}function ne(I,se,ae){let Me=c.get(se).get(I);l[Me]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,ae),l[Me]=ae)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},pe=null,ue={},h={},l={},p=new WeakMap,g=[],T=null,m=!1,d=null,b=null,y=null,v=null,_=null,M=null,x=null,w=new ht(0,0,0),L=0,C=!1,N=null,k=null,Q=null,P=null,V=null,oe.set(0,0,n.canvas.width,n.canvas.height),Le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Ae,disable:He,bindFramebuffer:mt,drawBuffers:We,useProgram:rt,setBlending:ye,setMaterial:R,setFlipSided:G,setCullFace:O,setLineWidth:he,setPolygonOffset:ve,setScissorTest:De,activeTexture:Oe,bindTexture:nt,unbindTexture:H,compressedTexImage2D:Lt,compressedTexImage3D:ut,texImage2D:S,texImage3D:U,pixelStorei:X,getParameter:ie,updateUBOMapping:K,uniformBlockBinding:ne,texStorage2D:Fe,texStorage3D:E,texSubImage2D:F,texSubImage3D:q,compressedTexSubImage2D:ce,compressedTexSubImage3D:le,scissor:me,viewport:fe,reset:Se}}function I1(n,e,t,i,a,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,u=new WeakMap,f=new Set,h,p=new WeakMap,g=new Set,T=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(E,S){return m?new OffscreenCanvas(E,S):wr("canvas")}function b(E,S,U){let ie=1,X=Fe(E);if((X.width>U||X.height>U)&&(ie=U/Math.max(X.width,X.height)),ie<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let me=Math.floor(ie*X.width),fe=Math.floor(ie*X.height);h===void 0&&(h=d(me,fe));let K=S?d(me,fe):h;return K.width=me,K.height=fe,K.getContext("2d").drawImage(E,0,0,me,fe),et("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+me+"x"+fe+")."),K}else return"data"in E&&et("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),E;return E}function y(E){return E.generateMipmaps}function v(E){n.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(E,S,U,ie,X,me=!1){if(E!==null){if(n[E]!==void 0)return n[E];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===n.RED&&(U===n.FLOAT&&(K=n.R32F),U===n.HALF_FLOAT&&(K=n.R16F),U===n.UNSIGNED_BYTE&&(K=n.R8),U===n.UNSIGNED_SHORT&&fe&&(K=fe.R16_EXT),U===n.SHORT&&fe&&(K=fe.R16_SNORM_EXT)),S===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(K=n.R8UI),U===n.UNSIGNED_SHORT&&(K=n.R16UI),U===n.UNSIGNED_INT&&(K=n.R32UI),U===n.BYTE&&(K=n.R8I),U===n.SHORT&&(K=n.R16I),U===n.INT&&(K=n.R32I)),S===n.RG&&(U===n.FLOAT&&(K=n.RG32F),U===n.HALF_FLOAT&&(K=n.RG16F),U===n.UNSIGNED_BYTE&&(K=n.RG8),U===n.UNSIGNED_SHORT&&fe&&(K=fe.RG16_EXT),U===n.SHORT&&fe&&(K=fe.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(K=n.RG8UI),U===n.UNSIGNED_SHORT&&(K=n.RG16UI),U===n.UNSIGNED_INT&&(K=n.RG32UI),U===n.BYTE&&(K=n.RG8I),U===n.SHORT&&(K=n.RG16I),U===n.INT&&(K=n.RG32I)),S===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(K=n.RGB8UI),U===n.UNSIGNED_SHORT&&(K=n.RGB16UI),U===n.UNSIGNED_INT&&(K=n.RGB32UI),U===n.BYTE&&(K=n.RGB8I),U===n.SHORT&&(K=n.RGB16I),U===n.INT&&(K=n.RGB32I)),S===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),U===n.UNSIGNED_INT&&(K=n.RGBA32UI),U===n.BYTE&&(K=n.RGBA8I),U===n.SHORT&&(K=n.RGBA16I),U===n.INT&&(K=n.RGBA32I)),S===n.RGB&&(U===n.UNSIGNED_SHORT&&fe&&(K=fe.RGB16_EXT),U===n.SHORT&&fe&&(K=fe.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),S===n.RGBA){let ne=me?Mr:_t.getTransfer(X);U===n.FLOAT&&(K=n.RGBA32F),U===n.HALF_FLOAT&&(K=n.RGBA16F),U===n.UNSIGNED_BYTE&&(K=ne===At?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&fe&&(K=fe.RGBA16_EXT),U===n.SHORT&&fe&&(K=fe.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(E,S){let U;return E?S===null||S===ti||S===ka?U=n.DEPTH24_STENCIL8:S===ni?U=n.DEPTH32F_STENCIL8:S===Vs&&(U=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ti||S===ka?U=n.DEPTH_COMPONENT24:S===ni?U=n.DEPTH_COMPONENT32F:S===Vs&&(U=n.DEPTH_COMPONENT16),U}function w(E,S){return y(E)===!0||E.isFramebufferTexture&&E.minFilter!==an&&E.minFilter!==_n?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function L(E){let S=new WeakRef(E);i.get(E).__ref=S,g.add(S),T.register(E,S,S)}function C(E){let S=i.get(E).__ref;S!==void 0&&(g.delete(S),T.unregister(S))}function N(E){Q(E.target)}function k(E){P(E.target)}function Q(E){E.removeEventListener("dispose",N),C(E),J(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&f.delete(E)}function P(E){E.removeEventListener("dispose",k),C(E),ge(E)}function V(){for(let E of g){let S=E.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):Q(S))}g.clear(),f.clear()}function J(E){let S=i.get(E);if(S.__webglInit===void 0)return;let U=E.source,ie=p.get(U);if(ie){let X=ie[S.__cacheKey];X.usedTimes--,X.usedTimes===0&&$(E),Object.keys(ie).length===0&&p.delete(U)}i.remove(E)}function $(E){let S=i.get(E);n.deleteTexture(S.__webglTexture);let U=E.source,ie=p.get(U);delete ie[S.__cacheKey],r.memory.textures--}function ge(E){let S=i.get(E);S.__depthDisposeCallback&&S.__depthDisposeCallback();let U=E.depthTexture;if(U&&U.renderTarget===E&&Q(U),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(S.__webglFramebuffer[X]))for(let me=0;me<S.__webglFramebuffer[X].length;me++)n.deleteFramebuffer(S.__webglFramebuffer[X][me]);else n.deleteFramebuffer(S.__webglFramebuffer[X]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[X])}else{if(Array.isArray(S.__webglFramebuffer))for(let X=0;X<S.__webglFramebuffer.length;X++)n.deleteFramebuffer(S.__webglFramebuffer[X]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let X=0;X<S.__webglColorRenderbuffer.length;X++)S.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[X]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ie=E.textures;for(let X=0,me=ie.length;X<me;X++){let fe=i.get(ie[X]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),r.memory.textures--),i.remove(ie[X])}i.remove(E)}let j=0;function pe(){j=0}function ue(){return j}function Ce(E){j=E}function Ne(){let E=j;return E>=a.maxTextures&&et("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+a.maxTextures),j+=1,E}function oe(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function Le(E,S){let U=i.get(E);if(E.isVideoTexture&&ce(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let ie=E.image;if(ie===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{R(U,E,S);return}}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+S)}function ke(E,S){let U=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){R(U,E,S);return}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+S)}function Ve(E,S){let U=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){R(U,E,S);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+S)}function Ae(E,S){let U=i.get(E);if(E.version>0&&U.__version!==E.version){G(U,E,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+S)}let He={[ll]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[cl]:n.MIRRORED_REPEAT},mt={[an]:n.NEAREST,[xf]:n.NEAREST_MIPMAP_NEAREST,[to]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[Bl]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},We={[yf]:n.NEVER,[th]:n.ALWAYS,[Sf]:n.LESS,[ju]:n.LEQUAL,[Mf]:n.EQUAL,[eh]:n.GEQUAL,[wf]:n.GREATER,[Ef]:n.NOTEQUAL};function rt(E,S){if(S.type===ni&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===_n||S.magFilter===Bl||S.magFilter===to||S.magFilter===ki||S.minFilter===_n||S.minFilter===Bl||S.minFilter===to||S.minFilter===ki)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,He[S.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,He[S.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,He[S.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,mt[S.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,mt[S.minFilter]),S.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,We[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===an||S.minFilter!==to&&S.minFilter!==ki||S.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function je(E,S){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",N),L(S));let ie=S.source,X=p.get(ie);X===void 0&&(X={},p.set(ie,X));let me=oe(S);if(me!==E.__cacheKey){X[me]===void 0&&(X[me]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,U=!0),X[me].usedTimes++;let fe=X[E.__cacheKey];fe!==void 0&&(X[E.__cacheKey].usedTimes--,fe.usedTimes===0&&$(S)),E.__cacheKey=me,E.__webglTexture=X[me].texture}return U}function de(E,S,U){return Math.floor(Math.floor(E/U)/S)}function ye(E,S,U,ie){let me=E.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,U,ie,S.data);else{me.sort((I,se)=>I.start-se.start);let fe=0;for(let I=1;I<me.length;I++){let se=me[fe],ae=me[I],be=se.start+se.count,Me=de(ae.start,S.width,4),Te=de(se.start,S.width,4);ae.start<=be+1&&Me===Te&&de(ae.start+ae.count-1,S.width,4)===Me?se.count=Math.max(se.count,ae.start+ae.count-se.start):(++fe,me[fe]=ae)}me.length=fe+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),Se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let I=0,se=me.length;I<se;I++){let ae=me[I],be=Math.floor(ae.start/4),Me=Math.ceil(ae.count/4),Te=be%S.width,Ge=Math.floor(be/S.width),it=Me,Ee=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(n.TEXTURE_2D,0,Te,Ge,it,Ee,U,ie,S.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function R(E,S,U){let ie=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=n.TEXTURE_3D);let X=je(E,S),me=S.source;t.bindTexture(ie,E.__webglTexture,n.TEXTURE0+U);let fe=i.get(me);if(me.version!==fe.__version||X===!0){if(t.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Ee=_t.getPrimaries(_t.workingColorSpace),Je=S.colorSpace===Vi?null:_t.getPrimaries(S.colorSpace),at=S.colorSpace===Vi||Ee===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let ne=b(S.image,!1,a.maxTextureSize);ne=le(S,ne);let Se=s.convert(S.format,S.colorSpace),I=s.convert(S.type),se=M(S.internalFormat,Se,I,S.normalized,S.colorSpace,S.isVideoTexture);rt(ie,S);let ae,be=S.mipmaps,Me=S.isVideoTexture!==!0,Te=fe.__version===void 0||X===!0,Ge=me.dataReady,it=w(S,ne);if(S.isDepthTexture)se=x(S.format===Hi,S.type),Te&&(Me?t.texStorage2D(n.TEXTURE_2D,1,se,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,se,ne.width,ne.height,0,Se,I,null));else if(S.isDataTexture)if(be.length>0){Me&&Te&&t.texStorage2D(n.TEXTURE_2D,it,se,be[0].width,be[0].height);for(let Ee=0,Je=be.length;Ee<Je;Ee++)ae=be[Ee],Me?Ge&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,ae.width,ae.height,Se,I,ae.data):t.texImage2D(n.TEXTURE_2D,Ee,se,ae.width,ae.height,0,Se,I,ae.data);S.generateMipmaps=!1}else Me?(Te&&t.texStorage2D(n.TEXTURE_2D,it,se,ne.width,ne.height),Ge&&ye(S,ne,Se,I)):t.texImage2D(n.TEXTURE_2D,0,se,ne.width,ne.height,0,Se,I,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Me&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,se,be[0].width,be[0].height,ne.depth);for(let Ee=0,Je=be.length;Ee<Je;Ee++)if(ae=be[Ee],S.format!==ai)if(Se!==null)if(Me){if(Ge)if(S.layerUpdates.size>0){let at=dh(ae.width,ae.height,S.format,S.type);for(let Re of S.layerUpdates){let bt=ae.data.subarray(Re*at/ae.data.BYTES_PER_ELEMENT,(Re+1)*at/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,Re,ae.width,ae.height,1,Se,bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,ae.width,ae.height,ne.depth,Se,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ee,se,ae.width,ae.height,ne.depth,0,ae.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,ae.width,ae.height,ne.depth,Se,I,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ee,se,ae.width,ae.height,ne.depth,0,Se,I,ae.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Me&&Te&&t.texStorage2D(n.TEXTURE_2D,it,se,be[0].width,be[0].height);for(let Ee=0,Je=be.length;Ee<Je;Ee++)ae=be[Ee],S.format!==ai?Se!==null?Me?Ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ee,0,0,ae.width,ae.height,Se,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Ee,se,ae.width,ae.height,0,ae.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Ge&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,ae.width,ae.height,Se,I,ae.data):t.texImage2D(n.TEXTURE_2D,Ee,se,ae.width,ae.height,0,Se,I,ae.data)}else if(S.isDataArrayTexture)if(Me){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,se,ne.width,ne.height,ne.depth),Ge)if(S.layerUpdates.size>0){let Ee=dh(ne.width,ne.height,S.format,S.type);for(let Je of S.layerUpdates){let at=ne.data.subarray(Je*Ee/ne.data.BYTES_PER_ELEMENT,(Je+1)*Ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,ne.width,ne.height,1,Se,I,at)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Se,I,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,ne.width,ne.height,ne.depth,0,Se,I,ne.data);else if(S.isData3DTexture)Me?(Te&&t.texStorage3D(n.TEXTURE_3D,it,se,ne.width,ne.height,ne.depth),Ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Se,I,ne.data)):t.texImage3D(n.TEXTURE_3D,0,se,ne.width,ne.height,ne.depth,0,Se,I,ne.data);else if(S.isFramebufferTexture){if(Te)if(Me)t.texStorage2D(n.TEXTURE_2D,it,se,ne.width,ne.height);else{let Ee=ne.width,Je=ne.height;for(let at=0;at<it;at++)t.texImage2D(n.TEXTURE_2D,at,se,Ee,Je,0,Se,I,null),Ee>>=1,Je>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let Ee=n.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),ne.parentNode!==Ee){Ee.appendChild(ne),f.add(S),Ee.onpaint=Je=>{let at=Je.changedElements;for(let Re of f)at.includes(Re.image)&&(Re.needsUpdate=!0)},Ee.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{let at=n.RGBA,Re=n.RGBA,bt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,at,Re,bt,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(Me&&Te){let Ee=Fe(be[0]);t.texStorage2D(n.TEXTURE_2D,it,se,Ee.width,Ee.height)}for(let Ee=0,Je=be.length;Ee<Je;Ee++)ae=be[Ee],Me?Ge&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,Se,I,ae):t.texImage2D(n.TEXTURE_2D,Ee,se,Se,I,ae);S.generateMipmaps=!1}else if(Me){if(Te){let Ee=Fe(ne);t.texStorage2D(n.TEXTURE_2D,it,se,Ee.width,Ee.height)}Ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,I,ne)}else t.texImage2D(n.TEXTURE_2D,0,se,Se,I,ne);y(S)&&S.mipmapsAutoUpdate===!0&&v(ie),fe.__version=me.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function G(E,S,U){if(S.image.length!==6)return;let ie=je(E,S),X=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+U);let me=i.get(X);if(X.version!==me.__version||ie===!0){t.activeTexture(n.TEXTURE0+U);let fe=_t.getPrimaries(_t.workingColorSpace),K=S.colorSpace===Vi?null:_t.getPrimaries(S.colorSpace),ne=S.colorSpace===Vi||fe===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Se=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,se=[];for(let Re=0;Re<6;Re++)!Se&&!I?se[Re]=b(S.image[Re],!0,a.maxCubemapSize):se[Re]=I?S.image[Re].image:S.image[Re],se[Re]=le(S,se[Re]);let ae=se[0],be=s.convert(S.format,S.colorSpace),Me=s.convert(S.type),Te=M(S.internalFormat,be,Me,S.normalized,S.colorSpace),Ge=S.isVideoTexture!==!0,it=me.__version===void 0||ie===!0,Ee=X.dataReady,Je=w(S,ae);rt(n.TEXTURE_CUBE_MAP,S);let at;if(S.isDepthTexture){if(Te=x(S.format===Hi,S.type),it)if(Ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,ae.width,ae.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,ae.width,ae.height,0,be,Me,null)}else if(Se){Ge&&it&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,Te,ae.width,ae.height);for(let Re=0;Re<6;Re++){at=se[Re].mipmaps;for(let bt=0;bt<at.length;bt++){let wt=at[bt];S.format!==ai?be!==null?Ge?Ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt,0,0,wt.width,wt.height,be,wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt,Te,wt.width,wt.height,0,wt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt,0,0,wt.width,wt.height,be,Me,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt,Te,wt.width,wt.height,0,be,Me,wt.data)}}}else{if(at=S.mipmaps,Ge&&it){at.length>0&&Je++;let Re=Fe(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,Te,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(I){Ge?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,se[Re].width,se[Re].height,be,Me,se[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,se[Re].width,se[Re].height,0,be,Me,se[Re].data);for(let bt=0;bt<at.length;bt++){let $n=at[bt].image[Re].image;Ge?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt+1,0,0,$n.width,$n.height,be,Me,$n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt+1,Te,$n.width,$n.height,0,be,Me,$n.data)}}else{Ge?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,be,Me,se[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,be,Me,se[Re]);for(let bt=0;bt<at.length;bt++){let wt=at[bt];Ge?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt+1,0,0,be,Me,wt.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt+1,Te,be,Me,wt.image[Re])}}}y(S)&&S.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),me.__version=X.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function O(E,S,U,ie,X,me){let fe=s.convert(U.format,U.colorSpace),K=s.convert(U.type),ne=M(U.internalFormat,fe,K,U.normalized,U.colorSpace),Se=i.get(S),I=i.get(U);if(I.__renderTarget=S,!Se.__hasExternalTextures){let se=Math.max(1,S.width>>me),ae=Math.max(1,S.height>>me);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?t.texImage3D(X,me,ne,se,ae,S.depth,0,fe,K,null):t.texImage2D(X,me,ne,se,ae,0,fe,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),q(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,X,I.__webglTexture,0,F(S)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,X,I.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(E,S,U){if(n.bindRenderbuffer(n.RENDERBUFFER,E),S.depthBuffer){let ie=S.depthTexture,X=ie&&ie.isDepthTexture?ie.type:null,me=x(S.stencilBuffer,X),fe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;q(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,F(S),me,S.width,S.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,F(S),me,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,me,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,E)}else{let ie=S.textures;for(let X=0;X<ie.length;X++){let me=ie[X],fe=s.convert(me.format,me.colorSpace),K=s.convert(me.type),ne=M(me.internalFormat,fe,K,me.normalized,me.colorSpace);q(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,F(S),ne,S.width,S.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,F(S),ne,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ne,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(E,S,U){let ie=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=i.get(S.depthTexture);X.__renderTarget=S;let me=ie?S.depthTexture.image[0]:S.depthTexture.image;(!X.__webglTexture||me.width!==S.width||me.height!==S.height)&&(me.width=S.width,me.height=S.height,S.depthTexture.needsUpdate=!0),ie?Ae(S.depthTexture,0):Le(S.depthTexture,0);let fe=X.__webglTexture,K=F(S),ne=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,Se=S.depthTexture.format===Hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Oi)q(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,ne,fe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,Se,ne,fe,0);else if(S.depthTexture.format===Hi)q(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,ne,fe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,Se,ne,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(E){let S=i.get(E),U=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let ie=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let X=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",X)};ie.addEventListener("dispose",X),S.__depthDisposeCallback=X}S.__boundDepthTexture=ie}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(U)for(let ie=0;ie<6;ie++)ve(S.__webglFramebuffer[ie],E,ie);else E.texture.mipmaps.length>0?ve(S.__webglFramebuffer[0],E,0):ve(S.__webglFramebuffer,E,0);else if(U){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=n.createRenderbuffer(),he(S.__webglDepthbuffer[ie],E,!1);else{let X=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=S.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,me)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),he(S.__webglDepthbuffer,E,!1);else{let X=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(E,S,U){let ie=i.get(E);S!==void 0&&O(ie.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&De(E)}function nt(E){let S=E.texture,U=i.get(E),ie=i.get(S);E.addEventListener("dispose",k),L(E);let X=E.textures,me=E.isWebGLCubeRenderTarget===!0,fe=X.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=S.version,r.memory.textures++),me){U.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){U.__webglFramebuffer[K]=[];for(let ne=0;ne<S.mipmaps.length;ne++)U.__webglFramebuffer[K][ne]=n.createFramebuffer()}else U.__webglFramebuffer[K]=n.createFramebuffer()}else{if(S.mipmaps.length>0){U.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)U.__webglFramebuffer[K]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(fe)for(let K=0,ne=X.length;K<ne;K++){let Se=i.get(X[K]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),r.memory.textures++)}if(E.samples>0&&q(E)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let K=0;K<X.length;K++){let ne=X[K];U.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[K]);let Se=s.convert(ne.format,ne.colorSpace),I=s.convert(ne.type),se=M(ne.internalFormat,Se,I,ne.normalized,ne.colorSpace,E.isXRRenderTarget===!0),ae=F(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,se,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,U.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),he(U.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),rt(n.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)O(U.__webglFramebuffer[K][ne],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne);else O(U.__webglFramebuffer[K],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);y(S)?v(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let K=0,ne=X.length;K<ne;K++){let Se=X[K],I=i.get(Se),se=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(se=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,I.__webglTexture),rt(se,Se),O(U.__webglFramebuffer,E,Se,n.COLOR_ATTACHMENT0+K,se,0),y(Se)&&v(se)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),rt(K,S),S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)O(U.__webglFramebuffer[ne],E,S,n.COLOR_ATTACHMENT0,K,ne);else O(U.__webglFramebuffer,E,S,n.COLOR_ATTACHMENT0,K,0);y(S)?v(K):S.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&De(E)}function H(E){let S=E.textures;for(let U=0,ie=S.length;U<ie;U++){let X=S[U];if(y(X)&&X.mipmapsAutoUpdate===!0){let me=_(E),fe=i.get(X).__webglTexture;t.bindTexture(me,fe),v(me),t.unbindTexture()}}}let Lt=[];function ut(E){if(E.samples>0){if(q(E)===!1){let S=E.textures,U=E.width,ie=E.height,X=n.COLOR_BUFFER_BIT,me=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(E),K=S.length>1;if(K)for(let Se=0;Se<S.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Se=0;Se<S.length;Se++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Se]);let I=i.get(S[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,U,ie,0,0,U,ie,X,n.NEAREST),l===!0&&(Lt.length=0,Lt.push(n.COLOR_ATTACHMENT0+Se),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Lt.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let Se=0;Se<S.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Se]);let I=i.get(S[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function F(E){return Math.min(a.maxSamples,E.samples)}function q(E){let S=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ce(E){let S=r.render.frame;u.get(E)!==S&&(u.set(E,S),E.update())}function le(E,S){let U=E.colorSpace,ie=E.format,X=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==Sr&&U!==Vi&&(_t.getTransfer(U)===At?(ie!==ai||X!==Rn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",U)),S}function Fe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=pe,this.getTextureUnits=ue,this.setTextureUnits=Ce,this.setTexture2D=Le,this.setTexture2DArray=ke,this.setTexture3D=Ve,this.setTextureCube=Ae,this.rebindTextures=Oe,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=O,this.useMultisampledRTT=q,this.dispose=V}function N1(n,e){function t(i,a=Vi){let s,r=_t.getTransfer(a);if(i===Rn)return n.UNSIGNED_BYTE;if(i===kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ku)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$u)return n.BYTE;if(i===Xu)return n.SHORT;if(i===Vs)return n.UNSIGNED_SHORT;if(i===zl)return n.INT;if(i===ti)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===ii)return n.HALF_FLOAT;if(i===Yu)return n.ALPHA;if(i===Ju)return n.RGB;if(i===ai)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===Hi)return n.DEPTH_STENCIL;if(i===Zu)return n.RED;if(i===Vl)return n.RED_INTEGER;if(i===pa)return n.RG;if(i===Gl)return n.RG_INTEGER;if(i===Wl)return n.RGBA_INTEGER;if(i===no||i===io||i===ao||i===so)if(r===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===no)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===no)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ao)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===so)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ql||i===$l||i===Xl||i===ql)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ql)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ql)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kl||i===Yl||i===Jl||i===Zl||i===jl||i===ro||i===ec)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Kl||i===Yl)return r===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Jl)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zl)return s.COMPRESSED_R11_EAC;if(i===jl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ro)return s.COMPRESSED_RG11_EAC;if(i===ec)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tc||i===nc||i===ic||i===ac||i===sc||i===rc||i===oc||i===lc||i===cc||i===uc||i===hc||i===dc||i===fc||i===pc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===tc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ac)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mc||i===gc||i===xc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===mc)return r===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===_c||i===oo||i===bc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===vc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ka?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var D1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mi({vertexShader:D1,fragmentShader:O1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends ei{constructor(e,t){super();let i=this,a=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,g=null,T=typeof XRWebGLBinding<"u",m=new yh,d={},b=t.getContextAttributes(),y=null,v=null,_=[],M=[],x=new we,w=null,L=null,C=new on;C.viewport=new Bt;let N=new on;N.viewport=new Bt;let k=[C,N],Q=new Ol,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Le=_[oe];return Le===void 0&&(Le=new Rs,_[oe]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(oe){let Le=_[oe];return Le===void 0&&(Le=new Rs,_[oe]=Le),Le.getGripSpace()},this.getHand=function(oe){let Le=_[oe];return Le===void 0&&(Le=new Rs,_[oe]=Le),Le.getHandSpace()};function J(oe){let Le=M.indexOf(oe.inputSource);if(Le===-1)return;let ke=_[Le];ke!==void 0&&(ke.update(oe.inputSource,oe.frame,c||r),ke.dispatchEvent({type:oe.type,data:oe.inputSource}))}function $(){a.removeEventListener("select",J),a.removeEventListener("selectstart",J),a.removeEventListener("selectend",J),a.removeEventListener("squeeze",J),a.removeEventListener("squeezestart",J),a.removeEventListener("squeezeend",J),a.removeEventListener("end",$),a.removeEventListener("inputsourceschange",ge);for(let oe=0;oe<_.length;oe++){let Le=M[oe];Le!==null&&(M[oe]=null,_[oe].disconnect(Le))}P=null,V=null,m.reset();for(let oe in d)delete d[oe];if(e.setRenderTarget(y),p=null,h=null,f=null,a=null,v=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),L!==null){let oe=L.camera;oe.fov=L.fov,oe.zoom=L.zoom,oe.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){s=oe,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&T&&(f=new XRWebGLBinding(a,t)),f},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(oe){if(a=oe,a!==null){if(y=e.getRenderTarget(),a.addEventListener("select",J),a.addEventListener("selectstart",J),a.addEventListener("selectend",J),a.addEventListener("squeeze",J),a.addEventListener("squeezestart",J),a.addEventListener("squeezeend",J),a.addEventListener("end",$),a.addEventListener("inputsourceschange",ge),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Ve=null,Ae=null;b.depth&&(Ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=b.stencil?Hi:Oi,Ve=b.stencil?ka:ti);let He={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(He),a.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new kn(h.textureWidth,h.textureHeight,{format:ai,type:Rn,depthTexture:new Bi(h.textureWidth,h.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ke={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,ke),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new kn(p.framebufferWidth,p.framebufferHeight,{format:ai,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),Ne.setContext(a),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ge(oe){for(let Le=0;Le<oe.removed.length;Le++){let ke=oe.removed[Le],Ve=M.indexOf(ke);Ve>=0&&(M[Ve]=null,_[Ve].disconnect(ke))}for(let Le=0;Le<oe.added.length;Le++){let ke=oe.added[Le],Ve=M.indexOf(ke);if(Ve===-1){for(let He=0;He<_.length;He++)if(He>=M.length){M.push(ke),Ve=He;break}else if(M[He]===null){M[He]=ke,Ve=He;break}if(Ve===-1)break}let Ae=_[Ve];Ae&&Ae.connect(ke)}}function j(oe,Le){Le===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Le.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(a===null)return;let Le=oe.near,ke=oe.far;m.texture!==null&&(m.depthNear>0&&(Le=m.depthNear),m.depthFar>0&&(ke=m.depthFar)),Q.near=N.near=C.near=Le,Q.far=N.far=C.far=ke,(P!==Q.near||V!==Q.far)&&(a.updateRenderState({depthNear:Q.near,depthFar:Q.far}),P=Q.near,V=Q.far),Q.layers.mask=oe.layers.mask|6,C.layers.mask=Q.layers.mask&-5,N.layers.mask=Q.layers.mask&-3;let Ve=oe.parent,Ae=Q.cameras;j(Q,Ve);for(let He=0;He<Ae.length;He++)j(Ae[He],Ve);Q.projectionMatrix.copy(C.projectionMatrix),Q.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&oe.isPerspectiveCamera&&(L={camera:oe,fov:oe.fov,zoom:oe.zoom}),pe(oe,Q,Ve)};function pe(oe,Le,ke){ke===null?oe.matrix.copy(Le.matrixWorld):(oe.matrix.copy(ke.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Le.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Le.projectionMatrix),oe.projectionMatrixInverse.copy(Le.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Ts*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(oe){l=oe,h!==null&&(h.fixedFoveation=oe),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Q)},this.getCameraTexture=function(oe){return d[oe]};let ue=null;function Ce(oe,Le){if(u=Le.getViewerPose(c||r),g=Le,u!==null){let ke=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ve=!1;ke.length!==Q.cameras.length&&(Q.cameras.length=0,Ve=!0);for(let We=0;We<ke.length;We++){let rt=ke[We],je=null;if(p!==null)je=p.getViewport(rt);else{let ye=f.getViewSubImage(h,rt);je=ye.viewport,We===0&&(e.setRenderTargetTextures(v,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(v))}let de=k[We];de===void 0&&(de=new on,de.layers.enable(We),de.viewport=new Bt,k[We]=de),de.matrix.fromArray(rt.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(rt.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(je.x,je.y,je.width,je.height),We===0&&(Q.matrix.copy(de.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Ve===!0&&Q.cameras.push(de)}let Ae=a.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&T){f=i.getBinding();let We=f.getDepthInformation(ke[0]);We&&We.isValid&&We.texture&&m.init(We,a.renderState)}if(Ae&&Ae.includes("camera-access")&&T){e.state.unbindTexture(),f=i.getBinding();for(let We=0;We<ke.length;We++){let rt=ke[We].camera;if(rt){let je=d[rt];je||(je=new Dr,d[rt]=je);let de=f.getCameraImage(rt);je.sourceTexture=de}}}}for(let ke=0;ke<_.length;ke++){let Ve=M[ke],Ae=_[ke];Ve!==null&&Ae!==void 0&&Ae.update(Ve,Le,c||r)}ue&&ue(oe,Le),Le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Le}),g=null}let Ne=new rp;Ne.setAnimationLoop(Ce),this.setAnimationLoop=function(oe){ue=oe},this.dispose=function(){}}},U1=new It,gp=new ct;gp.set(-1,0,0,0,1,0,0,0,1);function F1(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,ch(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function a(m,d,b,y,v){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(m,d):d.isMeshLambertMaterial?(s(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),T(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,b,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===yn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===yn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=e.get(d),y=b.envMap,v=b.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gp),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===yn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function T(m,d){let b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function B1(n,e,t,i){let a={},s={};function r(b,y){let v=y.program;i.uniformBlockBinding(b,v,a[b.id])}function o(b,y){let v=a[b.id];v===void 0&&(g(b),v=l(b),a[b.id]=v,b.addEventListener("dispose",m));let _=y.program;i.updateUBOMapping(b,_);let M=e.render.frame;s[b.id]!==M&&(c(b),s[b.id]=M)}function l(b){let y=n.createBuffer(),v=b.__size,_=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,v,_),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(b){let y=a[b.id],v=b.uniforms,_=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,x=v.length;M<x;M++){let w=v[M];if(Array.isArray(w))for(let L=0,C=w.length;L<C;L++)u(w[L],M,L,_);else u(w,M,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,y,v,_){if(h(b,y,v,_)===!0){let M=b.__offset,x=b.value;if(Array.isArray(x)){let w=0;for(let L=0;L<x.length;L++){let C=x[L],N=T(C,!0);f(C,b.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,b.__data)}}function f(b,y,v){typeof b=="number"||typeof b=="boolean"?y[v]=b:b.isMatrix3?(y[v]=b.elements[0],y[v+1]=b.elements[1],y[v+2]=b.elements[2],y[v+3]=0,y[v+4]=b.elements[3],y[v+5]=b.elements[4],y[v+6]=b.elements[5],y[v+7]=0,y[v+8]=b.elements[6],y[v+9]=b.elements[7],y[v+10]=b.elements[8],y[v+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-v),v):b.toArray(y,v)}function h(b,y,v,_){let M=b.value,x=y+"_"+v;if(Array.isArray(M)){_[x]===void 0&&(_[x]=[]);let w=_[x],L=!1;for(let C=0;C<M.length;C++)p(M[C],w,C)===!0&&(L=!0);return L}return p(M,_,x)}function p(b,y,v){if(y[v]===void 0)return typeof b=="number"||typeof b=="boolean"?y[v]=b:ArrayBuffer.isView(b)?y[v]=b.slice():y[v]=b.clone(),!0;{let _=y[v];if(typeof b=="number"||typeof b=="boolean"){if(_!==b)return y[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(_.equals(b)===!1)return _.copy(b),!0}}return!1}function g(b){let y=b.uniforms,v=0,_=16;for(let x=0,w=y.length;x<w;x++){let L=Array.isArray(y[x])?y[x]:[y[x]];for(let C=0,N=L.length;C<N;C++){let k=L[C],Q=Array.isArray(k.value)?k.value:[k.value],P=Array.isArray(y[x])||Array.isArray(k.value),V=v;for(let $=0,ge=Q.length;$<ge;$++){let j=Q[$],pe=T(j,P),ue=v%_,Ce=ue%pe.boundary,Ne=ue+Ce;v+=Ce,Ne!==0&&_-Ne<pe.storage&&(v+=_-Ne),$===0&&(V=v),v+=pe.storage}let J=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new J((v-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}let M=v%_;return M>0&&(v+=_-M),b.__size=v,b.__cache={},this}function T(b,y){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):et("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let y=b.target;y.removeEventListener("dispose",m),n.deleteBuffer(a[y.id]),delete a[y.id],delete s[y.id]}function d(){for(let b in a)n.deleteBuffer(a[b]);a={},s={}}return{bind:r,update:o,dispose:d}}var z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function k1(){return vi===null&&(vi=new ml(z1,16,16,pa,ii),vi.name="DFG_LUT",vi.minFilter=_n,vi.magFilter=_n,vi.wrapS=di,vi.wrapT=di,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Tc=class{constructor(e={}){let{canvas:t=Tf(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Rn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;let T=p,m=new Set([Wl,Gl,Vl]),d=new Set([Rn,ti,Vs,ka,kl,Hl]),b=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},_=null,M=null,x=[],w=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,k=null,Q=null,P=null,V=null;this._outputColorSpace=nn;let J=0,$=0,ge=null,j=-1,pe=null,ue=new Bt,Ce=new Bt,Ne=null,oe=new ht(0),Le=0,ke=t.width,Ve=t.height,Ae=1,He=null,mt=null,We=new Bt(0,0,ke,Ve),rt=new Bt(0,0,ke,Ve),je=!1,de=new sa,ye=new gl,R=!1,G=!1,O=new It,he=new B,ve=new Bt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function nt(){return ge===null?Ae:1}let H=i;function Lt(A,z){return t.getContext(A,z)}let ut,F,q,ce,le,Fe,E,S,U,ie,X,me,fe,K,ne,Se,I,se,ae,be,Me,Te,Ge;try{let A={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Re,!1),H===null){let z="webgl2";if(H=Lt(z,A),H===null)throw Lt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(A){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),tt("WebGLRenderer: "+A.message),A}function it(){ut=new Jv(H),ut.init(),Me=new N1(H,ut),F=new kv(H,ut,e,Me),q=new P1(H,ut),F.reversedDepthBuffer&&h&&q.buffers.depth.setReversed(!0),Q=H.createFramebuffer(),P=H.createFramebuffer(),V=H.createFramebuffer(),ce=new e_(H),le=new x1,Fe=new I1(H,ut,q,le,F,Me,ce),E=new Yv(C),S=new ng(H),Te=new Bv(H,S),U=new Zv(H,S,ce,Te),ie=new n_(H,U,S,Te,ce),se=new t_(H,F,Fe),ne=new Hv(le),X=new g1(C,E,ut,F,Te,ne),me=new F1(C,le),fe=new _1,K=new E1(ut),I=new Fv(C,E,q,ie,g,l),Se=new L1(C,ie,F),Ge=new B1(H,ce,F,q),ae=new zv(H,ut,ce),be=new jv(H,ut,ce),ce.programs=X.programs,C.capabilities=F,C.extensions=ut,C.properties=le,C.renderLists=fe,C.shadowMap=Se,C.state=q,C.info=ce}T!==Rn&&(L=new a_(T,t.width,t.height,o,a,s));let Ee=new Sh(C,H);this.xr=Ee,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(A){A!==void 0&&(Ae=A,this.setSize(ke,Ve,!1))},this.getSize=function(A){return A.set(ke,Ve)},this.setSize=function(A,z,re=!0){if(Ee.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=A,Ve=z,t.width=Math.floor(A*Ae),t.height=Math.floor(z*Ae),re===!0&&(t.style.width=A+"px",t.style.height=z+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(ke*Ae,Ve*Ae).floor()},this.setDrawingBufferSize=function(A,z,re){ke=A,Ve=z,Ae=re,t.width=Math.floor(A*re),t.height=Math.floor(z*re),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(T===Rn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ue)},this.getViewport=function(A){return A.copy(We)},this.setViewport=function(A,z,re,Z){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,z,re,Z),q.viewport(ue.copy(We).multiplyScalar(nt()).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,z,re,Z){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,z,re,Z),q.scissor(Ce.copy(rt).multiplyScalar(nt()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(A){q.setScissorTest(je=A)},this.setOpaqueSort=function(A){He=A},this.setTransparentSort=function(A){mt=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,re=!0){let Z=0;if(A){let ee=!1;if(ge!==null){let Ie=ge.texture.format;ee=m.has(Ie)}if(ee){let Ie=ge.texture.type,Qe=d.has(Ie),Pe=I.getClearColor(),Be=I.getClearAlpha(),$e=Pe.r,ot=Pe.g,gt=Pe.b;Qe?(b[0]=$e,b[1]=ot,b[2]=gt,b[3]=Be,H.clearBufferuiv(H.COLOR,0,b)):(y[0]=$e,y[1]=ot,y[2]=gt,y[3]=Be,H.clearBufferiv(H.COLOR,0,y))}else Z|=H.COLOR_BUFFER_BIT}z&&(Z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),I.dispose(),fe.dispose(),K.dispose(),Fe.dispose(),le.dispose(),E.dispose(),ie.dispose(),U.dispose(),Te.dispose(),Ge.dispose(),X.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",yo),Ee.removeEventListener("sessionend",Ja),wi.stop()};function Je(A){A.preventDefault(),Er("WebGLRenderer: Context Lost."),N=!0}function at(){Er("WebGLRenderer: Context Restored."),N=!1;let A=ce.autoReset,z=Se.enabled,re=Se.autoUpdate,Z=Se.needsUpdate,ee=Se.type;it(),ce.autoReset=A,Se.enabled=z,Se.autoUpdate=re,Se.needsUpdate=Z,Se.type=ee}function Re(A){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function bt(A){let z=A.target;z.removeEventListener("dispose",bt),wt(z)}function wt(A){$n(A),le.remove(A)}function $n(A){let z=le.get(A).programs;z!==void 0&&(z.forEach(function(re){X.releaseProgram(re)}),A.isShaderMaterial&&X.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,re,Z,ee,Ie){z===null&&(z=De);let Qe=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Pe=So(A,z,re,Z,ee);q.setMaterial(Z,Qe);let Be=re.index,$e=1;if(Z.wireframe===!0){if(Be=U.getWireframeAttribute(re),Be===void 0)return;$e=2}let ot=re.drawRange,gt=re.attributes.position,Xe=ot.start*$e,st=(ot.start+ot.count)*$e;Ie!==null&&(Xe=Math.max(Xe,Ie.start*$e),st=Math.min(st,(Ie.start+Ie.count)*$e)),Be!==null?(Xe=Math.max(Xe,0),st=Math.min(st,Be.count)):gt!=null&&(Xe=Math.max(Xe,0),st=Math.min(st,gt.count));let kt=st-Xe;if(kt<0||kt===1/0)return;Te.setup(ee,Z,Pe,re,Be);let Ct,Rt=ae;if(Be!==null&&(Ct=S.get(Be),Rt=be,Rt.setIndex(Ct)),ee.isMesh)Z.wireframe===!0?(q.setLineWidth(Z.wireframeLinewidth*nt()),Rt.setMode(H.LINES)):Rt.setMode(H.TRIANGLES);else if(ee.isLine){let Zt=Z.linewidth;Zt===void 0&&(Zt=1),q.setLineWidth(Zt*nt()),ee.isLineSegments?Rt.setMode(H.LINES):ee.isLineLoop?Rt.setMode(H.LINE_LOOP):Rt.setMode(H.LINE_STRIP)}else ee.isPoints?Rt.setMode(H.POINTS):ee.isSprite&&Rt.setMode(H.TRIANGLES);if(ee.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Zt=ee._multiDrawStarts,qe=ee._multiDrawCounts,jt=ee._multiDrawCount,St=Be?S.get(Be).bytesPerElement:1,Dn=le.get(Z).currentProgram.getUniforms();for(let Gt=0;Gt<jt;Gt++)Dn.setValue(H,"_gl_DrawID",Gt),Rt.render(Zt[Gt]/St,qe[Gt])}else if(ee.isInstancedMesh)Rt.renderInstances(Xe,kt,ee.count);else if(re.isInstancedBufferGeometry){let Zt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,qe=Math.min(re.instanceCount,Zt);Rt.renderInstances(Xe,kt,qe)}else Rt.render(Xe,kt)};function wn(A,z,re,Z){k!==null&&A.isNodeMaterial&&k.setObject(Z,A),R===!0&&ne.setState(A,re,!1),A.transparent===!0&&A.side===gi&&A.forceSinglePass===!1?(A.side=yn,A.needsUpdate=!0,Sa(A,z,Z),A.side=fa,A.needsUpdate=!0,Sa(A,z,Z),A.side=gi):Sa(A,z,Z)}this.compile=function(A,z,re=null){re===null&&(re=A),k!==null&&k.renderStart(A,z,re),M=K.get(re),M.init(z),w.push(M),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(z.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),A!==re&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(z.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),G=this.localClippingEnabled,R=ne.init(this.clippingPlanes,G),R===!0&&ne.setGlobalState(this.clippingPlanes,z),k!==null&&Se.render(M.state.shadowsArray,re,z);let Z=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ie=ee.material;if(Ie)if(Array.isArray(Ie))for(let Qe=0;Qe<Ie.length;Qe++){let Pe=Ie[Qe];wn(Pe,re,z,ee),Z.add(Pe)}else wn(Ie,re,z,ee),Z.add(Ie)}),M=w.pop(),k!==null&&k.renderEnd(),Z},this.compileAsync=function(A,z,re=null){let Z=this.compile(A,z,re);return new Promise(ee=>{function Ie(){if(Z.forEach(function(Qe){let Be=le.get(Qe).currentProgram;(Be===void 0||Be.isReady())&&Z.delete(Qe)}),Z.size===0){ee(A);return}setTimeout(Ie,10)}ut.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let ya=null;function Ya(A){ya&&ya(A)}function yo(){wi.stop()}function Ja(){wi.start()}let wi=new rp;wi.setAnimationLoop(Ya),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(A){ya=A,Ee.setAnimationLoop(A),A===null?wi.stop():wi.start()},Ee.addEventListener("sessionstart",yo),Ee.addEventListener("sessionend",Ja),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(A,z);let re=Ee.enabled===!0&&Ee.isPresenting===!0,Z=L!==null&&(ge===null||re)&&L.begin(C,ge);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(z),z=Ee.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,z,ge),M=K.get(A,w.length),M.init(z),M.state.textureUnits=Fe.getTextureUnits(),w.push(M),O.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ye.setFromArrayCamera(z):de.setFromProjectionMatrix(O,Qn,z.reversedDepth),G=this.localClippingEnabled,R=ne.init(this.clippingPlanes,G),_=fe.get(A,x.length),_.init(),x.push(_),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let Qe=C.xr.getDepthSensingMesh();Qe!==null&&Zs(Qe,z,-1/0,C.sortObjects)}Zs(A,z,0,C.sortObjects),_.finish(),k!==null&&k.updateLights(M.state.lightsArray),C.sortObjects===!0&&_.sort(He,mt),Oe=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Oe&&I.addToRenderList(_,A),this.info.autoReset===!0&&this.info.reset(),R===!0&&ne.beginShadows();let ee=M.state.shadowsArray;if(Se.render(ee,A,z),R===!0&&ne.endShadows(),(Z&&L.hasRenderPass())===!1){let Qe=_.opaque,Pe=_.transmissive;if(M.setupLights(),z.isArrayCamera){let Be=z.cameras;if(Pe.length>0)for(let $e=0,ot=Be.length;$e<ot;$e++){let gt=Be[$e];fn(Qe,Pe,A,gt)}Oe&&I.render(A);for(let $e=0,ot=Be.length;$e<ot;$e++){let gt=Be[$e];js(_,A,gt,gt.viewport)}}else Pe.length>0&&fn(Qe,Pe,A,z),Oe&&I.render(A),js(_,A,z)}ge!==null&&$===0&&(Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge)),Z&&L.end(C),A.isScene===!0&&A.onAfterRender(C,A,z),Te.resetDefaultState(),j=-1,pe=null,w.pop(),w.length>0?(M=w[w.length-1],Fe.setTextureUnits(M.state.textureUnits),R===!0&&ne.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?_=x[x.length-1]:_=null,k!==null&&k.renderEnd()};function Zs(A,z,re,Z){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Qe=z.isArrayCamera?ye:de;if(!A.frustumCulled||A.intersectsFrustum(Qe)){Z&&ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(O);let Pe=ie.update(A),Be=A.material;Be.visible&&_.push(A,Pe,Be,re,ve.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Qe=z.isArrayCamera?ye:de;if(!A.frustumCulled||A.intersectsFrustum(Qe)){let Pe=ie.update(A),Be=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ve.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ve.copy(Pe.boundingSphere.center)),ve.applyMatrix4(A.matrixWorld).applyMatrix4(O)),Array.isArray(Be)){let $e=Pe.groups;for(let ot=0,gt=$e.length;ot<gt;ot++){let Xe=$e[ot],st=Be[Xe.materialIndex];st&&st.visible&&_.push(A,Pe,st,re,ve.z,Xe,z)}}else Be.visible&&_.push(A,Pe,Be,re,ve.z,null,z)}}}let Ie=A.children;for(let Qe=0,Pe=Ie.length;Qe<Pe;Qe++)Zs(Ie[Qe],z,re,Z)}function js(A,z,re,Z){let{opaque:ee,transmissive:Ie,transparent:Qe}=A;M.setupLightsView(re),R===!0&&ne.setGlobalState(C.clippingPlanes,re),Z&&q.viewport(ue.copy(Z)),ee.length>0&&Nn(ee,z,re),Ie.length>0&&Nn(Ie,z,re),Qe.length>0&&Nn(Qe,z,re),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function fn(A,z,re,Z){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Xe=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new kn(1,1,{generateMipmaps:!0,type:Xe?ii:Rn,minFilter:ki,samples:Math.max(4,F.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Ie=M.state.transmissionRenderTarget[Z.id],Qe=Z.viewport||ue;Ie.setSize(Qe.z*C.transmissionResolutionScale,Qe.w*C.transmissionResolutionScale);let Pe=C.getRenderTarget(),Be=C.getActiveCubeFace(),$e=C.getActiveMipmapLevel();C.setRenderTarget(Ie),C.getClearColor(oe),Le=C.getClearAlpha(),Le<1&&C.setClearColor(16777215,.5),C.clear(),Oe&&I.render(re);let ot=C.toneMapping;C.toneMapping=xi;let gt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),R===!0&&ne.setGlobalState(C.clippingPlanes,Z),Nn(A,re,Z),Fe.updateMultisampleRenderTarget(Ie),Fe.updateRenderTargetMipmap(Ie),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let st=0,kt=z.length;st<kt;st++){let Ct=z[st],{object:Rt,geometry:Zt,material:qe,group:jt}=Ct;if(qe.side===gi&&Rt.layers.test(Z.layers)){let St=qe.side;qe.side=yn,qe.needsUpdate=!0,ci(Rt,re,Z,Zt,qe,jt),qe.side=St,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(Fe.updateMultisampleRenderTarget(Ie),Fe.updateRenderTargetMipmap(Ie))}C.setRenderTarget(Pe,Be,$e),C.setClearColor(oe,Le),gt!==void 0&&(Z.viewport=gt),C.toneMapping=ot}function Nn(A,z,re){let Z=z.isScene===!0?z.overrideMaterial:null;for(let ee=0,Ie=A.length;ee<Ie;ee++){let Qe=A[ee],{object:Pe,geometry:Be,group:$e}=Qe,ot=Qe.material;ot.allowOverride===!0&&Z!==null&&(ot=Z),Pe.layers.test(re.layers)&&ci(Pe,z,re,Be,ot,$e)}}function ci(A,z,re,Z,ee,Ie){k!==null&&ee.isNodeMaterial&&k.setObject(A,ee),A.onBeforeRender(C,z,re,Z,ee,Ie),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(C,z,re,Z,A,Ie),ee.transparent===!0&&ee.side===gi&&ee.forceSinglePass===!1?(ee.side=yn,ee.needsUpdate=!0,C.renderBufferDirect(re,z,Z,ee,A,Ie),ee.side=fa,ee.needsUpdate=!0,C.renderBufferDirect(re,z,Z,ee,A,Ie),ee.side=gi):C.renderBufferDirect(re,z,Z,ee,A,Ie),A.onAfterRender(C,z,re,Z,ee,Ie)}function ui(A){let z=0;for(let re of A)re.texture!==null&&z++;return z}function Sa(A,z,re){z.isScene!==!0&&(z=De);let Z=le.get(A),ee=M.state.lights,Ie=M.state.shadowsArray,Qe=ee.state.version,Pe=X.getParameters(A,ee.state,Ie,z,re,M.state.lightProbeGridArray),Be=X.getProgramCacheKey(Pe),$e=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=E.get(A.envMap||Z.environment,ot),Z.envMapRotation=Z.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",bt),$e=new Map,Z.programs=$e,Z.programVariants=new Map);let gt=$e.get(Be);if(gt!==void 0){if(Z.currentProgram===gt&&Z.lightsStateVersion===Qe)return Za(A,Pe),gt}else Pe.uniforms=X.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,re,Pe),A.onBeforeCompile(Pe,C),gt=X.acquireProgram(Pe,Be),$e.set(Be,gt),Z.uniforms=Pe.uniforms;let Xe=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=ne.uniform),Za(A,Pe),Z.needsLights=ja(A),Z.lightsStateVersion=Qe,Z.needsLights&&(Xe.ambientLightColor.value=ee.state.ambient,Xe.lightProbe.value=ee.state.probe,Xe.sunLights.value=ee.state.sun,Xe.sunLightShadows.value=ee.state.sunShadow,Xe.directionalLights.value=ee.state.directional,Xe.directionalLightShadows.value=ee.state.directionalShadow,Xe.spotLights.value=ee.state.spot,Xe.spotLightShadows.value=ee.state.spotShadow,Xe.rectAreaLights.value=ee.state.rectArea,Xe.ltc_1.value=ee.state.rectAreaLTC1,Xe.ltc_2.value=ee.state.rectAreaLTC2,Xe.pointLights.value=ee.state.point,Xe.pointLightShadows.value=ee.state.pointShadow,Xe.hemisphereLights.value=ee.state.hemi,Xe.sunShadowMatrix.value=ee.state.sunShadowMatrix,Xe.sunShadowCascade.value=ee.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ee.state.spotLightMatrix,Xe.spotLightMap.value=ee.state.spotLightMap,Xe.pointShadowMatrix.value=ee.state.pointShadowMatrix),Z.numLightProbeGrids=ui(M.state.lightProbeGridArray),Z.currentProgram=gt,Z.uniformsList=null,gt}function zc(A,z,re,Z,ee){let Ie=le.get(A),Qe=Ie.currentProgram.id+","+Z+","+ee,Pe=Ie.programVariants.get(Qe);return Pe===void 0?(Pe=Sa(A,z,re),Ie.programVariants.set(Qe,Pe)):(Ie.currentProgram=Pe,Ie.uniformsList=null,Ie.outputColorSpace=Z,Ie.toneMapping=ee),Pe}function Ki(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Gs.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Za(A,z){let re=le.get(A);re.outputColorSpace=z.outputColorSpace,re.batching=z.batching,re.batchingColor=z.batchingColor,re.instancing=z.instancing,re.instancingColor=z.instancingColor,re.instancingMorph=z.instancingMorph,re.skinning=z.skinning,re.morphTargets=z.morphTargets,re.morphNormals=z.morphNormals,re.morphColors=z.morphColors,re.morphTargetsCount=z.morphTargetsCount,re.numClippingPlanes=z.numClippingPlanes,re.numIntersection=z.numClipIntersection,re.vertexAlphas=z.vertexAlphas,re.vertexTangents=z.vertexTangents,re.toneMapping=z.toneMapping}function So(A,z,re,Z,ee){z.isScene!==!0&&(z=De),Fe.resetTextureUnits();let Ie=z.fog,Qe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,Pe=ge===null?C.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:_t.workingColorSpace,Be=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,$e=E.get(Z.envMap||Qe,Be),ot=Z.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,gt=!!re.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!re.morphAttributes.position,st=!!re.morphAttributes.normal,kt=!!re.morphAttributes.color,Ct=xi;Z.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ct=C.toneMapping);let Rt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Zt=Rt!==void 0?Rt.length:0,qe=le.get(Z),jt=M.state.lights;if(R===!0&&(G===!0||A!==pe)){let Pt=A===pe&&Z.id===j;ne.setState(Z,A,Pt)}let St=!1,Dn=!1;Z.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==jt.state.version||ee.isBatchedMesh&&qe.batching===!1||!ee.isBatchedMesh&&qe.batching===!0||ee.isBatchedMesh&&qe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&qe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&qe.instancing===!1||!ee.isInstancedMesh&&qe.instancing===!0||ee.isSkinnedMesh&&qe.skinning===!1||!ee.isSkinnedMesh&&qe.skinning===!0||ee.isInstancedMesh&&qe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&qe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&qe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&qe.instancingMorph===!1&&ee.morphTexture!==null||qe.envMap!==$e||Z.fog===!0&&qe.fog!==Ie||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ne.numPlanes||qe.numIntersection!==ne.numIntersection)||qe.vertexAlphas!==ot||qe.vertexTangents!==gt||qe.morphTargets!==Xe||qe.morphNormals!==st||qe.morphColors!==kt||qe.morphTargetsCount!==Zt||qe.numLightProbeGrids!==ui(M.state.lightProbeGridArray)?St=!0:(qe.outputColorSpace!==Pe||qe.toneMapping!==Ct)&&(Dn=!0):(St=!0,qe.__version=Z.version);let Gt=qe.currentProgram;(St===!0||Dn===!0)&&(Gt=Dn===!0?zc(Z,z,ee,Pe,Ct):Sa(Z,z,ee),k&&Z.isNodeMaterial&&k.onUpdateProgram(Z,Gt,qe));let Ma=!1,Xn=!1,Ei=!1,yt=Gt.getUniforms(),Ht=qe.uniforms;if(q.useProgram(Gt.program)&&(Ma=!0,Xn=!0,Ei=!0),Z.id!==j&&(j=Z.id,Xn=!0),Ma||pe!==A){q.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),yt.setValue(H,"projectionMatrix",A.projectionMatrix),yt.setValue(H,"viewMatrix",A.matrixWorldInverse);let Wt=yt.map.cameraPosition;Wt!==void 0&&Wt.setValue(H,he.setFromMatrixPosition(A.matrixWorld)),F.logarithmicDepthBuffer&&yt.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&yt.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),pe!==A&&(pe=A,Xn=!0,Ei=!0)}if(qe.needsLights&&(jt.state.sunShadowMap.length>0&&yt.setValue(H,"sunShadowMap",jt.state.sunShadowMap,Fe),jt.state.directionalShadowMap.length>0&&yt.setValue(H,"directionalShadowMap",jt.state.directionalShadowMap,Fe),jt.state.spotShadowMap.length>0&&yt.setValue(H,"spotShadowMap",jt.state.spotShadowMap,Fe),jt.state.pointShadowMap.length>0&&yt.setValue(H,"pointShadowMap",jt.state.pointShadowMap,Fe)),ee.isSkinnedMesh){yt.setOptional(H,ee,"bindMatrix"),yt.setOptional(H,ee,"bindMatrixInverse");let Pt=ee.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),yt.setValue(H,"boneTexture",Pt.boneTexture,Fe))}ee.isBatchedMesh&&(yt.setOptional(H,ee,"batchingTexture"),yt.setValue(H,"batchingTexture",ee._matricesTexture,Fe),yt.setOptional(H,ee,"batchingIdTexture"),yt.setValue(H,"batchingIdTexture",ee._indirectTexture,Fe),yt.setOptional(H,ee,"batchingColorTexture"),ee._colorsTexture!==null&&yt.setValue(H,"batchingColorTexture",ee._colorsTexture,Fe));let pn=re.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&se.update(ee,re,Gt),(Xn||qe.receiveShadow!==ee.receiveShadow)&&(qe.receiveShadow=ee.receiveShadow,yt.setValue(H,"receiveShadow",ee.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(Ht.envMapIntensity.value=z.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=k1()),Xn){if(yt.setValue(H,"toneMappingExposure",C.toneMappingExposure),qe.needsLights&&er(Ht,Ei),Ie&&Z.fog===!0&&me.refreshFogUniforms(Ht,Ie),me.refreshMaterialUniforms(Ht,Z,Ae,Ve,M.state.transmissionRenderTarget[A.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Pt=v,Wt=0;for(let D of M.state.lightProbeGridArray)D.texture!==null&&(Pt.textures[Wt]=D.texture,Pt.min[Wt]=D.boundingBox.min,Pt.max[Wt]=D.boundingBox.max,Pt.resolution[Wt]=D.resolution,Wt++);for(let D in Pt)Pt[D].length=Wt;Ht.probesSH.value=Pt.textures,Ht.probesMin.value=Pt.min,Ht.probesMax.value=Pt.max,Ht.probesResolution.value=Pt.resolution}Gs.upload(H,Ki(qe),Ht,Fe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Gs.upload(H,Ki(qe),Ht,Fe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&yt.setValue(H,"center",ee.center),yt.setValue(H,"modelViewMatrix",ee.modelViewMatrix),yt.setValue(H,"normalMatrix",ee.normalMatrix),yt.setValue(H,"modelMatrix",ee.matrixWorld),Z.uniformsGroups!==void 0){let Pt=Z.uniformsGroups;for(let Wt=0,D=Pt.length;Wt<D;Wt++){let W=Pt[Wt];Ge.update(W,Gt),Ge.bind(W,Gt)}}return Gt}function er(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function ja(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(A,z,re){let Z=le.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),le.get(A.texture).__webglTexture=z,le.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:re,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let re=le.get(A);re.__webglFramebuffer=z,re.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,re=0){ge=A,J=z,$=re;let Z=null,ee=!1,Ie=!1;if(A){let Pe=le.get(A);if(Pe.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(H.FRAMEBUFFER,Pe.__webglFramebuffer),ue.copy(A.viewport),Ce.copy(A.scissor),Ne=A.scissorTest,q.viewport(ue),q.scissor(Ce),q.setScissorTest(Ne),j=-1;return}else if(Pe.__webglFramebuffer===void 0)Fe.setupRenderTarget(A);else if(Pe.__hasExternalTextures)Fe.rebindTextures(A,le.get(A.texture).__webglTexture,le.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ot=A.depthTexture;if(Pe.__boundDepthTexture!==ot){if(ot!==null&&le.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(A)}}let Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ie=!0);let $e=le.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[z])?Z=$e[z][re]:Z=$e[z],ee=!0):A.samples>0&&Fe.useMultisampledRTT(A)===!1?Z=le.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?Z=$e[re]:Z=$e,ue.copy(A.viewport),Ce.copy(A.scissor),Ne=A.scissorTest}else ue.copy(We).multiplyScalar(Ae).floor(),Ce.copy(rt).multiplyScalar(Ae).floor(),Ne=je;if(re!==0&&(Z=Q),q.bindFramebuffer(H.FRAMEBUFFER,Z)&&q.drawBuffers(A,Z),q.viewport(ue),q.scissor(Ce),q.setScissorTest(Ne),ee){let Pe=le.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pe.__webglTexture,re)}else if(Ie){let Pe=z;for(let Be=0;Be<A.textures.length;Be++){let $e=le.get(A.textures[Be]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Be,$e.__webglTexture,re,Pe)}}else if(A!==null&&re!==0){let Pe=le.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pe.__webglTexture,re)}j=-1};function Mo(A){let z=le.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=F.textureFormatReadable(A.format),z.__typeReadable=F.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,re,Z,ee,Ie,Qe,Pe=0){if(!(A&&A.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Qe!==void 0&&(Be=Be[Qe],Array.isArray(Be)&&(Be=Be[0])),Be){q.bindFramebuffer(H.FRAMEBUFFER,Be);try{let $e=A.textures[Pe],ot=$e.format,gt=$e.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);let Xe=Mo($e);if(Xe.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-Z&&re>=0&&re<=A.height-ee&&H.readPixels(z,re,Z,ee,Me.convert(ot),Me.convert(gt),Ie)}finally{let $e=ge!==null?le.get(ge).__webglFramebuffer:null;q.bindFramebuffer(H.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,z,re,Z,ee,Ie,Qe,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Qe!==void 0&&(Be=Be[Qe],Array.isArray(Be)&&(Be=Be[0])),Be)if(z>=0&&z<=A.width-Z&&re>=0&&re<=A.height-ee){q.bindFramebuffer(H.FRAMEBUFFER,Be);let $e=A.textures[Pe],ot=$e.format,gt=$e.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);let Xe=Mo($e);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,st),H.bufferData(H.PIXEL_PACK_BUFFER,Ie.byteLength,H.STREAM_READ),H.readPixels(z,re,Z,ee,Me.convert(ot),Me.convert(gt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let kt=ge!==null?le.get(ge).__webglFramebuffer:null;q.bindFramebuffer(H.FRAMEBUFFER,kt);let Ct=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Cf(H,Ct,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,st),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ie),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(st),H.deleteSync(Ct),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,re=0){let Z=Math.pow(2,-re),ee=Math.floor(A.image.width*Z),Ie=Math.floor(A.image.height*Z),Qe=z!==null?z.x:0,Pe=z!==null?z.y:0;Fe.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,re,0,0,Qe,Pe,ee,Ie),q.unbindTexture()},this.copyTextureToTexture=function(A,z,re=null,Z=null,ee=0,Ie=0){let Qe,Pe,Be,$e,ot,gt,Xe,st,kt,Ct=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(re!==null)Qe=re.max.x-re.min.x,Pe=re.max.y-re.min.y,Be=re.isBox3?re.max.z-re.min.z:1,$e=re.min.x,ot=re.min.y,gt=re.isBox3?re.min.z:0;else{let yt=Math.pow(2,-ee);Qe=Math.floor(Ct.width*yt),Pe=Math.floor(Ct.height*yt),A.isDataArrayTexture?Be=Ct.depth:A.isData3DTexture?Be=Math.floor(Ct.depth*yt):Be=1,$e=0,ot=0,gt=0}Z!==null?(Xe=Z.x,st=Z.y,kt=Z.z):(Xe=0,st=0,kt=0);let Rt=Me.convert(z.format),Zt=Me.convert(z.type),qe;z.isData3DTexture?(Fe.setTexture3D(z,0),qe=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Fe.setTexture2DArray(z,0),qe=H.TEXTURE_2D_ARRAY):(Fe.setTexture2D(z,0),qe=H.TEXTURE_2D),q.activeTexture(H.TEXTURE0),q.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),q.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),q.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let jt=q.getParameter(H.UNPACK_ROW_LENGTH),St=q.getParameter(H.UNPACK_IMAGE_HEIGHT),Dn=q.getParameter(H.UNPACK_SKIP_PIXELS),Gt=q.getParameter(H.UNPACK_SKIP_ROWS),Ma=q.getParameter(H.UNPACK_SKIP_IMAGES);q.pixelStorei(H.UNPACK_ROW_LENGTH,Ct.width),q.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ct.height),q.pixelStorei(H.UNPACK_SKIP_PIXELS,$e),q.pixelStorei(H.UNPACK_SKIP_ROWS,ot),q.pixelStorei(H.UNPACK_SKIP_IMAGES,gt);let Xn=A.isDataArrayTexture||A.isData3DTexture,Ei=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let yt=le.get(A),Ht=le.get(z),pn=le.get(yt.__renderTarget),Pt=le.get(Ht.__renderTarget);q.bindFramebuffer(H.READ_FRAMEBUFFER,pn.__webglFramebuffer),q.bindFramebuffer(H.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Wt=0;Wt<Be;Wt++)Xn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,le.get(A).__webglTexture,ee,gt+Wt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,le.get(z).__webglTexture,Ie,kt+Wt)),H.blitFramebuffer($e,ot,$e+Qe,ot+Pe,Xe,st,Xe+Qe,st+Pe,H.DEPTH_BUFFER_BIT,H.NEAREST);q.bindFramebuffer(H.READ_FRAMEBUFFER,null),q.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||le.has(A)){let yt=le.get(A),Ht=le.get(z);q.bindFramebuffer(H.READ_FRAMEBUFFER,P),q.bindFramebuffer(H.DRAW_FRAMEBUFFER,V);for(let pn=0;pn<Be;pn++)Xn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,yt.__webglTexture,ee,gt+pn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,yt.__webglTexture,ee),Ei?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ht.__webglTexture,Ie,kt+pn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ht.__webglTexture,Ie),ee!==0?H.blitFramebuffer($e,ot,$e+Qe,ot+Pe,Xe,st,Xe+Qe,st+Pe,H.COLOR_BUFFER_BIT,H.NEAREST):Ei?H.copyTexSubImage3D(qe,Ie,Xe,st,kt+pn,$e,ot,Qe,Pe):H.copyTexSubImage2D(qe,Ie,Xe,st,$e,ot,Qe,Pe);q.bindFramebuffer(H.READ_FRAMEBUFFER,null),q.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ei?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(qe,Ie,Xe,st,kt,Qe,Pe,Be,Rt,Zt,Ct.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(qe,Ie,Xe,st,kt,Qe,Pe,Be,Rt,Ct.data):H.texSubImage3D(qe,Ie,Xe,st,kt,Qe,Pe,Be,Rt,Zt,Ct):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ie,Xe,st,Qe,Pe,Rt,Zt,Ct.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ie,Xe,st,Ct.width,Ct.height,Rt,Ct.data):H.texSubImage2D(H.TEXTURE_2D,Ie,Xe,st,Qe,Pe,Rt,Zt,Ct);q.pixelStorei(H.UNPACK_ROW_LENGTH,jt),q.pixelStorei(H.UNPACK_IMAGE_HEIGHT,St),q.pixelStorei(H.UNPACK_SKIP_PIXELS,Dn),q.pixelStorei(H.UNPACK_SKIP_ROWS,Gt),q.pixelStorei(H.UNPACK_SKIP_IMAGES,Ma),Ie===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(qe),q.unbindTexture()},this.initRenderTarget=function(A){le.get(A).__webglFramebuffer===void 0&&Fe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Fe.setTextureCube(A,0):A.isData3DTexture?Fe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Fe.setTexture2DArray(A,0):Fe.setTexture2D(A,0),q.unbindTexture()},this.resetState=function(){J=0,$=0,ge=null,q.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var xp={type:"change"},wh={type:"start"},_p={type:"end"},Rc=new Pa,vp=new Bn,V1=Math.cos(70*Wi.DEG2RAD),Jt=new B,Ln=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mh=1e-6,Lc=class extends eo{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ha.ROTATE,MIDDLE:ha.DOLLY,RIGHT:ha.PAN},this.touches={ONE:da.ROTATE,TWO:da.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new zn,this._lastTargetPosition=new B,this._quat=new zn().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bs,this._sphericalDelta=new Bs,this._scale=1,this._panOffset=new B,this._rotateStart=new we,this._rotateEnd=new we,this._rotateDelta=new we,this._panStart=new we,this._panEnd=new we,this._panDelta=new we,this._dollyStart=new we,this._dollyEnd=new we,this._dollyDelta=new we,this._dollyDirection=new B,this._mouse=new we,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=W1.bind(this),this._onPointerDown=G1.bind(this),this._onPointerUp=Q1.bind(this),this._onContextMenu=Z1.bind(this),this._onMouseWheel=q1.bind(this),this._onKeyDown=K1.bind(this),this._onTouchStart=Y1.bind(this),this._onTouchMove=J1.bind(this),this._onMouseDown=$1.bind(this),this._onMouseMove=X1.bind(this),this._interceptControlDown=j1.bind(this),this._interceptControlUp=eb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Tt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xp),this.update(),this.state=Tt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(i)&&isFinite(a)&&(i<-Math.PI?i+=Ln:i>Math.PI&&(i-=Ln),a<-Math.PI?a+=Ln:a>Math.PI&&(a-=Ln),i<=a?this._spherical.theta=Math.max(i,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+a)/2?Math.max(i,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Jt.length();r=this._clampDistance(o*this._scale);let l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Rc.origin.copy(this.object.position),Rc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rc.direction))<V1?this.object.lookAt(this.target):(vp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rc.intersectPlane(vp,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Mh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mh||this._lastTargetPosition.distanceToSquared(this.target)>Mh?(this.dispatchEvent(xp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ln/60*this.autoRotateSpeed*e:Ln/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let a=this.object.position;Jt.copy(a).sub(this.target);let s=Jt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),a=e-i.left,s=t-i.top,r=i.width,o=i.height;this._mouse.x=a/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(i,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(i,a)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(i*i+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),a=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(i,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(i*i+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new we,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function G1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function W1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Q1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_p),this.state=Tt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function $1(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ha.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Tt.DOLLY;break;case ha.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Tt.ROTATE}break;case ha.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(wh)}function X1(n){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function q1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(n.preventDefault(),this.dispatchEvent(wh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(_p))}function K1(n){this.enabled!==!1&&this._handleKeyDown(n)}function Y1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case da.ROTATE:if(this.enableRotate===!1){this.state=Tt.NONE;break}this._handleTouchStartRotate(n),this.state=Tt.TOUCH_ROTATE;break;case da.PAN:if(this.enablePan===!1){this.state=Tt.NONE;break}this._handleTouchStartPan(n),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case da.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Tt.TOUCH_DOLLY_PAN;break;case da.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(wh)}function J1(n){switch(this._trackPointer(n),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Tt.NONE}}function Z1(n){this.enabled!==!1&&n.preventDefault()}function j1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function eb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var bp=n=>-6.6+(n<5?n:n-5)*3.25,yp=n=>n<5?-3.7:3.7,Eh=-8.7,Th=new B(-14,0,0),si={x:9.9,z:4.1,yaw:.36,scale:1.3};function Sp(n,{onHover:e,onFollow:t}={}){let i=matchMedia("(prefers-reduced-motion: reduce)"),a=()=>i.matches,s=new Tc({antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio||1,1.75)),s.shadowMap.enabled=!0,s.shadowMap.type=Ua,s.outputColorSpace=nn,n.appendChild(s.domElement),s.domElement.setAttribute("aria-hidden","true"),s.domElement.classList.add("scene-canvas");let r=new Cr,o=new on(36,16/9,.5,400),l=new Lc(o,s.domElement);Object.assign(l,{enableDamping:!0,dampingFactor:.09,enablePan:!0,screenSpacePanning:!1,minDistance:6,maxDistance:95,maxPolarAngle:Math.PI/2.18,minPolarAngle:.001,zoomSpeed:.8});let c=document.createElement("canvas");c.width=4,c.height=256;let u=new Ia(c);u.colorSpace=nn,r.background=u,r.fog=new Ar("#b8c6c4",70,190);let f=new Xr(15922406,4871234,2.1);r.add(f);let h=new Zr(16773586,3);h.position.set(-14,30,16),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),Object.assign(h.shadow.camera,{left:-24,right:24,top:20,bottom:-20,near:1,far:80}),h.shadow.bias=-6e-4,h.shadow.normalBias=.02,h.shadow.radius=3,r.add(h),r.add(h.target);let p=new Map,g=(D,W={})=>{let te=D+JSON.stringify(W);return p.has(te)||p.set(te,new $t({color:D,roughness:.82,...W})),p.get(te)},T=[],m=(D,W)=>(D.userData.info=W,T.push(D),D);function d(D,W,te,xe,_e,Ue,Ke,Ze=r,lt=!0){let xt=new Dt(new ra(D,W,te),Ke);return xt.position.set(xe,_e,Ue),xt.castShadow=lt,xt.receiveShadow=!0,Ze.add(xt),xt}function b(D,W,te,xe,_e,Ue,Ke,Ze=r,lt=16){let xt=new Dt(new Na(D,W,te,lt),Ke);return xt.position.set(xe,_e,Ue),xt.castShadow=!0,xt.receiveShadow=!0,Ze.add(xt),xt}function y(D,{w:W=512,h:te=128,color:xe="#e9e6cf",bg:_e=null,font:Ue="bold",size:Ke=.56,align:Ze="center"}={}){let lt=document.createElement("canvas");lt.width=W,lt.height=te;let xt=new Ia(lt);xt.colorSpace=nn,xt.anisotropy=4;let rn=(Yi=D,es=xe)=>{let en=lt.getContext("2d");en.clearRect(0,0,W,te),_e&&(en.fillStyle=_e,en.fillRect(0,0,W,te));let mn=Array.isArray(Yi)?Yi:[Yi];en.textAlign=Ze,en.textBaseline="middle",mn.forEach((wa,qn)=>{let gn=qn===0,Ji=Math.round(te*(mn.length>1?gn?Ke*.62:Ke*.4:Ke));for(en.font=`${gn?Ue:"600"} ${Ji}px "Segoe UI", Arial, sans-serif`;Ji>8&&en.measureText(wa).width>W*.92;)Ji-=2,en.font=`${gn?Ue:"600"} ${Ji}px "Segoe UI", Arial, sans-serif`;en.fillStyle=gn?es:"#c3c8b8";let tr=mn.length>1?te*(gn?.36:.74):te/2;en.fillText(wa,Ze==="center"?W/2:Ze==="left"?W*.04:W*.96,tr)}),xt.needsUpdate=!0};return rn(),{tex:xt,draw:rn}}function v(D,W,te,{x:xe=0,y:_e=.03,z:Ue=0,parent:Ke=r,rotX:Ze=-Math.PI/2,transparent:lt=!0}={}){let xt=new fi({map:te,transparent:lt,depthWrite:!lt,toneMapped:!1}),rn=new Dt(new pi(D,W),xt);return rn.rotation.x=Ze,rn.position.set(xe,_e,Ue),Ke.add(rn),rn}function _(D,W){let te=document.createElement("canvas");te.width=te.height=128;let xe=te.getContext("2d"),_e=xe.createRadialGradient(64,64,0,64,64,64);_e.addColorStop(0,D),_e.addColorStop(1,W),xe.fillStyle=_e,xe.fillRect(0,0,128,128);let Ue=new Ia(te);return Ue.colorSpace=nn,Ue}let M=_("rgba(255,220,150,0.85)","rgba(255,200,120,0)"),x=_("rgba(255,255,255,1)","rgba(255,255,255,0)"),w=new $t({color:"#3a4436",roughness:1}),L=new Dt(new pi(400,400),w);L.rotation.x=-Math.PI/2,L.position.y=-.08,L.receiveShadow=!0,r.add(L);let C=g("#3d423e",{roughness:.95}),N=g("#a9a89a"),k=g("#8d8c80"),Q=g("#e4c251",{emissive:"#3a2f08",emissiveIntensity:.25}),P=g("#dedcc0"),V=g("#1e2320");d(26.6,.06,16.6,0,-.06,0,k,r,!1),d(24,.1,14,0,-.03,0,C,r,!1),d(60,.06,3.8,-41.6,-.05,0,C,r,!1),d(5.2,.065,160,-20,-.05,0,g("#353a36",{roughness:.95}),r,!1);for(let D=-78;D<80;D+=4)d(.16,.01,1.8,-20,-.015,D,P,r,!1);for(let D=-38;D<-23;D+=3)d(1.4,.01,.12,D,-.015,0,P,r,!1);let J=(D,W,te,xe)=>d(D,.14,W,te,.05,xe,N);J(23.7,.35,0,-6.85),J(23.7,.35,0,6.85),J(.35,5.2,-11.85,-4.4),J(.35,5.2,-11.85,4.4),J(.35,14,11.85,0);let $=[];for(let D=0;D<9;D++){let W=D<5,te=bp(D),xe=yp(D);d(2.85,.012,.075,te,.03,xe+(W?-1.95:1.95),P,r,!1);for(let Ke of[-1.45,1.45])d(.075,.012,4,te+Ke,.03,xe,P,r,!1);d(1.6,.13,.22,te,.08,xe+(W?-1.55:1.55),Q);let _e=y(String(D+1).padStart(2,"0"),{w:256,h:128,color:"#e7e4c8"});v(1.3,.65,_e.tex,{x:te,z:xe+(W?1.3:-1.3),y:.035});let Ue=d(.9,.02,.16,te,.04,xe+(W?2.05:-2.05),new $t({color:"#7fd18b",emissive:"#1d5a27",emissiveIntensity:.6}),r,!1);m(Ue,"plazas"),$.push(Ue)}for(let D=-8;D<10;D+=2)d(.9,.012,.08,D,.03,0,Q,r,!1);let ge=y("\u2192",{w:256,h:128,color:"#e9e6cf",size:.9});v(1.4,.8,ge.tex,{x:-5,z:-.9}),v(1.4,.8,ge.tex,{x:3,z:-.9});let j=y("\u2190",{w:256,h:128,color:"#e9e6cf",size:.9});v(1.4,.8,j.tex,{x:-5,z:.9}),v(1.4,.8,j.tex,{x:3,z:.9});let pe=y("AFORO 9",{w:1024,h:128,color:"#e4c251",size:.7});v(5.4,.68,pe.tex,{x:2,z:-6.2,y:.036});for(let D=-1.5;D<=1.5;D+=.6)d(1.05,.012,.28,-10.4,.03,D,P,r,!1);m(d(.6,1.25,.65,Eh,.625,-1.95,Q),"barrera"),d(.64,.17,.69,Eh,1.31,-1.95,V);let ue=new qt;ue.position.set(Eh,1.35,-1.95),r.add(ue),m(d(.14,.15,3.9,0,0,1.95,P,ue),"barrera");for(let D=.25;D<3.9;D+=.7)d(.16,.17,.3,0,0,D,g("#c8392f"),ue);let Ce=new Dt(new Oa(.09,10,8),new $t({color:"#ff4d3d",emissive:"#ff2a1a",emissiveIntensity:.4}));Ce.position.set(0,.12,3.8),ue.add(Ce);let Ne=new qt;Ne.position.set(-10.2,0,-4.4),r.add(Ne),m(d(2,2,1.9,0,1,0,g("#6f7b68"),Ne),"caseta"),d(2.4,.18,2.3,0,2.09,0,V,Ne);let oe=new $t({color:"#2b3d44",roughness:.15,metalness:.4,emissive:"#000000"});m(d(1.5,.7,.05,0,1.35,.96,oe,Ne,!1),"caseta"),m(d(.05,.7,1.2,1.01,1.35,0,oe,Ne,!1),"caseta"),d(.6,1.3,.05,-.55,.65,.96,g("#4a5246"),Ne,!1);let Le=y("P",{w:128,h:128,color:"#20251f",bg:"#e4c251",size:.8}),ke=v(.9,.9,Le.tex,{x:0,y:2.85,z:0,parent:Ne,rotX:0,transparent:!1});ke.rotation.y=.5,d(.08,.7,.08,0,2.35,-.05,V,Ne);let Ve=y("CASETA",{w:512,h:128,color:"#e4c251",bg:"#1b201c",size:.6});v(1.6,.4,Ve.tex,{x:0,y:1.86,z:.97,parent:Ne,rotX:0,transparent:!1});for(let D of[2.3,3.1,3.9])d(.13,.65,.13,-8.9,.33,D,Q),d(.14,.12,.14,-8.9,.42,D,V);let Ae=9.7;d(26,.08,4,-.9,-.02,Ae,g("#1a1f1b",{roughness:.7}),r,!1);for(let D of[-1.98,1.98])d(26,.012,.06,-.9,.025,Ae+D,Q,r,!1);let He=y("FLUJO DE SE\xD1ALES \xB7 del pulsador al display",{w:1024,h:96,color:"#e4c251",size:.5,align:"left"});v(9,.85,He.tex,{x:-9.2,z:Ae+2.45,y:.02});let mt={},We=new qt;We.position.set(-12.2,0,0),r.add(We),m(d(2.3,.35,3.3,0,.17,9.85,g("#2e352f"),We),"pulsadores");for(let[D,W,te,xe]of[["ENTRADA","E",8.85,"#f1c84a"],["SALIDA","S",9.85,"#6fcff5"],["CLK","CLK",10.85,"#ff8f5e"]]){let _e=b(.36,.38,.22,.55,.47,te,new $t({color:xe,emissive:xe,emissiveIntensity:.15,roughness:.45}),We,20);m(_e,D);let Ue=y(W,{w:256,h:128,color:"#f3f0dc",size:.7});v(1.1,.55,Ue.tex,{x:-.45,z:te,y:.36,parent:We}),mt[D]={cap:_e,press:0}}for(let[D,W,te,xe]of[["captura",-6.6,"CAPTURA","latch SR"],["control",-2.2,"CONTROL","UP / DN"],["contador_JK",2.2,"CONTADOR","flip-flops JK"],["bcd_7seg",6.6,"BCD\u21927SEG","display a\u2013g"]]){let _e=new qt;_e.position.set(W,0,Ae),r.add(_e),m(d(2.7,.5,2.3,0,.27,0,g("#29302a"),_e),D),d(2.74,.05,2.34,0,.54,0,g("#e4c251",{emissive:"#e4c251",emissiveIntensity:.05}),_e,!1);let Ue=y([te,xe],{w:512,h:420,color:"#f6f0cf",bg:"#1d231e",size:.5});m(v(2.56,2.1,Ue.tex,{x:0,y:.575,z:0,parent:_e,transparent:!1}),D);for(let Ke of[-1,-.6,-.2,.2,.6,1])for(let Ze of[-1.2,1.2])d(.12,.1,.16,Ke,.05,Ze,g("#c9ccc4",{metalness:.6,roughness:.4}),_e,!1)}let rt={"cable-E":{pts:[[-11.05,8.85],[-7.95,8.85]],color:"#f1c84a",stage:0},"cable-S":{pts:[[-11.05,9.85],[-7.95,9.85]],color:"#6fcff5",stage:0},"cable-CLK":{pts:[[-11.05,10.85],[-9.6,10.85],[-9.6,11.3],[2.2,11.3],[2.2,10.85]],color:"#ff8f5e",stage:0},"cable-LE":{pts:[[-5.25,9.1],[-3.55,9.1]],color:"#f1c84a",stage:1},"cable-LS":{pts:[[-5.25,10.1],[-3.55,10.1]],color:"#6fcff5",stage:1},"cable-UP":{pts:[[-.85,9.1],[.85,9.1]],color:"#9be27a",stage:2},"cable-DN":{pts:[[-.85,10.1],[.85,10.1]],color:"#ff9f9f",stage:2},"cable-Q":{pts:[[3.55,9.6],[5.25,9.6]],color:"#f1c84a",stage:3,r:.12},"cable-SEG":{pts:[[7.95,9.6],[9.9,9.6],[9.9,7.2],[si.x,4.5]],color:"#f1c84a",stage:4,r:.1}},je={},de=new Oa(.17,14,10);for(let[D,W]of Object.entries(rt)){let te=new Is,xe=W.pts.map(([Ke,Ze])=>new B(Ke,Ze<7.6?.18:.08,Ze));for(let Ke=1;Ke<xe.length;Ke++)te.add(new oa(xe[Ke-1],xe[Ke]));let _e=new $t({color:"#2f3530",emissive:W.color,emissiveIntensity:.05,roughness:.5});for(let Ke=1;Ke<xe.length;Ke++){let Ze=new Dt(new Os(new oa(xe[Ke-1],xe[Ke]),2,W.r||.075,8,!1),_e);Ze.receiveShadow=!0,r.add(Ze),m(Ze,D);let lt=new Dt(new Os(new oa(xe[Ke-1],xe[Ke]),2,.35,6,!1),new fi({visible:!1}));r.add(lt),m(lt,D)}let Ue=Array.from({length:4},()=>{let Ke=new qt,Ze=new Dt(de,new fi({color:W.color})),lt=new La(new aa({map:x,color:W.color,transparent:!0,depthWrite:!1,blending:zi,opacity:.9}));return lt.scale.set(1.3,1.3,1),Ke.add(Ze,lt),Ke.visible=!1,r.add(Ke),Ke});je[D]={...W,path:te,tubeMat:_e,pool:Ue,pulses:[],level:0,count:0}}let ye=new qt;ye.position.set(si.x,0,si.z),ye.rotation.y=si.yaw,ye.scale.setScalar(si.scale),r.add(ye);for(let D of[-.75,.75])d(.18,1,.18,D,.5,0,V,ye);d(2,.12,.7,0,.06,0,N,ye),m(d(3,3.15,.45,0,2.55,0,g("#1b201c"),ye),"totem"),d(3.08,.08,.5,0,4.15,0,Q,ye);let R=y("AFORO",{w:512,h:112,color:"#1b201c",bg:"#e4c251",size:.7});v(2.8,.42,R.tex,{x:0,y:3.83,z:.231,parent:ye,rotX:0,transparent:!1});let G=new $t({color:"#2c3127",emissive:"#000000",roughness:.6}),O=new $t({color:"#ffd24a",emissive:"#ffb81f",emissiveIntensity:1.6,roughness:.4}),he=new qt;he.position.set(-.78,2.6,.25),ye.add(he);let ve=.82,De=1.5,Oe=.15,nt={a:[0,De/2,ve,Oe],d:[0,-De/2,ve,Oe],g:[0,0,ve,Oe],f:[-ve/2,De/4,Oe,De/2-.04],b:[ve/2,De/4,Oe,De/2-.04],e:[-ve/2,-De/4,Oe,De/2-.04],c:[ve/2,-De/4,Oe,De/2-.04]},H={};for(let[D,[W,te,xe,_e]]of Object.entries(nt))H[D]=m(d(xe,_e,.06,W,te,0,G,he,!1),"display");let Lt={};[["VACIO","VAC\xCDO","#3ee06a"],["LLENO","LLENO","#ff3b30"],["CONFLICTO","CONFLICTO","#ffb020"],["RECHAZO","RECHAZO","#ff7a1a"]].forEach(([D,W,te],xe)=>{let _e=3.28-xe*.43,Ue=new $t({color:te,emissive:te,emissiveIntensity:1.8}),Ke=new $t({color:"#30352d",emissive:"#000",roughness:.5}),Ze=new Dt(new Oa(.11,16,12),Ke);Ze.position.set(.1,_e,.24),ye.add(Ze),m(Ze,D);let lt=new La(new aa({map:x,color:te,transparent:!0,depthWrite:!1,blending:zi,opacity:0}));lt.scale.set(.62,.62,1),lt.position.set(.1,_e,.32),ye.add(lt);let xt=y(W,{w:512,h:128,color:"#ecead6",size:.72,align:"left"});m(v(1.2,.3,xt.tex,{x:.85,y:_e,z:.232,parent:ye,rotX:0}),D),Lt[D]={led:Ze,on:Ue,off:Ke,halo:lt}});let ut=y("LIBRES 9",{w:512,h:112,color:"#e4c251",bg:"#121512",size:.62});v(2.7,.5,ut.tex,{x:0,y:1.3,z:.231,parent:ye,rotX:0,transparent:!1});let F=[],q=[],ce=null,le=new $t({color:"#fff6dc",emissive:"#ffd890",emissiveIntensity:.1}),Fe=new fi({map:M,transparent:!0,depthWrite:!1,blending:zi,opacity:0});for(let[D,W,te]of[[-6.5,-7.6,1],[1.5,-7.6,1],[9.5,-7.6,1],[-13.4,2.6,-1],[12.7,-1.5,0]]){let xe=new qt;xe.position.set(D,0,W),r.add(xe),b(.07,.1,4.4,0,2.2,0,V,xe,10);let _e=te===0?-.8:0,Ue=te===0?0:.8*te;d(Math.abs(_e)+.08,.07,Math.abs(Ue)+.08,_e/2,4.38,Ue/2,V,xe),d(.5,.12,.32,_e,4.32,Ue,V,xe);let Ke=d(.4,.05,.24,_e,4.25,Ue,le,xe,!1),Ze=new Dt(new pi(7.5,7.5),Fe);Ze.rotation.x=-Math.PI/2,Ze.position.set(_e,.06,Ue),xe.add(Ze);let lt=new La(new aa({map:x,color:"#ffd890",transparent:!0,depthWrite:!1,blending:zi,opacity:0}));lt.scale.set(1.6,1.6,1),lt.position.set(_e,4.2,Ue),xe.add(lt),F.push({bulb:Ke,pool:Ze,halo:lt}),q.push(new B(D+_e,4.1,W+Ue))}let E=g("#6b5640"),S=g("#5f7a4a"),U=g("#4b6340"),ie=new qt;ie.name="decor",r.add(ie);for(let[D,W,te]of[[-14.2,-6.4,1],[-14.6,6.2,.9],[14.3,-6.2,1.1],[14.6,6.3,.95],[-2.5,-9.3,.85],[6.5,-9.4,1]]){b(.12*te,.17*te,1.7*te,D,.85*te,W,E,ie,8);for(let[xe,_e,Ue]of[[1.9,.95,S],[2.6,.7,U]]){let Ke=new Dt(new Qr(_e*te,1),Ue);Ke.position.set(D,xe*te,W),Ke.castShadow=!0,ie.add(Ke)}}for(let D=-11;D<12;D+=2.2)d(1.6,.5,.6,D,.25,-8.6,U,ie);let X=["#b8322a","#2f5d8a","#e6e4dc","#9ea3a6","#2b2e31","#3f6b4a","#6fa3b8","#7a2a35","#c9b48a"],me=["sedan","suv","hatch","pickup"],fe=new $t({color:"#1c2a33",roughness:.12,metalness:.55}),K=g("#161818",{roughness:.9}),ne=g("#c3c6c4",{metalness:.7,roughness:.35}),Se=g("#1c1f1e",{roughness:.6}),I=g("#f0efe6"),se=(D,W,te,xe,_e=.05)=>{let Ue=new Ns(D.map(([lt,xt])=>new we(lt,xt))),Ke=new Wr(Ue,{depth:W,bevelEnabled:_e>0,bevelThickness:_e,bevelSize:_e,bevelSegments:2,curveSegments:4});Ke.translate(0,0,-W/2),Ke.rotateY(-Math.PI/2);let Ze=new Dt(Ke,te);return Ze.castShadow=!0,Ze.receiveShadow=!0,xe.add(Ze),Ze},ae={sedan:{L:2.9,W:1.5,r:.31,wu:.98,body:[[-1.45,.3],[1.45,.3],[1.48,.52],[1.36,.7],[.55,.8],[-1,.82],[-1.42,.76],[-1.48,.5]],cabin:[[.52,.79],[.06,1.2],[-.62,1.2],[-1,.81]],roof:[.02,-.6,1.2],lights:.58},suv:{L:3.05,W:1.58,r:.37,wu:1,body:[[-1.52,.36],[1.52,.36],[1.55,.64],[1.42,.9],[.7,.96],[-1.5,.98],[-1.55,.62]],cabin:[[.68,.95],[.3,1.48],[-1.32,1.48],[-1.46,.98]],roof:[.26,-1.3,1.48],lights:.74,rails:!0},hatch:{L:2.5,W:1.46,r:.29,wu:.82,body:[[-1.25,.28],[1.25,.28],[1.28,.5],[1.16,.68],[.42,.78],[-1.22,.82],[-1.28,.5]],cabin:[[.4,.77],[-.02,1.22],[-1,1.22],[-1.2,.82]],roof:[-.04,-.98,1.22],lights:.56},pickup:{L:3.3,W:1.56,r:.36,wu:1.1,body:[[-1.65,.36],[1.65,.36],[1.68,.62],[1.55,.86],[.8,.9],[-1.65,.9],[-1.68,.6]],cabin:[[.78,.89],[.42,1.42],[-.2,1.42],[-.28,.9]],roof:[.38,-.2,1.42],lights:.7,bed:!0}},be=[],Me=[];function Te(D){let W=me[D%me.length],te=ae[W],xe=X[D],_e=new qt;_e.name=`auto-${D+1}`;let Ue=new $t({color:xe,roughness:.35,metalness:.35});m(se(te.body,te.W,Ue,_e),"auto"),m(se(te.cabin,te.W-.16,fe,_e,.04),"auto");let[Ke,Ze,lt]=te.roof;if(d(te.W-.12,.07,Math.abs(Ke-Ze)+.06,0,lt+.035,(Ke+Ze)/2,Ue,_e),d(te.W-.1,(lt-te.cabin[0][1])*.92,.09,0,(lt+te.cabin[0][1])/2,(Ke+Ze)/2+.05,Ue,_e,!1),te.rails)for(let mn of[-.6,.6])d(.05,.06,Math.abs(Ke-Ze),mn,lt+.1,(Ke+Ze)/2,Se,_e,!1);if(te.bed){for(let mn of[-te.W/2+.05,te.W/2-.05])d(.08,.3,1.25,mn,1.05,-1,Ue,_e);d(te.W-.05,.3,.08,0,1.05,-1.62,Ue,_e),d(te.W-.1,.03,1.25,0,.92,-1,Se,_e,!1)}let xt=te.L/2;d(te.W+.06,.16,.12,0,.38,xt+.05,Se,_e,!1),d(te.W+.06,.16,.12,0,.38,-xt-.05,Se,_e,!1),d(.6,.14,.05,0,te.lights-.06,xt+.06,Se,_e,!1),d(.42,.13,.03,0,.5,-xt-.07,I,_e,!1);let rn=new $t({color:"#fff8e2",emissive:"#fff1c2",emissiveIntensity:.35}),Yi=new $t({color:"#7a1410",emissive:"#ff2a1a",emissiveIntensity:.25});for(let mn of[-1,1])d(.34,.12,.05,mn*(te.W/2-.24),te.lights,xt+.04,rn,_e,!1),d(.32,.12,.05,mn*(te.W/2-.22),te.lights,-xt-.04,Yi,_e,!1),d(.08,.08,.16,mn*(te.W/2+.06),te.cabin[0][1]+.06,te.cabin[0][0]-.12,Ue,_e,!1);let es=[];for(let mn of[-1,1])for(let wa of[te.wu,-te.wu]){let qn=new qt;qn.position.set(mn*(te.W/2-.04),te.r,wa),_e.add(qn);let gn=new Dt(new Na(te.r,te.r,.24,18),K);gn.rotation.z=Math.PI/2,qn.add(gn);let Kn=new Dt(new Na(te.r*.55,te.r*.55,.25,10),ne);Kn.rotation.z=Math.PI/2,qn.add(Kn),es.push(qn)}let en=new Dt(new pi(2.2,4.4),new fi({map:M,transparent:!0,opacity:0,depthWrite:!1,blending:zi}));return en.rotation.x=-Math.PI/2,en.position.set(0,.07,xt+2.3),_e.add(en),Object.assign(_e.userData,{aforoCar:!0,wheels:es,r:te.r,head:rn,tail:Yi,beam:en,type:W,color:xe}),r.add(_e),_e}for(let D=0;D<9;D++){let W=Te(D);W.position.set(bp(D),0,yp(D)),D>=5&&(W.rotation.y=Math.PI),W.visible=!1,be.push(W),Me.push({position:W.position.clone(),rotation:W.rotation.y})}let Ge=0,it=!1,Ee=0,Je=0,at="perspectiva",Re=null,bt=!1,wt=null,$n=0,wn=new Map;function ya(D,W){let te=be[D];te.position.copy(W?Me[D].position:Th),te.rotation.y=W?Me[D].rotation:-Math.PI/2,te.visible=W,wn.delete(D)}function Ya(D){Ge=D,wn.clear(),ue.rotation.x=0,be.forEach((W,te)=>{W.position.copy(Me[te].position),W.rotation.y=Me[te].rotation,W.visible=D<=9&&te<D})}function yo(D,W){if(D>9||W>9||Math.abs(W-D)!==1)return;Ge=W;let te=W>D,xe=te?D:W,_e=be[xe];if(a()){ya(xe,te);return}_e.visible||_e.position.copy(Th);let Ue=[_e.position.clone()],Ke=new B(_e.position.x,0,0);Ue.at(-1).distanceTo(Ke)>.001&&Ue.push(Ke);let Ze=te?Me[xe].position:Th,lt=new B(Ze.x,0,0);Ue.at(-1).distanceTo(lt)>.001&&Ue.push(lt),Ue.at(-1).distanceTo(Ze)>.001&&Ue.push(Ze.clone()),_e.visible=!0,wn.set(xe,{points:Ue,entering:te,start:performance.now()+250,last:_e.position.clone()}),bt&&(wt={i:xe})}let Ja=new B,wi=new B;function Zs(D){for(let[W,te]of wn){let xe=Math.max(0,D-te.start)*.008,_e=!0;for(let Ze=1;Ze<te.points.length;Ze++){let lt=te.points[Ze-1],xt=te.points[Ze],rn=lt.distanceTo(xt);if(xe<rn){be[W].position.lerpVectors(lt,xt,xe/rn),be[W].rotation.y=Math.abs(xt.x-lt.x)>.001?xt.x>lt.x?Math.PI/2:-Math.PI/2:Me[W].rotation,_e=!1;break}xe-=rn}let Ue=be[W],Ke=Ue.position.distanceTo(te.last);if(Ke>0){Ja.set(Math.sin(Ue.rotation.y),0,Math.cos(Ue.rotation.y));let Ze=Math.sign(Ja.dot(wi.copy(Ue.position).sub(te.last)))||1;for(let lt of Ue.userData.wheels)lt.rotation.x+=Ze*Ke/Ue.userData.r;te.last.copy(Ue.position)}_e&&ya(W,te.entering)}}let js=()=>{if(a()){for(let[D,W]of wn)ya(D,W.entering);ue.rotation.x=0;for(let D of Object.values(je))D.pulses=[],D.pool.forEach(W=>{W.visible=!1})}};i.addEventListener("change",js);let fn=0,Nn=0,ci={sky:["#7fa3bd","#cfdad6"],fog:"#c3cfcb",hemi:2.1,sun:3,sunColor:"#fff1d2",ground:"#3a4436"},ui={sky:["#050a18","#1b2740"],fog:"#0d1424",hemi:.5,sun:.6,sunColor:"#9fb6ff",ground:"#1a201c"},Sa=new ht,zc=new ht,Ki=(D,W,te)=>Sa.set(D).lerp(zc.set(W),te).getStyle();function Za(D){let W=c.getContext("2d"),te=W.createLinearGradient(0,0,0,256);te.addColorStop(0,Ki(ci.sky[0],ui.sky[0],D)),te.addColorStop(1,Ki(ci.sky[1],ui.sky[1],D)),W.fillStyle=te,W.fillRect(0,0,4,256),u.needsUpdate=!0,r.fog.color.set(Ki(ci.fog,ui.fog,D)),f.intensity=Wi.lerp(ci.hemi,ui.hemi,D),h.intensity=Wi.lerp(ci.sun,ui.sun,D),h.color.set(Ki(ci.sunColor,ui.sunColor,D)),w.color.set(Ki(ci.ground,ui.ground,D)),le.emissiveIntensity=.1+D*2.6,Fe.opacity=D*.6;for(let xe of F)xe.halo.material.opacity=D*.9;if(ce)for(let xe of ce)xe.intensity=D*26;oe.emissive.set("#a88a3c"),oe.emissiveIntensity=D*.9,Ce.material.emissiveIntensity=.4+D*1.5;for(let xe of be)xe.userData.head.emissiveIntensity=.35+D*1.8,xe.userData.tail.emissiveIntensity=.25+D*1.4}Za(0);let So={perspectiva:{dir:[.3,.92,.8],box:[[-13.5,0,-8.6],[12.4,1.2,12.2]],margin:1},planta:{dir:[0,1,1e-4],box:[[-13.5,0,-8.6],[12.4,0,12.2]],margin:1.02},caseta:{dir:[.78,.55,1],box:[[-13.6,0,-5.6],[-7.6,2.9,11.2]],margin:1.02},totem:{dir:[Math.sin(si.yaw),.26,Math.cos(si.yaw)],box:[[si.x-1.9,1.2,si.z-.3],[si.x+1.9,5.6,si.z+.3]],margin:1.1}};function er(){let D=n.clientWidth||1,W=n.clientHeight||1;return{w:D,h:W,vw:Math.max(1,D-Ee),vh:Math.max(1,W-Je)}}let ja=new on;function Mo(D){let W=So[D],{vw:te,vh:xe,h:_e}=er(),[Ue,Ke]=W.box,Ze=new B((Ue[0]+Ke[0])/2,(Ue[1]+Ke[1])/2,(Ue[2]+Ke[2])/2),lt=new B(...W.dir).normalize(),xt=Math.tan(Wi.degToRad(o.fov)/2)/W.margin,rn=_e+Je,Yi=xt*xe/rn,es=xt*te/rn,en=[];for(let gn of[Ue[0],Ke[0]])for(let Kn of[Ue[1],Ke[1]])for(let Ji of[Ue[2],Ke[2]])en.push(new B(gn,Kn,Ji));let mn=gn=>{ja.position.copy(Ze).addScaledVector(lt,gn),ja.lookAt(Ze),ja.updateMatrixWorld();let Kn=ja.matrixWorldInverse;return en.every(Ji=>{let tr=Ji.clone().applyMatrix4(Kn),kc=-tr.z;return kc>.5&&Math.abs(tr.x/kc)<=es&&Math.abs(tr.y/kc)<=Yi})},wa=2,qn=300;for(let gn=0;gn<40;gn++){let Kn=(wa+qn)/2;mn(Kn)?qn=Kn:wa=Kn}return{pos:Ze.clone().addScaledVector(lt,qn),target:Ze}}function A(D,W,te=900){if(a()||te===0){o.position.copy(D),l.target.copy(W),o.lookAt(W),l.update(),Re=null;return}Re={p0:o.position.clone(),t0:l.target.clone(),p1:D,t1:W,start:performance.now(),dur:te}}function z(D,W=900){if(!So[D])return;at=D,wt&&(wt=null,t?.(!1)),l.enabled=!0;let te=Mo(D);A(te.pos,te.target,W)}let re=D=>D<.5?4*D*D*D:1-Math.pow(-2*D+2,3)/2,Z=new B,ee=new B,Ie=new B(3.2,6.2,4.2);function Qe(D){if(wt&&bt&&!a()){let W=be[wt.i],te=wn.get(wt.i);if(te){wt.on||(wt.on=!0,t?.(!0)),l.enabled=!1,Re=null,$n=D+1200;let xe=te.points.at(-1).clone().sub(W.position),_e=xe.lengthSq()>.01?xe.normalize():Ja.set(Math.sin(W.rotation.y),0,Math.cos(W.rotation.y));Z.copy(W.position).addScaledVector(_e,-7.5).add(Ie),ee.copy(W.position).addScaledVector(_e,2).setY(.6),o.position.lerp(Z,.06),l.target.lerp(ee,.1),o.lookAt(l.target);return}D>$n&&(wt=null,t?.(!1),z(at,1300));return}if(Re){let W=Math.min(1,(D-Re.start)/Re.dur),te=re(W);o.position.lerpVectors(Re.p0,Re.p1,te),l.target.lerpVectors(Re.t0,Re.t1,te),o.lookAt(l.target),W>=1&&(Re=null);return}l.update()}let Pe={level:"inicial",shadows:!0,shadowMapSize:1024,maxPixelRatio:1.75,lampLights:!1,decor:!0};function Be(D,W){let te=W.shadows!==s.shadowMap.enabled;if(s.setPixelRatio(Math.min(devicePixelRatio||1,W.maxPixelRatio)),s.shadowMap.enabled=W.shadows,h.castShadow=W.shadows,h.shadow.mapSize.x!==W.shadowMapSize&&(h.shadow.mapSize.set(W.shadowMapSize,W.shadowMapSize),h.shadow.map?.dispose(),h.shadow.map=null),W.lampLights&&!ce&&(ce=q.map(xe=>{let _e=new Yr(16767120,0,13,2);return _e.position.copy(xe),r.add(_e),_e})),ce)for(let xe of ce)xe.visible=W.lampLights,xe.intensity=fn*26;ie.visible=W.decor,te&&r.traverse(xe=>{let _e=xe.material;if(_e)for(let Ue of Array.isArray(_e)?_e:[_e])Ue.needsUpdate=!0}),Pe={level:D,...W},$e()}function $e(){let{w:D,h:W}=er();s.setSize(D,W,!1);let te=D+Ee,xe=W+Je;o.aspect=te/xe,Ee>0||Je>0?o.setViewOffset(te,xe,Ee,Je,D,W):o.clearViewOffset(),o.updateProjectionMatrix()}let ot=0,gt=0,Xe=new ResizeObserver(()=>{let{w:D,h:W}=er();D===ot&&W===gt||(ot=D,gt=W,$e(),wt||z(at,0))});Xe.observe(n),$e(),z("perspectiva",0);let st=null,kt=280,Ct=900;function Rt(D,W){let te=je[D];te.count++,!a()&&(te.pulses.push({t0:performance.now()+W}),te.pulses.length>te.pool.length&&te.pulses.shift())}function Zt(D){let W=D.q;W==null?(Ge!==0||wn.size)&&Ya(0):W!==Ge&&Ya(W),$.forEach((xe,_e)=>{let Ue=W!=null&&W<=9&&_e<W;xe.material.color.set(Ue?"#e4c251":"#7fd18b"),xe.material.emissive.set(Ue?"#5a4508":"#1d5a27")});for(let xe of"abcdefg")H[xe].material=D.segments.includes(xe)?O:G;for(let[xe,_e]of Object.entries(Lt)){let Ue=D[xe]===1;_e.led.material=Ue?_e.on:_e.off,_e.halo.material.opacity=Ue?.95:0}ut.draw(W==null?"Q INDEFINIDO":W>9?"INV\xC1LIDO":W===9?"LLENO":`LIBRES ${9-W}`,W===9?"#ff6b5e":"#e4c251");let te={"cable-E":D.ENTRADA,"cable-S":D.SALIDA,"cable-CLK":D.CLK,"cable-LE":D.LE,"cable-LS":D.LS,"cable-UP":D.UP,"cable-DN":D.DN,"cable-Q":W?1:0,"cable-SEG":D.segments?1:0};for(let[xe,_e]of Object.entries(je))_e.level=te[xe]===1?1:0,_e.tubeMat.emissiveIntensity=_e.level?1.1:.05,_e.tubeMat.color.set(_e.level?_e.color:"#2f3530");if(st){let xe=[];if(D.ENTRADA===1&&st.ENTRADA!==1&&(xe.push("cable-E"),mt.ENTRADA.press=1),D.SALIDA===1&&st.SALIDA!==1&&(xe.push("cable-S"),mt.SALIDA.press=1),D.CLK===1&&st.CLK!==1&&(xe.push("cable-CLK"),mt.CLK.press=1),D.LE!==st.LE&&xe.push("cable-LE"),D.LS!==st.LS&&xe.push("cable-LS"),D.UP!==st.UP&&xe.push("cable-UP"),D.DN!==st.DN&&xe.push("cable-DN"),D.q!==st.q&&xe.push("cable-Q"),D.segments!==st.segments&&xe.push("cable-SEG"),xe.length){let _e=Math.min(...xe.map(Ue=>je[Ue].stage));for(let Ue of xe)Rt(Ue,(je[Ue].stage-_e)*kt)}}st={...D},n.setAttribute("aria-label",`Estacionamiento 3D: ${W!=null&&W<=9?W:"estado indefinido"} de 9 plazas ocupadas. Autos, barrera y pulsos son representaci\xF3n did\xE1ctica; el aforo cambia en el flanco de reloj.`)}function qe(D){for(let W of Object.values(je))W.pool.forEach(te=>{te.visible=!1}),W.pulses=W.pulses.filter(te=>D-te.t0<Ct),W.pulses.forEach((te,xe)=>{let _e=(D-te.t0)/Ct;if(_e<0)return;let Ue=W.pool[xe];Ue.visible=!0,W.path.getPointAt(Math.min(1,_e),Ue.position),Ue.position.y+=.12});for(let W of Object.values(mt))W.press=Math.max(0,W.press-.05),W.cap.position.y=.47-W.press*.12,W.cap.material.emissiveIntensity=.15+W.press*1.2}let jt=new jr,St=new we,Dn=null,Gt=null,Ma=D=>{Dn=D},Xn=()=>{Dn=null,Gt&&(Gt=null,e?.(null))};s.domElement.addEventListener("pointermove",Ma),s.domElement.addEventListener("pointerleave",Xn);let Ei=D=>{for(let W=D;W;W=W.parent)if(W.visible===!1&&!W.userData.info?.startsWith?.("cable"))return!1;return!0};function yt(){if(!Dn)return;let D=Dn;Dn=null;let W=s.domElement.getBoundingClientRect();St.set((D.clientX-W.left)/W.width*2-1,-((D.clientY-W.top)/W.height)*2+1),jt.setFromCamera(St,o);let te=jt.intersectObjects(T,!1).find(_e=>_e.object.userData.info.startsWith("cable")||Ei(_e.object)),xe=te?te.object.userData.info:null;s.domElement.style.cursor=xe?"help":"",(xe||Gt)&&(Gt=xe,e?.(xe?{key:xe,x:D.clientX,y:D.clientY}:null))}let Ht=!0,pn=0,Pt=performance.now();function Wt(){if(it)return;let D=performance.now(),W=Math.min(.1,(D-Pt)/1e3);Pt=D,fn!==Nn&&(fn=a()?Nn:Wi.clamp(fn+Math.sign(Nn-fn)*W*1.4,0,1),Math.abs(fn-Nn)<.01&&(fn=Nn),Za(fn)),Zs(D),qe(D);for(let[xe,_e]of be.entries())_e.userData.beam.material.opacity=wn.has(xe)?.6*fn:0;let te=wn.size?-Math.PI*.43:0;ue.rotation.x=a()?0:Wi.lerp(ue.rotation.x,te,.12),Qe(D),yt(),s.render(r,o),pn++}return s.setAnimationLoop(Wt),{update:Zt,accepted:yo,reset(){Ya(0)},sync(D){Ya(D??0)},setPreset:z,setCinematic(D){bt=!!D,!bt&&wt&&(wt=null,t?.(!1),z(at,900))},setNight(D,W=!1){Nn=D?1:0,(W||a())&&(fn=Nn,Za(fn))},setInset(D,W=0){let te=Math.max(0,Math.round(D)),xe=Math.max(0,Math.round(W));te===Ee&&xe===Je||(Ee=te,Je=xe,$e(),wt||z(at,500))},setQuality:Be,frameCount:()=>pn,isActive:()=>Ht,glContext:()=>s.getContext(),setActive(D){D!==Ht&&(Ht=D,s.setAnimationLoop(D?Wt:null),D&&(Pt=performance.now(),$e()))},stats(){return{webgl:s.getContext()instanceof WebGL2RenderingContext,drawCalls:s.info.render.calls,triangles:s.info.render.triangles,visibleCars:be.filter(D=>D.visible).length,targetCars:Ge<=9?Ge:0,movingCars:wn.size,slots:$.length,night:Nn===1,nightLevel:fn,preset:at,cinematic:bt,following:!!wt?.on,active:Ht,frames:pn,pulses:Object.fromEntries(Object.entries(je).map(([D,W])=>[D,W.count])),activePulses:Object.values(je).reduce((D,W)=>D+W.pulses.length,0),canvas:{w:s.domElement.width,h:s.domElement.height},pixelRatio:s.getPixelRatio(),quality:Pe.level,shadows:s.shadowMap.enabled,sunCastShadow:h.castShadow,shadowMapSize:h.shadow.mapSize.x,lampLights:ce?ce.filter(D=>D.visible).length:0,decor:ie.visible,segments:Object.entries(H).filter(([,D])=>D.material===O).map(([D])=>D).join(""),leds:Object.fromEntries(Object.entries(Lt).map(([D,W])=>[D,W.led.material===W.on?1:0])),carTypes:be.map(D=>D.userData.type),carColors:be.map(D=>D.userData.color)}},dispose(){it=!0,wn.clear(),i.removeEventListener("change",js),Xe.disconnect(),s.domElement.removeEventListener("pointermove",Ma),s.domElement.removeEventListener("pointerleave",Xn),l.dispose(),s.setAnimationLoop(null),h.shadow.map?.dispose(),s.dispose()}}}var Qs=[["CLK","#ff8f5e"],["ENTRADA","#f1c84a"],["SALIDA","#6fcff5"],["LE","#f1c84a"],["LS","#6fcff5"],["UP","#9be27a"],["DN","#ff9f9f"],["Q3","#e9e6cf"],["Q2","#e9e6cf"],["Q1","#e9e6cf"],["Q0","#e9e6cf"],["Q","#e4c251","bus"],["LLENO","#ff5a4e"],["VACIO","#3ee06a"],["CONFLICTO","#ffb020"],["RECHAZO","#ff7a1a"]],tb={VACIO:"VAC\xCDO",Q:"Q (dec)"},Mp=4e3;function wp(n,{onCursor:e}={}){let t=[],i=30,a=0,s=!0,r=null,o=!0,l=!1,c=null,u=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim(),f=()=>({bg:u("--chrono-bg")||"#141815",fg:u("--chrono-fg")||"#e9e6cf",dim:u("--chrono-dim")||"#9aa294",zero:u("--chrono-zero")||"#7d857a",grid:u("--chrono-grid")||"rgba(233,230,207,0.12)",gridSoft:u("--chrono-grid-soft")||"rgba(233,230,207,0.04)",stripe:u("--chrono-stripe")||"rgba(255,255,255,0.025)",rule:u("--chrono-rule")||"rgba(233,230,207,0.08)",sep:u("--chrono-sep")||"rgba(228,194,81,0.5)",busText:u("--chrono-bus-text")||"#f4efcf",line:parseFloat(u("--chrono-line"))||2.2,scale:parseFloat(u("--chrono-scale"))||1}),h=n.getContext("2d");function p(v){let _={step:t.length?t.at(-1).step+1:0,t:performance.now()};for(let[x]of Qs)_[x]=x==="Q"?v.q:v[x];let M=t.at(-1);return M&&Qs.every(([x])=>M[x]===_[x])?!1:(t.push(_),t.length>Mp&&t.splice(0,t.length-Mp),o=!0,!0)}function g(){let v=Math.min(devicePixelRatio||1,2),_=n.clientWidth,M=n.clientHeight;(n.width!==Math.round(_*v)||n.height!==Math.round(M*v))&&(n.width=Math.round(_*v),n.height=Math.round(M*v));let x=f(),w=Math.round(34*x.scale),C=(M-w-8)/Qs.length,N=Math.round(Math.max(13,Math.min(17*x.scale,C*.42*x.scale)));h.font=`700 ${N}px "Segoe UI", Arial, sans-serif`;let k=Math.ceil(Math.max(118,h.measureText("CONFLICTO").width+N*2.4+22)),Q=_-k-14,P=Math.max(1,Math.floor(Q/i));return{dpr:v,w:_,h:M,labelW:k,top:w,rowH:C,plotW:Q,visibleSteps:P,fontPx:N,t:x}}function T(v){let _=Math.max(0,t.length-v.visibleSteps);return s&&(a=_),a=Math.max(0,Math.min(a,_)),_}function m(){let v=g(),_=n.getContext("2d");_.setTransform(v.dpr,0,0,v.dpr,0,0);let M=T(v),x=v.t,w=v.fontPx;_.fillStyle=x.bg,_.fillRect(0,0,v.w,v.h),_.font=`600 ${Math.max(11,w-3)}px Consolas, "Cascadia Code", monospace`,_.textAlign="center",_.textBaseline="middle";let L=Math.max(1,Math.ceil(56/i));for(let N=0;N<=v.visibleSteps;N++){let k=a+N,Q=v.labelW+N*i;if(k>t.length)break;_.strokeStyle=k%L===0?x.grid:x.gridSoft,_.beginPath(),_.moveTo(Q+.5,v.top-6),_.lineTo(Q+.5,v.h-6),_.stroke(),k%L===0&&k<t.length&&(_.fillStyle=x.dim,_.fillText(String(t[k].step),Q+i/2,v.top/2-2))}_.textAlign="left",_.fillStyle=x.dim,_.fillText("paso",10,v.top/2-2);let C=r!=null&&t[r]?t[r]:t.at(-1);if(Qs.forEach(([N,k,Q],P)=>{let V=v.top+P*v.rowH,J=V+v.rowH*.2,$=V+v.rowH*.8;if(P%2===0&&(_.fillStyle=x.stripe,_.fillRect(0,V,v.w,v.rowH)),_.fillStyle=x.fg,_.font=`700 ${w}px "Segoe UI", Arial, sans-serif`,_.textAlign="left",_.textBaseline="middle",_.fillText(tb[N]||N,10,V+v.rowH/2),C){let ge=C[N];_.font=`700 ${w}px Consolas, "Cascadia Code", monospace`,_.textAlign="right",_.fillStyle=ge===1||Q==="bus"&&ge!=null?k:x.zero,_.fillText(ge==null?"x":String(ge),v.labelW-10,V+v.rowH/2)}if(_.save(),_.beginPath(),_.rect(v.labelW,V,v.plotW,v.rowH),_.clip(),Q==="bus"){let ge=a;for(let j=a;j<=Math.min(t.length,a+v.visibleSteps+1);j++)if(j===t.length||j===a+v.visibleSteps+1||t[j][N]!==t[ge][N]){if(j>ge){let ue=v.labelW+(ge-a)*i+1,Ce=v.labelW+(j-a)*i-1,Ne=(J+$)/2,oe=Math.min(5,(Ce-ue)/3);_.beginPath(),_.moveTo(ue,Ne),_.lineTo(ue+oe,J),_.lineTo(Ce-oe,J),_.lineTo(Ce,Ne),_.lineTo(Ce-oe,$),_.lineTo(ue+oe,$),_.closePath(),_.fillStyle="rgba(228,194,81,0.16)",_.fill(),_.strokeStyle=k,_.lineWidth=2,_.stroke(),Ce-ue>w*.9&&(_.fillStyle=x.busText,_.textAlign="center",_.font=`700 ${w}px Consolas, monospace`,_.fillText(t[ge][N]==null?"x":String(t[ge][N]),(ue+Ce)/2,Ne+1))}ge=j}}else{_.beginPath();let ge=null;for(let j=a;j<Math.min(t.length,a+v.visibleSteps+1);j++){let pe=t[j][N],ue=pe===1?J:$,Ce=v.labelW+(j-a)*i,Ne=Ce+i;pe===1&&(_.fillStyle=k+"2e",_.fillRect(Ce,J,i,$-J)),ge==null?_.moveTo(Ce,ue):ge!==ue&&_.lineTo(Ce,ue),_.lineTo(Ne,ue),ge=ue}_.strokeStyle=k,_.lineWidth=x.line,_.stroke()}_.restore(),_.strokeStyle=x.rule,_.beginPath(),_.moveTo(0,V+v.rowH+.5),_.lineTo(v.w,V+v.rowH+.5),_.stroke()}),_.strokeStyle=x.sep,_.beginPath(),_.moveTo(v.labelW+.5,0),_.lineTo(v.labelW+.5,v.h),_.stroke(),r!=null&&r>=a&&r<a+v.visibleSteps+1){let N=v.labelW+(r-a+.5)*i;_.strokeStyle=x.fg,_.setLineDash([4,4]),_.lineWidth=1.5,_.beginPath(),_.moveTo(N,v.top-8),_.lineTo(N,v.h),_.stroke(),_.setLineDash([])}return t.length||(_.fillStyle=x.dim,_.textAlign="center",_.font=`600 ${w+2}px "Segoe UI", sans-serif`,_.fillText("Sin muestras todav\xEDa: usa ENTRADA, SALIDA o CLK.",v.labelW+v.plotW/2,v.h/2)),o=!1,{maxStart:M,visibleSteps:v.visibleSteps}}function d(){if(l&&o){let v=m();e?.({cursor:r,start:a,total:t.length,follow:s,...v,px:i})}requestAnimationFrame(d)}requestAnimationFrame(d),new ResizeObserver(()=>{o=!0}).observe(n);let b=v=>{let _=g(),M=n.getBoundingClientRect(),x=v.clientX-M.left;if(x<_.labelW)return null;let w=a+Math.floor((x-_.labelW)/i);return w<t.length?w:null};n.addEventListener("pointermove",v=>{if(c){let M=Math.round((c.x-v.clientX)/i);s=!1,a=Math.max(0,c.start+M),o=!0;return}let _=b(v);_!==r&&(r=_,o=!0)}),n.addEventListener("pointerleave",()=>{r=null,c=null,o=!0}),n.addEventListener("pointerdown",v=>{c={x:v.clientX,start:a},n.setPointerCapture?.(v.pointerId)}),n.addEventListener("pointerup",()=>{c=null}),n.addEventListener("wheel",v=>{v.preventDefault(),v.ctrlKey||v.metaKey?y.zoom(v.deltaY<0?1.25:.8):(s=!1,a=Math.max(0,a+Math.sign(v.deltaY||v.deltaX)*Math.max(1,Math.round(180/i))),o=!0)},{passive:!1});let y={record:p,samples:()=>t,count:()=>t.length,setVisible(v){l=v,o=!0},zoom(v){i=Math.max(6,Math.min(120,i*v)),o=!0},fit(){let v=g();i=Math.max(4,Math.min(120,v.plotW/Math.max(1,t.length))),s=!0,o=!0},scrollTo(v){let _=g();s=v>=.999,a=Math.round(v*Math.max(0,t.length-_.visibleSteps)),o=!0},follow(){s=!0,o=!0},clear(v){t.length=0,r=null,a=0,s=!0,v&&p(v),o=!0},state:()=>({count:t.length,pxPerStep:i,start:a,follow:s,cursor:r}),redraw(){o=!0},csv(){return[["paso",...Qs.map(([_])=>_==="Q"?"Q_dec":_)].join(","),...t.map(_=>[_.step,...Qs.map(([M])=>_[M]==null?"x":_[M])].join(","))].join(`\r
`)},png(){return m(),n.toDataURL("image/png")}};return y}var ri=[{title:"Reinicio",text:"RESET es as\xEDncrono: el contador vuelve a 0000 sin esperar al reloj y se borran LE, LS, CONFLICTO y RECHAZO. El estacionamiento empieza vac\xEDo, por eso VAC\xCDO = 1.",run:async n=>{n.reset()},expect:{q:0,VACIO:1}},{title:"Llega un auto",text:"ENTRADA env\xEDa un pulso con CLK = 0. El latch SR del bloque captura lo memoriza: LE = 1 aunque el bot\xF3n ya se solt\xF3. El conteo sigue en 0: nada cambia hasta el flanco de reloj.",run:async n=>{n.entry()},expect:{q:0,LE:1,UP:1}},{title:"Flanco de reloj",text:"CLK sube de 0 a 1. Como LE = 1, el control activa UP y los flip-flops JK pasan de 0000 a 0001: el display muestra 1. El mismo flanco consume la solicitud (LE vuelve a 0).",run:async n=>{n.clock()},expect:{q:1,LE:0}},{title:"Otra entrada",text:"Nueva solicitud y nuevo flanco: 0001 \u2192 0010. Cada solicitud aceptada suma exactamente uno por flanco. Estos botones generan pulsos; mantener una entrada f\xEDsica activa durante varios ciclos podr\xEDa volver a capturarla.",run:async(n,e)=>{n.entry(),await e(1300),n.clock()},expect:{q:2}},{title:"Sale un auto",text:"SALIDA captura LS = 1. En el flanco el control activa DN y el contador baja de 2 a 1.",run:async(n,e)=>{n.exit(),await e(1300),n.clock()},expect:{q:1}},{title:"Entrada y salida a la vez",text:"LE = LS = 1 en el mismo flanco: el control no activa UP ni DN y el bloque eventos registra CONFLICTO = 1. El aforo se mantiene en 1.",run:async(n,e)=>{n.both(),await e(1300),n.clock()},expect:{q:1,CONFLICTO:1}},{title:"3 entran y 1 sale",text:"Llegan tres autos y luego sale uno: cada veh\xEDculo tiene su propio pulso y su propio flanco de reloj (1 \u2192 2 \u2192 3 \u2192 4 \u2192 3). El sistema procesa un veh\xEDculo por pulso de reloj: si dos pulsaran antes del mismo flanco, el latch s\xF3lo guardar\xEDa LE = 1 una vez. Este dise\xF1o supone una solicitud por carril y ciclo. Una barrera y un reloj r\xE1pido ayudan a separar veh\xEDculos, pero un montaje f\xEDsico necesitar\xEDa adem\xE1s acondicionar y sincronizar las se\xF1ales de los sensores; esta simulaci\xF3n no demuestra eso.",run:async(n,e)=>{for(let t=0;t<3;t++)n.entry(),await e(500),n.clock(),await e(800);n.exit(),await e(500),n.clock()},expect:{q:3,LE:0,LS:0,CONFLICTO:0,RECHAZO:0}},{title:"Rechazo con el estacionamiento vac\xEDo",text:"RESET deja el aforo en 0. Una SALIDA con VAC\xCDO = 1 no puede restar: DN queda en 0 y el flanco marca RECHAZO = 1.",run:async(n,e)=>{n.reset(),await e(1100),n.exit(),await e(1300),n.clock()},expect:{q:0,RECHAZO:1}},{title:"Llenar hasta 9",text:"Nueve entradas seguidas, cada una con su flanco: 1, 2, \u2026 9. Al llegar a 1001 (9) el bloque estado enciende LLENO.",run:async(n,e)=>{for(let t=0;t<9;t++)n.entry(),await e(260),n.clock(),await e(420)},expect:{q:9,LLENO:1}},{title:"Rechazo con el estacionamiento lleno",text:"Con LLENO = 1 una nueva ENTRADA no se cuenta: UP queda en 0, el aforo sigue en 9 y el flanco marca RECHAZO = 1.",run:async(n,e)=>{n.entry(),await e(1300),n.clock()},expect:{q:9,RECHAZO:1}},{title:"Fin: reinicio",text:"RESET vuelve todo a 0. Repite la demo o prueba t\xFA: E entrada, S salida, C reloj, R reset.",run:async n=>{n.reset()},expect:{q:0,VACIO:1}}];function Ep({actions:n,logic:e,onState:t,dwellFor:i=a=>Math.max(6500,a.text.length*38)}){let a=-1,s=0,r=!1,o=!1,l=0,c=null,u=!1,f=()=>({active:a>=0,index:a,total:ri.length,playing:r,running:o,step:ri[a]??null,finishedAt:l,dwell:a>=0?i(ri[a]):0}),h=()=>t?.(f());function p(b,y){return new Promise(v=>{if(u||b<=0){v(y===s);return}setTimeout(()=>v(y===s),b)})}function g(){if(clearTimeout(c),!r||o||a<0)return;let b=ri[a];c=setTimeout(()=>{r&&!o&&m(a+1)},i(b))}async function T(b,y){o=!0,h();let v=_=>p(_,y);await ri[b].run(n,async _=>{if(!await v(_))throw Error("cancel")}),y===s&&(o=!1,l=performance.now(),h(),g())}async function m(b){if(clearTimeout(c),b>=ri.length){d();return}b=Math.max(0,b);let y=++s;if(!(b===0||b===a+1&&!o)){n.quiet(!0),u=!0;try{for(let _=0;_<b;_++)await ri[_].run(n,async()=>{})}finally{u=!1,n.quiet(!1)}}a=b,o=!1;try{await T(b,y)}catch(_){if(_.message!=="cancel")throw _}}function d(){clearTimeout(c),s++,a=-1,r=!1,o=!1,h()}return{start(){r=!0,m(0)},next(){m(a+1)},prev(){m(Math.max(0,a-1))},toggle(){if(a<0){r=!0,m(0);return}r=!r,h(),g()},pause(){r=!1,clearTimeout(c),h()},exit:d,state:f,verify(b=a){let y=ri[b]?.expect??{},v=e.snapshot();return Object.entries(y).every(([_,M])=>v[_]===M)}}}var ma={captura:["captura","Memoria de solicitudes. Dos latch SR guardan los pulsos de ENTRADA y SALIDA mientras CLK = 0 y RESET = 0; salen como LE y LS. El flanco de reloj los borra."],latch_SR:["latch_SR","Biestable SR con compuertas NOR. S = 1 fija la salida en 1 y la conserva al soltar el pulso; R = 1 la borra."],control:["control","L\xF3gica combinacional de decisi\xF3n. Con LE, LS, LLENO y VAC\xCDO genera UP (sumar), DN (restar), CONF (LE y LS a la vez) y RECH (entrada en 9 o salida en 0)."],contador_JK:["contador_JK","Contador s\xEDncrono de 4 bits con flip-flops JK. En cada flanco de subida aplica UP o DN; RESET lo lleva a 0000 de forma as\xEDncrona."],logica_JK:["logica_JK","Ecuaciones de excitaci\xF3n J/K de cada bit, simplificadas por mapas de Karnaugh para contar hacia arriba o hacia abajo."],estado:["estado","Detector de extremos: LLENO = 1 cuando Q = 1001 (9) y VAC\xCDO = 1 cuando Q = 0000 (0)."],eventos:["eventos","Registra CONFLICTO y RECHAZO en flip-flops: el indicador se conserva hasta el siguiente flanco o RESET."],bcd_7seg:["bcd_7seg","Decodificador BCD a 7 segmentos: convierte Q3..Q0 en los segmentos a\u2013g del display."],ENTRADA:["ENTRADA (E)","Pulsador de solicitud de entrada. Es un pulso: al soltarlo, la solicitud queda guardada en LE."],SALIDA:["SALIDA (S)","Pulsador de solicitud de salida. Es un pulso: al soltarlo, la solicitud queda guardada en LS."],CLK:["CLK","Reloj del sistema. S\xF3lo el flanco de subida (0 \u2192 1) cambia el conteo; con CLK = 1 la captura est\xE1 bloqueada."],RESET:["RESET","Reinicio as\xEDncrono: Q = 0000, borra LE, LS, CONFLICTO y RECHAZO sin esperar al reloj."],LE:["LE","Latch de entrada: 1 = hay una solicitud de entrada pendiente para el pr\xF3ximo flanco."],LS:["LS","Latch de salida: 1 = hay una solicitud de salida pendiente para el pr\xF3ximo flanco."],UP:["UP","Salida del bloque control: 1 = el pr\xF3ximo flanco suma un auto (s\xF3lo LE, y no LLENO)."],DN:["DN","Salida del bloque control: 1 = el pr\xF3ximo flanco resta un auto (s\xF3lo LS, y no VAC\xCDO)."],Q:["Q3..Q0","Estado del contador en BCD (0000 a 1001). Es el aforo: cu\xE1ntos autos hay dentro."],LLENO:["LLENO","Bloque estado: 1 cuando Q = 9. Bloquea nuevas entradas."],VACIO:["VAC\xCDO","Bloque estado: 1 cuando Q = 0. Bloquea nuevas salidas."],CONFLICTO:["CONFLICTO","Bloque eventos: 1 si en el \xFAltimo flanco hab\xEDa LE = LS = 1. El conteo no cambia."],RECHAZO:["RECHAZO","Bloque eventos: 1 si el \xFAltimo flanco pidi\xF3 entrar con LLENO o salir con VAC\xCDO."],caseta:["Caseta de control","Representaci\xF3n did\xE1ctica de la entrada. Los pulsadores ENTRADA, SALIDA y CLK son los de la interfaz: no hay sensores reales."],barrera:["Barrera","Animaci\xF3n did\xE1ctica: se levanta mientras un auto aceptado entra o sale. No es una salida del circuito."],pulsadores:["Pulsadores","ENTRADA, SALIDA y CLK: las mismas acciones que los botones del panel y las teclas E, S y C."],display:["Display de 7 segmentos","Muestra Q en decimal. Cada segmento a\u2013g lo enciende el bloque bcd_7seg."],totem:["T\xF3tem de aforo","Display de 7 segmentos y LEDs VAC\xCDO, LLENO, CONFLICTO y RECHAZO, conectados a las se\xF1ales reales de la simulaci\xF3n."],plazas:["Plazas","Nueve plazas numeradas. Los autos representan el conteo total, no sensores por plaza."],auto:["Auto","Representaci\xF3n did\xE1ctica del aforo: un auto aceptado recorre el carril cuando el flanco cambia Q."],"cable-E":["Cable ENTRADA \u2192 captura","Un pulso luminoso viaja cuando cambia LE (la solicitud de entrada queda capturada o se consume)."],"cable-S":["Cable SALIDA \u2192 captura","Un pulso luminoso viaja cuando cambia LS."],"cable-CLK":["Cable CLK \u2192 contador","Un pulso viaja en cada flanco de subida del reloj."],"cable-LE":["LE: captura \u2192 control","Solicitud de entrada memorizada. Brilla mientras LE = 1."],"cable-LS":["LS: captura \u2192 control","Solicitud de salida memorizada. Brilla mientras LS = 1."],"cable-UP":["UP: control \u2192 contador","Orden de sumar. Brilla mientras UP = 1."],"cable-DN":["DN: control \u2192 contador","Orden de restar. Brilla mientras DN = 1."],"cable-Q":["Q3..Q0: contador \u2192 bcd_7seg","Bus de 4 bits con el estado. Un pulso viaja cuando cambia Q."],"cable-SEG":["a\u2013g: bcd_7seg \u2192 display","Segmentos del display. Un pulso viaja cuando cambia el n\xFAmero mostrado."],presenter:["Modo presentador (M)","Texto y n\xFAmeros m\xE1s grandes para el proyector y un aviso grande del \xFAltimo evento: entrada, salida, RECHAZO, CONFLICTO o RESET."],contrast:["Alto contraste (K)","Paleta de contraste alto (WCAG AA) en toda la aplicaci\xF3n: barra, panel, pesta\xF1as y cronograma."],sound:["Sonidos (U)","Sonidos sintetizados en el navegador: barrera al aceptar, clic en cada flanco de reloj y alerta en RECHAZO o CONFLICTO. Desactivados por defecto."]};function $s(n){let e=ma[n];if(!e)return null;let t=i=>String(i).replace(/[&<>]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[a]);return`<strong>${t(e[0])}</strong><span>${t(e[1])}</span>`}var Pn=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Tp({logic:n,els:e,tooltip:t}){let i=n.engine,a=null,s=[],r=[];function o(d){let b=[["ENTRADA",d.ENTRADA],["SALIDA",d.SALIDA],["CLK",d.CLK],["RESET",d.RESET],["LE",d.LE],["LS",d.LS],["UP",d.UP],["DN",d.DN],["Q3..Q0",[d.Q3,d.Q2,d.Q1,d.Q0].join("")],["Q",d.q??"x"],["LLENO",d.LLENO],["VACIO",d.VACIO],["CONFLICTO",d.CONFLICTO],["RECHAZO",d.RECHAZO]];e.values.innerHTML=b.map(([y,v])=>`<div class="val${v===1?" on":""}" data-info="${y==="Q3..Q0"||y==="Q"?"Q":y}"><dt>${y==="VACIO"?"VAC\xCDO":y}</dt><dd>${Pn(v)}</dd></div>`).join("")}function l(){let d=[["main",[]],...s.map((b,y)=>[b,s.slice(0,y+1)])];e.crumbs.innerHTML=d.map(([b,y],v)=>v===d.length-1?`<span aria-current="page">${Pn(b)}</span>`:`<button type="button" class="crumb" data-path="${Pn(JSON.stringify(y))}">${Pn(b)}</button><span aria-hidden="true">\u203A</span>`).join("")}function c(d){Array.isArray(d)||(d=d?[d]:[]);let b=[],y=(v,_)=>{let M=v.label||v.id||v.name||v.circuit||String(v),x=Array.isArray(v.path)?v.path:[..._,M];b.push({name:M,circuit:v.circuit||v.name||M,path:x,depth:x.length}),(v.children||[]).forEach(w=>y(w,x))};return d.forEach(v=>y(v,[])),b}function u(){let d=[{name:"main",circuit:"main",path:[],depth:0},...r.filter(b=>b.path.length)];e.tree.innerHTML=d.map(b=>`<li data-d="${Math.min(4,Number(b.depth)||0)}"><button type="button" class="tree-item${JSON.stringify(b.path)===JSON.stringify(s)?" current":""}" data-path="${Pn(JSON.stringify(b.path))}" data-info="${Pn(b.circuit)}">${Pn(b.name)}${b.circuit!==b.name?` <small>${Pn(b.circuit)}</small>`:""}</button></li>`).join("")}function f(d){if(!i)return;s=d,a?.destroy?.(),e.svg.innerHTML="",a=i.api.renderCircuit(e.svg,i.sim,s),a.onEnter?.(y=>f(Array.isArray(y)?y:[...s,y])),a.onHover?.(y=>{if(!y){t.hide();return}if(typeof y=="string"){t.show($s(y)||`<strong>${Pn(y)}</strong>`,h.x,h.y);return}let v=y.circuit||y.label||y.name||y.kind,_=y.label||y.name||y.kind||"",M=ma[v]||ma[String(_).replace(/#\d+$/,"")],x=M?null:i.api.describe?.(v)||i.api.describe?.(y.kind),w=M?M[1]:x?typeof x=="string"?x:x.texto||x.text||"":"",L=y.value!=null&&y.value!==""?` = ${y.value}`:"";t.show(`<strong>${Pn(_)}${Pn(L)}</strong>${w?`<span>${Pn(w)}</span>`:""}`,y.x??h.x,y.y??h.y)}),a.fit?.(),g=T(),l(),u();let b=s.at(-1)||"main";e.help.innerHTML=ma[b]?`<strong>${Pn(b)}</strong> \u2014 ${Pn(ma[b][1])}`:"Pasa el cursor sobre un componente o cable para ver qu\xE9 es. Doble clic en un subcircuito para entrar."}let h={x:0,y:0};e.svg.addEventListener("pointermove",d=>{h.x=d.clientX,h.y=d.clientY}),e.root.addEventListener("click",d=>{let b=d.target.closest("[data-path]");b&&f(JSON.parse(b.dataset.path))});function p(d){if(!i||!a)return;if(a.zoom){a.zoom(d);return}let b=e.svg.viewBox.baseVal;if(!b||!b.width)return;let y=b.x+b.width/2,v=b.y+b.height/2,_=b.width/d,M=b.height/d;e.svg.setAttribute("viewBox",`${y-_/2} ${v-M/2} ${_} ${M}`)}e.zoomIn.onclick=()=>p(1.25),e.zoomOut.onclick=()=>p(.8),e.fit.onclick=()=>{a?.fit?.(),g=T()};let g="",T=()=>{let d=e.svg.getBoundingClientRect();return d.width>0&&d.height>0?`${Math.round(d.width)}x${Math.round(d.height)}`:""};function m(){let d=T();!a||!d||d===g||(g=d,a.fit?.())}if(typeof ResizeObserver=="function"&&new ResizeObserver(()=>requestAnimationFrame(m)).observe(e.svg),i){e.empty.hidden=!0,e.source.textContent="Fuente: Control_Aforo_Estacionamiento.circ (re-simulaci\xF3n fiel del archivo, no Logisim en ejecuci\xF3n). Halo amarillo: se\xF1ales y bloques que cambiaron en la \xFAltima acci\xF3n.";try{r=c(i.api.listInstances(i.project))}catch{r=[]}f([])}else{e.empty.hidden=!1,e.tree.innerHTML='<li class="tree-wait">Subcircuitos del archivo (se abrir\xE1n cuando cargue el motor):</li>'+["captura","latch_SR","control","estado","contador_JK","logica_JK","eventos","bcd_7seg"].map(d=>`<li><span class="tree-item disabled" data-info="${d}" tabindex="0">${d}</span></li>`).join(""),l();for(let d of[e.zoomIn,e.zoomOut,e.fit])d.disabled=!0;e.source.textContent=`Fuente l\xF3gica actual: ${n.source}. Los valores de la derecha son reales; el dibujo del .circ llega con el motor.`,e.help.textContent="La vista Circuito dibujar\xE1 el archivo .circ con su geometr\xEDa exacta. Mientras tanto, los valores de la simulaci\xF3n se actualizan en vivo."}return{update(d){o(d),a?.update?.()},setActive(d){d&&(a?.update?.(),requestAnimationFrame(m))},path:()=>[...s],changed:()=>a?.changed?.()??null,hasEngine:!!i}}var ga={control:{inputs:["LE","LS","LLENO","VACIO"],outputs:["UP","DN","CONF","RECH"]},estado:{inputs:["Q3","Q2","Q1","Q0"],outputs:["LLENO","VACIO"]},logica_JK:{inputs:["UP","DN","Q3","Q2","Q1","Q0"],outputs:["J3","K3","J2","K2","J1","K1","J0","K0"],internal:["INV"]},bcd_7seg:{inputs:["Q3","Q2","Q1","Q0"],outputs:["a","b","c","d","e","f","g"]}},yi=(n,e)=>Array.from({length:e},(t,i)=>n>>e-1-i&1),Ap=n=>n===1||n===0?n:n===!0?1:n===!1?0:n;function nb(n,e,t=ga[e].inputs,i=ga[e].outputs,a=ga[e]?.internal||[]){let s=new n.api.Simulation(n.project,e),r=[];for(let o=0;o<2**t.length;o++){let l=yi(o,t.length);t.forEach((u,f)=>s.set(u,l[f])),s.propagate();let c={};for(let u of i)c[u]=Ap(s.get(u));for(let u of a)try{c[u]=Ap(s.read([],u))}catch{}for(let u of i)if(c[u]!==0&&c[u]!==1)throw new Error(`${e}: ${u} = ${c[u]} con entradas ${l.join("")}`);r.push({m:o,in:Object.fromEntries(t.map((u,f)=>[u,l[f]])),out:c})}return r}var bi=(n,e)=>Number(n.some(t=>[...t].every((i,a)=>i==="-"||Number(i)===e[a])));function ib(n){let e=ga.control,t=ga.estado,i=ga.logica_JK,a=ga.bcd_7seg,s=Array.from({length:16},(c,u)=>{let f=yi(u,4);return{m:u,in:Object.fromEntries(e.inputs.map((h,p)=>[h,f[p]])),out:Object.fromEntries(e.outputs.map(h=>[h,bi(n.control[h].terms,f)]))}}),r=Array.from({length:16},(c,u)=>{let f=yi(u,4);return{m:u,in:Object.fromEntries(t.inputs.map((h,p)=>[h,f[p]])),out:{LLENO:bi(n.full.terms,f),VACIO:bi(n.empty.terms,f)}}}),o=Array.from({length:64},(c,u)=>{let f=yi(u,6),[h,p]=f,g=f.slice(2),T=bi(n.invalid.terms,g),m={};for(let d of"3210")m["J"+d]=Number(!T&&(h&&bi(n.up["J"+d].terms,g)||p&&bi(n.dn["J"+d].terms,g))),m["K"+d]=Number(T||h&&bi(n.up["K"+d].terms,g)||p&&bi(n.dn["K"+d].terms,g));return m.INV=T,{m:u,in:Object.fromEntries(i.inputs.map((d,b)=>[d,f[b]])),out:m}}),l=Array.from({length:16},(c,u)=>{let f=yi(u,4);return{m:u,in:Object.fromEntries(a.inputs.map((h,p)=>[h,f[p]])),out:Object.fromEntries(a.outputs.map(h=>[h,bi(n.segments[h].terms,f)]))}});return{control:s,estado:r,logica_JK:o,bcd_7seg:l}}function Cp(n,e){if(n&&n.api&&n.project)try{return{source:"circ",tables:Object.fromEntries(Object.keys(ga).map(t=>[t,nb(n,t)]))}}catch(t){console.error("Vista Dise\xF1o: no se pudieron simular los subcircuitos; se usan las ecuaciones.",t)}return{source:"equations",tables:ib(e)}}var ab=(n,e)=>n>9?null:e==="up"?(n+1)%10:(n-1+10)%10,sb={"00":[0,null],"01":[1,null],10:[null,1],11:[null,0]};function Rp(n,e,t,i){let a=ab(i,n);if(a===null)return!0;let s=i>>t&1,r=a>>t&1;return sb[`${s}${r}`][e==="J"?0:1]===null}var po=Array.from({length:16},(n,e)=>e).filter(n=>n>>1&1&&n&1),Ah=[10,11,12,13,14,15],Xs=[0,1,3,2],fo=["Q3","Q2","Q1","Q0"],rb=["LE","LS","LLENO","VAC\xCDO"],Ch=(n,e)=>Xs[n]<<2|Xs[e];function Rh(n){return[0,1,2,3].filter(e=>{let t=Xs[e],i=[t>>1&1,t&1];return[...n].every((a,s)=>a==="-"||Number(a)===i[s])})}function Lh(n){return n.length===4?[[0,3]]:n.length===2&&n[0]===0&&n[1]===3?[[3,3,"wrapR"],[0,0,"wrapL"]]:[[n[0],n.at(-1)]]}function Lp(n,e){let t=[],i=(l,c,u,f,h,p,g,T,m)=>{let d=Array.from({length:16},(v,_)=>{let M=yi(_,4);return{m:_,sim:g(_),dc:T(_),design:bi(p.terms,M)}}),b=d.filter(v=>!v.dc&&v.sim!==v.design).map(v=>v.m),y={Control:"subcircuito control",Estado:l==="est-INV"?"logica_JK (t\xFAnel INV)":"subcircuito estado","Subir (UP)":"logica_JK con UP = 1","Bajar (DN)":"logica_JK con DN = 1",Segmentos:"subcircuito bcd_7seg"}[c];t.push({id:l,group:c,where:y,title:u,name:f,vars:h,terms:p.terms.slice(),expression:p.expression,cells:d,coherent:b.length===0,mismatches:b,note:m})},a=n.control,s=n.estado,r=n.logica_JK,o=n.bcd_7seg;for(let l of["UP","DN","CONF","RECH"])i(`ctl-${l}`,"Control",l,l,rb,e.control[l],c=>a[c].out[l],c=>po.includes(c),"X: LLENO y VAC\xCDO no pueden valer 1 a la vez (estados 9 y 0).");i("est-LLENO","Estado","LLENO","LLENO",fo,e.full,l=>s[l].out.LLENO,l=>Ah.includes(l),"X: estados 10\u201315 no v\xE1lidos."),i("est-VACIO","Estado","VAC\xCDO","VAC\xCDO",fo,e.empty,l=>s[l].out.VACIO,l=>Ah.includes(l),"X: estados 10\u201315 no v\xE1lidos."),r[0].out.INV!==void 0&&i("est-INV","Estado","INV","INV",fo,e.invalid,l=>r[l].out.INV,()=>!1,"Detector de estados no v\xE1lidos: exacto, sin indiferencias.");for(let[l,c,u]of[["up","\u2191",32],["dn","\u2193",16]])for(let f of"3210")for(let h of"JK"){let p=e[l][h+f],g=Number(f);i(`${l}-${h}${f}`,l==="up"?"Subir (UP)":"Bajar (DN)",`${h}${f}${c}`,`${h}${f}`,fo,p,T=>r[u+T].out[h+f],T=>Rp(l,h,g,T),`Con ${l==="up"?"UP = 1, DN = 0":"UP = 0, DN = 1"}. X: excitaci\xF3n indiferente o estado 10\u201315 (el corrector INV fuerza J = 0, K = 1).`)}for(let l of"abcdefg")i(`seg-${l}`,"Segmentos",`Segmento ${l}`,l,fo,e.segments[l],c=>o[c].out[l],c=>Ah.includes(c),"X: c\xF3digos 10\u201315 fuera de BCD.");return t}function Pc(n,e){let t=e==="up"?32:e==="dn"?16:0;return Array.from({length:16},(i,a)=>{let s=n.logica_JK[t+a].out,r=0;for(let l of"3210"){let c=Number(l),u=a>>c&1,f=s["J"+l],h=s["K"+l];r|=(f&1-u|1-h&u)<<c}let o={};for(let l of"3210")for(let c of"JK")o[c+l]=e!=="none"&&a<=9&&Rp(e,c,Number(l),a);return{q:a,qn:r,jk:s,dc:o,inv:s.INV??+(a>9)}})}var ob="http://www.w3.org/2000/svg";function dt(n,e={},t=null,i){let a=document.createElementNS(ob,n);for(let s in e)e[s]!==void 0&&e[s]!==null&&a.setAttribute(s,e[s]);return i!==void 0&&(a.textContent=i),t&&t.appendChild(a),a}var Pp=["00","01","11","10"],lb=0,vt=90,Gn=120,In=120;function Np(n,e){n.replaceChildren();let t="km"+ ++lb;n.setAttribute("viewBox","0 0 500 500"),n.setAttribute("role","img"),n.setAttribute("aria-label",`Mapa de Karnaugh de ${e.title}: ${e.expression}`);let[i,a,s,r]=e.vars;dt("text",{x:Gn+2*vt,y:46,class:"km-var","text-anchor":"middle"},n,`${s} ${r}`),dt("text",{x:40,y:In+2*vt,class:"km-var","text-anchor":"middle",transform:`rotate(-90 40 ${In+2*vt})`},n,`${i} ${a}`);for(let h=0;h<4;h++)dt("text",{x:Gn+h*vt+vt/2,y:In-16,class:"km-gray","text-anchor":"middle"},n,Pp[h]),dt("text",{x:Gn-16,y:In+h*vt+vt/2,class:"km-gray","text-anchor":"end","dominant-baseline":"central"},n,Pp[h]);dt("line",{x1:Gn-46,y1:In-46,x2:Gn,y2:In,class:"km-diag"},n);let o=dt("g",{class:"km-cells"},n);for(let h=0;h<4;h++)for(let p=0;p<4;p++){let g=Ch(h,p),T=e.cells[g],m=T.dc?"x":T.sim?"one":"zero",d=dt("g",{class:`km-cell is-${m}`,"data-m":g,"data-dtip":"kcell"},o);dt("rect",{x:Gn+p*vt,y:In+h*vt,width:vt,height:vt,class:"km-bg"},d),dt("text",{x:Gn+p*vt+vt/2,y:In+h*vt+vt/2+4,class:"km-val","text-anchor":"middle","dominant-baseline":"central"},d,T.dc?"X":String(T.sim))}let l=dt("clipPath",{id:t+"c"},dt("defs",{},n));dt("rect",{x:Gn,y:In,width:4*vt,height:4*vt},l);let c=dt("g",{class:"km-groups","clip-path":`url(#${t}c)`},n);e.terms.forEach((h,p)=>{let g=Lh(Rh(h.slice(0,2))),T=Lh(Rh(h.slice(2))),m=7+6*(p%4),d=dt("g",{class:`km-group g${p%6}`,"data-term":p},c);for(let[b,y,v]of g)for(let[_,M,x]of T){let w=Gn+_*vt+m,L=In+b*vt+m,C=(M-_+1)*vt-2*m,N=(y-b+1)*vt-2*m;x==="wrapR"&&(C+=vt),x==="wrapL"&&(w-=vt,C+=vt),v==="wrapR"&&(N+=vt),v==="wrapL"&&(L-=vt,N+=vt),dt("rect",{x:w,y:L,width:C,height:N,rx:22,ry:22,class:"km-grect"},d)}}),dt("rect",{x:Gn,y:In,width:4*vt,height:4*vt,class:"km-frame"},n);let u=dt("g",{class:"km-idx"},n);for(let h=0;h<4;h++)for(let p=0;p<4;p++)dt("text",{x:Gn+p*vt+6,y:In+h*vt+5,class:"km-m","dominant-baseline":"hanging"},u,String(Ch(h,p)));let f=dt("rect",{x:Gn,y:In,width:vt,height:vt,rx:6,class:"km-live",visibility:"hidden"},n);return{mark(h){if(h==null||h<0){f.setAttribute("visibility","hidden");return}let p=Xs.indexOf(h>>2),g=Xs.indexOf(h&3);f.setAttribute("x",Gn+g*vt+2),f.setAttribute("y",In+p*vt+2),f.setAttribute("width",vt-4),f.setAttribute("height",vt-4),f.setAttribute("visibility","visible");for(let T of o.querySelectorAll(".is-live"))T.classList.remove("is-live");o.querySelector(`[data-m="${h}"]`)?.classList.add("is-live")}}}var Va=500,qs=440,Ga=290,Qi=52,cb=32,ub=-54,Ks=n=>(ub+cb*n)*Math.PI/180,Wa=(n,e)=>[Va+e*Math.cos(n),qs+e*Math.sin(n)],Mt=n=>Math.round(n*10)/10;function Ih(n,e,t,i=17){let[a,s]=e,[r,o]=t,l=Math.hypot(r,o)||1,c=r/l,u=o/l,f=a-c*i,h=s-u*i,p=-u*i*.55,g=c*i*.55;return dt("polygon",{points:`${Mt(a)},${Mt(s)} ${Mt(f+p)},${Mt(h+g)} ${Mt(f-p)},${Mt(h-g)}`,class:"st-head"},n)}function Ip(n,e,t,i,a,s,r){let o=Ks(e),l=Ks(t),c=(o+l)/2,[u,f]=Wa(c,Ga+i),[h,p]=Wa(o,Ga),[g,T]=Wa(l,Ga),m=(M,x,w,L,C)=>{let N=Math.hypot(w-M,L-x);return[M+(w-M)/N*C,x+(L-x)/N*C]},d=m(h,p,u,f,Qi+3),b=m(g,T,u,f,Qi+6),y=dt("g",{class:`st-edge ${a}`,...r},n);dt("path",{d:`M${Mt(d[0])},${Mt(d[1])} Q${Mt(u)},${Mt(f)} ${Mt(b[0])},${Mt(b[1])}`,class:"st-line"},y),Ih(y,b,[b[0]-u,b[1]-f]);let[v,_]=Wa(c,Ga+i*.62+(i>0?18:-18));return dt("text",{x:Mt(v),y:Mt(_),class:"st-elabel","text-anchor":"middle","dominant-baseline":"central"},y,s),y}function Ph(n,e,t,i,a,s,r=126){let[o,l]=Wa(Ks(e),Ga),c=.45,u=150,f=[o+Qi*Math.cos(t-c),l+Qi*Math.sin(t-c)],h=[o+(Qi+5)*Math.cos(t+c),l+(Qi+5)*Math.sin(t+c)],p=[o+u*Math.cos(t-.55),l+u*Math.sin(t-.55)],g=[o+u*Math.cos(t+.55),l+u*Math.sin(t+.55)],T=dt("g",{class:`st-edge st-loop ${i}`,...s},n);dt("path",{d:`M${Mt(f[0])},${Mt(f[1])} C${Mt(p[0])},${Mt(p[1])} ${Mt(g[0])},${Mt(g[1])} ${Mt(h[0])},${Mt(h[1])}`,class:"st-line"},T),Ih(T,h,[h[0]-g[0],h[1]-g[1]]);let m=Math.abs(Math.cos(t))<=.35,d=m?r+14:r,b=o+d*Math.cos(t),y=l+d*Math.sin(t);return dt("text",{x:Mt(b),y:Mt(y),class:"st-elabel","text-anchor":m?"middle":Math.cos(t)>0?"start":"end","dominant-baseline":"central"},T,a),T}function Dp(n){n.replaceChildren(),n.setAttribute("viewBox","0 0 1000 880"),n.setAttribute("role","img"),n.setAttribute("aria-label","Diagrama de estados del contador de aforo 0 a 9");let e=new Map,t=[],i=[],a=dt("g",{class:"st-edges"},n);for(let m=0;m<9;m++)e.set(`up-${m}`,Ip(a,m,m+1,78,"st-up","10",{"data-dtip":"edge","data-kind":"up","data-from":m,"data-to":m+1})),e.set(`dn-${m+1}`,Ip(a,m+1,m,-78,"st-dn","01",{"data-dtip":"edge","data-kind":"dn","data-from":m+1,"data-to":m}));for(let m=0;m<10;m++)e.set(`ret-${m}`,Ph(a,m,Ks(m),"st-ret","00 \xB7 11",{"data-dtip":"edge","data-kind":"ret","data-from":m,"data-to":m}));e.set("rech-0",Ph(a,0,-150*Math.PI/180,"st-rech","01",{"data-dtip":"edge","data-kind":"rech","data-from":0,"data-to":0},122)),e.set("rech-9",Ph(a,9,-30*Math.PI/180,"st-rech","10",{"data-dtip":"edge","data-kind":"rech","data-from":9,"data-to":9},122)),dt("text",{x:Va,y:98,class:"st-rechtag","text-anchor":"middle"},n,"RECHAZO");let s=dt("g",{class:"st-invalid","data-dtip":"invalid"},n);dt("rect",{x:Va-170,y:qs-70,width:340,height:190,rx:16,class:"st-invbox"},s),dt("text",{x:Va,y:qs-38,class:"st-invtitle","text-anchor":"middle"},s,"No v\xE1lidos (INV = 1)");for(let m=0;m<6;m++){let d=10+m,b=Va-115+m%3*115,y=qs+16+Math.floor(m/3)*64,v=dt("g",{class:"st-inode","data-q":d,"data-dtip":"node"},s);dt("circle",{cx:b,cy:y,r:27,class:"st-icirc"},v),dt("text",{x:b,y:y+1,class:"st-inum","text-anchor":"middle","dominant-baseline":"central"},v,String(d)),i[d]=v}let[r,o]=Wa(Ks(0),Ga),l=dt("g",{class:"st-edge st-inv","data-dtip":"edge","data-kind":"inv","data-from":"inv","data-to":0},a),c=[Va+80,qs-70],u=[Va+95,qs-175],f=Math.hypot(r-u[0],o-u[1]),h=[r-(r-u[0])/f*(Qi+6),o-(o-u[1])/f*(Qi+6)];dt("path",{d:`M${c[0]},${c[1]} Q${u[0]},${u[1]} ${Mt(h[0])},${Mt(h[1])}`,class:"st-line"},l),Ih(l,h,[h[0]-u[0],h[1]-u[1]]);let p=.25*c[0]+.5*u[0]+.25*h[0],g=.25*c[1]+.5*u[1]+.25*h[1];dt("text",{x:Mt(p-16),y:Mt(g),class:"st-elabel st-invlabel","text-anchor":"end","dominant-baseline":"central"},l,"INV \u2192 0000"),e.set("inv",l);let T=dt("g",{class:"st-nodes"},n);for(let m=0;m<10;m++){let[d,b]=Wa(Ks(m),Ga),y=dt("g",{class:"st-node","data-q":m,"data-dtip":"node"},T);dt("circle",{cx:Mt(d),cy:Mt(b),r:Qi,class:"st-circ"},y),dt("text",{x:Mt(d),y:Mt(b-9),class:"st-num","text-anchor":"middle","dominant-baseline":"central"},y,String(m)),dt("text",{x:Mt(d),y:Mt(b+25),class:"st-bin","text-anchor":"middle","dominant-baseline":"central"},y,m.toString(2).padStart(4,"0")),t[m]=y}return{nodes:t,edges:e,invNodes:i}}var $i=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Si=n=>n.toString(2).padStart(4,"0"),hb=n=>n===0||n===1,Op={VACIO:"VAC\xCDO"};function Up(n,e=!1){return n.split(" + ").map((t,i)=>{let a=t.split("\xB7").map(s=>s.endsWith("'")?`<span class="ov">${$i(s.slice(0,-1))}</span>`:$i(s)).join("\xB7");return e?`<span class="tg g${i%6}">${a}</span>`:a}).join(" + ")}var Fp=[["control","Control"],["jk","Excitaci\xF3n JK"],["kmap","Karnaugh"],["states","Estados"]],Nh=(n,e)=>{if(e)return"Imposible: LLENO y VAC\xCDO a la vez (X)";let t=n.out,i=n.in;return t.CONF?"CONFLICTO: no cambia":t.RECH?i.LE?"RECHAZO: est\xE1 lleno":"RECHAZO: est\xE1 vac\xEDo":t.UP?"Entra: sube (+1)":t.DN?"Sale: baja (\u22121)":"Sin solicitud: retiene"},Qa={up:"UP (subir)",dn:"DN (bajar)",none:"ninguno (retener)"};function Bp(n,e,{tooltip:t}={}){let i=t||{show(){},hide(){}},{source:a,tables:s}=Cp(e.engine,En),r=Lp(s,En),o={up:Pc(s,"up"),dn:Pc(s,"dn"),none:Pc(s,"none")},l=new Map(r.map(R=>[R.id,R])),c=r.every(R=>R.coherent),u=null,f="control",h=!0,p="ctl-UP",g=null,T="auto",m=null,d=null,b=-1,y=document.createElement("div");y.className="dz",y.setAttribute("data-source",a);let v=a==="circ"?"Tablas obtenidas simulando los subcircuitos del .circ; coinciden con el analizador de Logisim.":"Motor del .circ no disponible: tablas calculadas con las ecuaciones del dise\xF1o (src/equations.json), no simuladas.";y.innerHTML=`
  <header class="dz-head">
    <div class="dz-title">
      <h2>Dise\xF1o l\xF3gico <span class="dz-live">en vivo</span></h2>
      <p class="dz-source" data-src="${a}"><span class="dz-src-dot" aria-hidden="true"></span>${$i(v)}</p>
    </div>
    <div class="dz-tabs" role="tablist" aria-label="Partes del dise\xF1o">
      ${Fp.map(([R,G],O)=>`<button type="button" role="tab" id="dz-tab-${R}" data-dtab="${R}" aria-controls="dz-p-${R}" aria-selected="${O===0}" tabindex="${O===0?0:-1}">${G}</button>`).join("")}
    </div>
    <dl class="dz-now" aria-label="Se\xF1ales actuales">
      ${[["q","Q"],["LE","LE"],["LS","LS"],["LLENO","LLENO"],["VACIO","VAC\xCDO"],["UP","UP"],["DN","DN"]].map(([R,G])=>`<div data-k="${R}"><dt>${G}</dt><dd>\u2013</dd></div>`).join("")}
    </dl>
  </header>
  <div class="dz-body">
    <section class="dz-panel" role="tabpanel" id="dz-p-control" aria-labelledby="dz-tab-control">${x()}</section>
    <section class="dz-panel" role="tabpanel" id="dz-p-jk" aria-labelledby="dz-tab-jk" hidden>${w()}</section>
    <section class="dz-panel" role="tabpanel" id="dz-p-kmap" aria-labelledby="dz-tab-kmap" hidden>${L()}</section>
    <section class="dz-panel" role="tabpanel" id="dz-p-states" aria-labelledby="dz-tab-states" hidden>${C()}</section>
  </div>`,n.replaceChildren(y);let _=R=>y.querySelector(R),M=R=>[...y.querySelectorAll(R)];function x(){let R=["UP","DN","CONF","RECH"],G=s.control.map(O=>{let he=po.includes(O.m);return`<tr data-m="${O.m}" data-dtip="ctl"${he?' class="is-dc"':""}><td class="c-m">${O.m}</td>${["LE","LS","LLENO","VACIO"].map(ve=>`<td class="c-in b${O.in[ve]}">${O.in[ve]}</td>`).join("")}${R.map((ve,De)=>`<td class="c-out b${O.out[ve]}${De===0?" sep":""}">${O.out[ve]}</td>`).join("")}<td class="c-act">${$i(Nh(O,he))}</td></tr>`}).join("");return`<div class="dz-cols">
      <div class="dz-main">
        <div class="dz-eqs">${R.map(O=>`<div class="dz-eq" data-out="${O}"><span class="dz-eq-name">${O}</span><span class="dz-eq-expr">= ${Up(En.control[O].expression)}</span><span class="dz-bit" data-bit="${O}">\u2013</span></div>`).join("")}</div>
        <div class="dz-tablewrap" data-scroll="ctl"><table class="dz-table dz-ctl">
          <caption class="sr-only">Tabla de verdad del bloque de control</caption>
          <thead><tr><th class="c-m" scope="col">m</th><th scope="col">LE</th><th scope="col">LS</th><th scope="col">LLENO</th><th scope="col">VAC\xCDO</th><th scope="col" class="sep">UP</th><th scope="col">DN</th><th scope="col">CONF</th><th scope="col">RECH</th><th scope="col" class="c-act">En el pr\xF3ximo flanco</th></tr></thead>
          <tbody>${G}</tbody></table></div>
      </div>
      <aside class="dz-side">
        <div class="dz-card dz-card-now"><h3>Fila activa</h3><p class="dz-big" data-ctl-now>\u2013</p><p data-ctl-txt class="dz-p">\u2013</p></div>
        <div class="dz-card"><h3>C\xF3mo leerla</h3>
          <p class="dz-p">Entradas: solicitudes retenidas por los latch (<b>LE</b>, <b>LS</b>) y el estado del contador (<b>LLENO</b> = 9, <b>VAC\xCDO</b> = 0).</p>
          <p class="dz-p">Las salidas act\xFAan en el <b>pr\xF3ximo flanco de CLK</b>: UP/DN mueven el contador; CONF y RECH quedan registrados como CONFLICTO y RECHAZO.</p>
          <p class="dz-p dz-dim">Filas atenuadas: LLENO = VAC\xCDO = 1 no puede ocurrir; en el dise\xF1o son indiferencias (X). Se muestra lo que da el circuito real.</p></div>
      </aside></div>`}function w(){let R=G=>o[G].map(O=>{let he=[3,2,1,0].map(ve=>["J","K"].map(De=>{let Oe=De+ve;return`<td class="c-jk b${O.jk[Oe]}${De==="J"?" ff":""}${O.dc[Oe]?" was-x":""}" data-dtip="jkcell" data-k="${Oe}">${O.jk[Oe]}</td>`}).join("")).join("");return`<tr data-q="${O.q}" data-dtip="jk"${O.q>9?' class="is-inv"':""}><td class="c-dec">${O.q}</td>${[...Si(O.q)].map(ve=>`<td class="c-in b${ve}">${ve}</td>`).join("")}<td class="c-dec c-qd sep">${O.qn}</td><td class="c-qn">${Si(O.qn)}</td>${he}</tr>`}).join("");return`<div class="dz-cols">
      <div class="dz-main">
        <div class="dz-toolbar"><span class="dz-tlabel" id="dz-mode-l">Modo</span>
          <div class="dz-seg" role="radiogroup" aria-labelledby="dz-mode-l">
            ${[["auto","Autom\xE1tico"],["up","UP"],["dn","DN"],["none","Ninguno"]].map(([G,O],he)=>`<button type="button" role="radio" data-mode="${G}" aria-checked="${he===0}">${O}</button>`).join("")}
          </div>
          <span class="dz-modenote" data-modenote>\u2013</span></div>
        <div class="dz-tablewrap" data-scroll="jk"><table class="dz-table dz-jk">
          <caption class="sr-only">Tabla de transici\xF3n y excitaci\xF3n del contador</caption>
          <thead>
            <tr class="dz-th-group"><th colspan="5" scope="colgroup">Estado actual</th><th colspan="2" scope="colgroup" class="sep">Siguiente</th><th colspan="2" scope="colgroup" class="ff">FF3</th><th colspan="2" scope="colgroup" class="ff">FF2</th><th colspan="2" scope="colgroup" class="ff">FF1</th><th colspan="2" scope="colgroup" class="ff">FF0</th></tr>
            <tr><th scope="col">Q</th><th scope="col">Q3</th><th scope="col">Q2</th><th scope="col">Q1</th><th scope="col">Q0</th><th scope="col" class="sep">Q\u207A</th><th scope="col">Q3\u207AQ2\u207AQ1\u207AQ0\u207A</th>${[3,2,1,0].map(G=>`<th scope="col" class="ff">J${G}</th><th scope="col">K${G}</th>`).join("")}</tr>
          </thead>
          ${["up","dn","none"].map(G=>`<tbody data-tb="${G}"${G==="up"?"":" hidden"}>${R(G)}</tbody>`).join("")}
        </table></div>
      </div>
      <aside class="dz-side">
        <div class="dz-card dz-card-now"><h3>Ahora</h3><p class="dz-big" data-jk-now>\u2013</p><p class="dz-p" data-jk-txt>\u2013</p></div>
        <div class="dz-card"><h3>Excitaci\xF3n del flip-flop JK</h3>
          <table class="dz-table dz-ref"><thead><tr><th scope="col">Q \u2192 Q\u207A</th><th scope="col">J</th><th scope="col">K</th></tr></thead><tbody>
            <tr><td>0 \u2192 0</td><td>0</td><td class="xx">X</td></tr><tr><td>0 \u2192 1</td><td>1</td><td class="xx">X</td></tr>
            <tr><td>1 \u2192 0</td><td class="xx">X</td><td>1</td></tr><tr><td>1 \u2192 1</td><td class="xx">X</td><td>0</td></tr></tbody></table>
          <p class="dz-p dz-dim"><span class="dz-xmark" aria-hidden="true"></span> Celda marcada: era X en el dise\xF1o; se muestra el valor real del circuito.</p></div>
        <div class="dz-card"><h3>Ecuaciones finales</h3>
          <p class="dz-p dz-dim">Esta tabla analiza logica_JK por separado. En el sistema completo, el control bloquea UP en 9 y DN en 0: no hay salto circular entre 9 y 0.</p>
          <p class="dz-formula">J<sub>i</sub> = <span class="ov">INV</span>\xB7(UP\xB7J<sub>i</sub>\u2191 + DN\xB7J<sub>i</sub>\u2193)</p>
          <p class="dz-formula">K<sub>i</sub> = INV + UP\xB7K<sub>i</sub>\u2191 + DN\xB7K<sub>i</sub>\u2193</p>
          <p class="dz-formula">INV = Q3\xB7(Q2 + Q1)</p>
          <p class="dz-p dz-dim">Q\u207A = J\xB7<span class="ov">Q</span> + <span class="ov">K</span>\xB7Q con los J/K simulados.</p></div>
      </aside></div>`}function L(){return`<div class="dz-kgrid">
      <nav class="dz-kpick" aria-label="Elegir mapa">
        ${[...new Set(r.map(G=>G.group))].map(G=>`<div class="dz-kgroup"><h3>${$i(G)}</h3><div class="dz-chips">${r.filter(O=>O.group===G).map(O=>`<button type="button" class="dz-chip" data-map="${O.id}" aria-pressed="${O.id==="ctl-UP"}">${$i(O.group==="Segmentos"?O.name:O.title)}</button>`).join("")}</div></div>`).join("")}
      </nav>
      <div class="dz-kmain">
        <div class="dz-khead"><h3 data-ktitle>\u2013</h3><p class="dz-kexpr" data-kexpr>\u2013</p></div>
        <div class="dz-kfig"><svg class="dz-kmap" data-kmap xmlns="http://www.w3.org/2000/svg"></svg></div>
        <p class="dz-kok" data-kok>\u2013</p>
      </div>
      <aside class="dz-side">
        <div class="dz-card dz-card-now"><h3>Celda actual</h3><p class="dz-big" data-know>\u2013</p><p class="dz-p" data-ktxt>\u2013</p></div>
        <div class="dz-card"><h3>Leyenda</h3>
          <ul class="dz-legend">
            <li><span class="lg lg-one">1</span> salida en 1</li>
            <li><span class="lg lg-zero">0</span> salida en 0</li>
            <li><span class="lg lg-x">X</span> indiferente en el dise\xF1o</li>
            <li><span class="lg lg-live"></span> combinaci\xF3n actual</li>
            <li><span class="lg lg-grp"></span> grupo = t\xE9rmino de la ecuaci\xF3n</li>
          </ul>
          <p class="dz-p dz-dim" data-knote>\u2013</p></div>
      </aside></div>`}function C(){return`<div class="dz-cols dz-cols-states">
      <div class="dz-main dz-sfig"><svg class="dz-states" data-states xmlns="http://www.w3.org/2000/svg"></svg></div>
      <aside class="dz-side">
        <div class="dz-card dz-card-now"><h3>Estado actual</h3><p class="dz-big" data-st-now>\u2013</p></div>
        <div class="dz-card dz-card-last"><h3>\xDAltimo flanco</h3><p class="dz-p dz-strong" data-st-last>A\xFAn no hay flancos de reloj.</p></div>
        <div class="dz-card dz-card-next"><h3>Pr\xF3ximo flanco</h3><p class="dz-p dz-strong" data-st-next>\u2013</p></div>
        <div class="dz-card"><h3>Leyenda</h3>
          <ul class="dz-legend">
            <li><span class="lg lg-edge-last"></span> transici\xF3n del \xFAltimo flanco</li>
            <li><span class="lg lg-edge-next"></span> lo que har\xE1 el pr\xF3ximo flanco</li>
            <li><span class="lg lg-edge-rech"></span> RECHAZO (0 con salida, 9 con entrada)</li>
          </ul>
          <p class="dz-p dz-dim">Etiquetas = LE LS. 10: entra (+1) \xB7 01: sale (\u22121) \xB7 00: retiene \xB7 11: CONFLICTO (no cambia). No hay paso 9 \u2194 0: el aforo no es circular.</p></div>
      </aside></div>`}function N(R,G=!1){f=R;for(let O of M("[data-dtab]")){let he=O.dataset.dtab===R;O.setAttribute("aria-selected",String(he)),O.tabIndex=he?0:-1,he&&G&&O.focus()}for(let O of M(".dz-panel"))O.hidden=O.id!==`dz-p-${R}`;i.hide(),He(u)}let k=_(".dz-tabs");k.addEventListener("click",R=>{let G=R.target.closest("[data-dtab]");G&&N(G.dataset.dtab)}),k.addEventListener("keydown",R=>{let G=Fp.map(ve=>ve[0]),O=G.indexOf(f),he={ArrowRight:1,ArrowLeft:-1,Home:-O,End:G.length-1-O}[R.key];he!==void 0&&(R.preventDefault(),R.stopPropagation(),N(G[(O+he+G.length)%G.length],!0))});function Q(R){p=R;let G=l.get(R);for(let ve of M("[data-map]"))ve.setAttribute("aria-pressed",String(ve.dataset.map===R));_("[data-ktitle]").textContent=`Mapa de ${G.title} \xB7 ${G.where}`,_("[data-kexpr]").innerHTML=`<span class="dz-kname">${$i(G.title)}</span> = ${Up(G.expression,!0)}`;let O=G.cells.filter(ve=>!ve.dc).length,he=_("[data-kok]");he.dataset.ok=String(G.coherent),he.textContent=G.coherent?`\u2713 ${a==="circ"?"Tabla simulada":"Tabla"} = ecuaci\xF3n en ${O} de ${O} celdas definidas \xB7 ${G.terms.length} ${G.terms.length===1?"grupo":"grupos"} \xB7 ${16-O} X`:`\u2717 Incoherente con la ecuaci\xF3n en las celdas ${G.mismatches.join(", ")}`,_("[data-knote]").textContent=G.note,g=Np(_("[data-kmap]"),G),ke(u)}_(".dz-kpick").addEventListener("click",R=>{let G=R.target.closest("[data-map]");G&&Q(G.dataset.map)}),_(".dz-seg").addEventListener("click",R=>{let G=R.target.closest("[data-mode]");if(G){T=G.dataset.mode;for(let O of M("[data-mode]"))O.setAttribute("aria-checked",String(O===G));u&&Le(u)}});let P=Dp(_("[data-states]"));function V(R){if(!(!R||R.step===b)){if(b=R.step,m){if(R.RESET===1&&m.RESET!==1)d={kind:"reset",from:m.q,to:0};else if(m.CLK===0&&R.CLK===1&&R.RESET!==1){let G=m.q,O=R.q,he="ret";G==null||O==null?he="unk":G>9?he="inv":R.CONFLICTO===1?he="conf":R.RECHAZO===1?he="rech":O===G+1?he="up":O===G-1?he="dn":O!==G&&(he="unk"),d={kind:he,from:G,to:O,LE:m.LE,LS:m.LS}}}m=R}}let J=e.onChange?.(R=>{V(R),h&&He(R)}),$=(R,G,O)=>{for(let he of y.querySelectorAll(`${R}.${G}`))he!==O&&he.classList.remove(G);O?.classList.add(G)},ge=R=>[R.LE,R.LS,R.LLENO,R.VACIO].every(hb)?R.LE*8+R.LS*4+R.LLENO*2+R.VACIO:null,j=R=>R.UP===1?"up":R.DN===1?"dn":"none";function pe(R){if(R.q==null)return null;if(R.q>9)return{kind:"inv",from:R.q,to:0};let G=ge(R);if(G==null)return null;let O=s.control[G].out,he=o[O.UP?"up":O.DN?"dn":"none"][R.q].qn;return{kind:O.CONF?"conf":O.RECH?"rech":O.UP?"up":O.DN?"dn":"ret",from:R.q,to:he}}let ue=(R,G)=>{if(!R)return G?"Estado indefinido.":"A\xFAn no hay flancos de reloj.";let O=`${R.from??"?"} \u2192 ${R.to??"?"}`;return{up:`${O} \xB7 ${G?"entra":"entr\xF3"} un auto (+1)`,dn:`${O} \xB7 ${G?"sale":"sali\xF3"} un auto (\u22121)`,ret:G?`${O} \xB7 se mantiene (sin solicitudes)`:`${O} \xB7 se mantuvo (sin solicitudes)`,conf:`${O} \xB7 CONFLICTO: entrada y salida a la vez`,rech:`${O} \xB7 RECHAZO: ${R.from===9?"lleno, no entra":"vac\xEDo, no sale"}`,inv:`${R.from} \u2192 0 \xB7 estado no v\xE1lido: el corrector lo lleva a 0000`,reset:"RESET \u2192 0 (as\xEDncrono, sin reloj)",unk:O}[R.kind]};function Ce(R){return R?R.kind==="up"?`up-${R.from}`:R.kind==="dn"?`dn-${R.from}`:R.kind==="ret"||R.kind==="conf"?`ret-${R.from}`:R.kind==="rech"?`rech-${R.from}`:R.kind==="inv"?"inv":null:null}function Ne(R){for(let G of M(".dz-now > div")){let O=G.dataset.k,he=O==="q"?R.q==null?"x":`${R.q} \xB7 ${Si(R.q)}`:R[O],ve=G.lastElementChild,De=String(he??"x");ve.textContent!==De&&(ve.textContent=De),G.classList.toggle("on",O!=="q"&&he===1)}}function oe(R){let G=ge(R),O=G==null?null:_(`.dz-ctl tr[data-m="${G}"]`);$(".dz-ctl tr","is-active",O);let he=G==null?null:s.control[G];for(let ve of["UP","DN","CONF","RECH"]){let De=_(`[data-bit="${ve}"]`),Oe=he?he.out[ve]:"x";De.textContent=String(Oe),De.parentElement.classList.toggle("on",Oe===1)}_("[data-ctl-now]").textContent=G==null?"\u2013":`m${G} \xB7 ${yi(G,4).join(" ")}`,_("[data-ctl-txt]").textContent=he?`LE=${he.in.LE}, LS=${he.in.LS}, LLENO=${he.in.LLENO}, VAC\xCDO=${he.in.VACIO} \u2192 ${Nh(he,po.includes(G))}.`:"Se\xF1ales indefinidas.",O&&Ae(_('[data-scroll="ctl"]'),O)}function Le(R){let G=j(R),O=T==="auto"?G:T;for(let Oe of M("[data-tb]"))Oe.hidden=Oe.dataset.tb!==O;_("[data-modenote]").textContent=T==="auto"?`Mostrando ${Qa[O]}: el modo actual`:O===G?`Mostrando ${Qa[O]} (es el modo actual)`:`Mostrando ${Qa[O]} \xB7 modo actual: ${Qa[G]}`;let he=R.q==null?null:_(`[data-tb="${O}"] tr[data-q="${R.q}"]`);if($(".dz-jk tr","is-active",O===G?he:null),$(".dz-jk tr","is-here",O!==G?he:null),R.q==null){_("[data-jk-now]").textContent="\u2013",_("[data-jk-txt]").textContent="Estado indefinido.";return}let ve=o[G][R.q];_("[data-jk-now]").textContent=`${R.q} \u2192 ${ve.qn}`;let De=[3,2,1,0].map(Oe=>`J${Oe}K${Oe}=${R["J"+Oe]}${R["K"+Oe]}`).join(" \xB7 ");_("[data-jk-txt]").textContent=`Modo ${Qa[G]}. En el pr\xF3ximo flanco Q pasa de ${Si(R.q)} a ${Si(ve.qn)}. En el circuito ahora: ${De}.`,he&&Ae(_('[data-scroll="jk"]'),he)}function ke(R){if(!g||!R)return;let G=l.get(p),he=G.group==="Control"?ge(R):R.q;g.mark(he);let ve=he==null?null:G.cells[he];_("[data-know]").textContent=he==null?"\u2013":`m${he} \u2192 ${ve.dc?"X":ve.sim}`;let De=he==null?"Combinaci\xF3n indefinida.":`${G.vars.map((Oe,nt)=>`${Op[Oe]||Oe}=${yi(he,4)[nt]}`).join(", ")}.`;if(ve?.dc&&(De+=` En el dise\xF1o es X; el circuito real da ${ve.sim}.`),/^(up|dn)-/.test(G.id)){let Oe=j(R),nt=G.id.slice(0,2);De+=Oe===nt?" Es el mapa del modo activo: decide el pr\xF3ximo flanco.":` El modo activo es ${Qa[Oe]}: este mapa no act\xFAa ahora.`}_("[data-ktxt]").textContent=De}function Ve(R){$(".st-node","is-cur",R.q!=null&&R.q<=9?P.nodes[R.q]:null),$(".st-inode","is-cur",R.q!=null&&R.q>9?P.invNodes[R.q]:null);let G=pe(R),O=Ce(d),he=Ce(G);for(let[Oe,nt]of P.edges)nt.classList.toggle("is-last",Oe===O),nt.classList.toggle("is-next",Oe===he&&Oe!==O),nt.classList.toggle("is-conf",Oe===O&&d.kind==="conf");_("[data-st-now]").textContent=R.q==null?"x":`${R.q} \xB7 ${Si(R.q)}`;let ve=_("[data-st-last]");ve.textContent=ue(d,!1),ve.dataset.kind=d?d.kind:"";let De=_("[data-st-next]");De.textContent=G?`${ue(G,!0)} (LE=${R.LE}, LS=${R.LS})`:"Estado indefinido.",De.dataset.kind=G?G.kind:""}function Ae(R,G){if(!R||R.clientHeight===0)return;let O=R.querySelector("thead")?.offsetHeight||0,he=G.offsetTop,ve=he+G.offsetHeight;he-O<R.scrollTop?R.scrollTop=Math.max(0,he-O-8):ve>R.scrollTop+R.clientHeight&&(R.scrollTop=ve-R.clientHeight+8)}function He(R){R&&(u=R,Ne(R),f==="control"?oe(R):f==="jk"?Le(R):f==="kmap"?ke(R):Ve(R))}function mt(R){let G=R.dataset.dtip;if(G==="ctl"){let O=s.control[Number(R.dataset.m)],he=po.includes(O.m);return`<strong>Fila m${O.m}: LE=${O.in.LE} LS=${O.in.LS} LLENO=${O.in.LLENO} VAC\xCDO=${O.in.VACIO}</strong><span>${$i(Nh(O,he))}. Salidas simuladas: UP=${O.out.UP}, DN=${O.out.DN}, CONF=${O.out.CONF}, RECH=${O.out.RECH}.${he?" En el dise\xF1o esta fila es indiferente (X).":""}</span>`}if(G==="jkcell"){let O=R.closest("tr"),he=R.closest("tbody").dataset.tb,ve=o[he][Number(O.dataset.q)],De=R.dataset.k,Oe=Number(De[1]),nt=ve.q>>Oe&1,H=ve.qn>>Oe&1;return`<strong>${De} = ${ve.jk[De]} (Q${Oe}: ${nt} \u2192 ${H})</strong><span>${ve.dc[De]?`En el dise\xF1o era X (para ${nt} \u2192 ${H} s\xF3lo importa ${De[0]==="J"?"K":"J"}); el circuito da ${ve.jk[De]}.`:ve.q>9?"Estado no v\xE1lido: INV = 1 fuerza J = 0 y K = 1 (va a 0).":`Valor necesario para que Q${Oe} pase de ${nt} a ${H}.`}</span>`}if(G==="jk"){let O=R.closest("tbody").dataset.tb,he=o[O][Number(R.dataset.q)];return`<strong>${he.q} (${Si(he.q)}) \u2192 ${he.qn} (${Si(he.qn)})</strong><span>Modo ${Qa[O]}. ${he.q>9?"Estado no v\xE1lido: el corrector INV lo lleva a 0000 en el siguiente flanco.":"J/K obtenidos simulando logica_JK."}</span>`}if(G==="kcell"){let O=l.get(p),he=O.cells[Number(R.dataset.m)],ve=yi(he.m,4);return`<strong>${$i(O.title)} \xB7 m${he.m}</strong><span>${O.vars.map((De,Oe)=>`${Op[De]||De}=${ve[Oe]}`).join(", ")}. Simulado: ${he.sim}. ${he.dc?"Dise\xF1o: X (indiferente).":`Ecuaci\xF3n: ${he.design}.`}</span>`}if(G==="node"){let O=Number(R.dataset.q);return O>9?`<strong>Estado ${O} (${Si(O)}) no v\xE1lido</strong><span>No se alcanza contando. Si apareciera, INV = 1 y el siguiente flanco lo lleva a 0000.</span>`:`<strong>Estado ${O} (${Si(O)})</strong><span>${O} ${O===1?"auto":"autos"} dentro${O===9?" \xB7 LLENO":O===0?" \xB7 VAC\xCDO":""}.</span>`}if(G==="edge"){let O=R.dataset,he=O.from,ve=O.to;return{up:`<strong>${he} \u2192 ${ve} \xB7 LE LS = 10</strong><span>Entra un auto: UP = 1, el contador sube.</span>`,dn:`<strong>${he} \u2192 ${ve} \xB7 LE LS = 01</strong><span>Sale un auto: DN = 1, el contador baja.</span>`,ret:`<strong>${he} \u2192 ${he} \xB7 LE LS = 00 u 11</strong><span>00: sin solicitudes, retiene. 11: CONFLICTO, no cambia.</span>`,rech:`<strong>RECHAZO en ${he}</strong><span>${he==="9"?"LE LS = 10 con LLENO: no entra.":"LE LS = 01 con VAC\xCDO: no sale."} El conteo no cambia y se registra RECHAZO.</span>`,inv:"<strong>Corrector s\xEDncrono</strong><span>Desde 10\u201315, INV = 1 fuerza J = 0 y K = 1: el siguiente flanco lleva a 0000.</span>"}[O.kind]}return G==="invalid"?"<strong>Estados 10\u201315 (1010\u20131111)</strong><span>No v\xE1lidos en BCD. INV = Q3\xB7(Q2 + Q1) los detecta y el siguiente flanco los lleva a 0000.</span>":""}let We=null,rt=R=>{let G=R.target.closest?.("[data-dtip]");if(!G||!y.contains(G)){We&&(We=null,i.hide());return}We=G,i.show(mt(G),R.clientX,R.clientY)},je=R=>{We&&i.show(mt(We),R.clientX,R.clientY)},de=R=>{We&&!We.contains(R.relatedTarget)&&(We=null,i.hide())};y.addEventListener("pointerover",rt),y.addEventListener("pointermove",je),y.addEventListener("pointerout",de),Q(p);let ye=e.snapshot();return V(ye),He(ye),y.dataset.coherent=String(c),{update(R){V(R),h&&He(R)},setActive(R){h=!!R,h?He(e.snapshot()):i.hide()},destroy(){J?.(),y.removeEventListener("pointerover",rt),y.removeEventListener("pointermove",je),y.removeEventListener("pointerout",de),i.hide(),n.replaceChildren()},info:()=>({source:a,maps:r.length,coherent:c,tab:f,mapId:p,lastTransition:d&&{...d}}),selectTab:N,showMap:Q}}async function Dh(n,{logic:e,step:t,wait:i},a=!0){e.snapshot().q==null&&(t("RESET (estado indefinido)"),e.reset(),await i(1e3));let s=e.snapshot();(s.LE===1||s.LS===1)&&(t("Flanco de reloj: se aplica la solicitud que ya estaba capturada"),e.cycle(),await i(1e3));for(let r=0;r<12;r++){let o=e.snapshot().q;if(o===n)return;let l=o<n;t(`${l?"ENTRADA":"SALIDA"} y flanco: ${o} \u2192 ${l?o+1:o-1}`),e.pulse(l?1:0,l?0:1),await i(a?450:750),e.cycle(),await i(a?700:1e3)}}var $a=[{id:"tres-uno",key:"1",title:"3 entran y 1 sale",short:"RESET, 3 entradas y 1 salida, una por flanco \u2192 2",text:"Empieza con RESET para que el resultado sea predecible: tres autos entran y uno sale, cada uno con su propio pulso de reloj (0 \u2192 1 \u2192 2 \u2192 3 \u2192 2). El sistema procesa un veh\xEDculo por flanco.",async run(n){let{logic:e,step:t,wait:i}=n;t("RESET: el aforo empieza en 0"),e.reset(),await i(1e3);for(let a=1;a<=3;a++)t(`Auto ${a} pide entrar: ENTRADA \u2192 LE = 1`),e.pulse(1,0),await i(750),t(`Flanco de reloj: entra el auto ${a} \u2192 ${a}`),e.cycle(),await i(1e3);t("Un auto pide salir: SALIDA \u2192 LS = 1"),e.pulse(0,1),await i(750),t("Flanco de reloj: sale un auto \u2192 2"),e.cycle(),await i(400)},expect:{q:2,LE:0,LS:0,CONFLICTO:0,RECHAZO:0}},{id:"llenar",key:"2",title:"Llenar hasta 9",short:"Entradas desde el aforo actual hasta LLENO",text:"Desde el aforo actual, entradas aceptadas una por flanco hasta 1001 (9): el bloque estado enciende LLENO.",async run(n){await Dh(9,n),await n.wait(400)},expect:{q:9,LLENO:1}},{id:"conflicto5",key:"3",title:"Conflicto en 5",short:"Aforo a 5 y luego ENTRADA + SALIDA juntas",text:"Lleva el aforo a 5 (entradas o salidas, una por flanco) y pulsa ENTRADA y SALIDA a la vez: LE = LS = 1, el control no activa UP ni DN y el flanco marca CONFLICTO. El aforo sigue en 5.",async run(n){let{logic:e,step:t,wait:i}=n;await Dh(5,n),t("ENTRADA y SALIDA a la vez: LE = 1 y LS = 1"),e.pulse(1,1),await i(1050),t("Flanco de reloj: CONFLICTO, el aforo se mantiene en 5"),e.cycle(),await i(400)},expect:{q:5,CONFLICTO:1,RECHAZO:0}},{id:"rechazo0",key:"4",title:"Rechazo en 0",short:"RESET y una SALIDA con VAC\xCDO = 1",text:"RESET deja el estacionamiento vac\xEDo (VAC\xCDO = 1). Una SALIDA no puede restar: DN = 0 y el flanco marca RECHAZO. El aforo sigue en 0.",async run(n){let{logic:e,step:t,wait:i}=n;t("RESET: estacionamiento vac\xEDo, VAC\xCDO = 1"),e.reset(),await i(1e3),t("Un auto pide salir: LS = 1 con VAC\xCDO = 1"),e.pulse(0,1),await i(1050),t("Flanco de reloj: RECHAZO, no hay autos"),e.cycle(),await i(400)},expect:{q:0,VACIO:1,RECHAZO:1,CONFLICTO:0}},{id:"rechazo9",key:"5",title:"Rechazo en 9",short:"Llenar hasta 9 y una ENTRADA m\xE1s",text:"Llena hasta 9 (LLENO = 1) y pide una entrada m\xE1s: UP = 0 y el flanco marca RECHAZO. El aforo sigue en 9.",async run(n){let{logic:e,step:t,wait:i}=n;await Dh(9,n),t("Un auto m\xE1s pide entrar: LE = 1 con LLENO = 1"),e.pulse(1,0),await i(1050),t("Flanco de reloj: RECHAZO, estacionamiento lleno"),e.cycle(),await i(400)},expect:{q:9,LLENO:1,RECHAZO:1,CONFLICTO:0}}];function zp({logic:n,onState:e,speed:t=()=>1}){let i=0,a=null,s="",r=0,o=null,l=()=>({active:!!a,id:a?.id??null,title:a?.title??null,step:s,steps:r,last:o?{...o}:null}),c=()=>e?.(l()),u=p=>{let g=n.snapshot();return Object.entries(p.expect).every(([T,m])=>g[T]===m)};async function f(p){let g=$a.find(b=>b.id===p);if(!g)return!1;h("replaced");let T=++i;a=g,r=0,s="Preparando\u2026",c();let m=b=>new Promise((y,v)=>{let _=Math.max(0,b*t());setTimeout(()=>T===i?y():v(Error("cancel")),_)}),d=b=>{if(T!==i)throw Error("cancel");r++,s=b,c()};try{if(await g.run({logic:n,step:d,wait:m}),T!==i)return!1;let b=u(g);return o={id:g.id,title:g.title,ok:b,cancelled:!1,q:n.snapshot().q},a=null,s="",c(),b}catch(b){if(b.message!=="cancel")throw b;return!1}}function h(p="user"){return a?(i++,o={id:a.id,title:a.title,ok:!1,cancelled:!0,reason:p,q:n.snapshot().q},a=null,s="",c(),!0):!1}return{run:f,cancel:h,state:l,verify:p=>u($a.find(g=>g.id===p)),active:()=>!!a}}var kp="aforo9.sound";function Hp({storage:n=globalThis.localStorage}={}){let e=!1,t=null,i=null,a=null,s={click:0,barrier:0,alert:0};try{e=n?.getItem(kp)==="1"}catch{e=!1}function r(){if(t||!e)return t;let u=globalThis.AudioContext||globalThis.webkitAudioContext;if(!u)return a="WebAudio no disponible",null;try{t=new u,i=t.createGain(),i.gain.value=.16,i.connect(t.destination)}catch(f){a=String(f?.message||f),t=null}return t}let o=()=>{e&&(r(),t?.state==="suspended"&&t.resume().catch(()=>{}))};addEventListener("pointerdown",o,!0),addEventListener("keydown",o,!0);function l({type:u="sine",f0:f,f1:h=f,t:p=0,dur:g=.1,gain:T=.6,filter:m=null}){let d=t.currentTime+p,b=t.createOscillator(),y=t.createGain();b.type=u,b.frequency.setValueAtTime(f,d),h!==f&&b.frequency.exponentialRampToValueAtTime(h,d+g),y.gain.setValueAtTime(1e-4,d),y.gain.exponentialRampToValueAtTime(T,d+Math.min(.012,g/4)),y.gain.exponentialRampToValueAtTime(1e-4,d+g);let v=b;if(m){let _=t.createBiquadFilter();_.type="lowpass",_.frequency.value=m,b.connect(_),v=_}v.connect(y),y.connect(i),b.start(d),b.stop(d+g+.02),b.onended=()=>{b.disconnect(),y.disconnect(),v!==b&&v.disconnect()}}let c={click:()=>l({type:"square",f0:1800,f1:1200,dur:.035,gain:.35,filter:4e3}),barrier:()=>{l({type:"sawtooth",f0:110,f1:230,dur:.55,gain:.32,filter:900}),l({type:"triangle",f0:180,f1:90,t:.55,dur:.12,gain:.5})},alert:()=>{for(let[u,f]of[[0,880],[1,660],[2,880],[3,660]])l({type:"square",f0:f,t:u*.13,dur:.11,gain:.3,filter:2400})}};return{enabled:()=>e,setEnabled(u,f=!1){e=!!u;try{n?.setItem(kp,e?"1":"0")}catch{}e&&f?(r(),t?.resume?.().catch(()=>{})):!e&&t?.state==="running"&&t.suspend().catch(()=>{})},play(u){if(!e||!t||!c[u])return!1;try{return t.state==="suspended"&&t.resume().catch(()=>{}),c[u](),s[u]++,!0}catch(f){return a=String(f?.message||f),!1}},state:()=>({enabled:e,context:t?t.state:"none",played:{...s},error:a}),dispose(){removeEventListener("pointerdown",o,!0),removeEventListener("keydown",o,!0),t?.close?.().catch(()=>{}),t=null}}}var Ic=["alta","media","baja"],mo={alta:{label:"Alta",shadows:!0,shadowMapSize:2048,maxPixelRatio:2,lampLights:!0,decor:!0},media:{label:"Media",shadows:!0,shadowMapSize:1024,maxPixelRatio:1.5,lampLights:!1,decor:!0},baja:{label:"Baja",shadows:!1,shadowMapSize:512,maxPixelRatio:1,lampLights:!1,decor:!1}},Vp=["auto",...Ic],Gp={auto:"Autom\xE1tica",alta:"Alta",media:"Media",baja:"Baja"},db=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic|mesa offscreen/i,fb=n=>db.test(String(n||""));function Wp(n){let e="";try{let t=n?.getExtension?.("WEBGL_debug_renderer_info");e=t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n?.getParameter?.(n.RENDERER)}catch{e=""}return{renderer:String(e||"desconocido"),software:fb(e)}}var Qp=30;function pb(n,e){let t=Ic.indexOf(n);if(t<0||t===Ic.length-1)return n;let i=e.slice(-2);return i.length===2&&i.every(a=>a<Qp)?Ic[t+1]:n}function $p({apply:n,gpu:e,sample:t,storage:i=globalThis.localStorage,onChange:a,windowMs:s=2e3,warmupMs:r=1500,budgetMs:o=14e3}){let l="auto";try{let M=i?.getItem("aforo9.quality");Vp.includes(M)&&(l=M)}catch{}let c=null,u="",f=[],h=null,p=0,g=0,T=0,m=0;function d(M,x){u=x,M!==c&&(c=M,n(M)),a?.(_())}function b(){clearInterval(h),h=null}function y(){b(),f=[],p=0,m=0,T=0,h=setInterval(()=>{let M=performance.now(),x=t();if(!x.active||document.hidden){T=0;return}if(!T){T=M,g=x.frames;return}let w=M-T;if(w<s)return;let L=(x.frames-g)*1e3/w;if(T=M,g=x.frames,m<r){m+=w;return}f.push(Math.round(L*10)/10),p+=w;let C=pb(c,f);C!==c&&(f=[],d(C,`Autom\xE1tica: ${Math.round(L)} fps sostenidos < ${Qp} \u2192 ${mo[C].label}`)),(p>=o||c==="baja")&&b()},500)}function v(M){if(Vp.includes(M)){l=M;try{i?.setItem("aforo9.quality",M)}catch{}if(b(),M!=="auto"){d(M,`Elegida manualmente: ${mo[M].label}`);return}if(e.software){d("baja",`Autom\xE1tica: GPU de software detectada (${e.renderer}) \u2192 Baja`);return}d("alta","Autom\xE1tica: GPU con aceleraci\xF3n \u2192 Alta; se mide el rendimiento los primeros segundos"),y()}}function _(){return{mode:l,effective:c,label:c?mo[c].label:"",reason:u,gpu:{...e},measuring:!!h,fpsWindows:[...f]}}return v(l),{setMode:v,state:_,dispose:b}}function Kp(n,e,{auto:t=!1}={}){if(!n||!e)return null;if(e.RESET===1&&n.RESET!==1)return{kind:"reset",tone:"info",text:"RESET \u2192 0"};if(e.CLK===1&&n.CLK!==1&&e.RESET!==1)return e.CONFLICTO===1?{kind:"conflicto",tone:"warn",text:"CONFLICTO: entrada y salida a la vez"}:e.RECHAZO===1?(n.LE===1?!0:n.LS===1?!1:n.q===9)?{kind:"rechazo-lleno",tone:"bad",text:"RECHAZO: estacionamiento lleno"}:{kind:"rechazo-vacio",tone:"bad",text:"RECHAZO: no hay autos"}:n.q!=null&&e.q!=null&&e.q>n.q?{kind:"entrada",tone:"ok",text:`Entr\xF3 un auto \u2192 ${e.q}`}:n.q!=null&&e.q!=null&&e.q<n.q?{kind:"salida",tone:"ok",text:`Sali\xF3 un auto \u2192 ${e.q}`}:t?null:{kind:"retencion",tone:"muted",text:`Flanco sin solicitudes: el aforo sigue en ${e.q??"x"}`};let i=e.LE===1&&n.LE!==1,a=e.LS===1&&n.LS!==1;return i&&a?{kind:"solicitud-ambas",tone:"info",text:"Solicitudes de entrada y salida registradas (LE=1, LS=1)"}:i?{kind:"solicitud-entrada",tone:"info",text:"Solicitud de entrada registrada (LE=1)"}:a?{kind:"solicitud-salida",tone:"info",text:"Solicitud de salida registrada (LS=1)"}:null}var Xp=(n,e)=>{try{return n?.getItem(e)}catch{return null}},qp=(n,e,t)=>{try{n?.setItem(e,t)}catch{}};function Yp({root:n=document.documentElement,banner:e,bannerText:t,storage:i=globalThis.localStorage,onChange:a}={}){let s=Xp(i,"aforo9.presenter")==="1",r=Xp(i,"aforo9.contrast")==="1",o=null,l=0;function c(){n.classList.toggle("presenter",s),n.classList.toggle("contrast",r),a?.({presenter:s,contrast:r})}function u(f){f&&(o={...f,seq:++l},e&&(t.textContent=f.text,e.dataset.tone=f.tone,e.dataset.kind=f.kind,e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop"),e.hidden=!1))}return c(),{show:u,setPresenter(f){s=!!f,qp(i,"aforo9.presenter",s?"1":"0"),c()},setContrast(f){r=!!f,qp(i,"aforo9.contrast",r?"1":"0"),c()},state:()=>({presenter:s,contrast:r,event:o?{...o}:null})}}var Y=n=>document.getElementById(n),Ot=hd(),xo=[],mb=0,Bh=!1,vo=Ot.snapshot(),Xa="3d",sn=null,Uc=!1,gb=matchMedia("(prefers-reduced-motion: reduce)");ma.engine=["Fuente l\xF3gica",Ot.kind==="circ"?"Simulaci\xF3n del archivo Control_Aforo_Estacionamiento.circ (re-simulaci\xF3n fiel, no Logisim en ejecuci\xF3n).":"Modelo de ecuaciones del circuito (src/model.js), contrastado con el modelo Python. La vista Circuito usar\xE1 el motor del .circ."];Y("engine-chip").textContent=Ot.kind==="circ"?".circ":"modelo JS";Y("help-source").textContent=`Fuente l\xF3gica de esta compilaci\xF3n: ${Ot.source}.`;var oi=Yp({banner:Y("event-banner"),bannerText:Y("event-text"),onChange:()=>{Uc&&Qh()}}),qi=Hp(),xa=Y("tooltip"),li={show(n,e,t){if(!n){li.hide();return}xa.innerHTML=n,xa.hidden=!1;let i=xa.getBoundingClientRect(),a=14,s=e+18,r=t+18;s+i.width>innerWidth-a&&(s=e-i.width-18),r+i.height>innerHeight-a&&(r=t-i.height-18),xa.style.left=`${Math.max(a,s)}px`,xa.style.top=`${Math.max(a,r)}px`},hide(){xa.hidden=!0}};document.addEventListener("pointerover",n=>{let e=n.target.closest?.("[data-info]");!e||e.closest("#view-3d canvas")||li.show($s(e.dataset.info),n.clientX,n.clientY)});document.addEventListener("pointermove",n=>{!xa.hidden&&n.target.closest?.("[data-info]")&&li.show(xa.innerHTML,n.clientX,n.clientY)});document.addEventListener("pointerout",n=>{let e=n.target.closest?.("[data-info]");e&&!e.contains(n.relatedTarget)&&li.hide()});document.addEventListener("focusin",n=>{let e=n.target.closest?.("[data-info]");if(e&&e.matches(":focus-visible")){let t=e.getBoundingClientRect();li.show($s(e.dataset.info),t.left,t.bottom)}});document.addEventListener("focusout",()=>li.hide());try{sn=Sp(Y("scene"),{onHover:n=>n?li.show($s(n.key),n.x,n.y):li.hide(),onFollow:n=>{Y("follow-badge").hidden=!n,document.body.classList.toggle("following",n)}})}catch(n){Y("scene-error").hidden=!1,console.error(n)}var dn=n=>{Y("feedback").textContent=n},Js=null;function Jp(n){for(let i of document.querySelectorAll("[data-quality]"))i.setAttribute("aria-pressed",String(n?.mode===i.dataset.quality)),i.disabled=!n;let e=n?.mode==="auto",t=n&&e?n.gpu.software?"GPU de software":n.reason.includes("fps")?"fps bajos":"GPU acelerada":"";Uc&&Ka();for(let i of document.querySelectorAll("[data-quality-effective]"))i.textContent=n?i.closest(".modal")?`Calidad efectiva: ${n.label}. ${n.reason}.`:`Efectiva: ${n.label}${e?` (auto \xB7 ${t})`:""}`:"Calidad: sin WebGL"}sn?Js=$p({gpu:Wp(sn.glContext()),apply:n=>sn.setQuality(n,mo[n]),sample:()=>({frames:sn.frameCount(),active:sn.isActive()}),onChange:Jp}):Jp(null);for(let n of document.querySelectorAll("[data-quality]"))n.addEventListener("click",()=>{Js?.setMode(n.dataset.quality);let e=Js?.state();e&&dn(`Calidad gr\xE1fica: ${Gp[e.mode]} \u2192 efectiva ${e.label}.`)});var xb={a:"20,8 80,8 88,16 80,24 20,24 12,16",b:"82,26 90,18 96,26 96,70 88,78 80,70",c:"82,90 90,82 96,90 96,134 88,142 80,134",d:"20,136 80,136 88,144 80,152 20,152 12,144",e:"4,90 12,82 20,90 20,134 12,142 4,134",f:"4,26 12,18 20,26 20,70 12,78 4,70",g:"20,72 80,72 88,80 80,88 20,88 12,80"};Y("segments").innerHTML=Object.entries(xb).map(([n,e])=>`<polygon id="seg-${n}" class="seg" points="${e}"/>`).join("");var em=["LE","LS","UP","DN","CLK","RESET"];Y("chips").innerHTML=em.map(n=>`<span class="chip" id="chip-${n}" data-info="${n}">${n}<b>0</b></span>`).join("");var tm=[["VACIO","VAC\xCDO","green"],["LLENO","LLENO","red"],["CONFLICTO","CONFLICTO","amber"],["RECHAZO","RECHAZO","orange"]];Y("leds").innerHTML=tm.map(([n,e,t])=>`<span class="led ${t}" id="led-${n}" data-info="${n}"><i></i>${e}<b>0</b></span>`).join("");var Mn=wp(Y("chrono"),{onCursor:n=>{Y("ch-info").textContent=`${n.total} muestras${n.cursor!=null?` \xB7 cursor en paso ${Mn.samples()[n.cursor]?.step}`:""}`,Y("ch-live").setAttribute("aria-pressed",String(n.follow)),Y("ch-scroll").value=n.maxStart?Math.round(n.start/n.maxStart*1e3):1e3}});Mn.record(vo);var nm=Tp({logic:Ot,tooltip:li,els:{root:Y("view-circ"),svg:Y("circ-svg"),tree:Y("circ-tree"),values:Y("circ-values"),crumbs:Y("circ-crumbs"),zoomIn:Y("circ-zoom-in"),zoomOut:Y("circ-zoom-out"),fit:Y("circ-fit"),empty:Y("circ-empty"),help:Y("circ-help"),source:Y("circ-source")}}),bo=null;try{bo=Bp(Y("design-root"),Ot,{tooltip:li})}catch(n){console.error("Vista Dise\xF1o no disponible.",n)}function Zp(n,e,t,i){let a=n==="RESET"?"RESET":t.CONFLICTO?"CONFLICTO":t.RECHAZO?"RECHAZO":t.q>e?"ENTRADA":t.q<e?"SALIDA":"RETENCI\xD3N";return xo.unshift({step:++mb,action:n,before:e,after:t.q,LE:i?.LE??0,LS:i?.LS??0,result:a}),xo.splice(100),Y("trace-empty").hidden=!0,Y("trace-body").innerHTML=xo.map(s=>`<tr class="r-${s.result.toLowerCase().replace("\xF3","o")}"><td>${String(s.step).padStart(2,"0")}</td><td>${s.action}</td><td>${s.before??"x"} \u2192 ${s.after??"x"}</td><td>${s.LE} / ${s.LS}</td><td>${s.result}</td></tr>`).join(""),a}var vb={ENTRADA:(n,e)=>`Flanco \u2191: ENTRADA aceptada, ${n} \u2192 ${e}. UP sum\xF3 uno y la solicitud se consumi\xF3.`,SALIDA:(n,e)=>`Flanco \u2191: SALIDA aceptada, ${n} \u2192 ${e}. DN rest\xF3 uno y la solicitud se consumi\xF3.`,CONFLICTO:n=>`Flanco \u2191: CONFLICTO (LE = LS = 1). El aforo se mantiene en ${n}.`,RECHAZO:n=>`Flanco \u2191: RECHAZO (${n===9?"entrada con LLENO":"salida con VAC\xCDO"}). El aforo se mantiene en ${n}.`,RETENCI\u00D3N:n=>`Flanco \u2191 sin solicitudes: el aforo se mantiene en ${n}.`};function _b(n,e){let t=Kp(n,e,{auto:Et.auto});if(t&&oi.show(t),e.CLK===1&&n.CLK!==1&&e.RESET!==1&&qi.play("click"),t&&(t.kind==="entrada"||t.kind==="salida")&&qi.play("barrier"),t&&(t.kind==="conflicto"||t.kind.startsWith("rechazo"))&&qi.play("alert"),e.RESET===1&&n.RESET!==1){Zp("RESET",n.q,e),sn?.reset(),Sn.active()||dn("RESET as\xEDncrono: Q = 0000; LE, LS, CONFLICTO y RECHAZO borrados.");return}if(e.CLK===1&&n.CLK!==1&&e.RESET!==1){Et.edges++;let i=Zp(Et.auto?"CLK \u2191 (auto)":"CLK \u2191",n.q,e,{LE:n.LE,LS:n.LS});n.q!=null&&e.q!=null&&Math.abs(e.q-n.q)===1&&sn?.accepted(n.q,e.q),!Sn.active()&&(!Et.auto||i!=="RETENCI\xD3N")&&dn(vb[i](n.q,e.q))}}function zh(n){let e=n.q,t=e!=null&&e<=9;sn?.update(n),Y("count").textContent=t?e:"x",Y("aforo-count").textContent=t?e:"x",Y("pill-q").textContent=t?e:"x",Y("aforo-free").textContent=t?e===9?"LLENO":`${9-e} libres`:"\u2014",Y("aforo-pill").classList.toggle("full",e===9),Y("aforo-pill").classList.toggle("empty",e===0);let i=`Aforo ${t?e:"indefinido"} de 9.`;Y("aforo-live").textContent!==i&&(Y("aforo-live").textContent=i),Y("bcd").textContent=[n.Q3,n.Q2,n.Q1,n.Q0].join(" "),Y("display").setAttribute("aria-label",`Display: ${t?e:"indefinido"}`);for(let a of"abcdefg")Y("seg-"+a).classList.toggle("on",n.segments.includes(a));for(let a of em){let s=Y("chip-"+a);s.classList.toggle("on",n[a]===1),s.querySelector("b").textContent=n[a]}for(let[a]of tm){let s=Y("led-"+a);s.classList.toggle("on",n[a]===1),s.querySelector("b").textContent=n[a]}Y("clock-state").textContent=`CLK ${n.CLK} \xB7 ${n.RESET?"RESET activo":n.CLK?"captura bloqueada":"captura habilitada"}`,nm.update(n);try{bo?.update(n)}catch(a){console.error("Vista Dise\xF1o: error al actualizar.",a)}Mn.record(n)}Ot.onChange(n=>{let e=vo;vo=n,!Bh&&(_b(e,n),zh(n))});var _a=null;function Nc(n,e){if(Ot.get("RESET")===1){dn("Solicitud ignorada: RESET est\xE1 activo.");return}if(Ot.get("CLK")===1){_a={E:(_a?.E||0)|n,S:(_a?.S||0)|e},dn("CLK est\xE1 en 1: la solicitud se enviar\xE1 como pulso en cuanto baje el reloj.");return}Ot.pulse(n,e);let t=Ot.snapshot();Bh||dn(n&&e?`Solicitudes simult\xE1neas retenidas: LE = ${t.LE}, LS = ${t.LS}. En el flanco habr\xE1 CONFLICTO.`:`Solicitud retenida: ${n?"LE":"LS"} = 1. El conteo sigue en ${t.q} hasta el flanco de reloj.`)}function kh(){if(_a&&Ot.get("CLK")===0){let n=_a;_a=null,Nc(n.E,n.S)}}var Ys={entry:()=>Nc(1,0),exit:()=>Nc(0,1),both:()=>Nc(1,1),clock:()=>{Ot.cycle(),kh()},reset:()=>{_a=null,Ot.reset()},quiet(n){if(Bh=n,!n){let e=Ot.snapshot();sn?.sync(e.q),zh(e)}}},go=n=>(...e)=>(Sn.cancel("user"),n(...e)),Xi={entry:go(Ys.entry),exit:go(Ys.exit),both:go(Ys.both),clock:go(Ys.clock),reset:go(Ys.reset)},Et={auto:!1,hz:1,paused:!1,edges:0,timer:null,fallTimer:null};function im(){clearInterval(Et.timer),clearTimeout(Et.fallTimer),Et.timer=null,Ot.get("CLK")===1&&(Ot.fall(),kh())}function Hh(){if(im(),!Et.auto||Et.paused)return;let n=1e3/Et.hz;Et.timer=setInterval(()=>{Ot.get("CLK")!==1&&(Ot.rise(),Et.fallTimer=setTimeout(()=>{Ot.fall(),kh()},Math.min(n/2,300)))},n)}function Fc(n){Et.auto=n,Et.paused=!1,Y("clk-manual").setAttribute("aria-pressed",String(!n)),Y("clk-auto").setAttribute("aria-pressed",String(n)),Y("auto-row").classList.toggle("enabled",n),Y("clk-pause").disabled=!n,Y("clk-speed").disabled=!n,Y("clk-pause").setAttribute("aria-pressed","false"),Y("clk-pause").textContent="Pausa",Hh(),Ka(),dn(n?`Reloj autom\xE1tico a ${Et.hz} Hz: cada flanco de subida aplica las solicitudes capturadas.`:"Reloj manual: usa CLK \u2191\u2193 o la tecla C.")}function Vh(n,e=!1){!Et.auto||Et.paused===n||(Et.paused=n,Y("clk-pause").setAttribute("aria-pressed",String(n)),Y("clk-pause").textContent=n?"Continuar":"Pausa",Hh(),Ka(),e||dn(n?"Reloj autom\xE1tico en pausa.":"Reloj autom\xE1tico en marcha."))}var am=()=>Vh(!Et.paused),Uh=!1,Sn=zp({logic:Ot,onState:n=>bb(n),speed:()=>gb.matches?.3:1});Y("clk-manual").onclick=()=>{Sn.cancel("user"),Fc(!1)};Y("clk-auto").onclick=()=>{Sn.cancel("user"),Fc(!0)};Y("clk-pause").onclick=()=>{Sn.cancel("user"),am()};Y("clk-speed").oninput=()=>{Et.hz=Number(Y("clk-speed").value),Y("clk-speed-out").textContent=`${String(Et.hz).replace(".",",")} Hz`,Hh(),Ka()};Fc(!1);function bb(n){if(document.body.classList.toggle("scen-on",n.active),Y("scen-badge").hidden=!n.active,Y("btn-scen").classList.toggle("running",n.active),Y("btn-scen").setAttribute("aria-haspopup",n.active?"false":"menu"),Y("scen-btn-label").textContent=n.active?`\u25A0 Detener: ${n.title}`:"Escenarios r\xE1pidos",n.active){Y("scen-badge-text").textContent=`${n.title} \xB7 ${n.step}`,dn(`Escenario \xAB${n.title}\xBB, paso ${n.steps}: ${n.step}.`);return}if(n.last){let e=Ot.snapshot();dn(n.last.cancelled?`Escenario \xAB${n.last.title}\xBB detenido. El aforo qued\xF3 en ${e.q??"x"}.`:n.last.ok?`Escenario \xAB${n.last.title}\xBB terminado: aforo ${e.q}, se\xF1ales verificadas con la simulaci\xF3n del .circ.`:`Escenario \xAB${n.last.title}\xBB terminado, pero el estado no coincide con lo esperado (aforo ${e.q??"x"}).`)}Uh&&(Uh=!1,Vh(!1,!0))}function sm(n){$a.find(t=>t.id===n)&&(qa(!1),Vt.state().active&&Vt.exit(),Sn.cancel("replaced"),_a=null,Et.auto&&!Et.paused?(Vh(!0,!0),Uh=!0):im(),Sn.run(n).catch(t=>console.error(t)))}Y("scen-menu").innerHTML=$a.map(n=>`<button type="button" role="menuitem" tabindex="-1" data-scen="${n.id}"><span class="sm-title">${n.title}</span><span class="sm-desc">${n.short}</span><kbd>\u21E7${n.key}</kbd></button>`).join("");function yb(){let n=Y("scen-menu"),e=Y("btn-scen");n.hidden=!1,e.setAttribute("aria-expanded","true");let t=e.getBoundingClientRect(),i=n.getBoundingClientRect(),a=matchMedia("(min-width: 900px)").matches,s=Y("panel").getBoundingClientRect(),r=a?s.left-i.width-10:t.left,o=a?t.top:t.bottom+6;o=Math.max(8,Math.min(o,innerHeight-i.height-8)),r=Math.max(8,r),n.style.left=`${Math.round(r)}px`,n.style.top=`${Math.round(o)}px`,n.querySelector("[role=menuitem]").focus()}function qa(n=!0){Y("scen-menu").hidden||(Y("scen-menu").hidden=!0,Y("btn-scen").setAttribute("aria-expanded","false"),n&&Y("btn-scen").focus({preventScroll:!0}))}Y("btn-scen").onclick=()=>{if(Sn.active()){Sn.cancel("user");return}Y("scen-menu").hidden?yb():qa()};Y("scen-menu").addEventListener("click",n=>{let e=n.target.closest("[data-scen]");e&&sm(e.dataset.scen)});Y("scen-menu").addEventListener("keydown",n=>{let e=[...Y("scen-menu").querySelectorAll("[role=menuitem]")],t=e.indexOf(document.activeElement),i=a=>{n.preventDefault(),e[(a+e.length)%e.length].focus()};n.key==="ArrowDown"?i(t+1):n.key==="ArrowUp"?i(t-1):n.key==="Home"?i(0):n.key==="End"?i(e.length-1):n.key==="Tab"&&qa(!1)});document.addEventListener("pointerdown",n=>{!Y("scen-menu").hidden&&!n.target.closest("#scen-menu,#btn-scen")&&qa(!1)});var Vt=Ep({actions:Ys,logic:Ot,onState:n=>Sb(n)});Y("demo-steps").innerHTML=ri.map((n,e)=>`<span data-i="${e}" title="${n.title}"></span>`).join("");var Oh=0;function Sb(n){if(Y("demo").hidden=!n.active,document.body.classList.toggle("demo-on",n.active),Y("btn-demo").innerHTML=n.active?'\u25A0 Salir<span class="lbl-long"> de la demo</span>':'\u25B6 Demo<span class="lbl-long"> guiada</span>',!n.active){cancelAnimationFrame(Oh),Mi();return}Sn.cancel("demo"),Et.auto&&Fc(!1),Y("demo-kicker").textContent=`Demo guiada \xB7 paso ${n.index+1} de ${n.total}${n.playing?"":" \xB7 en pausa"}`,Y("demo-title").textContent=n.step.title,Y("demo-body").textContent=n.step.text,Y("demo-play").textContent=n.playing?"\u275A\u275A Pausa":"\u25B6 Continuar",Y("demo-play").setAttribute("aria-label",n.playing?"Pausar demo (Espacio)":"Continuar demo (Espacio)"),Y("demo-prev").disabled=n.index===0,Y("demo-next").textContent=n.index===n.total-1?"Terminar \u2713":"Siguiente \u25B6",[...Y("demo-steps").children].forEach((i,a)=>{i.className=a<n.index?"done":a===n.index?"current":""}),cancelAnimationFrame(Oh);let e=Y("demo-dwell"),t=()=>{let i=Vt.state(),a=i.running||!i.playing?0:Math.min(1,(performance.now()-i.finishedAt)/i.dwell);e.style.transform=`scaleX(${a})`,i.active&&(Oh=requestAnimationFrame(t))};t(),Mi()}Y("btn-demo").onclick=()=>Vt.state().active?Vt.exit():Vt.start();Y("demo-prev").onclick=()=>Vt.prev();Y("demo-next").onclick=()=>Vt.next();Y("demo-play").onclick=()=>Vt.toggle();Y("demo-exit").onclick=()=>Vt.exit();Y("entry").onclick=Xi.entry;Y("exit").onclick=Xi.exit;Y("both").onclick=Xi.both;Y("clock").onclick=Xi.clock;Y("reset").onclick=Xi.reset;function Gh(n){sn?.setNight(n),Y("day").setAttribute("aria-pressed",String(!n)),Y("night").setAttribute("aria-pressed",String(n)),document.body.classList.toggle("night",n),Ka()}Y("day").onclick=()=>Gh(!1);Y("night").onclick=()=>Gh(!0);for(let n of document.querySelectorAll("[data-cam]"))n.onclick=()=>{sn?.setPreset(n.dataset.cam);for(let e of document.querySelectorAll("[data-cam]"))e.setAttribute("aria-pressed",String(e===n));Ka()};function Ka(){let n=`${String(Et.hz).replace(".",",")} Hz`;Y("sum-clock").textContent=Et.auto?Et.paused?"auto \xB7 en pausa":`auto \xB7 ${n}`:"manual";let e=document.querySelector("[data-cam][aria-pressed=true]")?.textContent??"",t=Js?.state();Y("sum-scene").textContent=[Y("night").getAttribute("aria-pressed")==="true"?"noche":"d\xEDa",e.toLowerCase(),t?`calidad ${t.label.toLowerCase()}`:""].filter(Boolean).join(" \xB7 ")}var rm=!1;function Wh(){Y("grp-scene").open=!0,Y("grp-clock").open=!0,!(!ba||!matchMedia("(min-width: 900px)").matches)&&(rm=!0,om())}function om(){let n=Y("panel"),e=()=>n.scrollHeight>n.clientHeight+1;!ba||!matchMedia("(min-width: 900px)").matches||(e()&&(Y("grp-scene").open=!1),e()&&(Y("grp-clock").open=!1))}Y("cinematic").onchange=()=>{sn?.setCinematic(Y("cinematic").checked),dn(Y("cinematic").checked?"C\xE1mara cinematogr\xE1fica: seguir\xE1 al pr\xF3ximo auto que entre o salga y luego volver\xE1.":"C\xE1mara cinematogr\xE1fica desactivada.")};function Qh(){let n=oi.state(),e=qi.enabled(),t=(i,a)=>Y(i).setAttribute("aria-pressed",String(a));t("btn-presenter",n.presenter),t("btn-contrast",n.contrast),t("btn-sound",e);for(let i of document.querySelectorAll("[data-pref]"))i.setAttribute("aria-pressed",String({presenter:n.presenter,contrast:n.contrast,sound:e}[i.dataset.pref]));Mn.redraw(),requestAnimationFrame(Mi)}function $h(){oi.setPresenter(!oi.state().presenter),Wh(),dn(oi.state().presenter?"Modo presentador: texto grande y aviso del \xFAltimo evento (tecla M para salir).":"Modo presentador desactivado.")}function Xh(){oi.setContrast(!oi.state().contrast),dn(oi.state().contrast?"Alto contraste activado (tecla K para volver).":"Alto contraste desactivado.")}function qh(){qi.setEnabled(!qi.enabled(),!0),Qh(),dn(qi.enabled()?"Sonidos activados: barrera al aceptar, clic de reloj y alerta de RECHAZO o CONFLICTO.":"Sonidos desactivados.")}Y("btn-presenter").onclick=$h;Y("btn-contrast").onclick=Xh;Y("btn-sound").onclick=qh;for(let n of document.querySelectorAll("[data-pref]"))n.onclick=()=>({presenter:$h,contrast:Xh,sound:qh})[n.dataset.pref]();oi.show({kind:"inicio",tone:"muted",text:`Listo: aforo ${vo.q??"x"} de 9`});var ba=!0,Fh={"3d":!0,circ:!1,chrono:!0,design:!1,split:!1};function Mi(){let n=matchMedia("(min-width: 900px)").matches,e=Y("panel").getBoundingClientRect(),t=Y("stage").getBoundingClientRect(),i=n&&ba?Math.round(t.right-e.left):0,a=document.documentElement.style;a.setProperty("--panel-space",`${i}px`);let s=Y("panel-pill").getBoundingClientRect();a.setProperty("--pill-space",n&&!ba&&s.width?`${Math.round(t.right-s.left+8)}px`:"0px");let r=Y("demo"),o=n&&!r.hidden?Math.round(t.bottom-r.getBoundingClientRect().top):0;a.setProperty("--demo-space",`${o}px`);let l=oi.state().presenter?Math.ceil(Y("event-banner").getBoundingClientRect().height)+20:0;a.setProperty("--event-space",`${l}px`),sn?.setInset(Xa==="3d"?i:0,Xa==="3d"||Xa==="split"?o:0)}function Bc(n,e=!0){ba=n,Fh[Xa]=n,Y("panel").classList.toggle("collapsed",!n),Y("panel-body").hidden=!n,Y("panel-pill").hidden=n,Y("panel-toggle").hidden=!n,Y("panel-toggle").setAttribute("aria-expanded",String(n)),Y("panel-pill").setAttribute("aria-expanded",String(n)),n||qa(!1),n&&!rm&&Uc&&Wh(),Mi(),e&&Y(n?"panel-toggle":"panel-pill").focus({preventScroll:!0})}Y("panel-toggle").onclick=()=>Bc(!1);Y("panel-pill").onclick=()=>Bc(!0);new ResizeObserver(Mi).observe(Y("panel"));new ResizeObserver(Mi).observe(Y("demo"));new ResizeObserver(Mi).observe(Y("event-banner"));addEventListener("resize",()=>{qa(!1),om(),Mi()});var Dc={"3d":["view-3d"],circ:["view-circ"],chrono:["view-chrono"],design:["view-design"],split:["view-3d","view-circ"]},Mb=["view-3d","view-circ","view-chrono","view-design"],lm=n=>n==="3d"||n==="split";function va(n,e=!1){if(Dc[n]){Xa=n;for(let t of Mb)Y(t).hidden=!Dc[n].includes(t);for(let t of Object.keys(Dc)){let i=document.querySelector(`.tabs [data-view="${t}"]`);i.setAttribute("aria-selected",String(t===n)),i.tabIndex=t===n?0:-1,t===n&&e&&i.focus()}document.body.dataset.activeView=n,sn?.setActive(lm(n)&&!document.hidden),Mn.setVisible(n==="chrono"),nm.setActive(n==="circ"||n==="split");try{bo?.setActive(n==="design")}catch(t){console.error("Vista Dise\xF1o: error al activar.",t)}Fh[n]!==ba&&Bc(Fh[n],!1),li.hide(),Mi()}}for(let n of document.querySelectorAll(".tabs [role=tab]"))n.onclick=()=>va(n.dataset.view),n.onkeydown=e=>{let t=Object.keys(Dc),i=t.indexOf(n.dataset.view);(e.key==="ArrowRight"||e.key==="ArrowLeft")&&(e.preventDefault(),va(t[(i+(e.key==="ArrowRight"?1:t.length-1))%t.length],!0))};document.addEventListener("visibilitychange",()=>sn?.setActive(lm(Xa)&&!document.hidden));var Kh=(n,e)=>{let t=document.createElement("a");t.href=e,t.download=n,document.body.append(t),t.click(),t.remove()},cm=n=>URL.createObjectURL(new Blob(["\uFEFF"+n],{type:"text/csv;charset=utf-8"}));Y("ch-zoom-in").onclick=()=>Mn.zoom(1.4);Y("ch-zoom-out").onclick=()=>Mn.zoom(1/1.4);Y("ch-fit").onclick=()=>Mn.fit();Y("ch-live").onclick=()=>Mn.follow();Y("ch-clear").onclick=()=>{Mn.clear(Ot.snapshot()),dn("Cronograma limpio: se conserva el estado actual como primera muestra.")};Y("ch-scroll").oninput=()=>Mn.scrollTo(Number(Y("ch-scroll").value)/1e3);Y("ch-csv").onclick=()=>{let n=cm(Mn.csv());Kh("aforo9-cronograma.csv",n),setTimeout(()=>URL.revokeObjectURL(n),1e3)};Y("ch-png").onclick=()=>Kh("aforo9-cronograma.png",Mn.png());function Oc(n){Y("trace").hidden=!n,Y("btn-trace").setAttribute("aria-expanded",String(n)),n?Y("trace-close").focus():Y("btn-trace").focus({preventScroll:!0})}Y("btn-trace").onclick=()=>Oc(Y("trace").hidden);Y("trace-close").onclick=()=>Oc(!1);Y("download").onclick=()=>{let n=["paso,accion,q_antes,q_despues,LE,LS,resultado",...xo.slice().reverse().map(t=>[t.step,t.action,t.before,t.after,t.LE,t.LS,t.result].join(","))].join(`\r
`),e=cm(n);Kh("aforo9-traza.csv",e),setTimeout(()=>URL.revokeObjectURL(e),1e3)};var jp=null;function _o(n){Y("help").hidden=!n,n?(jp=document.activeElement,Y("help-close").focus()):jp?.focus?.({preventScroll:!0})}Y("btn-help").onclick=()=>_o(!0);Y("help-close").onclick=()=>_o(!1);Y("help").addEventListener("click",n=>{n.target===Y("help")&&_o(!1)});Y("help").addEventListener("keydown",n=>{if(n.key!=="Tab")return;let e=[...Y("help").querySelectorAll("button:not(:disabled)")];e.length&&(n.shiftKey&&document.activeElement===e[0]?(n.preventDefault(),e.at(-1).focus()):!n.shiftKey&&document.activeElement===e.at(-1)&&(n.preventDefault(),e[0].focus()))});async function um(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen({navigationUI:"hide"});else throw Error("sin API")}catch{document.body.classList.toggle("pseudo-fs"),dn("El navegador no permiti\xF3 la pantalla completa. Usa F11 (o el men\xFA del navegador).")}}document.addEventListener("fullscreenchange",()=>Y("btn-fs").setAttribute("aria-pressed",String(!!document.fullscreenElement)));Y("btn-fs").onclick=um;document.addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;let e=n.target;if(e.closest?.("input[type=text],input[type=number],textarea,select,[contenteditable=true]"))return;let i=!Y("help").hidden;if(n.key==="Escape"){i?_o(!1):Y("trace").hidden?Y("scen-menu").hidden?Sn.active()?Sn.cancel("esc"):Vt.state().active&&Vt.exit():qa():Oc(!1);return}if(n.key==="?"){n.preventDefault(),_o(!i);return}if(i)return;if(n.key===" "){Vt.state().active?(n.preventDefault(),Vt.toggle()):Et.auto&&!e.closest?.("button,input,summary")&&(n.preventDefault(),Sn.cancel("user"),am());return}if(n.repeat)return;let a=/^Digit([1-5])$/.exec(n.code||"");if(n.shiftKey&&a){n.preventDefault();let o=$a.find(l=>l.key===a[1]);o&&sm(o.id);return}let s=n.key.toLowerCase(),r={e:Xi.entry,s:Xi.exit,c:Xi.clock,r:Xi.reset,f:um,1:()=>va("3d"),2:()=>va("circ"),3:()=>va("chrono"),4:()=>va("design"),5:()=>va("split"),n:()=>Vt.state().active?Vt.next():Vt.start(),a:()=>Vt.state().active&&Vt.prev(),l:()=>Gh(Y("night").getAttribute("aria-pressed")!=="true"),p:()=>Bc(!ba),t:()=>Oc(Y("trace").hidden),m:$h,k:Xh,u:qh};r[s]&&(n.preventDefault(),r[s]())});document.addEventListener("keyup",n=>{n.key===" "&&Vt.state().active&&n.target.closest?.("button")&&n.preventDefault()},!0);Uc=!0;Wh();Ka();zh(vo);Qh();va({"#circuito":"circ","#cronograma":"chrono","#diseno":"design","#dividida":"split"}[location.hash]||"3d");Mi();window.aforo9=Object.freeze({snapshot:()=>{let n=Ot.snapshot();return{q:n.q,LE:n.LE,LS:n.LS,CLK:n.CLK,RESET:n.RESET,CONF:n.CONFLICTO,RECH:n.RECHAZO,signals:{...n},engine:Ot.kind,scene:sn?.stats()??null,history:xo.map(e=>({...e})),view:Xa,panelOpen:ba,demo:(({step:e,...t})=>({...t,title:e?.title??null,verified:t.active?Vt.verify():null}))(Vt.state()),clock:{auto:Et.auto,hz:Et.hz,paused:Et.paused,edges:Et.edges},chrono:Mn.state(),scenario:Sn.state(),presenter:oi.state(),audio:qi.state(),quality:Js?.state()??null,design:{mounted:!!bo}}},chronoSamples:()=>Mn.samples().map(n=>({...n})),demoSteps:()=>ri.map(n=>({title:n.title,expect:{...n.expect}})),scenarios:()=>$a.map(n=>({id:n.id,key:n.key,title:n.title,expect:{...n.expect}}))});window.addEventListener("pagehide",()=>{sn?.dispose(),Js?.dispose(),qi.dispose();try{bo?.destroy()}catch{}},{once:!0});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
