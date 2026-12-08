(()=>{var Nd=Object.defineProperty;var Dd=(i,e)=>{for(var t in e)Nd(i,t,{get:e[t],enumerable:!0})};var Yn={sourceSHA256:"5141ab6fd41af89ac4dae77b915c1a55d9bb66192e09a9de3215115d20c17c62",up:{J3:{variables:["Q3","Q2","Q1","Q0"],terms:["-111"],expression:"Q2\xB7Q1\xB7Q0"},K3:{variables:["Q3","Q2","Q1","Q0"],terms:["---1"],expression:"Q0"},J2:{variables:["Q3","Q2","Q1","Q0"],terms:["--11"],expression:"Q1\xB7Q0"},K2:{variables:["Q3","Q2","Q1","Q0"],terms:["--11"],expression:"Q1\xB7Q0"},J1:{variables:["Q3","Q2","Q1","Q0"],terms:["0--1"],expression:"Q3'\xB7Q0"},K1:{variables:["Q3","Q2","Q1","Q0"],terms:["---1"],expression:"Q0"},J0:{variables:["Q3","Q2","Q1","Q0"],terms:["----"],expression:"1"},K0:{variables:["Q3","Q2","Q1","Q0"],terms:["----"],expression:"1"}},dn:{J3:{variables:["Q3","Q2","Q1","Q0"],terms:["-000"],expression:"Q2'\xB7Q1'\xB7Q0'"},K3:{variables:["Q3","Q2","Q1","Q0"],terms:["---0"],expression:"Q0'"},J2:{variables:["Q3","Q2","Q1","Q0"],terms:["1--0"],expression:"Q3\xB7Q0'"},K2:{variables:["Q3","Q2","Q1","Q0"],terms:["--00"],expression:"Q1'\xB7Q0'"},J1:{variables:["Q3","Q2","Q1","Q0"],terms:["1--0","-1-0"],expression:"Q3\xB7Q0' + Q2\xB7Q0'"},K1:{variables:["Q3","Q2","Q1","Q0"],terms:["---0"],expression:"Q0'"},J0:{variables:["Q3","Q2","Q1","Q0"],terms:["----"],expression:"1"},K0:{variables:["Q3","Q2","Q1","Q0"],terms:["----"],expression:"1"}},control:{UP:{variables:["LE","LS","LLENO","VAC\xCDO"],terms:["100-"],expression:"LE\xB7LS'\xB7LLENO'"},DN:{variables:["LE","LS","LLENO","VAC\xCDO"],terms:["01-0"],expression:"LE'\xB7LS\xB7VAC\xCDO'"},CONF:{variables:["LE","LS","LLENO","VAC\xCDO"],terms:["11--"],expression:"LE\xB7LS"},RECH:{variables:["LE","LS","LLENO","VAC\xCDO"],terms:["101-","01-1"],expression:"LE\xB7LS'\xB7LLENO + LE'\xB7LS\xB7VAC\xCDO"}},segments:{a:{variables:["Q3","Q2","Q1","Q0"],terms:["1---","--1-","-1-1","-0-0"],expression:"Q3 + Q1 + Q2\xB7Q0 + Q2'\xB7Q0'"},b:{variables:["Q3","Q2","Q1","Q0"],terms:["-0--","--11","--00"],expression:"Q2' + Q1\xB7Q0 + Q1'\xB7Q0'"},c:{variables:["Q3","Q2","Q1","Q0"],terms:["-1--","--0-","---1"],expression:"Q2 + Q1' + Q0"},d:{variables:["Q3","Q2","Q1","Q0"],terms:["1---","-01-","-0-0","--10","-101"],expression:"Q3 + Q2'\xB7Q1 + Q2'\xB7Q0' + Q1\xB7Q0' + Q2\xB7Q1'\xB7Q0"},e:{variables:["Q3","Q2","Q1","Q0"],terms:["-0-0","--10"],expression:"Q2'\xB7Q0' + Q1\xB7Q0'"},f:{variables:["Q3","Q2","Q1","Q0"],terms:["1---","-10-","-1-0","--00"],expression:"Q3 + Q2\xB7Q1' + Q2\xB7Q0' + Q1'\xB7Q0'"},g:{variables:["Q3","Q2","Q1","Q0"],terms:["1---","-10-","-01-","--10"],expression:"Q3 + Q2\xB7Q1' + Q2'\xB7Q1 + Q1\xB7Q0'"}},full:{variables:["Q3","Q2","Q1","Q0"],terms:["1--1"],expression:"Q3\xB7Q0"},empty:{variables:["Q3","Q2","Q1","Q0"],terms:["0000"],expression:"Q3'\xB7Q2'\xB7Q1'\xB7Q0'"},invalid:{variables:["Q3","Q2","Q1","Q0"],terms:["11--","1-1-"],expression:"Q3\xB7Q2 + Q3\xB7Q1"}};var ec=i=>[3,2,1,0].map(e=>i>>e&1),hi=(i,e)=>Number(i.terms.some(t=>[...t].every((n,a)=>n==="-"||Number(n)===e[a]))),Ur=class{constructor(e=0){this.q=e,this.LE=0,this.LS=0,this.CONF=0,this.RECH=0,this.E=0,this.S=0,this.CLK=0,this.RESET=0,this.last=null}signals(){let e=ec(this.q),t=hi(Yn.invalid,e),n=hi(Yn.full,e),a=hi(Yn.empty,e),s=Object.fromEntries(Object.entries(Yn.control).map(([o,l])=>[o,hi(l,[this.LE,this.LS,n,a])])),r={};for(let o of"3210")r["J"+o]=Number(!t&&(s.UP&&hi(Yn.up["J"+o],e)||s.DN&&hi(Yn.dn["J"+o],e))),r["K"+o]=Number(t||s.UP&&hi(Yn.up["K"+o],e)||s.DN&&hi(Yn.dn["K"+o],e));return{v:e,INV:t,LLENO:n,VACIO:a,...s,jk:r,segments:Object.entries(Yn.segments).filter(([,o])=>hi(o,e)).map(([o])=>o).join("")}}pins(e){let t=this.CLK;for(let[n,a]of Object.entries(e)){if(!["E","S","CLK","RESET"].includes(n)||![0,1].includes(a))throw Error("Invalid pin");this[n]=a}if(this.RESET){this.q=0,this.LE=0,this.LS=0,this.CONF=0,this.RECH=0,this.last=null;return}if(!t&&this.CLK){let n=this.signals(),a=this.q;this.q=n.v.reduce((s,r,o)=>{let l=3-o,c=n.jk["J"+l],h=n.jk["K"+l];return s<<1|c*(1-r)+(1-h)*r},0),this.CONF=n.INV?0:n.CONF,this.RECH=n.INV?0:n.RECH,this.last={from:a,to:this.q,LE:this.LE,LS:this.LS,...n}}this.CLK?(this.LE=0,this.LS=0):(this.LE|=this.E,this.LS|=this.S)}pulse(e,t){this.pins({E:e,S:t}),this.pins({E:0,S:0})}cycle(){this.pins({CLK:0}),this.pins({CLK:1}),this.pins({CLK:0})}reset(){this.pins({RESET:1}),this.pins({RESET:0})}};var lc={};Dd(lc,{COLORS:()=>dn,DESCRIPTIONS:()=>nu,Simulation:()=>Ta,analyze:()=>ui,boundsOf:()=>ic,childInstances:()=>zr,describe:()=>tu,listInstances:()=>Zh,parseProject:()=>Yh,parseVectors:()=>oc,parseXml:()=>Fr,portsOf:()=>Br,renderCircuit:()=>jh,runVectors:()=>au,valueColor:()=>ws});var Ud={lt:"<",gt:">",amp:"&",quot:'"',apos:"'"};function qh(i){return i.indexOf("&")<0?i:i.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g,(e,t)=>{if(t[0]==="#"){let n=t[1]==="x"||t[1]==="X"?parseInt(t.slice(2),16):parseInt(t.slice(1),10);return Number.isFinite(n)?String.fromCodePoint(n):e}return Ud[t]??e})}function Fr(i){let e={tag:"#document",attrs:{},children:[],text:""},t=[e],n=0,a=i.length;for(;n<a;){let r=i.indexOf("<",n),o=r<0?a:r;if(o>n){let u=i.slice(n,o);u.trim()&&(t[t.length-1].text+=qh(u))}if(r<0)break;if(i.startsWith("<!--",r)){let u=i.indexOf("-->",r+4);if(u<0)throw new Error("XML: comentario sin cerrar");n=u+3;continue}if(i.startsWith("<?",r)){let u=i.indexOf("?>",r+2);if(u<0)throw new Error("XML: instrucci\xF3n sin cerrar");n=u+2;continue}if(i.startsWith("<![CDATA[",r)){let u=i.indexOf("]]>",r+9);if(u<0)throw new Error("XML: CDATA sin cerrar");t[t.length-1].text+=i.slice(r+9,u),n=u+3;continue}if(i.startsWith("<!",r)){n=i.indexOf(">",r+2)+1;continue}if(i[r+1]==="/"){let u=i.indexOf(">",r),d=i.slice(r+2,u).trim(),v=t.pop();if(!v||v.tag!==d)throw new Error(`XML: cierre </${d}> inesperado (abierto <${v&&v.tag}>)`);n=u+1;continue}let l=r+1;for(;l<a&&!/[\s/>]/.test(i[l]);)l++;let c=i.slice(r+1,l),h={};for(;;){for(;l<a&&/\s/.test(i[l]);)l++;if(i[l]===">"||i[l]==="/")break;let u=l;for(;u<a&&!/[\s=/>]/.test(i[u]);)u++;let d=i.slice(l,u);for(;u<a&&/\s/.test(i[u]);)u++;if(i[u]!=="=")throw new Error(`XML: atributo ${d} sin valor en <${c}>`);for(u++;u<a&&/\s/.test(i[u]);)u++;let v=i[u];if(v!=='"'&&v!=="'")throw new Error(`XML: valor sin comillas en <${c}>`);let T=i.indexOf(v,u+1);h[d]=qh(i.slice(u+1,T)),l=T+1}let p={tag:c,attrs:h,children:[],text:""};t[t.length-1].children.push(p),i[l]==="/"?n=i.indexOf(">",l)+1:(t.push(p),n=l+1)}if(t.length!==1)throw new Error(`XML: <${t[t.length-1].tag}> sin cerrar`);let s=e.children[0];if(!s)throw new Error("XML vac\xEDo");return s}var Kh={"AND Gate":"AND","OR Gate":"OR","NAND Gate":"NAND","NOR Gate":"NOR","XOR Gate":"XOR","XNOR Gate":"XNOR","NOT Gate":"NOT",Buffer:"BUF"},bn=(i,e)=>i+","+e,tc=i=>{let e=/\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/.exec(i||"");if(!e)throw new Error("loc inv\xE1lida: "+i);return[Number(e[1]),Number(e[2])]};function nc(i,e,t){switch(i){case"west":return[-e,-t];case"north":return[t,-e];case"south":return[-t,e];default:return[e,t]}}function Fd(i,e,t){if(e==null&&t.has(i))return"sub";if(Kh[i])return"gate";switch(i){case"Pin":return"pin";case"Tunnel":return"tunnel";case"Splitter":return"splitter";case"J-K Flip-Flop":return"jk";case"LED":return"led";case"7-Segment Display":return"seg7";case"Hex Digit Display":return"hex";case"BCD_to_7_Segment_decoder":return"bcd7";case"Text":return"text";default:return"unknown"}}function Yh(i){let e=Fr(i);if(e.tag!=="project")throw new Error("No es un proyecto Logisim (<project>)");let t={},n=null,a=[];for(let l of e.children)l.tag==="lib"?t[l.attrs.name]=l.attrs.desc:l.tag==="main"?n=l.attrs.name:l.tag==="circuit"&&a.push(l);let s=new Map;for(let l of a)s.set(l.attrs.name,{name:l.attrs.name,el:l});let r=[];for(let l of a){let c=s.get(l.attrs.name);c.attrs={},c.comps=[],c.wires=[],c.appear=null;for(let h of l.children)if(h.tag==="a")c.attrs[h.attrs.name]=h.attrs.val;else if(h.tag==="wire"){let p=tc(h.attrs.from),u=tc(h.attrs.to);c.wires.push({a:p,b:u,i:c.wires.length})}else if(h.tag==="comp"){let p={};for(let v of h.children)v.tag==="a"&&(p[v.attrs.name]=v.attrs.val??v.text);let u=h.attrs.lib??null,d=h.attrs.name;c.comps.push({i:c.comps.length,lib:u,libDesc:u!=null?t[u]:null,name:d,kind:Fd(d,u,s),loc:tc(h.attrs.loc),attrs:p})}else h.tag==="appear"&&(c.appear=Bd(h));delete c.el,r.push(c.name)}let o={circuits:s,main:n||r[0],order:r,libs:t};for(let l of s.values())for(let c of l.comps)c.ports=Br(c,o),c.bounds=ic(c,o);return o}function Bd(i){let e={shapes:[],ports:[],anchor:null};for(let t of i.children)if(t.tag==="circ-anchor")e.anchor={x:+t.attrs.x,y:+t.attrs.y,facing:t.attrs.facing||"east"};else if(t.tag==="circ-port"){let[n,a]=t.attrs.pin.split(",").map(Number);e.ports.push({dir:t.attrs.dir,pin:[n,a],x:+t.attrs.x,y:+t.attrs.y})}else e.shapes.push({tag:t.tag,attrs:{...t.attrs},text:t.text});return e.anchor||(e.anchor={x:0,y:0,facing:"east"}),e}var zd=i=>Number(i.attrs.size||(i.name==="NOT Gate"||i.name==="Buffer"?30:50)),kd=i=>i==="NAND"||i==="NOR"||i==="XNOR";function wa(i){let e=Kh[i.name],t=zd(i);if(e==="NOT"||e==="BUF")return{op:e,size:t,width:t,inputs:[[-t,0]]};let n=Number(i.attrs.inputs||2),a=t+(kd(e)?10:0)+(e==="XOR"||e==="XNOR"?10:0),s=t===30?10:t===70?30:20,r=[];if(n===2)r.push([-a,-s],[-a,s]);else for(let o=0;o<n;o++)r.push([-a,n===1?0:-s+o*Math.round(2*s/(n-1))]);return{op:e,size:t,width:a,inputs:r}}function ys(i){let e=i.attrs.facing||"east",t=Number(i.attrs.fanout||2),n=Number(i.attrs.incoming||t),a=i.attrs.appear||"left",s=Number(i.attrs.spacing||1)*10,r=a==="center"||a==="legacy"?0:a==="right"?1:-1,o=20,l=6,c;if(e==="north"||e==="south"){let p=e==="north"?1:-1;c={dxEnd0:r===0?s*(((t+1)/2|0)-1):p*r<0?-10:10+s*(t-1),dyEnd0:-p*o,ddx:-s,ddy:0,dxSpine0:p*r*(10+s*(t-1)-1),dySpine0:-p*l,dxSpine1:p*r*l,dySpine1:-p*l,dxEndSpine:0,dyEndSpine:p*(o-l)}}else{let p=e==="west"?-1:1;c={dxEnd0:p*o,dyEnd0:r===0?-s*(t/2|0):p*r>0?10:-(10+s*(t-1)),ddx:0,ddy:s,dxSpine0:p*l,dySpine0:p*r*(10+s*(t-1)-1),dxSpine1:p*l,dySpine1:p*r*l,dxEndSpine:-p*(o-l),dyEndSpine:0}}let h=[];for(let p=0;p<n;p++){let u=i.attrs["bit"+p];u!=null?h.push(u==="none"?-1:Number(u)):h.push(n===t?p:Math.min(t-1,Math.floor(p*t/n)))}return{facing:e,fanout:t,incoming:n,gap:s,...c,bitEnd:h}}function Br(i,e){let[t,n]=i.loc,a=i.attrs.facing||null,s=(r,o,l,c,h=1)=>({name:r,x:t+o,y:n+l,dir:c,width:h});switch(i.kind){case"pin":{let r=i.attrs.type==="output"||i.attrs.output==="true";return[s("pin",0,0,r?"in":"out",Number(i.attrs.width||1))]}case"tunnel":return[s("t",0,0,"io",Number(i.attrs.width||1))];case"gate":{let r=wa(i),o=a||"east",l=[s("out",0,0,"out")];return r.inputs.forEach(([c,h],p)=>{let[u,d]=nc(o,c,h);l.push(s("in"+p,u,d,"in"))}),l}case"jk":return(i.attrs.appearance||"logisim_evolution")==="classic"?[s("J",-40,0,"in"),s("K",-40,20,"in"),s("CLK",-40,10,"in"),s("Q",0,0,"out"),s("nQ",0,20,"out"),s("R",-10,30,"in"),s("S",-30,30,"in")]:[s("J",-10,10,"in"),s("K",-10,30,"in"),s("CLK",-10,50,"in"),s("Q",50,10,"out"),s("nQ",50,50,"out"),s("R",20,60,"in"),s("S",20,0,"in")];case"splitter":{let r=ys(i),o=[s("bus",0,0,"io",r.incoming)];for(let l=0;l<r.fanout;l++){let c=r.bitEnd.filter(h=>h===l).length;o.push(s("e"+l,r.dxEnd0+l*r.ddx,r.dyEnd0+l*r.ddy,"io",c))}return o}case"led":return[s("in",0,0,"in")];case"seg7":{let r=[s("a",20,0,"in"),s("b",30,0,"in"),s("c",20,60,"in"),s("d",10,60,"in"),s("e",0,60,"in"),s("f",10,0,"in"),s("g",0,0,"in")];return i.attrs.decimalPoint!=="false"&&r.push(s("dp",30,60,"in")),r}case"hex":{let r=[s("hex",0,0,"in",4)];return i.attrs.decimalPoint!=="false"&&r.push(s("dp",20,0,"in")),r}case"bcd7":return[s("a",20,0,"out"),s("b",30,0,"out"),s("c",20,60,"out"),s("d",10,60,"out"),s("e",0,60,"out"),s("f",10,0,"out"),s("g",0,0,"out"),s("BCD",10,80,"in",4)];case"sub":{let r=e.circuits.get(i.name),o=r.appear;return o?o.ports.map(l=>{let c=r.comps.find(h=>h.kind==="pin"&&h.loc[0]===l.pin[0]&&h.loc[1]===l.pin[1]);return{name:c&&c.attrs.label||"",pin:l.pin,x:t+l.x-o.anchor.x,y:n+l.y-o.anchor.y,dir:l.dir==="in"?"in":"out",width:c?Number(c.attrs.width||1):1}}):Gd(i,r)}default:return[]}}function Gd(i,e){let[t,n]=i.loc,a=e.comps.filter(l=>l.kind==="pin"),s=a.filter(l=>l.attrs.type!=="output").sort((l,c)=>l.loc[1]-c.loc[1]),r=a.filter(l=>l.attrs.type==="output").sort((l,c)=>l.loc[1]-c.loc[1]),o=60;return[...s.map((l,c)=>({name:l.attrs.label||"",pin:l.loc,x:t,y:n+c*20,dir:"in",width:1})),...r.map((l,c)=>({name:l.attrs.label||"",pin:l.loc,x:t+o,y:n+c*20,dir:"out",width:1}))]}function ic(i,e){let[t,n]=i.loc,a=(o,l,c,h)=>({x:o,y:l,w:c,h}),s=i.attrs.facing,r=(o,l,c,h,p)=>{let u=nc(o,l,c),d=nc(o,l+h,c+p);return a(t+Math.min(u[0],d[0]),n+Math.min(u[1],d[1]),Math.abs(d[0]-u[0]),Math.abs(d[1]-u[1]))};switch(i.kind){case"pin":return r(s||"east",-20,-10,20,20);case"tunnel":{let o=bs(i.attrs.label||"",16,!0)+14;return r(s||"west",-o,-14,o,28)}case"gate":{let o=wa(i);return r(s||"east",-o.width,-o.size/2,o.width,o.size)}case"jk":return a(t-10,n,60,60);case"led":return r(s||"west",-20,-10,20,20);case"seg7":return a(t-5,n,40,60);case"hex":return a(t-15,n-60,40,60);case"bcd7":return a(t-10,n-20,50,100);case"splitter":{let o=i.ports||Br(i,e),l=o.map(h=>h.x),c=o.map(h=>h.y);return a(Math.min(...l),Math.min(...c),Math.max(...l)-Math.min(...l)||1,Math.max(...c)-Math.min(...c)||1)}case"text":{let o=Ss(i.attrs.font),l=bs(i.attrs.text||"",o.size,o.bold),c=i.attrs.halign||"center",h=c==="left"?t:c==="right"?t-l:t-l/2;return a(h,n-o.size,l,o.size+4)}case"sub":{let l=e.circuits.get(i.name).appear;if(!l)return a(t,n-10,60,Math.max(40,20*(i.ports||[]).length/2+20));let c=1/0,h=1/0,p=-1/0,u=-1/0;for(let d of l.shapes)d.tag==="rect"&&(c=Math.min(c,+d.attrs.x),h=Math.min(h,+d.attrs.y),p=Math.max(p,+d.attrs.x+ +d.attrs.width),u=Math.max(u,+d.attrs.y+ +d.attrs.height));for(let d of l.ports)c=Math.min(c,d.x),p=Math.max(p,d.x),h=Math.min(h,d.y),u=Math.max(u,d.y);return a(t+c-l.anchor.x,n+h-l.anchor.y,p-c,u-h)}default:return a(t-5,n-5,10,10)}}function Ss(i){if(!i)return{family:"SansSerif",size:16,bold:!0,italic:!1};let e=i.trim().split(/\s+/),t=Number(e.pop())||12,n=(e.pop()||"plain").toLowerCase();return{family:e.join(" ")||"SansSerif",size:t,bold:n.includes("bold"),italic:n.includes("italic")}}function bs(i,e=12,t=!1){let n=0;for(let a of i)"il.,:;|!'`".includes(a)?n+=.28:"fjrtI()[]".includes(a)?n+=.36:"mwMW".includes(a)?n+=.86:a===" "?n+=.28:a>="A"&&a<="Z"?n+=.68:a>="0"&&a<="9"?n+=.56:n+=.55;return Math.round(n*e*(t?1.07:1))}var $h=(i,e,t)=>{let[n,a]=t.a,[s,r]=t.b;return n===s&&i===n?e>Math.min(a,r)&&e<Math.max(a,r):a===r&&e===a?i>Math.min(n,s)&&i<Math.max(n,s):!1};function ui(i){if(i._an)return i._an;let e=new Map,t=[],n=[],a=(S,M)=>{let _=bn(S,M),w=e.get(_);return w===void 0&&(w=t.length,e.set(_,w),t.push([S,M]),n.push(w)),w},s=S=>{for(;n[S]!==S;)n[S]=n[n[S]],S=n[S];return S},r=(S,M)=>{S=s(S),M=s(M),S!==M&&(n[S]=M)},o=new Map;for(let S of i.wires){r(a(...S.a),a(...S.b));for(let M of[S.a,S.b])o.set(bn(...M),(o.get(bn(...M))||0)+1)}let l=new Map;for(let S of i.comps)for(let M of S.ports){a(M.x,M.y);let _=bn(M.x,M.y);l.has(_)||l.set(_,[]),l.get(_).push({c:S,p:M})}let c=[];for(let S=0;S<t.length;S++){let[M,_]=t[S];for(let w of i.wires)$h(M,_,w)&&(r(S,a(...w.a)),c.push({x:M,y:_,wire:w.i}),o.set(bn(M,_),(o.get(bn(M,_))||0)+2))}let h=new Map;for(let S of i.comps)if(S.kind==="tunnel"){let M=S.attrs.label||"";h.has(M)||h.set(M,[]),h.get(M).push(S)}for(let S of h.values())for(let M=1;M<S.length;M++)r(a(...S[0].loc),a(...S[M].loc));let p=new Map,u=t.map((S,M)=>{let _=s(M);return p.has(_)||p.set(_,p.size),p.get(_)}),d=p.size,v=new Array(d).fill(1);for(let S of i.comps)for(let M of S.ports){let _=u[e.get(bn(M.x,M.y))];M.width>v[_]&&S.kind!=="tunnel"&&(v[_]=M.width)}let T=(S,M)=>{let _=e.get(bn(S,M));return _===void 0?-1:u[_]},x=i.wires.map(S=>T(...S.a)),f=i.comps.map(S=>S.ports.map(M=>T(M.x,M.y))),m=[];for(let[S,M]of o)if(M>=3){let[_,w]=S.split(",").map(Number);m.push({x:_,y:w,g:T(_,w)})}let g={danglingWireEnds:[],unconnectedPorts:[],midJoins:c,lonelyTunnels:[]};for(let[S,M]of o)if(M===1&&!l.has(S)){let[_,w]=S.split(",").map(Number);g.danglingWireEnds.push({x:_,y:w})}let b=i.comps.map(S=>S.ports.map(M=>{let _=bn(M.x,M.y),w=o.has(_)||i.wires.some(C=>$h(M.x,M.y,C)),I=(l.get(_)||[]).filter(C=>C.c!==S).length;return!w&&!I&&g.unconnectedPorts.push({comp:S.name,label:S.attrs.label||"",port:M.name,x:M.x,y:M.y,kind:S.kind}),!!(w||I)}));for(let[S,M]of h)M.length<2&&g.lonelyTunnels.push({label:S,x:M[0].loc[0],y:M[0].loc[1]});return i._an={nGroups:d,groupOf:T,groupWidth:v,wireGroup:x,compPortGroups:f,compPortConnected:b,dots:m,report:g,tunnels:h},i._an}var Ct=0,Ht=1,fn=2,on=3,ac=[0,1,"x","E"];var Hd=i=>i===1||i===!0||i==="1"?Ht:i===0||i===!1||i==="0"?Ct:i==="E"||i==="e"?on:fn,sc=0,Ea=1,Jh=2,Vd=[63,6,91,79,102,109,125,7,127,111];function zr(i,e){let t=e.comps.filter(o=>o.kind==="sub"),n=t.map(o=>(o.attrs.label||"").trim()||o.name),a=new Map;for(let o of n)a.set(o,(a.get(o)||0)+1);let s=new Map,r=new Map;return t.map((o,l)=>{let c=n[l],h=(s.get(c)||0)+1;s.set(c,h);let p=(r.get(o.name)||0)+1;r.set(o.name,p);let u=a.get(c)>1?`${c}#${h}`:c,d=new Set([u,`${o.name}#${p}`]);return(o.attrs.label||"").trim()&&d.add(o.attrs.label.trim()),t.filter(v=>v.name===o.name).length===1&&d.add(o.name),{comp:o,id:u,aliases:[...d]}})}function Zh(i,e=i.main){let t=(n,a,s,r,o)=>{let l=i.circuits.get(n);return{id:s,circuit:n,label:r,path:a,aliases:o,children:zr(i,l).map(c=>t(c.comp.name,[...a,c.id],c.id,c.comp.attrs.label||"",c.aliases))}};return t(e,[],e,"",[e])}var Wd=i=>Array.isArray(i)?i:String(i||"").split("/").filter(Boolean),Ta=class{constructor(e,t=e.main,n={}){if(!e.circuits.has(t))throw new Error("Circuito inexistente: "+t);this.project=e,this.rootName=t,this.maxSteps=n.maxSteps||1e3,this._listeners=new Set,this._build(),this.reset()}_build(){let e=[],t=()=>(e.push(e.length),e.length-1),n=m=>{for(;e[m]!==m;)e[m]=e[e[m]],m=e[m];return m},a=(m,g)=>{m=n(m),g=n(g),m!==g&&(e[m]=g)},s=[],r=[],o=new Map,l=m=>(r.push({net:m}),r.length-1),c=this.project,h=(m,g,b)=>{let S=c.circuits.get(m),M=ui(S),_=M.groupWidth.map(I=>Array.from({length:I},t)),w={path:g,circuit:m,circ:S,groupNets:_,children:[],byId:new Map,displays:[],pins:new Map};for(let I of S.comps){let C=M.compPortGroups[I.i],O=B=>_[C[B]];switch(I.kind){case"pin":{let B=I.attrs.label||"",H=I.attrs.type==="output"||I.attrs.output==="true";w.pins.set(B,{g:C[0],out:H,comp:I});let N=b&&b.get(bn(...I.loc));if(N)O(0).forEach((G,W)=>N[W]!==void 0&&a(G,N[W]));else if(!b&&!H){let G=l(O(0)[0]);o.set(B,{slot:G,net:O(0)[0],comp:I})}break}case"splitter":{let B=ys(I),H=new Array(B.fanout).fill(0);B.bitEnd.forEach((N,G)=>{if(N<0)return;let W=O(0)[G],V=O(N+1)[H[N]++];W!==void 0&&V!==void 0&&a(W,V)});break}case"gate":{let B=wa(I),H=M.compPortConnected[I.i],N=[];for(let G=1;G<I.ports.length;G++)H[G]&&N.push(O(G)[0]);s.push({t:sc,op:B.op,ins:N,slot:l(O(0)[0]),name:g.join("/")+":"+I.name+"@"+I.loc});break}case"jk":{let B=H=>O(I.ports.findIndex(N=>N.name===H))[0];s.push({t:Ea,J:B("J"),K:B("K"),C:B("CLK"),R:B("R"),S:B("S"),slotQ:l(B("Q")),slotN:l(B("nQ")),q:Ct,last:Ct,label:I.attrs.label||"",path:g,falling:I.attrs.trigger==="falling"});break}case"bcd7":{let B="abcdefg".split("").map(H=>l(O(I.ports.findIndex(N=>N.name===H))[0]));s.push({t:Jh,ins:O(7).slice(),outs:B});break}case"led":case"seg7":case"hex":w.displays.push({comp:I,kind:I.kind});break;case"sub":{let B=c.circuits.get(I.name),H=new Map;I.ports.forEach((W,V)=>{W.pin&&H.set(bn(...W.pin),O(V))});let N=zr(c,S).find(W=>W.comp===I),G=h(I.name,[...g,N.id],H);G.comp=I,G.id=N.id,G.aliases=N.aliases,w.children.push(G);for(let W of N.aliases)w.byId.set(W,G);break}default:break}}return w};this.rootInst=h(this.rootName,[],null);let p=new Int32Array(e.length).fill(-1),u=0,d=m=>{let g=n(m);return p[g]<0&&(p[g]=u++),p[g]};for(let m=0;m<e.length;m++)d(m);let v=m=>m===void 0?-1:p[n(m)],T=m=>{m.groupNets=m.groupNets.map(g=>g.map(v)),m.children.forEach(T)};T(this.rootInst);for(let m of r)m.net=v(m.net);for(let m of s)if(m.t===sc)m.ins=m.ins.map(v);else if(m.t===Ea)for(let g of["J","K","C","R","S"])m[g]=v(m[g]);else m.t===Jh&&(m.ins=m.ins.map(v));for(let m of o.values())m.net=v(m.net);this.nNets=u,this.comps=s,this.slotNet=Int32Array.from(r.map(m=>m.net)),this.inputs=o;let x=Array.from({length:u},()=>[]);r.forEach((m,g)=>m.net>=0&&x[m.net].push(g)),this.netDrivers=x;let f=Array.from({length:u},()=>[]);s.forEach((m,g)=>{let b=m.t===Ea?[m.J,m.K,m.C,m.R,m.S]:m.ins;for(let S of new Set(b))S>=0&&f[S].push(g)}),this.netReaders=f,this.netVal=new Uint8Array(u),this.slotVal=new Uint8Array(r.length),this._mark=new Uint8Array(s.length),this._dirty=[]}reset(){this.netVal.fill(fn),this.slotVal.fill(fn);for(let e of this.comps)e.t===Ea&&(e.q=Ct,e.last=Ct);for(let e of this.inputs.values())this.slotVal[e.slot]=Ct;for(let e=0;e<this.nNets;e++)this.netVal[e]=this._combine(e);return this._dirty=this.comps.map((e,t)=>t),this._mark.fill(1),this.oscillating=!1,this.propagate(),this}_combine(e){let t=this.netDrivers[e],n=fn;for(let a=0;a<t.length;a++){let s=this.slotVal[t[a]];s!==fn&&(n===fn?n=s:(n!==s||s===on)&&(n=on))}return n}_markReaders(e){let t=this.netReaders[e];for(let n=0;n<t.length;n++){let a=t[n];this._mark[a]||(this._mark[a]=1,this._dirty.push(a))}}set(e,t){let n=this.inputs.get(e);if(!n)throw new Error(`"${e}" no es un pin de entrada de ${this.rootName}`);this.slotVal[n.slot]=Hd(t);let a=this._combine(n.net);return a!==this.netVal[n.net]&&(this.netVal[n.net]=a,this._markReaders(n.net)),this}propagate(){let e=this.netVal,t=this.slotVal,n=this.slotNet,a=0,s=[];for(;this._dirty.length;){if(++a>this.maxSteps){this.oscillating=!0;for(let o of this._dirty)this._mark[o]=0;this._dirty=[];break}let r=this._dirty;this._dirty=[],s.length=0;for(let o=0;o<r.length;o++){let l=r[o];this._mark[l]=0;let c=this.comps[l];if(c.t===sc){let h=Qd(c.op,c.ins,e);t[c.slot]!==h&&s.push(c.slot,h)}else if(c.t===Ea){let h=c.C>=0?e[c.C]:fn,p=c.falling?c.last===Ht&&h===Ct:c.last===Ct&&h===Ht;if(c.last=h,c.R>=0&&e[c.R]===Ht)c.q=Ct;else if(c.S>=0&&e[c.S]===Ht)c.q=Ht;else if(p){let d=c.J>=0?e[c.J]:fn,v=c.K>=0?e[c.K]:fn;(d===Ct||d===Ht)&&(v===Ct||v===Ht)&&(c.q=d===Ct?v===Ct?c.q:Ct:v===Ct?Ht:c.q===Ht?Ct:Ht)}let u=c.q===Ht?Ct:c.q===Ct?Ht:on;t[c.slotQ]!==c.q&&s.push(c.slotQ,c.q),t[c.slotN]!==u&&s.push(c.slotN,u)}else{let h=0,p=!0;for(let u=0;u<4;u++){let d=c.ins[u]>=0?e[c.ins[u]]:fn;if(d>1){p=!1;break}h|=d<<u}for(let u=0;u<7;u++){let d=p&&h<10?Vd[h]>>u&1:fn;t[c.outs[u]]!==d&&s.push(c.outs[u],d)}}}for(let o=0;o<s.length;o+=2)t[s[o]]=s[o+1];for(let o=0;o<s.length;o+=2){let l=n[s[o]];if(l<0)continue;let c=this._combine(l);c!==e[l]&&(e[l]=c,this._markReaders(l))}}this.lastSteps=a;for(let r of this._listeners)try{r(this)}catch(o){console.error(o)}return a}onChange(e){return this._listeners.add(e),()=>this._listeners.delete(e)}instance(e=[]){let t=this.rootInst;for(let n of Wd(e)){let a=t.byId.get(n);if(!a)throw new Error(`Instancia "${n}" no existe en ${t.circuit}`);t=a}return t}netRaw(e){return e<0?fn:this.netVal[e]}netValue(e){return ac[this.netRaw(e)]}groupState(e,t){let n=e.groupNets[t];if(n.length===1){let r=this.netRaw(n[0]);return{width:1,raw:r,bits:[r]}}let a=n.map(r=>this.netRaw(r)),s=a.some(r=>r===on)?on:a.every(r=>r===fn)?fn:0;return{width:n.length,raw:s,bits:a,bus:!0}}_groupPublic(e,t){let n=this.groupState(e,t);return n.width===1?ac[n.raw]:n.bits.every(a=>a<=1)?n.bits.reduce((a,s,r)=>a|s<<r,0):n.bits.some(a=>a===on)?"E":"x"}read(e,t){let n=this.instance(e),a=n.pins.get(t);if(a)return this._groupPublic(n,a.g);let s=ui(n.circ),r=s.tunnels.get(t);if(r)return this._groupPublic(n,s.compPortGroups[r[0].i][0]);throw new Error(`No hay pin ni t\xFAnel "${t}" en ${n.circuit}`)}get(e){return this.read([],e)}pins(){let e={inputs:{},outputs:{}};for(let[t,n]of this.rootInst.pins)(n.out?e.outputs:e.inputs)[t]=this._groupPublic(this.rootInst,n.g);return e}inputNames(){return[...this.inputs.keys()]}outputNames(){return[...this.rootInst.pins].filter(([,e])=>e.out).map(([e])=>e)}segments(e=[]){let t=this.instance(e),n=t.displays.find(r=>r.kind==="seg7");if(!n)return null;let a=ui(t.circ),s={};return n.comp.ports.forEach((r,o)=>{s[r.name]=this._groupPublic(t,a.compPortGroups[n.comp.i][o])}),s}displays(e=[]){let t=this.instance(e),n=ui(t.circ);return t.displays.map(a=>{let s={};return a.comp.ports.forEach((r,o)=>{s[r.name]=this._groupPublic(t,n.compPortGroups[a.comp.i][o])}),{kind:a.kind,label:a.comp.attrs.label||"",loc:a.comp.loc,color:a.comp.attrs.color||null,values:s}})}flipFlops(){return this.comps.filter(e=>e.t===Ea).map(e=>({path:e.path,label:e.label,q:ac[e.q]}))}};function Qd(i,e,t){switch(i){case"NOT":{let n=t[e[0]];return n===Ct?Ht:n===Ht?Ct:on}case"BUF":{let n=t[e[0]];return n<=1?n:on}case"AND":case"NAND":{let n=!1,a=!0;for(let r=0;r<e.length;r++){let o=t[e[r]];o===Ct?n=!0:o!==Ht&&(a=!1)}let s=n?Ct:a&&e.length?Ht:on;return i==="AND"||s===on?s:1-s}case"OR":case"NOR":{let n=!1,a=!0;for(let r=0;r<e.length;r++){let o=t[e[r]];o===Ht?n=!0:o!==Ct&&(a=!1)}let s=n?Ht:a&&e.length?Ct:on;return i==="OR"||s===on?s:1-s}case"XOR":case"XNOR":{let n=Ct;for(let a=0;a<e.length;a++){let s=t[e[a]];if(s>1)return on;n^=s}return i==="XOR"?n:1-n}default:return on}}var Xd="http://www.w3.org/2000/svg",dn={one:"#00d200",zero:"#006400",unknown:"#2828ff",error:"#c00000",bus:"#000000",nil:"#808080"},Ms='Arial, "Liberation Sans", Helvetica, sans-serif';function ws(i,e){return i===3?dn.error:i===2?dn.unknown:e?dn.bus:i===1?dn.one:dn.zero}var qd={east:0,south:90,west:180,north:-90},Kd=[[3,8,19,4],[23,10,4,19],[23,30,4,19],[3,47,19,4],[-2,30,4,19],[-2,10,4,19],[3,28,19,4]],Yd=[63,6,91,79,102,109,125,7,127,111,119,124,57,94,121,113],Aa=i=>i===0?"0":i===1?"1":i===3?"E":"x";function Ze(i,e,t,n){let a=t.ownerDocument.createElementNS(Xd,i);for(let s in e)e[s]!==void 0&&e[s]!==null&&a.setAttribute(s,e[s]);return n!==void 0&&(a.textContent=n),t.appendChild(a),a}function jh(i,e,t=[],n={}){let a=e.instance(t),s=a.path.slice(),r=a.circ,o=ui(r),l=i.ownerDocument;i.replaceChildren(),i.setAttribute("class",((i.getAttribute("class")||"").replace(/\bcirc-view\b/g,"")+" circ-view").trim()),i.style.touchAction="none",i.style.userSelect="none";let c="cv"+Math.random().toString(36).slice(2,8),h=Ze("defs",{},i),p=Ze("pattern",{id:c+"g",width:10,height:10,patternUnits:"userSpaceOnUse"},h);Ze("rect",{x:0,y:0,width:1,height:1,fill:"#c8c8c8"},p);let u=Ze("g",{class:"circ-viewport"},i),d=Ze("text",{x:-1e5,y:-1e5,"font-family":Ms,visibility:"hidden"},i),v=(L,se,X)=>{d.setAttribute("font-size",se),d.setAttribute("font-weight",X?"bold":"normal"),d.textContent=L;let le=0;try{le=d.getComputedTextLength()}catch{le=0}return le>0?le:bs(L,se,X)},T=1/0,x=1/0,f=-1/0,m=-1/0,g=(L,se,X,le)=>{T=Math.min(T,L),x=Math.min(x,se),f=Math.max(f,X),m=Math.max(m,le)};for(let L of r.wires)g(Math.min(L.a[0],L.b[0]),Math.min(L.a[1],L.b[1]),Math.max(L.a[0],L.b[0]),Math.max(L.a[1],L.b[1]));for(let L of r.comps){let se=L.bounds;g(se.x,se.y,se.x+se.w,se.y+se.h)}Number.isFinite(T)||(T=x=0,f=m=100);let b=n.grid===!1?null:Ze("rect",{x:Math.floor(T/10)*10-200,y:Math.floor(x/10)*10-200,width:f-T+600,height:m-x+600,fill:`url(#${c}g)`,"pointer-events":"none"},u),S={text:Ze("g",{class:"circ-texts"},u),wires:Ze("g",{class:"circ-wires","stroke-linecap":"square"},u),comps:Ze("g",{class:"circ-comps","font-family":Ms},u),dots:Ze("g",{class:"circ-dots","pointer-events":"none"},u)},M=new Map,_=[],w=[],I=(L,se,X="stroke")=>{L<0||(M.has(L)||M.set(L,[]),M.get(L).push({el:se,prop:X}))},C=(L,se)=>(L.setAttribute("data-hit",w.length),w.push(se),L),O=L=>{for(let se of r.comps)if((se.kind==="pin"||se.kind==="tunnel")&&o.compPortGroups[se.i][0]===L)return se.attrs.label||"";return""},B=L=>L>=0&&o.groupWidth[L]>1;r.wires.forEach((L,se)=>{let X=o.wireGroup[se],le=B(X),Qe=Ze("line",{x1:L.a[0],y1:L.a[1],x2:L.b[0],y2:L.b[1],"stroke-width":le?4:3,stroke:dn.nil},S.wires);I(X,Qe);let ue=Ze("line",{x1:L.a[0],y1:L.a[1],x2:L.b[0],y2:L.b[1],"stroke-width":10,stroke:"transparent","pointer-events":"stroke"},S.wires);C(ue,{kind:"wire",g:X})});for(let L of o.dots){let se=B(L.g);I(L.g,Ze("circle",{cx:L.x,cy:L.y,r:se?6:5,fill:dn.nil},S.dots),"fill")}let H=(L,se,X,le,Qe,ue,R=3)=>{let Ie=Ze("line",{x1:X,y1:le,x2:Qe,y2:ue,"stroke-width":R,stroke:dn.nil},L);return I(se,Ie),Ie},N=(L,se,X)=>{let le=L.attrs.label;if(!le)return;let Qe=X||Ss(L.attrs.labelfont),ue=L.attrs.labelloc||se,R=L.bounds,Ie,ye,Ne="middle",he="central";ue==="west"?(Ie=R.x-3,ye=R.y+R.h/2,Ne="end"):ue==="east"?(Ie=R.x+R.w+2,ye=R.y+R.h/2,Ne="start"):ue==="south"?(Ie=R.x+R.w/2,ye=R.y+R.h+2,he="hanging"):ue==="center"?(Ie=R.x+R.w/2,ye=R.y+R.h/2):(Ie=R.x+R.w/2,ye=R.y-3,he="auto"),Ze("text",{x:Ie,y:ye,"font-size":Qe.size,"font-weight":Qe.bold?"bold":"normal","text-anchor":Ne,"dominant-baseline":he,fill:"#000"},S.comps,le);let Xe=bs(le,Qe.size,Qe.bold),_e=Ne==="end"?Ie-Xe:Ne==="middle"?Ie-Xe/2:Ie;g(_e,ye-Qe.size,_e+Xe,ye+Qe.size)};for(let L of r.comps){let se=o.compPortGroups[L.i],[X,le]=L.loc,Qe=L.attrs.facing;switch(L.kind){case"gate":{let ue=wa(L),Ie=Ze("g",{transform:`translate(${X},${le}) rotate(${qd[Qe||"east"]||0})`,class:"circ-gate"},S.comps),ye=ue.width,Ne=ue.size/2,he=ue.op,Xe=he==="NAND"||he==="NOR"||he==="XNOR"||he==="NOT",_e=Xe?-10:0,Fe={fill:"transparent",stroke:"#000","stroke-width":2,"stroke-linejoin":"round"};if(he==="NOT"||he==="BUF")Ze("path",{d:`M${_e},0 L${-ue.size+1},-7 V7 Z`,...Fe},Ie),H(Ie,se[1],-ue.size,0,-ue.size+1,0,2);else if(he==="AND"||he==="NAND"){let y=ue.size,k=Ne;Ze("path",{d:`M${_e-y},${-Ne} H${_e-k} A${k},${Ne} 0 0,1 ${_e-k},${Ne} H${_e-y} Z`,...Fe},Ie)}else{let y=_e-ue.size,k=ue.size/50,pe=he==="XOR"||he==="XNOR",ne=y;Ze("path",{d:`M${_e},0 Q${_e-20*k},${-Ne} ${ne},${-Ne} Q${ne+13*k},0 ${ne},${Ne} Q${_e-20*k},${Ne} ${_e},0 Z`,...Fe},Ie),pe&&Ze("path",{d:`M${ne-10},${-Ne} Q${ne+3*k},0 ${ne-10},${Ne}`,...Fe},Ie),ue.inputs.forEach(([be,ve],ee)=>{let ae=(ve/Ne+1)/2,Ae=ne+2*ae*(1-ae)*13*k;Ae-be>.5&&H(Ie,se[ee+1],be,ve,Ae,ve,3)})}Xe&&Ze("circle",{cx:-5,cy:0,r:4.5,...Fe},Ie);let A=Ze("rect",{x:-ye,y:-Ne,width:ye,height:2*Ne,fill:"transparent",stroke:"none"},Ie);C(A,{kind:"gate",op:he,comp:L,g:se[0]});break}case"pin":{let ue=L.attrs.type==="output"||L.attrs.output==="true",R=L.bounds,Ie=R.x+R.w/2,ye=R.y+R.h/2,Ne=Ze("g",{class:"circ-pin"},S.comps),he=Number(L.attrs.width||1)>1;ue?he?Ze("rect",{x:R.x+1,y:R.y+1,width:18,height:18,rx:3,fill:"#fff",stroke:"#000","stroke-width":2},Ne):Ze("circle",{cx:Ie,cy:ye,r:9,fill:"#fff",stroke:"#000","stroke-width":2},Ne):Ze("rect",{x:R.x+1,y:R.y+1,width:18,height:18,fill:"#fff",stroke:"#000","stroke-width":2},Ne);let Xe=ue?null:Ze("ellipse",{cx:Ie,cy:ye,rx:5.5,ry:6.5,fill:dn.nil},Ne),_e=Ze("text",{x:Ie,y:ye+.5,"font-size":12,"font-weight":"bold","text-anchor":"middle","dominant-baseline":"central",fill:ue?"#000":"#fff"},Ne,""),Fe=se[0];_.push(()=>{let y=e.groupState(a,Fe),k=y.width>1&&y.bits.every(pe=>pe<=1)?y.bits.reduce((pe,ne,be)=>pe|ne<<be,0).toString(16):Aa(y.raw);_e.textContent!==k&&(_e.textContent=k),Xe&&Xe.setAttribute("fill",ws(y.raw,y.bus))});let A=!ue&&s.length===0&&e.inputs.has(L.attrs.label||"");A&&(Ne.style.cursor="pointer"),C(Ne,{kind:"pin",comp:L,g:Fe,out:ue,poke:A}),N(L,ue?"east":"west");break}case"tunnel":{let ue=L.attrs.label||"",R=Ss(L.attrs.labelfont),Ie=Math.max(8,v(ue,R.size,R.bold)+6),ye=Qe||"west",Ne,he,Xe=le;ye==="west"?(Ne=`M${X},${le} L${X+4},${le-10} V${le-14} H${X+4+Ie} V${le+14} H${X+4} V${le+10} Z`,he=X+4+Ie/2):ye==="east"?(Ne=`M${X},${le} L${X-4},${le-10} V${le-14} H${X-4-Ie} V${le+14} H${X-4} V${le+10} Z`,he=X-4-Ie/2):ye==="north"?(Ne=`M${X},${le} L${X-10},${le+4} H${X-Ie/2-4} V${le+32} H${X+Ie/2+4} V${le+4} H${X+10} Z`,he=X,Xe=le+18):(Ne=`M${X},${le} L${X-10},${le-4} H${X-Ie/2-4} V${le-32} H${X+Ie/2+4} V${le-4} H${X+10} Z`,he=X,Xe=le-18);let _e=Ze("path",{d:Ne,fill:"#fff","fill-opacity":.01,stroke:"#000","stroke-width":2,"stroke-linejoin":"miter"},S.comps);Ze("text",{x:he,y:Xe+1,"font-size":R.size,"font-weight":R.bold?"bold":"normal","text-anchor":"middle","dominant-baseline":"central",fill:"#000","pointer-events":"none"},S.comps,ue),C(_e,{kind:"tunnel",comp:L,g:se[0]});break}case"splitter":{let ue=ys(L),R=Ze("g",{class:"circ-splitter"},S.comps);for(let ye=0;ye<ue.fanout;ye++){let Ne=X+ue.dxEnd0+ye*ue.ddx,he=le+ue.dyEnd0+ye*ue.ddy;H(R,se[ye+1],Ne,he,Ne+ue.dxEndSpine,he+ue.dyEndSpine,3);let Xe=ue.ddy!==0;Ze("text",{x:Xe?(Ne+(Ne+ue.dxEndSpine))/2:Ne+3,y:Xe?he-3:(he+he+ue.dyEndSpine)/2,"font-size":7,"text-anchor":"middle",fill:"#000"},R,String(ye))}let Ie=Ze("polyline",{points:`${X+ue.dxSpine0},${le+ue.dySpine0} ${X+ue.dxSpine1},${le+ue.dySpine1} ${X},${le}`,fill:"none","stroke-width":4,stroke:dn.bus,"stroke-linejoin":"round"},R);I(se[0],Ie),C(Ze("rect",{x:L.bounds.x,y:L.bounds.y,width:L.bounds.w,height:L.bounds.h,fill:"transparent"},R),{kind:"splitter",comp:L,g:se[0]});break}case"jk":{let ue=Ze("g",{class:"circ-jk"},S.comps),R=_e=>se[L.ports.findIndex(Fe=>Fe.name===_e)];H(ue,R("J"),X-10,le+10,X,le+10),H(ue,R("K"),X-10,le+30,X,le+30),H(ue,R("CLK"),X-10,le+50,X-1,le+50,2),H(ue,R("Q"),X+40,le+10,X+50,le+10);let Ie=Ze("rect",{x:X,y:le,width:40,height:60,fill:"#fff",stroke:"#000","stroke-width":2},ue);Ze("path",{d:`M${X+1},${le+46} L${X+8},${le+50} L${X+1},${le+54}`,fill:"none",stroke:"#000","stroke-width":2},ue),Ze("circle",{cx:X+45,cy:le+50,r:5,fill:"#fff",stroke:"#000","stroke-width":2},ue);let ye=(_e,Fe,A,y="#000")=>Ze("text",{x:_e,y:Fe,"font-size":12,fill:y},ue,A);ye(X+6,le+15,"J"),ye(X+4,le+35,"K"),ye(X+27,le+15,"Q"),ye(X+16,le+16,"S","#999"),ye(X+16,le+57,"R","#999");let Ne=Ze("circle",{cx:X+20,cy:le+30,r:7,fill:dn.nil},ue),he=Ze("text",{x:X+20,y:le+30.5,"font-size":11,"font-weight":"bold","text-anchor":"middle","dominant-baseline":"central",fill:"#fff","pointer-events":"none"},ue,""),Xe=R("Q");_.push(()=>{let _e=e.groupState(a,Xe).raw,Fe=Aa(_e);he.textContent!==Fe&&(he.textContent=Fe),Ne.setAttribute("fill",ws(_e,!1))}),L.attrs.label&&Ze("text",{x:X+20,y:le-3,"font-size":16,"font-weight":"bold","text-anchor":"middle",fill:"#000"},ue,L.attrs.label),C(ue,{kind:"jk",comp:L,g:Xe});break}case"led":{let ue=L.bounds,R=L.attrs.color||"#f00000",Ie=L.attrs.offcolor||"#404040",ye=Ze("circle",{cx:ue.x+ue.w/2,cy:ue.y+ue.h/2,r:9.5,fill:Ie,stroke:"#000","stroke-width":2},S.comps),Ne=se[0];_.push(()=>ye.setAttribute("fill",e.groupState(a,Ne).raw===1?R:Ie)),N(L,"center"),C(ye,{kind:"led",comp:L,g:Ne});break}case"seg7":case"hex":{let ue=L.bounds,R=L.attrs.color||"#f00000",Ie=L.attrs.offcolor||"#dcdcdc",ye=Ze("g",{class:"circ-"+L.kind},S.comps),Ne=Ze("rect",{x:ue.x,y:ue.y,width:ue.w,height:ue.h,fill:L.attrs.bg||"#fff",stroke:"#000","stroke-width":2},ye),he=ue.x+5,Xe=ue.y,_e=Kd.map(([y,k,pe,ne])=>Ze("rect",{x:he+y,y:Xe+k,width:pe,height:ne,fill:Ie},ye)),Fe=L.ports.findIndex(y=>y.name==="dp"),A=Fe>=0?Ze("circle",{cx:he+30.5,cy:Xe+50.5,r:2.5,fill:Ie},ye):null;if(L.kind==="seg7"){let y="abcdefg".split("").map(k=>se[L.ports.findIndex(pe=>pe.name===k)]);_.push(()=>{y.forEach((k,pe)=>_e[pe].setAttribute("fill",e.groupState(a,k).raw===1?R:Ie)),A&&A.setAttribute("fill",e.groupState(a,se[Fe]).raw===1?R:Ie)})}else{let y=se[0];_.push(()=>{let k=e.groupState(a,y),ne=k.bits.every(ve=>ve<=1)?k.bits.reduce((ve,ee,ae)=>ve|ee<<ae,0):-1,be=ne>=0?Yd[ne&15]:0;_e.forEach((ve,ee)=>ve.setAttribute("fill",be>>ee&1?R:Ie)),A&&A.setAttribute("fill",e.groupState(a,se[Fe]).raw===1?R:Ie)})}C(ye,{kind:L.kind,comp:L,g:se[0]});break}case"bcd7":{let ue=L.bounds,R=Ze("g",{class:"circ-bcd7"},S.comps),Ie=Ze("rect",{x:ue.x,y:ue.y,width:ue.w,height:ue.h,fill:"#fff",stroke:"#000","stroke-width":2},R);Ze("rect",{x:ue.x+5,y:ue.y+20,width:ue.w-10,height:ue.h-40,fill:"none",stroke:"#000","stroke-width":1},R),Ze("text",{x:X+10,y:le+72,"font-size":10,"text-anchor":"middle",fill:"#000"},R,"BCD"),C(R,{kind:"bcd7",comp:L,g:se[7]});break}case"text":{let ue=Ss(L.attrs.font),R=L.attrs.halign||"center",Ie=L.attrs.valign||"base",ye=String(L.attrs.text||"").split(`
`),Ne=Ie==="top"?"hanging":Ie==="center"||Ie==="middle"?"central":Ie==="bottom"?"text-after-edge":"alphabetic";ye.forEach((he,Xe)=>{let _e=Ze("text",{x:X,y:le+Xe*ue.size*1.2,"font-size":ue.size,"font-weight":ue.bold?"bold":"normal","font-style":ue.italic?"italic":"normal","text-anchor":R==="left"?"start":R==="right"?"end":"middle","dominant-baseline":Ne,fill:L.attrs.color||"#000","font-family":Ms},S.text,he);_e.style.whiteSpace="pre"});break}case"sub":{let R=e.project.circuits.get(L.name).appear,Ie=a.children.find(Xe=>Xe.comp===L),ye=Ze("g",{class:"circ-sub","data-instance":Ie?Ie.id:L.name},S.comps);if(ye.style.cursor="zoom-in",R){let Xe=Ze("g",{transform:`translate(${X-R.anchor.x},${le-R.anchor.y})`},ye);for(let _e of R.shapes){let Fe={..._e.attrs};Fe["font-family"]&&(Fe["font-family"]=Fe["font-family"].replace(/\bSansSerif\b/g,Ms)),_e.tag==="text"?(Fe["font-family"]=Fe["font-family"]||Ms,Ze("text",Fe,Xe,_e.text)):Ze(_e.tag,Fe,Xe)}}else{let Xe=L.bounds;Ze("rect",{x:Xe.x,y:Xe.y,width:Xe.w,height:Xe.h,fill:"#fff",stroke:"#000","stroke-width":2},ye),Ze("text",{x:Xe.x+Xe.w/2,y:Xe.y+12,"font-size":12,"text-anchor":"middle","font-weight":"bold"},ye,L.name)}L.ports.forEach((Xe,_e)=>I(se[_e],Ze("circle",{cx:Xe.x,cy:Xe.y,r:2,fill:dn.nil},ye),"fill")),N(L,"north");let Ne=L.bounds,he=Ze("rect",{x:Ne.x,y:Ne.y,width:Ne.w,height:Ne.h,fill:"transparent"},ye);C(he,{kind:"sub",comp:L,child:Ie});break}default:break}}let G=new Map;function W(){for(let[L,se]of M){let X=e.groupState(a,L),le=ws(X.raw,X.bus);if(G.get(L)!==le){G.set(L,le);for(let{el:Qe,prop:ue}of se)Qe.setAttribute(ue,le)}}for(let L of _)L()}W();let V=n.live===!1?null:e.onChange(W),de=1,Y=0,J=0,oe=()=>u.setAttribute("transform",`translate(${Y},${J}) scale(${de})`),Ue=()=>{let L=i.getBoundingClientRect?i.getBoundingClientRect():null,se=L&&L.width||i.clientWidth||800,X=L&&L.height||i.clientHeight||600;return[se,X]};function We(L=24){let[se,X]=Ue(),le=f-T||1,Qe=m-x||1;de=Math.min((se-2*L)/le,(X-2*L)/Qe,n.maxFitScale||2.5),Y=(se-le*de)/2-T*de,J=(X-Qe*de)/2-x*de,oe()}function j(L,se,X){let le=Math.min(8,Math.max(.05,de*L)),Qe=le/de;Y=se-(se-Y)*Qe,J=X-(X-J)*Qe,de=le,oe()}We();let we={poke:new Set,enter:new Set,hover:new Set};n.onPoke&&we.poke.add(n.onPoke),n.onEnter&&we.enter.add(n.onEnter),n.onHover&&we.hover.add(n.onHover);let ke=(L,se)=>{for(let X of we[L])try{X(se)}catch(le){console.error(le)}},et=L=>{if(!L)return null;let se=X=>X>=0&&X!==void 0?Aa(e.groupState(a,X).raw):null;switch(L.kind){case"wire":return{kind:"wire",label:O(L.g),instancePath:s,value:(()=>{let X=e.groupState(a,L.g);return X.width>1?X.bits.map(Aa).reverse().join(""):Aa(X.raw)})()};case"sub":return{kind:"sub",label:L.child?L.child.id:L.comp.name,circuit:L.comp.name,instancePath:L.child?L.child.path:s,value:null};case"gate":return{kind:"gate",label:L.op,instancePath:s,value:se(L.g)};default:return{kind:L.kind,label:L.comp.attrs.label||L.comp.name,instancePath:s,value:se(L.g),direction:L.kind==="pin"?L.out?"salida":"entrada":void 0}}},Ce=L=>{let se=L.target&&L.target.closest?L.target.closest("[data-hit]"):null;return se?w[Number(se.getAttribute("data-hit"))]:null},Ge=null,vt=null,je=L=>{let se=i.getBoundingClientRect();return[L.clientX-se.left,L.clientY-se.top]},ht=L=>{L.preventDefault();let[se,X]=je(L);j(Math.exp(-L.deltaY*.0015),se,X)},at=L=>{L.button===0&&(Ge={x:L.clientX,y:L.clientY,tx:Y,ty:J,moved:!1,id:L.pointerId})},fe=L=>{if(Ge){let X=L.clientX-Ge.x,le=L.clientY-Ge.y;if(!Ge.moved&&Math.hypot(X,le)>4){Ge.moved=!0;try{i.setPointerCapture(Ge.id)}catch{}i.style.cursor="grabbing"}if(Ge.moved){Y=Ge.tx+X,J=Ge.ty+le,oe();return}}let se=Ce(L);se!==vt&&(vt=se,ke("hover",et(se)))},xe=L=>{let se=Ge&&Ge.moved;if(Ge=null,i.style.cursor="",se)return;let X=Ce(L);X&&X.kind==="pin"&&X.poke&&ke("poke",X.comp.attrs.label||"")},Te=L=>{let se=Ce(L);se&&se.kind==="sub"&&se.child&&ke("enter",se.child.path.slice())},ze=()=>{vt&&(vt=null,ke("hover",null))};return n.interactive!==!1&&(i.addEventListener("wheel",ht,{passive:!1}),i.addEventListener("pointerdown",at),i.addEventListener("pointermove",fe),i.addEventListener("pointerup",xe),i.addEventListener("dblclick",Te),i.addEventListener("pointerleave",ze)),{svg:i,path:s,instance:a,circuit:r.name,update:W,fit:We,zoom(L){let[se,X]=Ue();j(L,se/2,X/2)},getTransform:()=>({scale:de,tx:Y,ty:J}),setTransform(L){de=L.scale??de,Y=L.tx??Y,J=L.ty??J,oe()},bounds:()=>({x:T,y:x,w:f-T,h:m-x}),onPoke(L){return we.poke.add(L),()=>we.poke.delete(L)},onEnter(L){return we.enter.add(L),()=>we.enter.delete(L)},onHover(L){return we.hover.add(L),()=>we.hover.delete(L)},destroy(){V&&V(),i.removeEventListener("wheel",ht),i.removeEventListener("pointerdown",at),i.removeEventListener("pointermove",fe),i.removeEventListener("pointerup",xe),i.removeEventListener("dblclick",Te),i.removeEventListener("pointerleave",ze),i.replaceChildren()}}}var rc={main:{titulo:"Sistema completo (main)",texto:"Circuito principal del control de aforo (capacidad 9). Encadena captura \u2192 control \u2192 contador J-K m\xF3dulo 10 \u2192 decodificador BCD a 7 segmentos, con los indicadores LLENO, VAC\xCDO, CONFLICTO y RECHAZO. Entradas: ENTRADA, SALIDA, CLK y RESET."},captura:{titulo:"A. Captura de solicitudes",texto:"Dos latches SR (NOR) guardan las solicitudes ENTRADA y SALIDA mientras CLK = 0 (LE y LS). HAB = (CLK + RESET)' habilita el registro y BORRA = CLK + RESET las libera despu\xE9s del flanco; S = R = 1 nunca ocurre."},latch_SR:{titulo:"Latch SR con compuertas NOR",texto:"Dos NOR realimentadas: Q = (R + nQ)' y nQ = (S + Q)'. S = 1 pone Q = 1, R = 1 pone Q = 0 y S = R = 0 retiene el valor. Es memoria as\xEDncrona: depende de la realimentaci\xF3n, no de un reloj."},control:{titulo:"B. Control",texto:"L\xF3gica combinacional que decide la acci\xF3n a partir de LE, LS, LLENO y VAC\xCDO: UP = LE\xB7LS'\xB7LLENO', DN = LE'\xB7LS\xB7VACIO', CONF = LE\xB7LS y RECH = LE\xB7LS'\xB7LLENO + LE'\xB7LS\xB7VACIO."},estado:{titulo:"Estados extremos",texto:"Detecta los extremos del conteo: LLENO = Q3\xB7Q0 (estado 9) y VAC\xCDO = Q3'\xB7Q2'\xB7Q1'\xB7Q0' (estado 0), simplificados con indiferencias 1010-1111."},contador_JK:{titulo:"C. Contador J-K m\xF3dulo 10",texto:"Contador s\xEDncrono ascendente/descendente de 4 flip-flops J-K disparados por flanco de subida de CLK. RESET as\xEDncrono lleva el estado a 0000. Con UP = DN = 0 el estado se retiene."},logica_JK:{titulo:"L\xF3gica de excitaci\xF3n J-K",texto:"Calcula J y K de cada flip-flop: Ji = INV'\xB7(UP\xB7Ji\u2191 + DN\xB7Ji\u2193) y Ki = INV + UP\xB7Ki\u2191 + DN\xB7Ki\u2193. INV = Q3\xB7(Q2 + Q1) lleva los estados inv\xE1lidos 1010-1111 hacia 0000."},eventos:{titulo:"Registro de eventos",texto:"Dos J-K usados como biestable D (J = X, K = X') guardan CONFLICTO y RECHAZO en el flanco de CLK; se mantienen hasta el siguiente flanco o hasta RESET."},bcd_7seg:{titulo:"D. Decodificador BCD a 7 segmentos",texto:"Convierte Q3..Q0 (0-9) en los segmentos a..g de un display de c\xE1todo com\xFAn (1 enciende). Ecuaciones minimizadas con mapas de Karnaugh e indiferencias 1010-1111."},contraste_bcd:{titulo:"Contraste del decodificador",texto:"Compara el decodificador propio (a..g) con el decodificador BCD integrado de Logisim (ia..ig); para 0-9 ambas salidas deben coincidir."}},eu={AND:"Compuerta AND: su salida vale 1 s\xF3lo si todas sus entradas valen 1.",OR:"Compuerta OR: su salida vale 1 si alguna entrada vale 1.",NOR:"Compuerta NOR: OR negada; vale 1 s\xF3lo si todas sus entradas valen 0.",NAND:"Compuerta NAND: AND negada.",XOR:"Compuerta XOR: vale 1 si las entradas son distintas.",NOT:"Inversor (NOT): entrega el complemento de su entrada.",jk:"Flip-flop J-K con flanco de subida: 00 retiene, 01 pone 0, 10 pone 1, 11 conmuta. R pone 0 de forma as\xEDncrona.",pin:"Pin del circuito: entrada o salida del bloque.",tunnel:"T\xFAnel: conecta todos los puntos con la misma etiqueta dentro de este circuito, sin dibujar el cable.",splitter:"Splitter: re\xFAne 4 cables de 1 bit en un bus de 4 bits (o los separa).",led:"LED indicador: se enciende con 1.",seg7:"Display de 7 segmentos: cada entrada a..g enciende su segmento con 1.",hex:"Display hexadecimal de Logisim: muestra el valor del bus de 4 bits.",bcd7:"Decodificador BCD a 7 segmentos integrado de Logisim (biblioteca BFH).",wire:"Cable: verde claro = 1, verde oscuro = 0, azul = sin valor, rojo = error, negro = bus.",text:"Texto de documentaci\xF3n del circuito."};function tu(i){if(!i)return null;let e=String(i).replace(/#\d+$/,"");if(rc[e])return{...rc[e]};let t=e.replace(/ Gate$/,"");return eu[t]?{titulo:e,texto:eu[t]}:null}var nu=rc;function oc(i){let e=i.split(/\r?\n/).map(o=>o.replace(/#.*$/,"").trim()).filter(Boolean),t=e.shift().split(/\s+/),n=t.indexOf("<set>"),a=t.indexOf("<seq>"),s=t.map((o,l)=>({i:l,name:o.replace(/\[\d+\]$/,""),width:Number((/\[(\d+)\]$/.exec(o)||[])[1]||1)})).filter(o=>o.i!==n&&o.i!==a),r=e.map((o,l)=>{let c=o.split(/\s+/);if(c.length!==t.length)throw new Error(`Fila ${l+1}: ${c.length} columnas, se esperaban ${t.length}`);return{values:s.map(h=>c[h.i]),set:n>=0?Number(c[n]):0,seq:a>=0?Number(c[a]):0}});return{columns:s.map(o=>o.name),widths:s.map(o=>o.width),rows:r}}var iu=i=>/^[xX]$/.test(i)?{dontCare:!0}:/^0x/i.test(i)?{v:parseInt(i.slice(2),16)}:/^[01]+$/.test(i)?{v:parseInt(i,2)}:{v:Number(i)};function au(i,e,t,n={}){let a=oc(t),s=n.sim||new Ta(i,e),r=new Set(s.inputNames()),o=new Set(s.outputNames());for(let d of a.columns)if(!r.has(d)&&!o.has(d))throw new Error(`Columna ${d} sin Pin en ${e}`);let l=0,c=0,h=-1,p=0,u=[];return a.rows.forEach((d,v)=>{let T=d.seq===0||p===0||d.set!==h;h=d.set,p=d.seq,T&&s.reset(),a.columns.forEach((f,m)=>{if(r.has(f)){let g=iu(d.values[m]);g.dontCare||s.set(f,g.v)}}),s.propagate();let x=[];a.columns.forEach((f,m)=>{if(!o.has(f))return;let g=iu(d.values[m]);if(g.dontCare)return;let b=s.get(f);(s.oscillating||b!==g.v)&&x.push({column:f,expected:g.v,got:s.oscillating?"oscila":b})}),x.length?(c++,u.length<(n.maxFailures??20)&&u.push({row:v+1,set:d.set,seq:d.seq,bad:x})):l++}),{root:e,rows:a.rows.length,pass:l,fail:c,failures:u}}var su=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>\r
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
`;var Jd="circ";function Zd(){let i=lc,e=i.parseProject(su),t=new i.Simulation(e,"main");return{kind:"circ",source:"Control_Aforo_Estacionamiento.circ",engine:{api:i,project:e,sim:t},set:(n,a)=>t.set(n,a),propagate:()=>t.propagate(),get:n=>t.get(n),read:(n,a)=>t.read(n,a),segments:()=>t.segments(),onChange:n=>t.onChange(n)}}var ru={ENTRADA:"E",SALIDA:"S",CLK:"CLK",RESET:"RESET"};function ou(){let i=new Ur,e={},t=new Set,n=()=>{let s=i.signals(),[r,o,l,c]=ec(i.q);return{Q3:r,Q2:o,Q1:l,Q0:c,LE:i.LE,LS:i.LS,LLENO:s.LLENO,VACIO:s.VACIO,CONFLICTO:i.CONF,RECHAZO:i.RECH,ENTRADA:i.E,SALIDA:i.S,CLK:i.CLK,RESET:i.RESET,s}},a=(s,r)=>{let o=n(),l=o.s;return["UP","DN","INV"].includes(r)?l[r]:/^[JK][0-3]$/.test(r)?l.jk[r]:r==="CONF"?i.CONF:r==="RECH"?i.RECH:r in o&&r!=="s"?o[r]:"x"};return{kind:"model",source:"modelo de ecuaciones (src/model.js)",engine:null,set(s,r){if(!(s in ru))throw Error(`Entrada desconocida: ${s}`);if(r!==0&&r!==1)throw Error(`Valor inv\xE1lido para ${s}`);e[ru[s]]=r},propagate(){let s={...e};for(let r of Object.keys(e))delete e[r];Object.keys(s).length&&i.pins(s);for(let r of t)r()},get:s=>{let r=n();return s in r&&s!=="s"?r[s]:"x"},read:(s,r)=>a(s.at(-1),r),segments(){let s=i.signals().segments;return Object.fromEntries([..."abcdefg"].map(r=>[r,s.includes(r)?1:0]))},onChange(s){return t.add(s),()=>t.delete(s)}}}var jd={UP:[["control"],"UP"],DN:[["control"],"DN"],...Object.fromEntries([3,2,1,0].flatMap(i=>[[`J${i}`,[["contador_JK"],`J${i}`]],[`K${i}`,[["contador_JK"],`K${i}`]]]))},ep=["ENTRADA","SALIDA","CLK","RESET"],tp=["Q3","Q2","Q1","Q0","LE","LS","LLENO","VACIO","CONFLICTO","RECHAZO"],Es=i=>i===1||i===0?i:i===!0?1:i===!1?0:i;function lu(){let i;try{i=Jd==="circ"?Zd():ou()}catch(r){console.error("Motor .circ no disponible; se usa el modelo de ecuaciones.",r),i=ou()}let e=new Set,t=0,n=null;function a(){let r={};for(let c of[...ep,...tp])r[c]=Es(i.get(c));for(let[c,[h,p]]of Object.entries(jd))try{r[c]=Es(i.read(h,p))}catch{r[c]="x"}let o=[r.Q3,r.Q2,r.Q1,r.Q0];r.q=o.every(c=>c===0||c===1)?o.reduce((c,h)=>c*2+h,0):null;let l=i.segments()||{};return r.segments=[..."abcdefg"].filter(c=>Es(l[c])===1).join(""),r.step=t,r}i.onChange(()=>{t++,n=a();for(let r of e)r(n)});let s={kind:i.kind,source:i.source,engine:i.engine,set:(r,o)=>i.set(r,o),propagate:()=>i.propagate(),get:r=>Es(i.get(r)),read:(r,o)=>Es(i.read(r,o)),segments:()=>i.segments(),onChange(r){return e.add(r),()=>e.delete(r)},snapshot:()=>n??a(),q:()=>(n??a()).q,pulse(r,o){s.set("ENTRADA",r?1:0),s.set("SALIDA",o?1:0),s.propagate(),s.set("ENTRADA",0),s.set("SALIDA",0),s.propagate()},rise(){s.set("CLK",1),s.propagate()},fall(){s.set("CLK",0),s.propagate()},cycle(){s.get("CLK")===1&&s.fall(),s.rise(),s.fall()},reset(){s.set("RESET",1),s.propagate(),s.set("RESET",0),s.propagate()}};return n=a(),s.reset(),s}var Xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wu=0,Wc=1,Qu=2;var pa=1,Xu=2,os=3,Ki=0,un=1,ti=2,ma=0,ls=1,Mi=2,Qc=3,Xc=4,qu=5;var ga=100,Ku=101,Yu=102,$u=103,Ju=104,Zu=200,ju=201,ef=202,tf=203,qc=204,Kc=205,nf=206,af=207,sf=208,rf=209,of=210,lf=211,cf=212,hf=213,uf=214,po=0,mo=1,go=2,Xa=3,xo=4,vo=5,_o=6,bo=7,Yc=0,ff=1,df=2,ni=0,$c=1,Jc=2,Zc=3,jc=4,eh=5,th=6,nh=7;var ih=300,xa=301,cs=302,$o=303,Jo=304,yo=1e3,Jn=1001,So=1002,Jt=1003,pf=1004;var vr=1005;var cn=1006,Zo=1007;var wi=1008;var mn=1009,ah=1010,sh=1011,hs=1012,jo=1013,kn=1014,Gn=1015,Hn=1016,el=1017,tl=1018,va=1020,rh=35902,oh=35899,lh=1021,ch=1022,Vn=1023,_i=1026,Ei=1027,hh=1028,nl=1029,Yi=1030,il=1031;var al=1033,_r=33776,br=33777,yr=33778,Sr=33779,sl=35840,rl=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,fl=37488,dl=37489,Mr=37490,pl=37491,ml=37808,gl=37809,xl=37810,vl=37811,_l=37812,bl=37813,yl=37814,Sl=37815,Ml=37816,wl=37817,El=37818,Tl=37819,Al=37820,Rl=37821,Cl=36492,Ll=36494,Pl=36495,Il=36283,Nl=36284,wr=36285,Dl=36286;var zs=2300,Mo=2301,uo=2302,Nc=2303,Dc=2400,Oc=2401,Uc=2402;var mf=3200;var Ol=0,gf=1,Ti="",Yt="srgb",ks="srgb-linear",Gs="linear",Mt="srgb";var fo=7680;var xf=519,vf=512,_f=513,bf=514,uh=515,yf=516,Sf=517,fh=518,dh=519,ph=35044;var mh="300 es",In=2e3,qa=2001;function np(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=Hs("canvas");return i.style.display="block",i}var cu={},Ka=null;function Vs(...i){let e="THREE."+i.shift();Ka?Ka("log",e,...i):console.log(e,...i)}function wf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=wf(i);let e="THREE."+i.shift();if(Ka)Ka("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=wf(i);let e="THREE."+i.shift();if(Ka)Ka("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ds(...i){let e=i.join(" ");e in cu||(cu[e]=!0,it(...i))}function Ef(i,e,t){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Tf={[po]:po,[go]:_o,[xo]:xo,[Xa]:vo,[mo]:mo,[_o]:go,[bo]:bo,[vo]:Xa},zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let a=n[e];if(a!==void 0){let s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hu=1234567,Os=Math.PI/180,Ya=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function gh(i,e){return(i%e+e)%e}function ap(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function sp(i,e,t){return i!==e?(t-i)/(e-i):0}function Us(i,e,t){return(1-t)*i+t*e}function rp(i,e,t,n){return Us(i,e,1-Math.exp(-t*n))}function op(i,e=1){return e-Math.abs(gh(i,e*2)-e)}function lp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function up(i,e){return i+Math.random()*(e-i)}function fp(i){return i*(.5-Math.random())}function dp(i){i!==void 0&&(hu=i);let e=hu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pp(i){return i*Os}function mp(i){return i*Ya}function gp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vp(i,e,t,n,a){let s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),c=s((e+n)/2),h=r((e+n)/2),p=s((e-n)/2),u=r((e-n)/2),d=s((n-e)/2),v=r((n-e)/2);switch(a){case"XYX":i.set(o*h,l*p,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*d,o*h,o*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Ul(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vh(i,e){if(e.constructor===Float32Array)return i;let t=Ul(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _h(i,e){if(e.constructor===Float32Array)return i;let t=Ul(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ri={DEG2RAD:Os,RAD2DEG:Ya,generateUUID:Ai,clamp:dt,euclideanModulo:gh,mapLinear:ap,inverseLerp:sp,lerp:Us,damp:rp,pingpong:op,smoothstep:lp,smootherstep:cp,randInt:hp,randFloat:up,randFloatSpread:fp,seededRandom:dp,degToRad:pp,radToDeg:mp,isPowerOfTwo:gp,ceilPowerOfTwo:xp,floorPowerOfTwo:xh,setQuaternionFromProperEuler:vp,normalize:_h,denormalize:vh},ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*a+e.x,this.y=s*a+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,s,r,o){let l=n[a+0],c=n[a+1],h=n[a+2],p=n[a+3],u=s[r+0],d=s[r+1],v=s[r+2],T=s[r+3];if(p!==T||l!==u||c!==d||h!==v){let x=l*u+c*d+h*v+p*T;x<0&&(u=-u,d=-d,v=-v,T=-T,x=-x);let f=1-o;if(x<.9995){let m=Math.acos(x),g=Math.sin(m);f=Math.sin(f*m)/g,o=Math.sin(o*m)/g,l=l*f+u*o,c=c*f+d*o,h=h*f+v*o,p=p*f+T*o}else{l=l*f+u*o,c=c*f+d*o,h=h*f+v*o,p=p*f+T*o;let m=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=m,c*=m,h*=m,p*=m}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,a,s,r){let o=n[a],l=n[a+1],c=n[a+2],h=n[a+3],p=s[r],u=s[r+1],d=s[r+2],v=s[r+3];return e[t]=o*v+h*p+l*d-c*u,e[t+1]=l*v+h*u+c*p-o*d,e[t+2]=c*v+h*d+o*u-l*p,e[t+3]=h*v-o*p-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(a/2),p=o(s/2),u=l(n/2),d=l(a/2),v=l(s/2);switch(r){case"XYZ":this._x=u*h*p+c*d*v,this._y=c*d*p-u*h*v,this._z=c*h*v+u*d*p,this._w=c*h*p-u*d*v;break;case"YXZ":this._x=u*h*p+c*d*v,this._y=c*d*p-u*h*v,this._z=c*h*v-u*d*p,this._w=c*h*p+u*d*v;break;case"ZXY":this._x=u*h*p-c*d*v,this._y=c*d*p+u*h*v,this._z=c*h*v+u*d*p,this._w=c*h*p-u*d*v;break;case"ZYX":this._x=u*h*p-c*d*v,this._y=c*d*p+u*h*v,this._z=c*h*v-u*d*p,this._w=c*h*p+u*d*v;break;case"YZX":this._x=u*h*p+c*d*v,this._y=c*d*p+u*h*v,this._z=c*h*v-u*d*p,this._w=c*h*p-u*d*v;break;case"XZY":this._x=u*h*p-c*d*v,this._y=c*d*p-u*h*v,this._z=c*h*v+u*d*p,this._w=c*h*p+u*d*v;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(r-a)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(a+r)/d,this._z=(s+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(s-c)/d,this._x=(a+r)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(r-a)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+a*c-s*l,this._y=a*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-a*o,this._w=r*h-n*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,s=-s,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*a,this.y=s[1]*t+s[4]*n+s[7]*a,this.z=s[2]*t+s[5]*n+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*a-o*n),h=2*(o*t-s*a),p=2*(s*n-r*t);return this.x=t+l*c+r*p-o*h,this.y=n+l*h+o*c-s*p,this.z=a+l*p+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a,this.y=s[1]*t+s[5]*n+s[9]*a,this.z=s[2]*t+s[6]*n+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-n*l,this.z=n*o-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new U,uu=new wn,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,c)}set(e,t,n,a,s,r,o,l,c){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],d=n[5],v=n[8],T=a[0],x=a[3],f=a[6],m=a[1],g=a[4],b=a[7],S=a[2],M=a[5],_=a[8];return s[0]=r*T+o*m+l*S,s[3]=r*x+o*g+l*M,s[6]=r*f+o*b+l*_,s[1]=c*T+h*m+p*S,s[4]=c*x+h*g+p*M,s[7]=c*f+h*b+p*_,s[2]=u*T+d*m+v*S,s[5]=u*x+d*g+v*M,s[8]=u*f+d*b+v*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*s*h+n*o*l+a*s*c-a*r*l}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*r-o*c,u=o*l-h*s,d=c*s-r*l,v=t*p+n*u+a*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/v;return e[0]=p*T,e[1]=(a*c-h*n)*T,e[2]=(o*n-a*r)*T,e[3]=u*T,e[4]=(h*t-a*l)*T,e[5]=(a*s-o*t)*T,e[6]=d*T,e[7]=(n*l-c*t)*T,e[8]=(r*t-n*s)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(e,t)),this}rotate(e){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hc=new ct,fu=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){let i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Mt&&(a.r=vi(a.r),a.g=vi(a.g),a.b=vi(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Mt&&(a.r=Qa(a.r),a.g=Qa(a.g),a.b=Qa(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ti?Gs:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:e,whitePoint:n,transfer:Gs,toXYZ:fu,fromXYZ:du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:fu,fromXYZ:du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var _t=_p();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ra,wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ra===void 0&&(Ra=Hs("canvas")),Ra.width=e.width,Ra.height=e.height;let a=Ra.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=Ra}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let a=n.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=vi(s[r]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bp=0,$a=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(uc(a[r].image)):s.push(uc(a[r]))}else s=uc(a);n.url=s}return t||(e.images[this.uuid]=n),n}};function uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var yp=0,fc=new U,hn=class i extends zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,a=Jn,s=cn,r=wi,o=Vn,l=mn,c=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Ai(),this.name="",this.source=new $a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yo:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case So:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yo:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case So:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=ih;hn.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,s,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],d=l[5],v=l[9],T=l[2],x=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-T)<.01&&Math.abs(v-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+T)<.1&&Math.abs(v+x)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,b=(d+1)/2,S=(f+1)/2,M=(h+u)/4,_=(p+T)/4,w=(v+x)/4;return g>b&&g>S?g<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(g),a=M/n,s=_/n):b>S?b<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(b),n=M/a,s=w/a):S<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(S),n=_/s,a=w/s),this.set(n,a,s,t),this}let m=Math.sqrt((x-v)*(x-v)+(p-T)*(p-T)+(u-h)*(u-h));return Math.abs(m)<.001&&(m=1),this.x=(x-v)/m,this.y=(p-T)/m,this.z=(u-h)/m,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let a=n.count;for(let s=0;s<a;s++)this.textures[s]=new hn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new $a(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ws=class extends hn{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends hn{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,a,s,r,o,l,c,h,p,u,d,v,T,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,c,h,p,u,d,v,T,x)}set(e,t,n,a,s,r,o,l,c,h,p,u,d,v,T,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=a,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=d,f[7]=v,f[11]=T,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,a=1/Ca.setFromMatrixColumn(e,0).length(),s=1/Ca.setFromMatrixColumn(e,1).length(),r=1/Ca.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,a=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(a),c=Math.sin(a),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let u=r*h,d=r*p,v=o*h,T=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=d+v*c,t[5]=u-T*c,t[9]=-o*l,t[2]=T-u*c,t[6]=v+d*c,t[10]=r*l}else if(e.order==="YXZ"){let u=l*h,d=l*p,v=c*h,T=c*p;t[0]=u+T*o,t[4]=v*o-d,t[8]=r*c,t[1]=r*p,t[5]=r*h,t[9]=-o,t[2]=d*o-v,t[6]=T+u*o,t[10]=r*l}else if(e.order==="ZXY"){let u=l*h,d=l*p,v=c*h,T=c*p;t[0]=u-T*o,t[4]=-r*p,t[8]=v+d*o,t[1]=d+v*o,t[5]=r*h,t[9]=T-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let u=r*h,d=r*p,v=o*h,T=o*p;t[0]=l*h,t[4]=v*c-d,t[8]=u*c+T,t[1]=l*p,t[5]=T*c+u,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,d=r*c,v=o*l,T=o*c;t[0]=l*h,t[4]=T-u*p,t[8]=v*p+d,t[1]=p,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*p+v,t[10]=u-T*p}else if(e.order==="XZY"){let u=r*l,d=r*c,v=o*l,T=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+T,t[5]=r*h,t[9]=d*p-v,t[2]=v*p-d,t[6]=o*h,t[10]=T*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sp,e,Mp)}lookAt(e,t,n){let a=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ni.crossVectors(n,yn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ni.crossVectors(n,yn)),Ni.normalize(),kr.crossVectors(yn,Ni),a[0]=Ni.x,a[4]=kr.x,a[8]=yn.x,a[1]=Ni.y,a[5]=kr.y,a[9]=yn.y,a[2]=Ni.z,a[6]=kr.z,a[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],d=n[13],v=n[2],T=n[6],x=n[10],f=n[14],m=n[3],g=n[7],b=n[11],S=n[15],M=a[0],_=a[4],w=a[8],I=a[12],C=a[1],O=a[5],B=a[9],H=a[13],N=a[2],G=a[6],W=a[10],V=a[14],de=a[3],Y=a[7],J=a[11],oe=a[15];return s[0]=r*M+o*C+l*N+c*de,s[4]=r*_+o*O+l*G+c*Y,s[8]=r*w+o*B+l*W+c*J,s[12]=r*I+o*H+l*V+c*oe,s[1]=h*M+p*C+u*N+d*de,s[5]=h*_+p*O+u*G+d*Y,s[9]=h*w+p*B+u*W+d*J,s[13]=h*I+p*H+u*V+d*oe,s[2]=v*M+T*C+x*N+f*de,s[6]=v*_+T*O+x*G+f*Y,s[10]=v*w+T*B+x*W+f*J,s[14]=v*I+T*H+x*V+f*oe,s[3]=m*M+g*C+b*N+S*de,s[7]=m*_+g*O+b*G+S*Y,s[11]=m*w+g*B+b*W+S*J,s[15]=m*I+g*H+b*V+S*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],d=e[14],v=e[3],T=e[7],x=e[11],f=e[15],m=l*d-c*u,g=o*d-c*p,b=o*u-l*p,S=r*d-c*h,M=r*u-l*h,_=r*p-o*h;return t*(T*m-x*g+f*b)-n*(v*m-x*S+f*M)+a*(v*g-T*S+f*_)-s*(v*b-T*M+x*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],a=e[8],s=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-n*(s*h-o*l)+a*(s*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],d=e[11],v=e[12],T=e[13],x=e[14],f=e[15],m=t*o-n*r,g=t*l-a*r,b=t*c-s*r,S=n*l-a*o,M=n*c-s*o,_=a*c-s*l,w=h*T-p*v,I=h*x-u*v,C=h*f-d*v,O=p*x-u*T,B=p*f-d*T,H=u*f-d*x,N=m*H-g*B+b*O+S*C-M*I+_*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/N;return e[0]=(o*H-l*B+c*O)*G,e[1]=(a*B-n*H-s*O)*G,e[2]=(T*_-x*M+f*S)*G,e[3]=(u*M-p*_-d*S)*G,e[4]=(l*C-r*H-c*I)*G,e[5]=(t*H-a*C+s*I)*G,e[6]=(x*b-v*_-f*g)*G,e[7]=(h*_-u*b+d*g)*G,e[8]=(r*B-o*C+c*w)*G,e[9]=(n*C-t*B-s*w)*G,e[10]=(v*M-T*b+f*m)*G,e[11]=(p*b-h*M-d*m)*G,e[12]=(o*I-r*O-l*w)*G,e[13]=(t*O-n*I+a*w)*G,e[14]=(T*g-v*S-x*m)*G,e[15]=(h*S-p*g+u*m)*G,this}scale(e){let t=this.elements,n=e.x,a=e.y,s=e.z;return t[0]*=n,t[4]*=a,t[8]*=s,t[1]*=n,t[5]*=a,t[9]*=s,t[2]*=n,t[6]*=a,t[10]*=s,t[3]*=n,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),a=Math.sin(t),s=1-n,r=e.x,o=e.y,l=e.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+n,h*l-a*r,0,c*l-a*o,h*l+a*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,s,r){return this.set(1,n,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){let a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,h=r+r,p=o+o,u=s*c,d=s*h,v=s*p,T=r*h,x=r*p,f=o*p,m=l*c,g=l*h,b=l*p,S=n.x,M=n.y,_=n.z;return a[0]=(1-(T+f))*S,a[1]=(d+b)*S,a[2]=(v-g)*S,a[3]=0,a[4]=(d-b)*M,a[5]=(1-(u+f))*M,a[6]=(x+m)*M,a[7]=0,a[8]=(v+g)*_,a[9]=(x-m)*_,a[10]=(1-(u+T))*_,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Ca.set(a[0],a[1],a[2]).length(),o=Ca.set(a[4],a[5],a[6]).length(),l=Ca.set(a[8],a[9],a[10]).length();s<0&&(r=-r),On.copy(this);let c=1/r,h=1/o,p=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=p,On.elements[9]*=p,On.elements[10]*=p,t.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,a,s,r,o=In,l=!1){let c=this.elements,h=2*s/(t-e),p=2*s/(n-a),u=(t+e)/(t-e),d=(n+a)/(n-a),v,T;if(l)v=s/(r-s),T=r*s/(r-s);else if(o===In)v=-(r+s)/(r-s),T=-2*r*s/(r-s);else if(o===qa)v=-r/(r-s),T=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,a,s,r,o=In,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-a),u=-(t+e)/(t-e),d=-(n+a)/(n-a),v,T;if(l)v=1/(r-s),T=r/(r-s);else if(o===In)v=-2/(r-s),T=-(r+s)/(r-s);else if(o===qa)v=-1/(r-s),T=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ca=new U,On=new Tt,Sp=new U(0,0,0),Mp=new U(1,1,1),Ni=new U,kr=new U,yn=new U,pu=new Tt,mu=new wn,bi=class i{constructor(e=0,t=0,n=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],h=a[9],p=a[2],u=a[6],d=a[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-dt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wp=0,gu=new U,La=new wn,fi=new Tt,Gr=new U,Ts=new U,Ep=new U,Tp=new wn,xu=new U(1,0,0),vu=new U(0,1,0),_u=new U(0,0,1),bu={type:"added"},Ap={type:"removed"},Pa={type:"childadded",child:null},dc={type:"childremoved",child:null},jt=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new bi,n=new wn,a=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ct}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return La.setFromAxisAngle(e,t),this.quaternion.multiply(La),this}rotateOnWorldAxis(e,t){return La.setFromAxisAngle(e,t),this.quaternion.premultiply(La),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);let a=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Ts,Gr,this.up):fi.lookAt(Gr,Ts,this.up),this.quaternion.setFromRotationMatrix(fi),a&&(fi.extractRotation(a.matrixWorld),La.setFromRotationMatrix(fi),this.quaternion.premultiply(La.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ap),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*a,s[13]+=n-s[1]*t-s[5]*n-s[9]*a,s[14]+=a-s[2]*t-s[6]*n-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),p=r(e.shapes),u=r(e.skeletons),d=r(e.animations),v=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=a,n;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jt.DEFAULT_UP=new U(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},Za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let T of e.hand.values()){let x=t.getJointPose(T,n),f=this._getHandJoint(c,T);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ut=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=_t.workingColorSpace){if(e=gh(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=pc(r,s,e+1/3),this.g=pc(r,s,e),this.b=pc(r,s,e-1/3)}return _t.colorSpaceToWorking(this,a),this}setStyle(e,t=Yt){function n(s){s!==void 0&&parseFloat(s)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=Af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return _t.workingToColorSpace(tn.copy(this),e),Math.round(dt(tn.r*255,0,255))*65536+Math.round(dt(tn.g*255,0,255))*256+Math.round(dt(tn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(tn.copy(this),t);let n=tn.r,a=tn.g,s=tn.b,r=Math.max(n,a,s),o=Math.min(n,a,s),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=h<=.5?p/(r+o):p/(2-r-o),r){case n:l=(a-s)/p+(a<s?6:0);break;case a:l=(s-n)/p+2;break;case s:l=(n-a)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Yt){_t.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,a=tn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Hr);let n=Us(Di.h,Hr.h,t),a=Us(Di.s,Hr.s,t),s=Us(Di.l,Hr.l,t);return this.setHSL(n,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*a,this.g=s[1]*t+s[4]*n+s[7]*a,this.b=s[2]*t+s[5]*n+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new ut;ut.NAMES=Af;var Qs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xs=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new U,di=new U,mc=new U,pi=new U,Ia=new U,Na=new U,yu=new U,gc=new U,xc=new U,vc=new U,_c=new Pt,bc=new Pt,yc=new Pt,xi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),Un.subVectors(e,t),a.cross(Un);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,n,a,s){Un.subVectors(a,t),di.subVectors(n,t),mc.subVectors(e,t);let r=Un.dot(Un),o=Un.dot(di),l=Un.dot(mc),c=di.dot(di),h=di.dot(mc),p=r*c-o*o;if(p===0)return s.set(0,0,0),null;let u=1/p,d=(c*l-o*h)*u,v=(r*h-o*l)*u;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,a,s,r,o,l){return this.getBarycoord(e,t,n,a,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pi.x),l.addScaledVector(r,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(e,t,n,a,s,r){return _c.setScalar(0),bc.setScalar(0),yc.setScalar(0),_c.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,n),yc.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(_c,s.x),r.addScaledVector(bc,s.y),r.addScaledVector(yc,s.z),r}static isFrontFacing(e,t,n,a){return Un.subVectors(n,t),di.subVectors(e,t),Un.cross(di).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Un.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,a,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,a=this.b,s=this.c,r,o;Ia.subVectors(a,n),Na.subVectors(s,n),gc.subVectors(e,n);let l=Ia.dot(gc),c=Na.dot(gc);if(l<=0&&c<=0)return t.copy(n);xc.subVectors(e,a);let h=Ia.dot(xc),p=Na.dot(xc);if(h>=0&&p<=h)return t.copy(a);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(n).addScaledVector(Ia,r);vc.subVectors(e,s);let d=Ia.dot(vc),v=Na.dot(vc);if(v>=0&&d<=v)return t.copy(s);let T=d*c-l*v;if(T<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Na,o);let x=h*v-d*p;if(x<=0&&p-h>=0&&d-v>=0)return yu.subVectors(s,a),o=(p-h)/(p-h+(d-v)),t.copy(a).addScaledVector(yu,o);let f=1/(x+T+u);return r=T*f,o=u*f,t.copy(n).addScaledVector(Ia,r).addScaledVector(Na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Fn):Fn.fromBufferAttribute(s,r),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(e.matrixWorld),this.union(Vr)}let a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),Wr.subVectors(this.max,As),Da.subVectors(e.a,As),Oa.subVectors(e.b,As),Ua.subVectors(e.c,As),Oi.subVectors(Oa,Da),Ui.subVectors(Ua,Oa),ia.subVectors(Da,Ua);let t=[0,-Oi.z,Oi.y,0,-Ui.z,Ui.y,0,-ia.z,ia.y,Oi.z,0,-Oi.x,Ui.z,0,-Ui.x,ia.z,0,-ia.x,-Oi.y,Oi.x,0,-Ui.y,Ui.x,0,-ia.y,ia.x,0];return!Sc(t,Da,Oa,Ua,Wr)||(t=[1,0,0,0,1,0,0,0,1],!Sc(t,Da,Oa,Ua,Wr))?!1:(Qr.crossVectors(Oi,Ui),t=[Qr.x,Qr.y,Qr.z],Sc(t,Da,Oa,Ua,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new U,new U,new U,new U,new U,new U,new U,new U],Fn=new U,Vr=new Bi,Da=new U,Oa=new U,Ua=new U,Oi=new U,Ui=new U,ia=new U,As=new U,Wr=new U,Qr=new U,aa=new U;function Sc(i,e,t,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){aa.fromArray(i,s);let o=a.x*Math.abs(aa.x)+a.y*Math.abs(aa.y)+a.z*Math.abs(aa.z),l=e.dot(aa),c=t.dot(aa),h=n.dot(aa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bt=new U,Xr=new ge,Cp=0,Bn=class extends zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?Ul(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_h(e,this.array)}};var qs=class extends Bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends Bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lp=new Bi,Rs=new U,Mc=new U,ja=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lp.setFromPoints(e).getCenter(n);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(Rs,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(Mc)),this.expandByPoint(Rs.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pp=0,Pn=new Tt,wc=new jt,Fa=new U,Sn=new Bi,Cs=new Bi,Kt=new U,pn=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(np(e)?Ks:qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fa).negate(),this.translate(Fa.x,Fa.y,Fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let a=0,s=e.length;a<s;a++){let r=e[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let a=0;a<n;a++){let s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let s=t[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ja);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(Sn.min,Cs.min),Sn.expandByPoint(Kt),Kt.addVectors(Sn.max,Cs.max),Sn.expandByPoint(Kt)):(Sn.expandByPoint(Cs.min),Sn.expandByPoint(Cs.max))}Sn.getCenter(n);let a=0;for(let s=0,r=e.count;s<r;s++)Kt.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(Kt));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kt.fromBufferAttribute(o,c),l&&(Fa.fromBufferAttribute(e,c),Kt.add(Fa)),a=Math.max(a,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,a=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new U,l[I]=new U;let h=new U,p=new U,u=new U,d=new ge,v=new ge,T=new ge,x=new U,f=new U;function m(I,C,O){c[I]=c[C]=c[O]=1,h.fromBufferAttribute(n,I),p.fromBufferAttribute(n,C),u.fromBufferAttribute(n,O),d.fromBufferAttribute(s,I),v.fromBufferAttribute(s,C),T.fromBufferAttribute(s,O),p.sub(h),u.sub(h),v.sub(d),T.sub(d);let B=1/(v.x*T.y-T.x*v.y);isFinite(B)&&(x.copy(p).multiplyScalar(T.y).addScaledVector(u,-v.y).multiplyScalar(B),f.copy(u).multiplyScalar(v.x).addScaledVector(p,-T.x).multiplyScalar(B),o[I].add(x),o[C].add(x),o[O].add(x),l[I].add(f),l[C].add(f),l[O].add(f))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let I=0,C=g.length;I<C;++I){let O=g[I],B=O.start,H=O.count;for(let N=B,G=B+H;N<G;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new U,S=new U,M=new U,_=new U;function w(I){M.fromBufferAttribute(a,I),_.copy(M);let C=o[I];b.copy(C),b.sub(M.multiplyScalar(M.dot(C))).normalize(),S.crossVectors(_,C);let B=S.dot(l[I])<0?-1:1;r.setXYZW(I,b.x,b.y,b.z,B)}for(let I=0,C=n.count;I<C;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let a=new U,s=new U,r=new U,o=new U,l=new U,c=new U,h=new U,p=new U;if(e)for(let u=0,d=e.count;u<d;u+=3){let v=e.getX(u+0),T=e.getX(u+1),x=e.getX(u+2);a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,T),r.fromBufferAttribute(t,x),h.subVectors(r,s),p.subVectors(a,s),h.cross(p),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)a.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,s),p.subVectors(a,s),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),d=0,v=0;for(let T=0,x=l.length;T<x;T++){o.isInterleavedBufferAttribute?d=l[T]*o.data.stride+o.offset:d=l[T]*h;for(let f=0;f<h;f++)u[v++]=c[d++]}return new Bn(u,h,p)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];h.push(d.toJSON(e.data))}h.length>0&&(a[l]=h,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let a=e.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],p=s[c];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ao=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ph,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[n+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Su(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Su(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Su(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ai()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ln=new U,Ys=class i{constructor(e,t,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=a,this._normalizationScale=e!==void 0?Ul(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Vs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new Bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_h(e,this.data.array)}},Ec=new U,Ip=new U,Np=new ct,Mn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let a=Ec.subVectors(n,t).cross(Ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let a=e.delta(Ec),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Np.getNormalMatrix(e),a=this.coplanarPoint(Ec).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dp=0,yi=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=ls,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Kc,this.blendEquation=ga,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(t){let s=a(e.textures),r=a(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let a=t.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zi=class extends yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ba,Ls=new U,za=new U,ka=new U,Ga=new ge,Ps=new ge,Rf=new Tt,qr=new U,Is=new U,Kr=new U,Mu=new ge,Tc=new ge,wu=new ge,la=class extends jt{constructor(e=new zi){if(super(),this.isSprite=!0,this.type="Sprite",Ba===void 0){Ba=new pn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ao(t,5);Ba.setIndex([0,1,2,0,2,3]),Ba.setAttribute("position",new Ys(n,3,0,!1)),Ba.setAttribute("uv",new Ys(n,2,3,!1))}this.geometry=Ba,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),za.setFromMatrixScale(this.matrixWorld),Rf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ka.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&za.multiplyScalar(-ka.z);let n=this.material.rotation,a,s;n!==0&&(s=Math.cos(n),a=Math.sin(n));let r=this.center;Yr(qr.set(-.5,-.5,0),ka,r,za,a,s),Yr(Is.set(.5,-.5,0),ka,r,za,a,s),Yr(Kr.set(.5,.5,0),ka,r,za,a,s),Mu.set(0,0),Tc.set(1,0),wu.set(1,1);let o=e.ray.intersectTriangle(qr,Is,Kr,!1,Ls);if(o===null&&(Yr(Is.set(-.5,.5,0),ka,r,za,a,s),Tc.set(0,1),o=e.ray.intersectTriangle(qr,Kr,Is,!1,Ls),o===null))return;let l=e.ray.origin.distanceTo(Ls);l<e.near||l>e.far||t.push({distance:l,point:Ls.clone(),uv:xi.getInterpolation(Ls,qr,Is,Kr,Mu,Tc,wu,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Yr(i,e,t,n,a,s){Ga.subVectors(i,t).addScalar(.5).multiply(n),a!==void 0?(Ps.x=s*Ga.x-a*Ga.y,Ps.y=a*Ga.x+s*Ga.y):Ps.copy(Ga),i.copy(e),i.x+=Ps.x,i.y+=Ps.y,i.applyMatrix4(Rf)}var gi=new U,Ac=new U,$r=new U,Jr=new U,ca=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){Ac.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(Ac);let s=e.distanceTo(t)*.5,r=-this.direction.dot($r),o=Jr.dot(this.direction),l=-Jr.dot($r),c=Jr.lengthSq(),h=Math.abs(1-r*r),p,u,d,v;if(h>0)if(p=r*l-o,u=r*o-l,v=s*h,p>=0)if(u>=-v)if(u<=v){let T=1/h;p*=T,u*=T,d=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=s,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u=-s,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-v?(p=Math.max(0,-(-r*s+o)),u=p>0?-s:Math.min(Math.max(-s,-l),s),d=-p*p+u*(u+2*l)+c):u<=v?(p=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(p=Math.max(0,-(r*s+o)),u=p>0?s:Math.min(Math.max(-s,-l),s),d=-p*p+u*(u+2*l)+c);else u=r>0?-s:s,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),a&&a.copy(Ac).addScaledVector($r,u),d}intersectSphere(e,t){if(e.radius<0)return null;gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),a=gi.dot(gi)-n*n,s=e.radius*e.radius;if(a>s)return null;let r=Math.sqrt(s-a),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,s,r,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,a,s){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-r.x,u=e.y-r.y,d=e.z-r.z,v=t.x-r.x,T=t.y-r.y,x=t.z-r.z,f=n.x-r.x,m=n.y-r.y,g=n.z-r.z,b=Math.abs(l),S=Math.abs(c),M=Math.abs(h),_,w,I,C,O,B,H,N,G,W,V,de;if(b>=S&&b>=M?(I=l,B=p,G=v,de=f,l>=0?(_=c,w=h,C=u,O=d,H=T,N=x,W=m,V=g):(_=h,w=c,C=d,O=u,H=x,N=T,W=g,V=m)):S>=M?(I=c,B=u,G=T,de=m,c>=0?(_=h,w=l,C=d,O=p,H=x,N=v,W=g,V=f):(_=l,w=h,C=p,O=d,H=v,N=x,W=f,V=g)):(I=h,B=d,G=x,de=g,h>=0?(_=l,w=c,C=p,O=u,H=v,N=T,W=f,V=m):(_=c,w=l,C=u,O=p,H=T,N=v,W=m,V=f)),I===0)return null;let Y=_/I,J=w/I,oe=1/I,Ue=C-Y*B,We=O-J*B,j=H-Y*G,we=N-J*G,ke=W-Y*de,et=V-J*de,Ce=ke*we-et*j,Ge=Ue*et-We*ke,vt=j*We-we*Ue;if(a){if(Ce<0||Ge<0||vt<0)return null}else if((Ce<0||Ge<0||vt<0)&&(Ce>0||Ge>0||vt>0))return null;let je=Ce+Ge+vt;if(je===0)return null;let ht=oe*(Ce*B+Ge*G+vt*de);return(je>0?ht<0:ht>0)?null:this.at(ht/je,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eu=new Tt,sa=new ca,Zr=new ja,Tu=new U,jr=new U,eo=new U,to=new U,Rc=new U,no=new U,Au=new U,io=new U,Rt=class extends jt{constructor(e=new pn,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,a=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(a,e);let o=this.morphTargetInfluences;if(s&&o){no.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],p=s[l];h!==0&&(Rc.fromBufferAttribute(p,e),r?no.addScaledVector(Rc,h):no.addScaledVector(Rc.sub(t),h))}t.add(no)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),sa.copy(e.ray).recast(e.near),!(Zr.containsPoint(sa.origin)===!1&&(sa.intersectSphere(Zr,Tu)===null||sa.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(Eu.copy(s).invert(),sa.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&sa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,sa)))}_computeIntersections(e,t,n){let a,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,T=u.length;v<T;v++){let x=u[v],f=r[x.materialIndex],m=Math.max(x.start,d.start),g=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let b=m,S=g;b<S;b+=3){let M=o.getX(b),_=o.getX(b+1),w=o.getX(b+2);a=ao(this,f,e,n,c,h,p,M,_,w),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{let v=Math.max(0,d.start),T=Math.min(o.count,d.start+d.count);for(let x=v,f=T;x<f;x+=3){let m=o.getX(x),g=o.getX(x+1),b=o.getX(x+2);a=ao(this,r,e,n,c,h,p,m,g,b),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,T=u.length;v<T;v++){let x=u[v],f=r[x.materialIndex],m=Math.max(x.start,d.start),g=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let b=m,S=g;b<S;b+=3){let M=b,_=b+1,w=b+2;a=ao(this,f,e,n,c,h,p,M,_,w),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{let v=Math.max(0,d.start),T=Math.min(l.count,d.start+d.count);for(let x=v,f=T;x<f;x+=3){let m=x,g=x+1,b=x+2;a=ao(this,r,e,n,c,h,p,m,g,b),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}}};function Op(i,e,t,n,a,s,r,o){let l;if(e.side===un?l=n.intersectTriangle(r,s,a,!0,o):l=n.intersectTriangle(a,s,r,e.side===Ki,o),l===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(io);return c<t.near||c>t.far?null:{distance:c,point:io.clone(),object:i}}function ao(i,e,t,n,a,s,r,o,l,c){i.getVertexPosition(o,jr),i.getVertexPosition(l,eo),i.getVertexPosition(c,to);let h=Op(i,e,t,n,jr,eo,to,Au);if(h){let p=new U;xi.getBarycoord(Au,jr,eo,to,p),a&&(h.uv=xi.getInterpolatedAttribute(a,o,l,c,p,new ge)),s&&(h.uv1=xi.getInterpolatedAttribute(s,o,l,c,p,new ge)),r&&(h.normal=xi.getInterpolatedAttribute(r,o,l,c,p,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};xi.getNormal(jr,eo,to,u.normal),h.face=u,h.barycoord=p}return h}var Ro=class extends hn{constructor(e=null,t=1,n=1,a,s,r,o,l,c=Jt,h=Jt,p,u){super(null,r,o,l,c,h,a,s,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ra=new ja,Up=new ge(.5,.5),so=new U,ki=class{constructor(e=new Mn,t=new Mn,n=new Mn,a=new Mn,s=new Mn,r=new Mn){this.planes=[e,t,n,a,s,r]}set(e,t,n,a,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let a=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],p=s[5],u=s[6],d=s[7],v=s[8],T=s[9],x=s[10],f=s[11],m=s[12],g=s[13],b=s[14],S=s[15];if(a[0].setComponents(c-r,d-h,f-v,S-m).normalize(),a[1].setComponents(c+r,d+h,f+v,S+m).normalize(),a[2].setComponents(c+o,d+p,f+T,S+g).normalize(),a[3].setComponents(c-o,d-p,f-T,S-g).normalize(),n)a[4].setComponents(l,u,x,b).normalize(),a[5].setComponents(c-l,d-u,f-x,S-b).normalize();else if(a[4].setComponents(c-l,d-u,f-x,S-b).normalize(),t===In)a[5].setComponents(c+l,d+u,f+x,S+b).normalize();else if(t===qa)a[5].setComponents(l,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ra.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ra.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ra)}intersectsSprite(e){ra.center.set(0,0,0);let t=Up.distanceTo(e.center);return ra.radius=.7071067811865476+t,ra.applyMatrix4(e.matrixWorld),this.intersectsSphere(ra)}intersectsSphere(e){let t=this.planes,n=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let a=t[n];if(so.x=a.normal.x>0?e.max.x:e.min.x,so.y=a.normal.y>0?e.max.y:e.min.y,so.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new Tt,Co=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let a=0;a<t.length;a++){let s=t[a];Ru.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[a]===void 0&&(n[a]=new ki),n[a].setFromProjectionMatrix(Ru,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new ki),t[a].copy(n[a]);return this._count=e._count,this}clone(){return new i().copy(this)}};var $s=class extends hn{constructor(e=[],t=xa,n,a,s,r,o,l,c,h){super(e,t,n,a,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ha=class extends hn{constructor(e,t,n,a,s,r,o,l,c){super(e,t,n,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends hn{constructor(e,t,n=kn,a,s,r,o=Jt,l=Jt,c,h=_i,p=1){if(h!==_i&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,a,s,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Js=class extends Si{constructor(e,t=kn,n=xa,a,s,r=Jt,o=Jt,l,c=_i){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,a,s,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zs=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gi=class i extends pn{constructor(e=1,t=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};let o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],h=[],p=[],u=0,d=0;v("z","y","x",-1,-1,n,t,e,r,s,0),v("z","y","x",1,-1,n,t,-e,r,s,1),v("x","z","y",1,1,e,n,t,a,r,2),v("x","z","y",1,-1,e,n,-t,a,r,3),v("x","y","z",1,-1,e,t,n,a,s,4),v("x","y","z",-1,-1,e,t,-n,a,s,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(p,2));function v(T,x,f,m,g,b,S,M,_,w,I){let C=b/_,O=S/w,B=b/2,H=S/2,N=M/2,G=_+1,W=w+1,V=0,de=0,Y=new U;for(let J=0;J<W;J++){let oe=J*O-H;for(let Ue=0;Ue<G;Ue++){let We=Ue*C-B;Y[T]=We*m,Y[x]=oe*g,Y[f]=N,c.push(Y.x,Y.y,Y.z),Y[T]=0,Y[x]=0,Y[f]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),p.push(Ue/_),p.push(1-J/w),V+=1}}for(let J=0;J<w;J++)for(let oe=0;oe<_;oe++){let Ue=u+oe+G*J,We=u+oe+G*(J+1),j=u+(oe+1)+G*(J+1),we=u+(oe+1)+G*J;l.push(Ue,We,we),l.push(We,j,we),de+=6}o.addGroup(d,de,I),d+=de,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ua=class i extends pn{constructor(e=1,t=1,n=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),s=Math.floor(s);let h=[],p=[],u=[],d=[],v=0,T=[],x=n/2,f=0;m(),r===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new At(p,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2));function m(){let b=new U,S=new U,M=0,_=(t-e)/n;for(let w=0;w<=s;w++){let I=[],C=w/s,O=C*(t-e)+e;for(let B=0;B<=a;B++){let H=B/a,N=H*l+o,G=Math.sin(N),W=Math.cos(N);S.x=O*G,S.y=-C*n+x,S.z=O*W,p.push(S.x,S.y,S.z),b.set(G,_,W).normalize(),u.push(b.x,b.y,b.z),d.push(H,1-C),I.push(v++)}T.push(I)}for(let w=0;w<a;w++)for(let I=0;I<s;I++){let C=T[I][w],O=T[I+1][w],B=T[I+1][w+1],H=T[I][w+1];(e>0||I!==0)&&(h.push(C,O,H),M+=3),(t>0||I!==s-1)&&(h.push(O,B,H),M+=3)}c.addGroup(f,M,0),f+=M}function g(b){let S=v,M=new ge,_=new U,w=0,I=b===!0?e:t,C=b===!0?1:-1;for(let B=1;B<=a;B++)p.push(0,x*C,0),u.push(0,C,0),d.push(.5,.5),v++;let O=v;for(let B=0;B<=a;B++){let N=B/a*l+o,G=Math.cos(N),W=Math.sin(N);_.x=I*W,_.y=x*C,_.z=I*G,p.push(_.x,_.y,_.z),u.push(0,C,0),M.x=G*.5+.5,M.y=W*.5*C+.5,d.push(M.x,M.y),v++}for(let B=0;B<a;B++){let H=S+B,N=O+B;b===!0?h.push(N,N+1,H):h.push(N+1,N,H),w+=3}c.addGroup(f,w,b===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Lo=class i extends pn{constructor(e=[],t=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:a};let s=[],r=[];o(a),c(n),h(),this.setAttribute("position",new At(s,3)),this.setAttribute("normal",new At(s.slice(),3)),this.setAttribute("uv",new At(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let g=new U,b=new U,S=new U;for(let M=0;M<t.length;M+=3)d(t[M+0],g),d(t[M+1],b),d(t[M+2],S),l(g,b,S,m)}function l(m,g,b,S){let M=S+1,_=[];for(let w=0;w<=M;w++){_[w]=[];let I=m.clone().lerp(b,w/M),C=g.clone().lerp(b,w/M),O=M-w;for(let B=0;B<=O;B++)B===0&&w===M?_[w][B]=I:_[w][B]=I.clone().lerp(C,B/O)}for(let w=0;w<M;w++)for(let I=0;I<2*(M-w)-1;I++){let C=Math.floor(I/2);I%2===0?(u(_[w][C+1]),u(_[w+1][C]),u(_[w][C])):(u(_[w][C+1]),u(_[w+1][C+1]),u(_[w+1][C]))}}function c(m){let g=new U;for(let b=0;b<s.length;b+=3)g.x=s[b+0],g.y=s[b+1],g.z=s[b+2],g.normalize().multiplyScalar(m),s[b+0]=g.x,s[b+1]=g.y,s[b+2]=g.z}function h(){let m=new U;for(let g=0;g<s.length;g+=3){m.x=s[g+0],m.y=s[g+1],m.z=s[g+2];let b=x(m)/2/Math.PI+.5,S=f(m)/Math.PI+.5;r.push(b,1-S)}v(),p()}function p(){for(let m=0;m<r.length;m+=6){let g=r[m+0],b=r[m+2],S=r[m+4],M=Math.max(g,b,S),_=Math.min(g,b,S);M>.9&&_<.1&&(g<.2&&(r[m+0]+=1),b<.2&&(r[m+2]+=1),S<.2&&(r[m+4]+=1))}}function u(m){s.push(m.x,m.y,m.z)}function d(m,g){let b=m*3;g.x=e[b+0],g.y=e[b+1],g.z=e[b+2]}function v(){let m=new U,g=new U,b=new U,S=new U,M=new ge,_=new ge,w=new ge;for(let I=0,C=0;I<s.length;I+=9,C+=6){m.set(s[I+0],s[I+1],s[I+2]),g.set(s[I+3],s[I+4],s[I+5]),b.set(s[I+6],s[I+7],s[I+8]),M.set(r[C+0],r[C+1]),_.set(r[C+2],r[C+3]),w.set(r[C+4],r[C+5]),S.copy(m).add(g).add(b).divideScalar(3);let O=x(S);T(M,C+0,m,O),T(_,C+2,g,O),T(w,C+4,b,O)}}function T(m,g,b,S){S<0&&m.x===1&&(r[g]=m.x-1),b.x===0&&b.z===0&&(r[g]=S/2/Math.PI+.5)}function x(m){return Math.atan2(m.z,-m.x)}function f(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,a=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(a),t.push(s),a=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),a=0,s=n.length,r;t?r=t:r=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),c=n[a]-r,c<0)o=a+1;else if(c>0)l=a-1;else{l=a;break}if(a=l,n[a]===r)return a/(s-1);let h=n[a],u=n[a+1]-h,d=(r-h)/u;return(a+d)/(s-1)}getTangent(e,t){let a=e-1e-4,s=e+1e-4;a<0&&(a=0),s>1&&(s=1);let r=this.getPoint(a),o=this.getPoint(s),l=t||(r.isVector2?new ge:new U);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,a=[],s=[],r=[],o=new U,l=new Tt;for(let d=0;d<=e;d++){let v=d/e;a[d]=this.getTangentAt(v,new U)}s[0]=new U,r[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(a[0].x),p=Math.abs(a[0].y),u=Math.abs(a[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(a[d-1],a[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(dt(a[d-1].dot(a[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,v))}r[d].crossVectors(a[d],s[d])}if(t===!0){let d=Math.acos(dt(s[0].dot(s[e]),-1,1));d/=e,a[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(a[v],d*v)),r[v].crossVectors(a[v],s[v])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},es=class extends Tn{constructor(e=0,t=0,n=1,a=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){let n=t,a=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*p+this.aX,c=u*p+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Po=class extends es{constructor(e,t,n,a,s,r){super(e,t,n,n,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let i=0,e=0,t=0,n=0;function a(s,r,o,l){i=s,e=o,t=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){a(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,h,p){let u=(r-s)/c-(o-s)/(c+h)+(o-r)/h,d=(o-r)/h-(l-r)/(h+p)+(l-o)/p;u*=h,d*=h,a(r,o,u,d)},calc:function(s){let r=s*s,o=r*s;return i+e*s+t*r+n*o}}}var Cu=new U,Lu=new U,Cc=new bh,Lc=new bh,Pc=new bh,Io=class extends Tn{constructor(e=[],t=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=a}getPoint(e,t=new U){let n=t,a=this.points,s=a.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=a[(o-1)%s]:(Lu.subVectors(a[0],a[1]).add(a[0]),c=Lu);let p=a[o%s],u=a[(o+1)%s];if(this.closed||o+2<s?h=a[(o+2)%s]:(Cu.subVectors(a[s-1],a[s-2]).add(a[s-1]),h=Cu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(p),d),T=Math.pow(p.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);T<1e-4&&(T=1),v<1e-4&&(v=T),x<1e-4&&(x=T),Cc.initNonuniformCatmullRom(c.x,p.x,u.x,h.x,v,T,x),Lc.initNonuniformCatmullRom(c.y,p.y,u.y,h.y,v,T,x),Pc.initNonuniformCatmullRom(c.z,p.z,u.z,h.z,v,T,x)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(c.x,p.x,u.x,h.x,this.tension),Lc.initCatmullRom(c.y,p.y,u.y,h.y,this.tension),Pc.initCatmullRom(c.z,p.z,u.z,h.z,this.tension));return n.set(Cc.calc(l),Lc.calc(l),Pc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(new U().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pu(i,e,t,n,a){let s=(n-e)*.5,r=(a-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+r)*l+(-3*t+3*n-2*s-r)*o+s*i+t}function Fp(i,e){let t=1-i;return t*t*e}function Bp(i,e){return 2*(1-i)*i*e}function zp(i,e){return i*i*e}function Fs(i,e,t,n){return Fp(i,e)+Bp(i,t)+zp(i,n)}function kp(i,e){let t=1-i;return t*t*t*e}function Gp(i,e){let t=1-i;return 3*t*t*i*e}function Hp(i,e){return 3*(1-i)*i*i*e}function Vp(i,e){return i*i*i*e}function Bs(i,e,t,n,a){return kp(i,e)+Gp(i,t)+Hp(i,n)+Vp(i,a)}var js=class extends Tn{constructor(e=new ge,t=new ge,n=new ge,a=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new ge){let n=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Bs(e,a.x,s.x,r.x,o.x),Bs(e,a.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends Tn{constructor(e=new U,t=new U,n=new U,a=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new U){let n=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Bs(e,a.x,s.x,r.x,o.x),Bs(e,a.y,s.y,r.y,o.y),Bs(e,a.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},er=class extends Tn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hi=class extends Tn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tr=class extends Tn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,a=this.v0,s=this.v1,r=this.v2;return n.set(Fs(e,a.x,s.x,r.x),Fs(e,a.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nr=class extends Tn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,a=this.v0,s=this.v1,r=this.v2;return n.set(Fs(e,a.x,s.x,r.x),Fs(e,a.y,s.y,r.y),Fs(e,a.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ir=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,a=this.points,s=(a.length-1)*e,r=Math.floor(s),o=s-r,l=a[r===0?r:r-1],c=a[r],h=a[r>a.length-2?a.length-1:r+1],p=a[r>a.length-3?a.length-1:r+2];return n.set(Pu(o,l.x,c.x,h.x,p.x),Pu(o,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let a=e.points[t];this.points.push(new ge().fromArray(a))}return this}},Do=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:Io,CubicBezierCurve:js,CubicBezierCurve3:No,EllipseCurve:es,LineCurve:er,LineCurve3:Hi,QuadraticBezierCurve:tr,QuadraticBezierCurve3:nr,SplineCurve:ir}),ts=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Do[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),a=this.getCurveLengths(),s=0;for(;s<a.length;){if(a[s]>=n){let r=a[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,a=this.curves.length;n<a;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let a=0,s=this.curves;a<s.length;a++){let r=s[a],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let a=e.curves[t];this.curves.push(new Do[a.type]().fromJSON(a))}return this.cacheLengths=null,this}},ar=class extends ts{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new er(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,a){let s=new tr(this.currentPoint.clone(),new ge(e,t),new ge(n,a));return this.curves.push(s),this.currentPoint.set(n,a),this}bezierCurveTo(e,t,n,a,s,r){let o=new js(this.currentPoint.clone(),new ge(e,t),new ge(n,a),new ge(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ir(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,a,s,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,a,s,r),this}absarc(e,t,n,a,s,r){return this.absellipse(e,t,n,n,a,s,r),this}ellipse(e,t,n,a,s,r,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,a,s,r,o,l),this}absellipse(e,t,n,a,s,r,o,l){let c=new es(e,t,n,a,s,r,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ns=class extends ar{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,a=this.holes.length;n<a;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let a=e.holes[t];this.holes.push(new ar().fromJSON(a))}return this}};function Wp(i,e,t=2){let n=e&&e.length,a=n?e[0]*t:i.length,s=Cf(i,0,a,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,l,c;if(n&&(s=Yp(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let h=o,p=l;for(let u=t;u<a;u+=t){let d=i[u],v=i[u+1];d<o&&(o=d),v<l&&(l=v),d>h&&(h=d),v>p&&(p=v)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return sr(s,r,t,o,l,c,0),r}function Cf(i,e,t,n,a){let s;if(a===rm(i,e,t,n)>0)for(let r=e;r<t;r+=n)s=Iu(r/n|0,i[r],i[r+1],s);else for(let r=t-n;r>=e;r-=n)s=Iu(r/n|0,i[r],i[r+1],s);return s&&is(s,s.next)&&(or(s),s=s.next),s}function fa(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(is(t,t.next)||Nt(t.prev,t,t.next)===0)){if(or(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sr(i,e,t,n,a,s,r){if(!i)return;!r&&s&&em(i,n,a,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Xp(i,n,a,s):Qp(i)){e.push(l.i,i.i,c.i),or(i),i=c.next,o=c.next;continue}if(i=c,i===o){r?r===1?(i=qp(fa(i),e),sr(i,e,t,n,a,s,2)):r===2&&Kp(i,e,t,n,a,s):sr(fa(i),e,t,n,a,s,1);break}}}function Qp(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let a=e.x,s=t.x,r=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(a,s,r),p=Math.min(o,l,c),u=Math.max(a,s,r),d=Math.max(o,l,c),v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=u&&v.y>=p&&v.y<=d&&Ns(a,o,s,l,r,c,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Xp(i,e,t,n){let a=i.prev,s=i,r=i.next;if(Nt(a,s,r)>=0)return!1;let o=a.x,l=s.x,c=r.x,h=a.y,p=s.y,u=r.y,d=Math.min(o,l,c),v=Math.min(h,p,u),T=Math.max(o,l,c),x=Math.max(h,p,u),f=Fc(d,v,e,t,n),m=Fc(T,x,e,t,n),g=i.prevZ,b=i.nextZ;for(;g&&g.z>=f&&b&&b.z<=m;){if(g.x>=d&&g.x<=T&&g.y>=v&&g.y<=x&&g!==a&&g!==r&&Ns(o,h,l,p,c,u,g.x,g.y)&&Nt(g.prev,g,g.next)>=0||(g=g.prevZ,b.x>=d&&b.x<=T&&b.y>=v&&b.y<=x&&b!==a&&b!==r&&Ns(o,h,l,p,c,u,b.x,b.y)&&Nt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;g&&g.z>=f;){if(g.x>=d&&g.x<=T&&g.y>=v&&g.y<=x&&g!==a&&g!==r&&Ns(o,h,l,p,c,u,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;b&&b.z<=m;){if(b.x>=d&&b.x<=T&&b.y>=v&&b.y<=x&&b!==a&&b!==r&&Ns(o,h,l,p,c,u,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function qp(i,e){let t=i;do{let n=t.prev,a=t.next.next;!is(n,a)&&Pf(n,t,t.next,a)&&rr(n,a)&&rr(a,n)&&(e.push(n.i,t.i,a.i),or(t),or(t.next),t=i=a),t=t.next}while(t!==i);return fa(t)}function Kp(i,e,t,n,a,s){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&im(r,o)){let l=If(r,o);r=fa(r,r.next),l=fa(l,l.next),sr(r,e,t,n,a,s,0),sr(l,e,t,n,a,s,0);return}o=o.next}r=r.next}while(r!==i)}function Yp(i,e,t,n){let a=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*n,l=s<r-1?e[s+1]*n:i.length,c=Cf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),a.push(nm(c))}a.sort($p);for(let s=0;s<a.length;s++)t=Jp(a[s],t);return t}function $p(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=n-a}return t}function Jp(i,e){let t=Zp(i,e);if(!t)return e;let n=If(t,i);return fa(n,n.next),fa(t,t.next)}function Zp(i,e){let t=e,n=i.x,a=i.y,s=-1/0,r;if(is(i,t))return t;do{if(is(i,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let p=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>s&&(s=p,r=t.x<t.next.x?t:t.next,p===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Lf(a<c?n:s,a,l,c,a<c?s:n,a,t.x,t.y)){let p=Math.abs(a-t.y)/(n-t.x);rr(t,i)&&(p<h||p===h&&(t.x>r.x||t.x===r.x&&jp(r,t)))&&(r=t,h=p)}t=t.next}while(t!==o);return r}function jp(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function em(i,e,t,n){let a=i;do a.z===0&&(a.z=Fc(a.x,a.y,e,t,n)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,tm(a)}function tm(i){let e,t=1;do{let n=i,a;i=null;let s=null;for(e=0;n;){e++;let r=n,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(a=n,n=n.nextZ,o--):(a=r,r=r.nextZ,l--),s?s.nextZ=a:i=a,a.prevZ=s,s=a;n=r}s.nextZ=null,t*=2}while(e>1);return i}function Fc(i,e,t,n,a){return i=(i-t)*a|0,e=(e-n)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function nm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lf(i,e,t,n,a,s,r,o){return(a-r)*(e-o)>=(i-r)*(s-o)&&(i-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(a-r)*(n-o)}function Ns(i,e,t,n,a,s,r,o){return!(i===r&&e===o)&&Lf(i,e,t,n,a,s,r,o)}function im(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!am(i,e)&&(rr(i,e)&&rr(e,i)&&sm(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||is(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function is(i,e){return i.x===e.x&&i.y===e.y}function Pf(i,e,t,n){let a=oo(Nt(i,e,t)),s=oo(Nt(i,e,n)),r=oo(Nt(t,n,i)),o=oo(Nt(t,n,e));return!!(a!==s&&r!==o||a===0&&ro(i,t,e)||s===0&&ro(i,n,e)||r===0&&ro(t,i,n)||o===0&&ro(t,e,n))}function ro(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oo(i){return i>0?1:i<0?-1:0}function am(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Pf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function rr(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function sm(i,e){let t=i,n=!1,a=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&a<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function If(i,e){let t=Bc(i.i,i.x,i.y),n=Bc(e.i,e.x,e.y),a=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=a,a.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Iu(i,e,t,n){let a=Bc(i,e,t);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rm(i,e,t,n){let a=0;for(let s=e,r=t-n;s<t;s+=n)a+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return a}var zc=class{static triangulate(e,t,n=2){return Wp(e,t,n)}},oa=class i{static area(e){let t=e.length,n=0;for(let a=t-1,s=0;s<t;a=s++)n+=e[a].x*e[s].y-e[s].x*e[a].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],a=[],s=[];Nu(e),Du(n,e);let r=e.length;t.forEach(Nu);for(let l=0;l<t.length;l++)a.push(r),r+=t[l].length,Du(n,t[l]);let o=zc.triangulate(n,a);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Nu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Du(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var lr=class i extends pn{constructor(e=new ns([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,a=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];r(c)}this.setAttribute("position",new At(a,3)),this.setAttribute("uv",new At(s,2)),this.computeVertexNormals();function r(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:d-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:om,g,b=!1,S,M,_,w;if(f){g=f.getSpacedPoints(h),b=!0,u=!1;let fe=f.isCatmullRomCurve3?f.closed:!1;S=f.computeFrenetFrames(h,fe),M=new U,_=new U,w=new U}u||(x=0,d=0,v=0,T=0);let I=o.extractPoints(c),C=I.shape,O=I.holes;if(!oa.isClockWise(C)){C=C.reverse();for(let fe=0,xe=O.length;fe<xe;fe++){let Te=O[fe];oa.isClockWise(Te)&&(O[fe]=Te.reverse())}}function H(fe){let Te=10000000000000001e-36,ze=fe[0];for(let L=1;L<=fe.length;L++){let se=L%fe.length,X=fe[se],le=X.x-ze.x,Qe=X.y-ze.y,ue=le*le+Qe*Qe,R=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(ze.x),Math.abs(ze.y)),Ie=Te*R*R;if(ue<=Ie){fe.splice(se,1),L--;continue}ze=X}}H(C),O.forEach(H);let N=O.length,G=C;for(let fe=0;fe<N;fe++){let xe=O[fe];C=C.concat(xe)}function W(fe,xe,Te){return xe||st("ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(xe,Te)}let V=C.length;function de(fe,xe,Te){let ze,L,se,X=fe.x-xe.x,le=fe.y-xe.y,Qe=Te.x-fe.x,ue=Te.y-fe.y,R=X*X+le*le,Ie=X*ue-le*Qe;if(Math.abs(Ie)>Number.EPSILON){let ye=Math.sqrt(R),Ne=Math.sqrt(Qe*Qe+ue*ue),he=xe.x-le/ye,Xe=xe.y+X/ye,_e=Te.x-ue/Ne,Fe=Te.y+Qe/Ne,A=((_e-he)*ue-(Fe-Xe)*Qe)/(X*ue-le*Qe);ze=he+X*A-fe.x,L=Xe+le*A-fe.y;let y=ze*ze+L*L;if(y<=2)return new ge(ze,L);se=Math.sqrt(y/2)}else{let ye=!1;X>Number.EPSILON?Qe>Number.EPSILON&&(ye=!0):X<-Number.EPSILON?Qe<-Number.EPSILON&&(ye=!0):Math.sign(le)===Math.sign(ue)&&(ye=!0),ye?(ze=-le,L=X,se=Math.sqrt(R)):(ze=X,L=le,se=Math.sqrt(R/2))}return new ge(ze/se,L/se)}let Y=[];for(let fe=0,xe=G.length,Te=xe-1,ze=fe+1;fe<xe;fe++,Te++,ze++)Te===xe&&(Te=0),ze===xe&&(ze=0),Y[fe]=de(G[fe],G[Te],G[ze]);let J=[],oe,Ue=Y.concat();for(let fe=0,xe=N;fe<xe;fe++){let Te=O[fe];oe=[];for(let ze=0,L=Te.length,se=L-1,X=ze+1;ze<L;ze++,se++,X++)se===L&&(se=0),X===L&&(X=0),oe[ze]=de(Te[ze],Te[se],Te[X]);J.push(oe),Ue=Ue.concat(oe)}let We;if(x===0)We=oa.triangulateShape(G,O);else{let fe=[],xe=[];for(let Te=0;Te<x;Te++){let ze=Te/x,L=d*Math.cos(ze*Math.PI/2),se=v*Math.sin(ze*Math.PI/2)+T;for(let X=0,le=G.length;X<le;X++){let Qe=W(G[X],Y[X],se);Ge(Qe.x,Qe.y,-L),ze===0&&fe.push(Qe)}for(let X=0,le=N;X<le;X++){let Qe=O[X];oe=J[X];let ue=[];for(let R=0,Ie=Qe.length;R<Ie;R++){let ye=W(Qe[R],oe[R],se);Ge(ye.x,ye.y,-L),ze===0&&ue.push(ye)}ze===0&&xe.push(ue)}}We=oa.triangulateShape(fe,xe)}let j=We.length,we=v+T;for(let fe=0;fe<V;fe++){let xe=u?W(C[fe],Ue[fe],we):C[fe];b?(_.copy(S.normals[0]).multiplyScalar(xe.x),M.copy(S.binormals[0]).multiplyScalar(xe.y),w.copy(g[0]).add(_).add(M),Ge(w.x,w.y,w.z)):Ge(xe.x,xe.y,0)}for(let fe=1;fe<=h;fe++)for(let xe=0;xe<V;xe++){let Te=u?W(C[xe],Ue[xe],we):C[xe];b?(_.copy(S.normals[fe]).multiplyScalar(Te.x),M.copy(S.binormals[fe]).multiplyScalar(Te.y),w.copy(g[fe]).add(_).add(M),Ge(w.x,w.y,w.z)):Ge(Te.x,Te.y,p/h*fe)}for(let fe=x-1;fe>=0;fe--){let xe=fe/x,Te=d*Math.cos(xe*Math.PI/2),ze=v*Math.sin(xe*Math.PI/2)+T;for(let L=0,se=G.length;L<se;L++){let X=W(G[L],Y[L],ze);Ge(X.x,X.y,p+Te)}for(let L=0,se=O.length;L<se;L++){let X=O[L];oe=J[L];for(let le=0,Qe=X.length;le<Qe;le++){let ue=W(X[le],oe[le],ze);b?Ge(ue.x,ue.y+g[h-1].y,g[h-1].x+Te):Ge(ue.x,ue.y,p+Te)}}}ke(),et();function ke(){let fe=a.length/3;if(u){let xe=0,Te=V*xe;for(let ze=0;ze<j;ze++){let L=We[ze];vt(L[2]+Te,L[1]+Te,L[0]+Te)}xe=h+x*2,Te=V*xe;for(let ze=0;ze<j;ze++){let L=We[ze];vt(L[0]+Te,L[1]+Te,L[2]+Te)}}else{for(let xe=0;xe<j;xe++){let Te=We[xe];vt(Te[2],Te[1],Te[0])}for(let xe=0;xe<j;xe++){let Te=We[xe];vt(Te[0]+V*h,Te[1]+V*h,Te[2]+V*h)}}n.addGroup(fe,a.length/3-fe,0)}function et(){let fe=a.length/3,xe=0;Ce(G,xe),xe+=G.length;for(let Te=0,ze=O.length;Te<ze;Te++){let L=O[Te];Ce(L,xe),xe+=L.length}n.addGroup(fe,a.length/3-fe,1)}function Ce(fe,xe){let Te=fe.length;for(;--Te>=0;){let ze=Te,L=Te-1;L<0&&(L=fe.length-1);for(let se=0,X=h+x*2;se<X;se++){let le=V*se,Qe=V*(se+1),ue=xe+ze+le,R=xe+L+le,Ie=xe+L+Qe,ye=xe+ze+Qe;je(ue,R,Ie,ye)}}}function Ge(fe,xe,Te){l.push(fe),l.push(xe),l.push(Te)}function vt(fe,xe,Te){ht(fe),ht(xe),ht(Te);let ze=a.length/3,L=m.generateTopUV(n,a,ze-3,ze-2,ze-1);at(L[0]),at(L[1]),at(L[2])}function je(fe,xe,Te,ze){ht(fe),ht(xe),ht(ze),ht(xe),ht(Te),ht(ze);let L=a.length/3,se=m.generateSideWallUV(n,a,L-6,L-3,L-2,L-1);at(se[0]),at(se[1]),at(se[3]),at(se[1]),at(se[2]),at(se[3])}function ht(fe){a.push(l[fe*3+0]),a.push(l[fe*3+1]),a.push(l[fe*3+2])}function at(fe){s.push(fe.x),s.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lm(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Do[a.type]().fromJSON(a)),new i(n,e.options)}},om={generateTopUV:function(i,e,t,n,a){let s=e[t*3],r=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[a*3],h=e[a*3+1];return[new ge(s,r),new ge(o,l),new ge(c,h)]},generateSideWallUV:function(i,e,t,n,a,s){let r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],p=e[n*3+2],u=e[a*3],d=e[a*3+1],v=e[a*3+2],T=e[s*3],x=e[s*3+1],f=e[s*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new ge(r,1-l),new ge(c,1-p),new ge(u,1-v),new ge(T,1-f)]:[new ge(o,1-l),new ge(h,1-p),new ge(d,1-v),new ge(x,1-f)]}};function lm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,a=i.length;n<a;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cr=class i extends Lo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var jn=class i extends pn{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};let s=e/2,r=t/2,o=Math.floor(n),l=Math.floor(a),c=o+1,h=l+1,p=e/o,u=t/l,d=[],v=[],T=[],x=[];for(let f=0;f<h;f++){let m=f*u-r;for(let g=0;g<c;g++){let b=g*p-s;v.push(b,-m,0),T.push(0,0,1),x.push(g/o),x.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<o;m++){let g=m+c*f,b=m+c*(f+1),S=m+1+c*(f+1),M=m+1+c*f;d.push(g,b,M),d.push(b,S,M)}this.setIndex(d),this.setAttribute("position",new At(v,3)),this.setAttribute("normal",new At(T,3)),this.setAttribute("uv",new At(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var da=class i extends pn{constructor(e=1,t=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),c=0,h=[],p=new U,u=new U,d=[],v=[],T=[],x=[];for(let f=0;f<=n;f++){let m=[],g=f/n,b=r+g*o,S=e*Math.cos(b),M=Math.sqrt(e*e-S*S),_=0;f===0&&r===0?_=.5/t:f===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let I=w/t,C=a+I*s;p.x=-M*Math.cos(C),p.y=S,p.z=M*Math.sin(C),v.push(p.x,p.y,p.z),u.copy(p).normalize(),T.push(u.x,u.y,u.z),x.push(I+_,1-g),m.push(c++)}h.push(m)}for(let f=0;f<n;f++)for(let m=0;m<t;m++){let g=h[f][m+1],b=h[f][m],S=h[f+1][m],M=h[f+1][m+1];(f!==0||r>0)&&d.push(g,b,M),(f!==n-1||l<Math.PI)&&d.push(b,S,M)}this.setIndex(d),this.setAttribute("position",new At(v,3)),this.setAttribute("normal",new At(T,3)),this.setAttribute("uv",new At(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var as=class i extends pn{constructor(e=new nr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:a,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new U,l=new U,c=new ge,h=new U,p=[],u=[],d=[],v=[];T(),this.setIndex(v),this.setAttribute("position",new At(p,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2));function T(){for(let g=0;g<t;g++)x(g);x(s===!1?t:0),m(),f()}function x(g){h=e.getPointAt(g/t,h);let b=r.normals[g],S=r.binormals[g];for(let M=0;M<=a;M++){let _=M/a*Math.PI*2,w=Math.sin(_),I=-Math.cos(_);l.x=I*b.x+w*S.x,l.y=I*b.y+w*S.y,l.z=I*b.z+w*S.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}function f(){for(let g=1;g<=t;g++)for(let b=1;b<=a;b++){let S=(a+1)*(g-1)+(b-1),M=(a+1)*g+(b-1),_=(a+1)*g+b,w=(a+1)*(g-1)+b;v.push(S,M,w),v.push(M,_,w)}}function m(){for(let g=0;g<=t;g++)for(let b=0;b<=a;b++)c.x=g/t,c.y=b/a,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Do[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function _a(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let a=i[t][n];if(Ou(a))a.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(Ou(a[0])){let s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][n]=s}else e[t][n]=a.slice();else e[t][n]=a}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=_a(i[t]);for(let a in n)e[a]=n[a]}return e}function Ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Nf={clone:_a,merge:an},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_a(e.uniforms),this.uniformsGroups=cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(a.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(a.value);break;case"v3":this.uniforms[n].value=new U().fromArray(a.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(a.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(a.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oo=class extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zt=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Uo=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ha(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vi=class{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,a=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<a)){for(let o=n+2;;){if(a===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=a,a=t[++n],e<a)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(a=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(a=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,a)}return this.interpolate_(n,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends Vi{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(e,t,n){let a=this.parameterPositions,s=e-2,r=e+1,o=a[s],l=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:s=e,o=2*t-n;break;case Uc:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:r=e,l=2*n-t;break;case Uc:r=1,l=n+a[1]-a[0];break;default:r=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(n-t)/(a-t),T=v*v,x=T*v,f=-u*x+2*u*T-u*v,m=(1+u)*x+(-1.5-2*u)*T+(-.5+u)*v+1,g=(-1-d)*x+(1.5+d)*T+.5*v,b=d*x-d*T;for(let S=0;S!==o;++S)s[S]=f*r[h+S]+m*r[c+S]+g*r[l+S]+b*r[p+S];return s}},zo=class extends Vi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(a-t),p=1-h;for(let u=0;u!==o;++u)s[u]=r[c+u]*p+r[l+u]*h;return s}},ko=class extends Vi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Go=class extends Vi{interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let v=(n-t)/(a-t),T=1-v;for(let x=0;x!==o;++x)s[x]=r[c+x]*T+r[l+x]*v;return s}let u=o*2,d=e-1;for(let v=0;v!==o;++v){let T=r[c+v],x=r[l+v],f=d*u+v*2,m=p[f],g=p[f+1],b=e*u+v*2,S=h[b],M=h[b+1],_=dm(n,t,m,S,a);s[v]=Df(_,T,g,M,x)}return s}};function Df(i,e,t,n,a){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*a}function fm(i,e,t,n,a){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(a-n)}function dm(i,e,t,n,a){let s=(i-e)/(a-e);for(let r=0;r<8;r++){let o=Df(s,e,t,n,a)-i;if(Math.abs(o)<1e-10)break;let l=fm(s,e,t,n,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var An=class{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a),lo(e.settings)&&(n.settings={inTangents:Ha(e.settings.inTangents,Array),outTangents:Ha(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case uo:t=this.InterpolantFactoryMethodSmooth;break;case Nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e;lo(this.settings)&&(Uu(this.settings.inTangents,e),Uu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e;lo(this.settings)&&(Fu(this.settings.inTangents,e),Fu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,a=n.length,s=0,r=a-1;for(;s!==a&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,a=this.values,s=n.length;s===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){st("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(a!==void 0&&ip(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===uo,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(a)l=!0;else{let p=o*n,u=p-n,d=p+n;for(let v=0;v!==n;++v){let T=t[p+v];if(T!==t[u+v]||T!==t[d+v]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[p+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,lo(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function Uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Mo;var Wi=class extends An{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=zs;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends An{constructor(e,t,n,a){super(e,t,n,a)}};Ho.prototype.ValueTypeName="color";var Vo=class extends An{constructor(e,t,n,a){super(e,t,n,a)}};Vo.prototype.ValueTypeName="number";var Wo=class extends Vi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(a-t),c=e*o;for(let h=c+o;c!==h;c+=4)wn.slerpFlat(s,0,r,c-o,r,c,l);return s}},hr=class extends An{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends An{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=zs;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends An{constructor(e,t,n,a){super(e,t,n,a)}};Qo.prototype.ValueTypeName="vector";var Xo=class{constructor(e,t,n){let a=this,s=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&a.onStart!==void 0&&a.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,a.onProgress!==void 0&&a.onProgress(h,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],v=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new Xo,qo=class{constructor(e){this.manager=e!==void 0?e:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(a,s){n.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fr=class extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ic=new Tt,Bu=new U,zu=new U,Ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){Ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ic,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,c=a?a.y/s.y:0;e.coordinateSystem===qa||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},co=new U,ho=new wn,$n=new U,dr=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(co,ho,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(co,ho,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,$n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fi=new U,ku=new ge,Gu=new ge,nn=class extends dr{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,ku,Gu),t.subVectors(Gu,ku)}setViewOffset(e,t,n,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Os*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,s=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*n/c,a*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pr=class extends dr{constructor(e=-1,t=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=n-e,r=n+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kc=class extends Ko{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mr=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Va=-90,Wa=1,ss=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new nn(Va,Wa,e,t);a.layers=this.layers,this.add(a);let s=new nn(Va,Wa,e,t);s.layers=this.layers,this.add(s);let r=new nn(Va,Wa,e,t);r.layers=this.layers,this.add(r);let o=new nn(Va,Wa,e,t);o.layers=this.layers,this.add(o);let l=new nn(Va,Wa,e,t);l.layers=this.layers,this.add(l);let c=new nn(Va,Wa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,a,s,r,o,l]=t;for(let c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Yo=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Sh="\\[\\]\\.:\\/",pm=new RegExp("["+Sh+"]","g"),Mh="[^"+Sh+"]",mm="[^"+Sh.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",Mh),xm=/(WCOD+)?/.source.replace("WCOD",mm),vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),_m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),bm=new RegExp("^"+gm+xm+vm+_m+"$"),ym=["material","materials","bones","map"],Gc=class{constructor(e,t,n){let a=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=n.length;a!==s;++a)n[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(e){let t=bm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=n.nodeName.substring(a+1);ym.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,a=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[a];if(r===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Gc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s1=new Float32Array(1);var Hu=new Tt,gr=class{constructor(e,t,n=0,a=1/0){this.ray=new ca(e,t),this.near=n,this.far=a,this.camera=null,this.layers=new Ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(e,t=!0,n=[]){return Hc(e,this,n,t),n.sort(Vu),n}intersectObjects(e,t=!0,n=[]){for(let a=0,s=e.length;a<s;a++)Hc(e[a],this,n,t);return n.sort(Vu),n}};function Vu(i,e){return i.distance-e.distance}function Hc(i,e,t,n){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(a=!1),a===!0&&n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Hc(s[r],e,t,!0)}}var rs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,a){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=a,this}};var xr=class extends zn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function wh(i,e,t,n){let a=Sm(n);switch(t){case lh:return i*e;case hh:return i*e/a.components*a.byteLength;case nl:return i*e/a.components*a.byteLength;case Yi:return i*e*2/a.components*a.byteLength;case il:return i*e*2/a.components*a.byteLength;case ch:return i*e*3/a.components*a.byteLength;case Vn:return i*e*4/a.components*a.byteLength;case al:return i*e*4/a.components*a.byteLength;case _r:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yr:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:case ll:return Math.max(i,16)*Math.max(e,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(e,8)/2;case cl:case hl:case fl:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:case Mr:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cl:case Ll:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Il:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wr:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sm(i){switch(i){case mn:case ah:return{byteLength:1,components:1};case hs:case sh:case Hn:return{byteLength:2,components:1};case el:case tl:return{byteLength:2,components:4};case kn:case jo:case Gn:return{byteLength:4,components:1};case rh:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function id(){let i=null,e=!1,t=null,n=null;function a(s,r){n=i.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function wm(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,h);else{p.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<p.length;d++){let v=p[u],T=p[d];T.start<=v.start+v.count+1?v.count=Math.max(v.count,T.start+T.count-v.start):(++u,p[u]=T)}p.length=u+1;for(let d=0,v=p.length;d<v;d++){let T=p[d];i.bufferSubData(c,T.start*h.BYTES_PER_ELEMENT,h,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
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
#endif`,S0=`uniform sampler2D dfgLUT;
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
}`,M0=`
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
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
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform float backgroundBlurriness;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Ng=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,Xg=`#define PHONG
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
}`,qg=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,Jg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Em,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Lm,aomap_fragment:Pm,aomap_pars_fragment:Im,batching_pars_vertex:Nm,batching_vertex:Dm,begin_vertex:Om,beginnormal_vertex:Um,bsdfs:Fm,iridescence_fragment:Bm,bumpmap_pars_fragment:zm,clipping_planes_fragment:km,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Vm,color_fragment:Wm,color_pars_fragment:Qm,color_pars_vertex:Xm,color_vertex:qm,common:Km,defaultnormal_vertex:Ym,displacementmap_pars_vertex:$m,displacementmap_vertex:Jm,emissivemap_fragment:Zm,emissivemap_pars_fragment:jm,colorspace_fragment:e0,colorspace_pars_fragment:t0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:a0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:g0,envmap_vertex:r0,fog_vertex:o0,fog_pars_vertex:l0,fog_fragment:c0,fog_pars_fragment:h0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:f0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:x0,lights_toon_pars_fragment:v0,lights_phong_fragment:_0,lights_phong_pars_fragment:b0,lights_physical_fragment:y0,lights_physical_pars_fragment:S0,lights_fragment_begin:M0,lights_fragment_maps:w0,lights_fragment_end:E0,lightprobes_pars_fragment:T0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:L0,map_fragment:P0,map_pars_fragment:I0,map_particle_fragment:N0,map_particle_pars_fragment:D0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:U0,morphinstance_vertex:F0,morphcolor_vertex:B0,morphnormal_vertex:z0,morphtarget_pars_vertex:k0,morphtarget_vertex:G0,normal_fragment_begin:H0,normal_fragment_maps:V0,normal_pars_fragment:W0,normal_pars_vertex:Q0,normal_vertex:X0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:J0,opaque_fragment:Z0,packing:j0,premultiplied_alpha_fragment:eg,project_vertex:tg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:ag,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:og,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:vg,transmission_pars_fragment:_g,uv_pars_fragment:bg,uv_pars_vertex:yg,uv_vertex:Sg,worldpos_vertex:Mg,background_vert:wg,background_frag:Eg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Lg,depth_frag:Pg,distance_vert:Ig,distance_frag:Ng,equirect_vert:Dg,equirect_frag:Og,linedashed_vert:Ug,linedashed_frag:Fg,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:kg,meshlambert_frag:Gg,meshmatcap_vert:Hg,meshmatcap_frag:Vg,meshnormal_vert:Wg,meshnormal_frag:Qg,meshphong_vert:Xg,meshphong_frag:qg,meshphysical_vert:Kg,meshphysical_frag:Yg,meshtoon_vert:$g,meshtoon_frag:Jg,points_vert:Zg,points_frag:jg,shadow_vert:ex,shadow_frag:tx,sprite_vert:nx,sprite_frag:ix},Be={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},ai={basic:{uniforms:an([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:an([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:an([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:an([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:an([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new ut(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:an([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:an([Be.points,Be.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:an([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:an([Be.common,Be.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:an([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:an([Be.sprite,Be.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:an([Be.common,Be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:an([Be.lights,Be.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};ai.physical={uniforms:an([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Fl={r:0,b:0,g:0},ax=new Tt,ad=new ct;ad.set(-1,0,0,0,1,0,0,0,1);function sx(i,e,t,n,a,s){let r=new ut(0),o=a===!0?0:1,l,c,h=null,p=0,u=null;function d(m){let g=m.isScene===!0?m.background:null;if(g&&g.isTexture){let b=m.backgroundBlurriness>0;g=e.get(g,b)}return g}function v(m){let g=!1,b=d(m);b===null?x(r,o):b&&b.isColor&&(x(b,1),g=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(m,g){let b=d(g);b&&b.isCubeTexture?(c===void 0&&(c=new Rt(new Gi(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:_a(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(g.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ad),c.material.toneMapped=_t.getTransfer(b.colorSpace)!==Mt,(h!==b||p!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,p=b.version,u=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Rt(new jn(2,2),new ei({name:"BackgroundMaterial",uniforms:_a(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=_t.getTransfer(b.colorSpace)!==Mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||p!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,p=b.version,u=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,g){m.getRGB(Fl,yh(i)),t.buffers.color.setClear(Fl.r,Fl.g,Fl.b,g,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,g=1){r.set(m),o=g,x(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,x(r,o)},render:v,addToRenderList:T,dispose:f}}function rx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=u(null),s=a,r=!1;function o(O,B,H,N,G){let W=!1,V=p(O,N,H,B);s!==V&&(s=V,c(s.object)),W=d(O,N,H,G),W&&v(O,N,H,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,b(O,B,H,N),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function p(O,B,H,N){let G=N.wireframe===!0,W=n[B.id];W===void 0&&(W={},n[B.id]=W);let V=O.isInstancedMesh===!0?O.id:0,de=W[V];de===void 0&&(de={},W[V]=de);let Y=de[H.id];Y===void 0&&(Y={},de[H.id]=Y);let J=Y[G];return J===void 0&&(J=u(l()),Y[G]=J),J}function u(O){let B=[],H=[],N=[];for(let G=0;G<t;G++)B[G]=0,H[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:H,attributeDivisors:N,object:O,attributes:{},index:null}}function d(O,B,H,N){let G=s.attributes,W=B.attributes,V=0,de=H.getAttributes();for(let Y in de)if(de[Y].location>=0){let oe=G[Y],Ue=W[Y];if(Ue===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(Ue=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(Ue=O.instanceColor)),oe===void 0||oe.attribute!==Ue||Ue&&oe.data!==Ue.data)return!0;V++}return s.attributesNum!==V||s.index!==N}function v(O,B,H,N){let G={},W=B.attributes,V=0,de=H.getAttributes();for(let Y in de)if(de[Y].location>=0){let oe=W[Y];oe===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor));let Ue={};Ue.attribute=oe,oe&&oe.data&&(Ue.data=oe.data),G[Y]=Ue,V++}s.attributes=G,s.attributesNum=V,s.index=N}function T(){let O=s.newAttributes;for(let B=0,H=O.length;B<H;B++)O[B]=0}function x(O){f(O,0)}function f(O,B){let H=s.newAttributes,N=s.enabledAttributes,G=s.attributeDivisors;H[O]=1,N[O]===0&&(i.enableVertexAttribArray(O),N[O]=1),G[O]!==B&&(i.vertexAttribDivisor(O,B),G[O]=B)}function m(){let O=s.newAttributes,B=s.enabledAttributes;for(let H=0,N=B.length;H<N;H++)B[H]!==O[H]&&(i.disableVertexAttribArray(H),B[H]=0)}function g(O,B,H,N,G,W,V){V===!0?i.vertexAttribIPointer(O,B,H,G,W):i.vertexAttribPointer(O,B,H,N,G,W)}function b(O,B,H,N){T();let G=N.attributes,W=H.getAttributes(),V=B.defaultAttributeValues;for(let de in W){let Y=W[de];if(Y.location>=0){let J=G[de];if(J===void 0&&(de==="instanceMatrix"&&O.instanceMatrix&&(J=O.instanceMatrix),de==="instanceColor"&&O.instanceColor&&(J=O.instanceColor)),J!==void 0){let oe=J.normalized,Ue=J.itemSize,We=e.get(J);if(We===void 0)continue;let j=We.buffer,we=We.type,ke=We.bytesPerElement,et=we===i.INT||we===i.UNSIGNED_INT||J.gpuType===jo;if(J.isInterleavedBufferAttribute){let Ce=J.data,Ge=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,vt=J.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let je=0;je<Y.locationSize;je++)f(Y.location+je,Ce.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let je=0;je<Y.locationSize;je++)x(Y.location+je);i.bindBuffer(i.ARRAY_BUFFER,j);for(let je=0;je<Y.locationSize;je++)g(Y.location+je,Ue/Y.locationSize,we,oe,Ge*ke,(vt+Ue/Y.locationSize*je)*ke,et)}else{if(J.isInstancedBufferAttribute){for(let Ce=0;Ce<Y.locationSize;Ce++)f(Y.location+Ce,J.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ce=0;Ce<Y.locationSize;Ce++)x(Y.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ce=0;Ce<Y.locationSize;Ce++)g(Y.location+Ce,Ue/Y.locationSize,we,oe,Ue*ke,Ue/Y.locationSize*Ce*ke,et)}}else if(V!==void 0){let oe=V[de];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(Y.location,oe);break;case 3:i.vertexAttrib3fv(Y.location,oe);break;case 4:i.vertexAttrib4fv(Y.location,oe);break;default:i.vertexAttrib1fv(Y.location,oe)}}}}m()}function S(){I();for(let O in n){let B=n[O];for(let H in B){let N=B[H];for(let G in N){let W=N[G];for(let V in W)h(W[V].object),delete W[V];delete N[G]}}delete n[O]}}function M(O){if(n[O.id]===void 0)return;let B=n[O.id];for(let H in B){let N=B[H];for(let G in N){let W=N[G];for(let V in W)h(W[V].object),delete W[V];delete N[G]}}delete n[O.id]}function _(O){for(let B in n){let H=n[B];for(let N in H){let G=H[N];if(G[O.id]===void 0)continue;let W=G[O.id];for(let V in W)h(W[V].object),delete W[V];delete G[O.id]}}}function w(O){for(let B in n){let H=n[B],N=O.isInstancedMesh===!0?O.id:0,G=H[N];if(G!==void 0){for(let W in G){let V=G[W];for(let de in V)h(V[de].object),delete V[de];delete G[W]}delete H[N],Object.keys(H).length===0&&delete n[B]}}}function I(){C(),r=!0,s!==a&&(s=a,c(s.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:T,enableAttribute:x,disableUnusedAttributes:m}}function ox(i,e,t){let n;function a(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function lx(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(_){return!(_!==Vn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==mn&&_!==Gn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:v,maxTextureSize:T,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:m,maxVaryings:g,maxFragmentUniforms:b,maxSamples:S,samples:M}}function cx(i){let e=this,t=null,n=0,a=!1,s=!1,r=new Mn,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||a;return a=u,n=p.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,d){let v=p.clippingPlanes,T=p.clipIntersection,x=p.clipShadows,f=i.get(p);if(!a||v===null||v.length===0||s&&!x)s?h(null):c();else{let m=s?0:n,g=m*4,b=f.clippingState||null;l.value=b,b=h(v,u,g,d);for(let S=0;S!==g;++S)b[S]=t[S];f.clippingState=b,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,d,v){let T=p!==null?p.length:0,x=null;if(T!==0){if(x=l.value,v!==!0||x===null){let f=d+T*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(x===null||x.length<f)&&(x=new Float32Array(f));for(let g=0,b=d;g!==T;++g,b+=4)r.copy(p[g]).applyMatrix4(m,o),r.normal.toArray(x,b),x[b+3]=r.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}var Ar=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new $s(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Gi(5,5,5),s=new ei({name:"CubemapFromEquirect",uniforms:_a(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:ma});s.uniforms.tEquirect.value=t;let r=new Rt(a,s),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=cn),new ss(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,a);e.setRenderTarget(s)}},Uf=256,hx=3,ux=20,sd=256,rd=16,fx=3,dx=new U,px=new ut,zl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ss(1,10,null),this._boxMesh=new Rt(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,a=100,s={}){let{size:r=256,position:o=dx}=s,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(px));let x=new ss(n,a,h);return x.position.copy(o),x.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=v,e.background=T,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Uf,xh(e))}_fromTexture(e,t){e.mapping===xa||e.mapping===cs?this._setSize(e.image.length===0?Uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ff(e,!1,!1),n=Math.log2(e)-hx;for(let a=0;a<=n;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ff(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let a=this._boxMesh,s=this._cubeCamera;a.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xa||e.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mx(),this._integrationMaterial=gx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/rd);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-fx)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(sd*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xx());let n=this._blurMaterial,a=n.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,n),a.envMap.value=e.texture,this._renderCube(s,0,n)}};function Ff(i,e,t){return new Ar(i,{minFilter:wi,generateMipmaps:e,type:Hn,colorSpace:ks,depthBuffer:t})}function Rr(i,e,t){return new ei({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:un,blending:ma,depthTest:!1,depthWrite:!1})}function mx(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sd}u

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
	`)}function gx(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function xx(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ux}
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
	`)}function Bf(){return Rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zf(){return Rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vx(i){let e=new WeakMap,t=new WeakMap,n=null;function a(u,d=!1){return u==null?null:d?r(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===$o||d===Jo)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let T=new Ar(v.height);return T.fromEquirectangularTexture(i,u),e.set(u,T),u.addEventListener("dispose",c),o(T.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,v=d===$o||d===Jo,T=d===xa||d===cs;if(v||T){let x=t.get(u),f=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new zl(i)),x=v?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let m=u.image;return v&&m&&m.height>0||T&&m&&l(m)?(n===null&&(n=new zl(i)),x=v?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function o(u,d){return d===$o?u.mapping=xa:d===Jo&&(u.mapping=cs),u}function l(u){let d=0,v=6;for(let T=0;T<v;T++)u[T]!==void 0&&d++;return d===v}function c(u){let d=u.target;d.removeEventListener("dispose",c);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:p}}function _x(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let a=t(n);return a===null&&Ds("WebGLRenderer: "+n+" extension not supported."),a}}}function bx(i,e,t,n){let a={},s=new WeakMap,r=new FinalizationRegistry(v=>delete a[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let x in v.attributes)e.remove(v.attributes[x]);v.removeEventListener("dispose",o),delete a[v.id],r.unregister(v);let T=s.get(v);T&&(e.remove(T),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,T){return a[T.id]!==void 0||(T.addEventListener("dispose",o),a[T.id]=new WeakRef(T),r.register(T,T.id,T),t.memory.geometries++),T}function h(v){let T=v.attributes;for(let x in T)e.update(T[x],i.ARRAY_BUFFER)}function p(v){let T=v.index,x=v.attributes.position,f=0;if(x===void 0)return;let m=T!==null?T.array.length:x.array.length/3-1,g=x.count>=65535?Ks:qs,b=new g(Math.ceil(m/3)*6,1),S=b.array;if(T!==null){let _=T.array;f=T.version;for(let w=0,I=0;w<m;w+=3){let C=_[w+0],O=_[w+1],B=_[w+2];S[I++]=C,S[I++]=O,S[I++]=O,S[I++]=B,S[I++]=B,S[I++]=C}}else{f=x.version;for(let _=0,w=0;_<m;_+=3){let I=_+0,C=_+1,O=_+2;S[w++]=I,S[w++]=C,S[w++]=C,S[w++]=O,S[w++]=O,S[w++]=I}}b.version=f;let M=s.get(v);M&&e.remove(M),s.set(v,b)}function u(v){let T=s.get(v);if(T){let x=v.index;x!==null&&T.version<x.version&&p(v)}else p(v);return s.get(v)}function d(){for(let v in a){let T=a[v].deref();T!==void 0&&l(T)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function yx(i,e,t){let n;function a(p){n=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,u){i.drawElements(n,u,s,p*r),t.update(u,n,1)}function c(p,u,d){d!==0&&(i.drawElementsInstanced(n,u,s,p*r,d),t.update(u,n,d))}function h(p,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,p,0,d);let T=0;for(let x=0;x<d;x++)T+=u[x];t.update(T,n,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:st("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function Mx(i,e,t){let n=new WeakMap,a=new Pt;function s(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],g=0;d===!0&&(g=1),v===!0&&(g=2),T===!0&&(g=3);let b=o.attributes.position.count*g,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*S*4*p),_=new Ws(M,b,S,p);_.type=Gn,_.needsUpdate=!0;let w=g*4;for(let C=0;C<p;C++){let O=x[C],B=f[C],H=m[C],N=b*S*4*C;for(let G=0;G<O.count;G++){let W=G*w;d===!0&&(a.fromBufferAttribute(O,G),M[N+W+0]=a.x,M[N+W+1]=a.y,M[N+W+2]=a.z,M[N+W+3]=0),v===!0&&(a.fromBufferAttribute(B,G),M[N+W+4]=a.x,M[N+W+5]=a.y,M[N+W+6]=a.z,M[N+W+7]=0),T===!0&&(a.fromBufferAttribute(H,G),M[N+W+8]=a.x,M[N+W+9]=a.y,M[N+W+10]=a.z,M[N+W+11]=H.itemSize===4?a.w:1)}}u={count:p,texture:_,size:new ge(b,S)},n.set(o,u),o.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let d=0;for(let T=0;T<c.length;T++)d+=c[T];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function wx(i,e,t,n,a){let s=new WeakMap;function r(c){let h=a.render.frame,p=c.geometry,u=e.get(c,p);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Ex={[$c]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[jc]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function Tx(i,e,t,n,a,s){let r=new En(e,t,{type:i,depthBuffer:a,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pn;h.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new At([0,2,0,0,2,0],2));let p=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Rt(h,p),d=new pr(-1,1,1,-1,0,1),v=null,T=null,x=!1,f,m=null,g=[],b=!1;this.setSize=function(S,M){r.setSize(S,M),o!==null&&o.setSize(S,M),l!==null&&l.setSize(S,M);for(let _=0;_<g.length;_++){let w=g[_];w.setSize&&w.setSize(S,M)}},this.setEffects=function(S){g=S,b=g.length>0&&g[0].isRenderPass===!0;let M=r.width,_=r.height;g.length>0&&o===null&&(o=new En(M,_,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new En(M,_,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let w=a===!0&&g.some(I=>I.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&c===null&&(c=new Si(M,_),s===!0&&(c.format=Ei,c.type=va)),r.dispose(),r.depthTexture=w?c:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let I=0;I<g.length;I++){let C=g[I];C.setSize&&C.setSize(M,_),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,M){if(x||S.toneMapping===ni&&g.length===0)return!1;if(m=M,M!==null){let _=M.width,w=M.height;(r.width!==_||r.height!==w)&&this.setSize(_,w)}return b===!1&&S.setRenderTarget(r),f=S.toneMapping,S.toneMapping=ni,!0},this.hasRenderPass=function(){return b},this.end=function(S,M){S.toneMapping=f,x=!0;let _=r,w=o;for(let I=0;I<g.length;I++){let C=g[I];C.enabled!==!1&&(C.render(S,w,_,M),C.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(v!==S.outputColorSpace||T!==S.toneMapping){v=S.outputColorSpace,T=S.toneMapping,p.defines={},_t.getTransfer(v)===Mt&&(p.defines.SRGB_TRANSFER="");let I=Ex[T];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(m),S.render(u,d),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var od=new hn,ld=new Si(1,1),cd=new Js(1),hd=new Ws,ud=new To,fd=new $s,kf=[],Gf=[],Hf=new Float32Array(16),Vf=new Float32Array(9),Wf=new Float32Array(4);function fs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let a=e*t,s=kf[a];if(s===void 0&&(s=new Float32Array(a),kf[a]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(s,o)}return s}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gl(i,e){let t=Gf[e];t===void 0&&(t=new Int32Array(e),Gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Wf.set(n),i.uniformMatrix2fv(this.addr,!1,Wf),Wt(t,n)}}function Ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),Wt(t,n)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Hf.set(n),i.uniformMatrix4fv(this.addr,!1,Hf),Wt(t,n)}}function Dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Hl(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function Hx(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?s=Hl(ld):s=od,t.setTexture2D(e||s,a)}function Vx(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||ud,a)}function Wx(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Hl(cd):s=fd,t.setTextureCube(e||s,a)}function Qx(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||hd,a)}function Xx(i){switch(i){case 5126:return Ax;case 35664:return Rx;case 35665:return Cx;case 35666:return Lx;case 35674:return Px;case 35675:return Ix;case 35676:return Nx;case 5124:case 35670:return Dx;case 35667:case 35671:return Ox;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Bx;case 36294:return zx;case 36295:return kx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Qx}}function qx(i,e){i.uniform1fv(this.addr,e)}function Kx(i,e){let t=fs(e,this.size,2);i.uniform2fv(this.addr,t)}function Yx(i,e){let t=fs(e,this.size,3);i.uniform3fv(this.addr,t)}function $x(i,e){let t=fs(e,this.size,4);i.uniform4fv(this.addr,t)}function Jx(i,e){let t=fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zx(i,e){let t=fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jx(i,e){let t=fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ev(i,e){i.uniform1iv(this.addr,e)}function tv(i,e){i.uniform2iv(this.addr,e)}function nv(i,e){i.uniform3iv(this.addr,e)}function iv(i,e){i.uniform4iv(this.addr,e)}function av(i,e){i.uniform1uiv(this.addr,e)}function sv(i,e){i.uniform2uiv(this.addr,e)}function rv(i,e){i.uniform3uiv(this.addr,e)}function ov(i,e){i.uniform4uiv(this.addr,e)}function lv(i,e,t){let n=this.cache,a=e.length,s=Gl(t,a);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=Hl(ld):r=od;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function cv(i,e,t){let n=this.cache,a=e.length,s=Gl(t,a);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||ud,s[r])}function hv(i,e,t){let n=this.cache,a=e.length,s=Gl(t,a);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hl(cd):r=fd;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function uv(i,e,t){let n=this.cache,a=e.length,s=Gl(t,a);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||hd,s[r])}function fv(i){switch(i){case 5126:return qx;case 35664:return Kx;case 35665:return Yx;case 35666:return $x;case 35674:return Jx;case 35675:return Zx;case 35676:return jx;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return av;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}var Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xx(t.type)}},Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fv(t.type)}},Ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let a=this.seq;for(let s=0,r=a.length;s!==r;++s){let o=a[s];o.setValue(e,t[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Qf(i,e){i.seq.push(e),i.map[e.id]=e}function dv(i,e,t){let n=i.name,a=n.length;for(Eh.lastIndex=0;;){let s=Eh.exec(n),r=Eh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){Qf(t,c===void 0?new Ah(o,i,e):new Rh(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Ch(o),Qf(t,p)),t=p}}}var us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);dv(o,l,this)}let a=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,n,a){let s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){let a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,r=t.length;s!==r;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let n=[];for(let a=0,s=e.length;a!==s;++a){let r=e[a];r.id in t&&n.push(r)}return n}};function Xf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var pv=37297,mv=0;function gv(i,e){let t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var qf=new ct;function xv(i){_t._getMatrix(qf,_t.workingColorSpace,i);let e=`mat3( ${qf.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Gs:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+gv(i.getShaderSource(e),o)}else return s}function vv(i,e){let t=xv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _v={[$c]:"Linear",[Jc]:"Reinhard",[Zc]:"Cineon",[jc]:"ACESFilmic",[th]:"AgX",[nh]:"Neutral",[eh]:"Custom"};function bv(i,e){let t=_v[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bl=new U;function yv(){_t.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function Mv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=i.getActiveAttrib(e,a),r=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Tr(i){return i!==""}function Yf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $f(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(Ev,Tv)}function Tv(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lh(t)}var Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(i){return i.replace(Av,Rv)}function Rv(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Zf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Cv={[pa]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function Lv(i){return Cv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pv={[cs]:"ENVMAP_MODE_REFRACTION"};function Iv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Pv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nv={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[ff]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};function Dv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nv[i.combine]||"ENVMAP_BLENDING_NONE"}function Ov(i,e,t,n){let a=i.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Lv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Iv(t),p=Dv(t),u=Sv(t),d=Mv(s),v=a.createProgram(),T,x,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Tr).join(`
`),T.length>0&&(T+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Tr).join(`
`),x.length>0&&(x+=`
`)):(T=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),x=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?pt.tonemapping_pars_fragment:"",t.toneMapping!==ni?bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,vv("linearToOutputTexel",t.outputColorSpace),yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),r=Lh(r),r=Yf(r,t),r=$f(r,t),o=Lh(o),o=Yf(o,t),o=$f(o,t),r=Jf(r),o=Jf(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,T=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,x=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let m=f+T+r,g=f+x+o,b=Xf(a,a.VERTEX_SHADER,m),S=Xf(a,a.FRAGMENT_SHADER,g);a.attachShader(v,b),a.attachShader(v,S),t.index0AttributeName!==void 0?a.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function M(C){if(i.debug.checkShaderErrors){let O=a.getProgramInfoLog(v)||"",B=a.getShaderInfoLog(b)||"",H=a.getShaderInfoLog(S)||"",N=O.trim(),G=B.trim(),W=H.trim(),V=!0,de=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,v,b,S);else{let Y=Kf(a,b,"vertex"),J=Kf(a,S,"fragment");st("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+Y+`
`+J)}else N!==""?it("WebGLProgram: Program Info Log:",N):(G===""||W==="")&&(de=!1);de&&(C.diagnostics={runnable:V,programLog:N,vertexShader:{log:G,prefix:T},fragmentShader:{log:W,prefix:x}})}a.deleteShader(b),a.deleteShader(S),_=new us(a,v),w=wv(a,v)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(v,pv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=S,this}var Uv=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ih(e),t.set(e,n)),n}},Ih=class{constructor(e){this.id=Uv++,this.code=e,this.usedTimes=0}};function Fv(i){return i===Yi||i===Mr||i===wr}function Bv(i,e,t,n,a,s){let r=new Ja,o=new Ph,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,w,I,C,O,B){let H=C.fog,N=O.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||G,W),de=u[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&it("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,oe=J!==void 0?J.length:0,Ue=0;N.morphAttributes.position!==void 0&&(Ue=1),N.morphAttributes.normal!==void 0&&(Ue=2),N.morphAttributes.color!==void 0&&(Ue=3);let We,j,we,ke;if(de){let Oe=ai[de];We=Oe.vertexShader,j=Oe.fragmentShader}else{We=_.vertexShader,j=_.fragmentShader;let Oe=o.getVertexShaderStage(_),ft=o.getFragmentShaderStage(_);o.update(_,Oe,ft),we=Oe.id,ke=ft.id}let et=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Ge=O.isInstancedMesh===!0,vt=O.isBatchedMesh===!0,je=!!_.map,ht=!!_.matcap,at=!!V,fe=at&&V.isPMREMTexture===!0,xe=!!_.aoMap,Te=!!_.lightMap,ze=!!_.bumpMap&&_.wireframe===!1,L=!!_.normalMap,se=!!_.displacementMap,X=!!_.emissiveMap,le=!!_.metalnessMap,Qe=!!_.roughnessMap,ue=_.anisotropy>0,R=_.clearcoat>0,Ie=_.diffuseRoughness>0,ye=_.dispersion>0,Ne=_.retroreflectivity>0,he=_.iridescence>0,Xe=_.sheen>0,_e=_.transmission>0,Fe=ue&&!!_.anisotropyMap,A=R&&!!_.clearcoatMap,y=R&&!!_.clearcoatNormalMap,k=R&&!!_.clearcoatRoughnessMap,pe=Ie&&!!_.diffuseRoughnessMap,ne=he&&!!_.iridescenceMap,be=he&&!!_.iridescenceThicknessMap,ve=Xe&&!!_.sheenColorMap,ee=Xe&&!!_.sheenRoughnessMap,ae=!!_.specularMap,Ae=!!_.specularColorMap,D=!!_.specularIntensityMap,re=_e&&!!_.transmissionMap,te=_e&&!!_.thicknessMap,Ee=!!_.gradientMap,Se=!!_.alphaMap,Me=_.alphaTest>0,Ke=!!_.alphaHash,rt=!!_.extensions,me=ni;_.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(me=i.toneMapping);let Je=fe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,nt={shaderID:de,shaderType:_.type,shaderName:_.name,vertexShader:We,fragmentShader:j,defines:_.defines,customVertexShaderID:we,customFragmentShaderID:ke,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:vt,batchingColor:vt&&O._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&O.instanceColor!==null,instancingMorph:Ge&&O.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:je,matcap:ht,envMap:at,envMapMode:at&&V.mapping,envMapPMREM:fe,envMapMaxLod:fe?Je.length-1:null,envMapSize:fe?Je[0].width:null,aoMap:xe,lightMap:Te,bumpMap:ze,normalMap:L,displacementMap:se,emissiveMap:X,normalMapObjectSpace:L&&_.normalMapType===gf,normalMapTangentSpace:L&&_.normalMapType===Ol,packedNormalMap:L&&_.normalMapType===Ol&&Fv(_.normalMap.format),metalnessMap:le,roughnessMap:Qe,anisotropy:ue,anisotropyMap:Fe,clearcoat:R,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:Ie,diffuseRoughnessMap:pe,dispersion:ye,retroreflection:Ne,iridescence:he,iridescenceMap:ne,iridescenceThicknessMap:be,sheen:Xe,sheenColorMap:ve,sheenRoughnessMap:ee,specularMap:ae,specularColorMap:Ae,specularIntensityMap:D,transmission:_e,transmissionMap:re,thicknessMap:te,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===ls&&_.alphaToCoverage===!1,alphaMap:Se,alphaTest:Me,alphaHash:Ke,combine:_.combine,mapUv:je&&d(_.map.channel),aoMapUv:xe&&d(_.aoMap.channel),lightMapUv:Te&&d(_.lightMap.channel),bumpMapUv:ze&&d(_.bumpMap.channel),normalMapUv:L&&d(_.normalMap.channel),displacementMapUv:se&&d(_.displacementMap.channel),emissiveMapUv:X&&d(_.emissiveMap.channel),metalnessMapUv:le&&d(_.metalnessMap.channel),roughnessMapUv:Qe&&d(_.roughnessMap.channel),anisotropyMapUv:Fe&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:be&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(_.sheenRoughnessMap.channel),specularMapUv:ae&&d(_.specularMap.channel),specularColorMapUv:Ae&&d(_.specularColorMap.channel),specularIntensityMapUv:D&&d(_.specularIntensityMap.channel),transmissionMapUv:re&&d(_.transmissionMap.channel),thicknessMapUv:te&&d(_.thicknessMap.channel),alphaMapUv:Se&&d(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(L||ue),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(je||Se),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&L===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ce,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Ue,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:je&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:X&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ti,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&_.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function T(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)w.push(I),w.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(x(w,_),f(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function x(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function f(_,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function m(_){let w=u[_.type],I;if(w){let C=ai[w];I=Nf.clone(C.uniforms)}else I=_.uniforms;return I}function g(_,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new Ov(i,w,_,a),c.push(I),h.set(w,I)),I}function b(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function M(){o.dispose()}return{getParameters:v,getProgramCacheKey:T,getUniforms:m,acquireProgram:g,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:M}}function zv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,l){i.get(r)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function kv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ed(){let i=[],e=0,t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,v,T,x,f){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:v,materialVariant:r(u),groupOrder:T,renderOrder:u.renderOrder,z:x,group:f},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=v,m.materialVariant=r(u),m.groupOrder=T,m.renderOrder=u.renderOrder,m.z=x,m.group=f),e++,m}function l(u,d,v,T,x,f,m){m.reversedDepth===!0&&(x=-x);let g=o(u,d,v,T,x,f);v.transmission>0?n.push(g):v.transparent===!0?a.push(g):t.push(g)}function c(u,d,v,T,x,f){let m=o(u,d,v,T,x,f);v.transmission>0?n.unshift(m):v.transparent===!0?a.unshift(m):t.unshift(m)}function h(u,d){t.length>1&&t.sort(u||kv),n.length>1&&n.sort(d||jf),a.length>1&&a.sort(d||jf)}function p(){for(let u=e,d=i.length;u<d;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:l,unshift:c,finish:p,sort:h}}function Gv(){let i=new WeakMap;function e(n,a){let s=i.get(n),r;return s===void 0?(r=new ed,i.set(n,[r])):a>=s.length?(r=new ed,s.push(r)):r=s[a],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ut};break;case"SpotLight":t={position:new U,direction:new U,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Vv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wv=0;function Qv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xv(i){let e=new Hv,t=Vv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let a=new U,s=new Tt,r=new Tt;function o(c){let h=0,p=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let d=0,v=0,T=0,x=0,f=0,m=0,g=0,b=0,S=0,M=0,_=0,w=0,I=0,C=0;c.sort(Qv);for(let B=0,H=c.length;B<H;B++){let N=c[B],G=N.color,W=N.intensity,V=N.distance,de=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Yi?de=N.shadow.map.texture:de=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=G.r*W,p+=G.g*W,u+=G.b*W;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(N.sh.coefficients[Y],W);C++}else if(N.isSunLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,oe=t.get(N);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[v]=oe,n.sunShadowMap[v]=de;let Ue=J.getViewportCount();for(let We=0;We<Ue;We++)n.sunShadowMatrix[T+We]=J.getMatrix(We),n.sunShadowCascade[T+We]=J._cascadeData[We];T+=Ue,v++}n.sun[d]=Y,d++}else if(N.isDirectionalLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,oe=t.get(N);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,n.directionalShadow[x]=oe,n.directionalShadowMap[x]=de,n.directionalShadowMatrix[x]=N.shadow.matrix,S++}n.directional[x]=Y,x++}else if(N.isSpotLight){let Y=e.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(G).multiplyScalar(W),Y.distance=V,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[m]=Y;let J=N.shadow;if(N.map&&(n.spotLightMap[w]=N.map,w++,J.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[m]=J.matrix,N.castShadow){let oe=t.get(N);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,n.spotShadow[m]=oe,n.spotShadowMap[m]=de,_++}m++}else if(N.isRectAreaLight){let Y=e.get(N);Y.color.copy(G).multiplyScalar(W),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=Y,g++}else if(N.isPointLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){let J=N.shadow,oe=t.get(N);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,oe.shadowCameraNear=J.camera.near,oe.shadowCameraFar=J.camera.far,n.pointShadow[f]=oe,n.pointShadowMap[f]=de,n.pointShadowMatrix[f]=N.shadow.matrix,M++}n.point[f]=Y,f++}else if(N.isHemisphereLight){let Y=e.get(N);Y.skyColor.copy(N.color).multiplyScalar(W),Y.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[b]=Y,b++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let O=n.hash;(O.sunLength!==d||O.directionalLength!==x||O.pointLength!==f||O.spotLength!==m||O.rectAreaLength!==g||O.hemiLength!==b||O.numSunShadows!==v||O.numDirectionalShadows!==S||O.numPointShadows!==M||O.numSpotShadows!==_||O.numSpotMaps!==w||O.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=x,n.spot.length=m,n.rectArea.length=g,n.point.length=f,n.hemi.length=b,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,O.sunLength=d,O.directionalLength=x,O.pointLength=f,O.spotLength=m,O.rectAreaLength=g,O.hemiLength=b,O.numSunShadows=v,O.numDirectionalShadows=S,O.numPointShadows=M,O.numSpotShadows=_,O.numSpotMaps=w,O.numLightProbes=C,n.version=Wv++)}function l(c,h){let p=0,u=0,d=0,v=0,T=0,x=0,f=h.matrixWorldInverse;for(let m=0,g=c.length;m<g;m++){let b=c[m];if(b.isSunLight){let S=n.sun[p];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(f),p++}else if(b.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(f),u++}else if(b.isSpotLight){let S=n.spot[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(f),v++}else if(b.isRectAreaLight){let S=n.rectArea[T];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(f),r.identity(),s.copy(b.matrixWorld),s.premultiply(f),r.extractRotation(s),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),T++}else if(b.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(f),d++}else if(b.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(f),x++}}}return{setup:o,setupView:l,state:n}}function td(i){let e=new Xv(i),t=[],n=[],a=[];function s(p){h.camera=p,t.length=0,n.length=0,a.length=0}function r(p){p.isLightProbeGrid?a.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),a.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function qv(i){let e=new WeakMap;function t(a,s=0){let r=e.get(a),o;return r===void 0?(o=new td(i),e.set(a,[o])):s>=r.length?(o=new td(i),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`,$v=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Jv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],nd=new Tt,Er=new U,Th=new U;function Zv(i,e,t){let n=new ki,a=new ge,s=new ge,r=new Pt,o=new Uo,l=new Fo,c={},h=t.maxTextureSize,p={[Ki]:un,[un]:Ki,[ti]:ti},u=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Kv,fragmentShader:Yv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new pn;v.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Rt(v,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pa;let f=this.type;this.render=function(M,_,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===Xu&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pa);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ma),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=f!==this.type;H&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(G=>G.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,G=M.length;N<G;N++){let W=M[N],V=W.shadow;if(V===void 0){it("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);let de=V.getFrameExtents();a.multiply(de),s.copy(V.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/de.x),a.x=s.x*de.x,V.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/de.y),a.y=s.y*de.y,V.mapSize.y=s.y));let Y=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||H===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===os){if(W.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new En(a.x,a.y,{format:Yi,type:Hn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new Si(a.x,a.y,Gn),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=_i,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Jt,V.map.depthTexture.magFilter=Jt}else W.isPointLight?(V.map=new Ar(a.x),V.map.depthTexture=new Js(a.x,kn)):(V.map=new En(a.x,a.y),V.map.depthTexture=new Si(a.x,a.y,kn)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=_i,this.type===pa?(V.map.depthTexture.compareFunction=Y?fh:uh,V.map.depthTexture.minFilter=cn,V.map.depthTexture.magFilter=cn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Jt,V.map.depthTexture.magFilter=Jt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==a.x||V.map.height!==a.y)&&V.map.setSize(a.x,a.y);let J=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,w);let oe=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let Ue=0;Ue<J;Ue++){let We=V.getCamera(Ue);if(W.isPointLight){let j=V.camera,we=V.matrix,ke=W.distance||j.far;ke!==j.far&&(j.far=ke,j.updateProjectionMatrix()),Er.setFromMatrixPosition(W.matrixWorld),j.position.copy(Er),Th.copy(j.position),Th.add($v[Ue]),j.up.copy(Jv[Ue]),j.lookAt(Th),j.updateMatrixWorld(),we.makeTranslation(-Er.x,-Er.y,-Er.z),nd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(nd,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Ue),i.clear();else{Ue===0&&(i.setRenderTarget(V.map),i.clear());let j=V.getViewport(Ue);r.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),B.viewport(r)}n=V.getFrustum(Ue),b(_,w,We,W,oe,this.type)}V.isPointLightShadow!==!0&&this.type===os&&m(V,w),V.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(I,C,O)};function m(M,_){let w=e.update(T);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new En(a.x,a.y,{format:Yi,type:Hn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,w,u,T,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,w,d,T,null)}function g(M,_,w,I){let C=null,O=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)C=O;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=C.uuid,H=_.uuid,N=c[B];N===void 0&&(N={},c[B]=N);let G=N[H];G===void 0&&(G=C.clone(),N[H]=G,_.addEventListener("dispose",S)),C=G}if(C.visible=_.visible,C.wireframe=_.wireframe,I===os?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:p[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=w}return C}function b(M,_,w,I,C,O){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===os)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let N=e.update(M),G=M.material;if(Array.isArray(G)){let W=N.groups;for(let V=0,de=W.length;V<de;V++){let Y=W[V],J=G[Y.materialIndex];if(J&&J.visible){let oe=g(M,J,I,O);M.onBeforeShadow(i,M,_,w,N,oe,Y),i.renderBufferDirect(w,null,N,oe,M,Y),M.onAfterShadow(i,M,_,w,N,oe,Y)}}}else if(G.visible){let W=g(M,G,I,O);M.onBeforeShadow(i,M,_,w,N,W,null),i.renderBufferDirect(w,null,N,W,M,null),M.onAfterShadow(i,M,_,w,N,W,null)}}let H=M.children;for(let N=0,G=H.length;N<G;N++)b(H[N],_,w,I,C,O)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let I=c[w],C=M.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function jv(i,e){function t(){let D=!1,re=new Pt,te=null,Ee=new Pt(0,0,0,0);return{setMask:function(Se){te!==Se&&!D&&(i.colorMask(Se,Se,Se,Se),te=Se)},setLocked:function(Se){D=Se},setClear:function(Se,Me,Ke,rt,me){me===!0&&(Se*=rt,Me*=rt,Ke*=rt),re.set(Se,Me,Ke,rt),Ee.equals(re)===!1&&(i.clearColor(Se,Me,Ke,rt),Ee.copy(re))},reset:function(){D=!1,te=null,Ee.set(-1,0,0,0)}}}function n(){let D=!1,re=!1,te=null,Ee=null,Se=null;return{setReversed:function(Me){if(re!==Me){let Ke=e.get("EXT_clip_control");Me?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),re=Me;let rt=Se;Se=null,this.setClear(rt)}},getReversed:function(){return re},setTest:function(Me){Me?Ce(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(Me){te!==Me&&!D&&(i.depthMask(Me),te=Me)},setFunc:function(Me){if(re&&(Me=Tf[Me]),Ee!==Me){switch(Me){case po:i.depthFunc(i.NEVER);break;case mo:i.depthFunc(i.ALWAYS);break;case go:i.depthFunc(i.LESS);break;case Xa:i.depthFunc(i.LEQUAL);break;case xo:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Me}},setLocked:function(Me){D=Me},setClear:function(Me){Se!==Me&&(Se=Me,re&&(Me=1-Me),i.clearDepth(Me))},reset:function(){D=!1,te=null,Ee=null,Se=null,re=!1}}}function a(){let D=!1,re=null,te=null,Ee=null,Se=null,Me=null,Ke=null,rt=null,me=null;return{setTest:function(Je){D||(Je?Ce(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(Je){re!==Je&&!D&&(i.stencilMask(Je),re=Je)},setFunc:function(Je,nt,Oe){(te!==Je||Ee!==nt||Se!==Oe)&&(i.stencilFunc(Je,nt,Oe),te=Je,Ee=nt,Se=Oe)},setOp:function(Je,nt,Oe){(Me!==Je||Ke!==nt||rt!==Oe)&&(i.stencilOp(Je,nt,Oe),Me=Je,Ke=nt,rt=Oe)},setLocked:function(Je){D=Je},setClear:function(Je){me!==Je&&(i.clearStencil(Je),me=Je)},reset:function(){D=!1,re=null,te=null,Ee=null,Se=null,Me=null,Ke=null,rt=null,me=null}}}let s=new t,r=new n,o=new a,l={},c=new WeakMap,h={},p={},u={},d=new WeakMap,v=[],T=null,x=!1,f=null,m=null,g=null,b=null,S=null,M=null,_=null,w=new ut(0,0,0),I=0,C=!1,O=null,B=null,H=null,N=null,G=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,de=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=de>=1):Y.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=de>=2);let J=null,oe={},Ue=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),j=new Pt().fromArray(Ue),we=new Pt().fromArray(We);function ke(D,re,te,Ee){let Se=new Uint8Array(4),Me=i.createTexture();i.bindTexture(D,Me),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<te;Ke++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(re+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Me}let et={};et[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Ce(i.DEPTH_TEST),r.setFunc(Xa),ze(!1),L(Wc),Ce(i.CULL_FACE),xe(ma);function Ce(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ge(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function vt(D,re){return u[D]!==re?(i.bindFramebuffer(D,re),u[D]=re,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function je(D,re){let te=v,Ee=!1;if(D){te=d.get(re),te===void 0&&(te=[],d.set(re,te));let Se=D.textures;if(te.length!==Se.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Ke=Se.length;Me<Ke;Me++)te[Me]=i.COLOR_ATTACHMENT0+Me;te.length=Se.length,Ee=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(te)}function ht(D){return T!==D?(i.useProgram(D),T=D,!0):!1}let at={[ga]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};at[$u]=i.MIN,at[Ju]=i.MAX;let fe={[Zu]:i.ZERO,[ju]:i.ONE,[ef]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[of]:i.SRC_ALPHA_SATURATE,[sf]:i.DST_COLOR,[nf]:i.DST_ALPHA,[tf]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[rf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[lf]:i.CONSTANT_COLOR,[cf]:i.ONE_MINUS_CONSTANT_COLOR,[hf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(D,re,te,Ee,Se,Me,Ke,rt,me,Je){if(D===ma){x===!0&&(Ge(i.BLEND),x=!1);return}if(x===!1&&(Ce(i.BLEND),x=!0),D!==qu){if(D!==f||Je!==C){if((m!==ga||S!==ga)&&(i.blendEquation(i.FUNC_ADD),m=ga,S=ga),Je)switch(D){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFunc(i.ONE,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",D);break}else switch(D){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qc:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",D);break}g=null,b=null,M=null,_=null,w.set(0,0,0),I=0,f=D,C=Je}return}Se=Se||re,Me=Me||te,Ke=Ke||Ee,(re!==m||Se!==S)&&(i.blendEquationSeparate(at[re],at[Se]),m=re,S=Se),(te!==g||Ee!==b||Me!==M||Ke!==_)&&(i.blendFuncSeparate(fe[te],fe[Ee],fe[Me],fe[Ke]),g=te,b=Ee,M=Me,_=Ke),(rt.equals(w)===!1||me!==I)&&(i.blendColor(rt.r,rt.g,rt.b,me),w.copy(rt),I=me),f=D,C=!1}function Te(D,re){D.side===ti?Ge(i.CULL_FACE):Ce(i.CULL_FACE);let te=D.side===un;re&&(te=!te),ze(te),D.blending===ls&&D.transparent===!1?xe(ma):xe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);let Ee=D.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),X(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(D){O!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),O=D)}function L(D){D!==Wu?(Ce(i.CULL_FACE),D!==B&&(D===Wc?i.cullFace(i.BACK):D===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),B=D}function se(D){D!==H&&(V&&i.lineWidth(D),H=D)}function X(D,re,te){D?(Ce(i.POLYGON_OFFSET_FILL),(N!==re||G!==te)&&(N=re,G=te,r.getReversed()&&(re=-re,te=-te),i.polygonOffset(re,te))):Ge(i.POLYGON_OFFSET_FILL)}function le(D){D?Ce(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function Qe(D){D===void 0&&(D=i.TEXTURE0+W-1),J!==D&&(i.activeTexture(D),J=D)}function ue(D,re,te){te===void 0&&(J===null?te=i.TEXTURE0+W-1:te=J);let Ee=oe[te];Ee===void 0&&(Ee={type:void 0,texture:void 0},oe[te]=Ee),(Ee.type!==D||Ee.texture!==re)&&(J!==te&&(i.activeTexture(te),J=te),i.bindTexture(D,re||et[D]),Ee.type=D,Ee.texture=re)}function R(){let D=oe[J];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ie(){try{i.compressedTexImage2D(...arguments)}catch(D){st("WebGLState:",D)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(D){st("WebGLState:",D)}}function Ne(){try{i.texSubImage2D(...arguments)}catch(D){st("WebGLState:",D)}}function he(){try{i.texSubImage3D(...arguments)}catch(D){st("WebGLState:",D)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){st("WebGLState:",D)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(D){st("WebGLState:",D)}}function Fe(){try{i.texStorage2D(...arguments)}catch(D){st("WebGLState:",D)}}function A(){try{i.texStorage3D(...arguments)}catch(D){st("WebGLState:",D)}}function y(){try{i.texImage2D(...arguments)}catch(D){st("WebGLState:",D)}}function k(){try{i.texImage3D(...arguments)}catch(D){st("WebGLState:",D)}}function pe(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function ne(D,re){p[D]!==re&&(i.pixelStorei(D,re),p[D]=re)}function be(D){j.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function ve(D){we.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),we.copy(D))}function ee(D,re){let te=c.get(re);te===void 0&&(te=new WeakMap,c.set(re,te));let Ee=te.get(D);Ee===void 0&&(Ee=i.getUniformBlockIndex(re,D.name),i.uniformBlockBinding(re,Ee,Ee),te.set(D,Ee))}function ae(D,re,te){let Se=c.get(re).get(D);l[Se]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,te),l[Se]=te)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},J=null,oe={},u={},l={},d=new WeakMap,v=[],T=null,x=!1,f=null,m=null,g=null,b=null,S=null,M=null,_=null,w=new ut(0,0,0),I=0,C=!1,O=null,B=null,H=null,N=null,G=null,j.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Ce,disable:Ge,bindFramebuffer:vt,drawBuffers:je,useProgram:ht,setBlending:xe,setMaterial:Te,setFlipSided:ze,setCullFace:L,setLineWidth:se,setPolygonOffset:X,setScissorTest:le,activeTexture:Qe,bindTexture:ue,unbindTexture:R,compressedTexImage2D:Ie,compressedTexImage3D:ye,texImage2D:y,texImage3D:k,pixelStorei:ne,getParameter:pe,updateUBOMapping:ee,uniformBlockBinding:ae,texStorage2D:Fe,texStorage3D:A,texSubImage2D:Ne,texSubImage3D:he,compressedTexSubImage2D:Xe,compressedTexSubImage3D:_e,scissor:be,viewport:ve,reset:Ae}}function e_(i,e,t,n,a,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,p=new Set,u,d=new WeakMap,v=new Set,T=new FinalizationRegistry(A=>v.delete(A)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,y){return x?new OffscreenCanvas(A,y):Hs("canvas")}function m(A,y,k){let pe=1,ne=Fe(A);if((ne.width>k||ne.height>k)&&(pe=k/Math.max(ne.width,ne.height)),pe<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let be=Math.floor(pe*ne.width),ve=Math.floor(pe*ne.height);u===void 0&&(u=f(be,ve));let ee=y?f(be,ve):u;return ee.width=be,ee.height=ve,ee.getContext("2d").drawImage(A,0,0,be,ve),it("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+be+"x"+ve+")."),ee}else return"data"in A&&it("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function g(A){return A.generateMipmaps}function b(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,y,k,pe,ne,be=!1){if(A!==null){if(i[A]!==void 0)return i[A];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ve;pe&&(ve=e.get("EXT_texture_norm16"),ve||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=y;if(y===i.RED&&(k===i.FLOAT&&(ee=i.R32F),k===i.HALF_FLOAT&&(ee=i.R16F),k===i.UNSIGNED_BYTE&&(ee=i.R8),k===i.UNSIGNED_SHORT&&ve&&(ee=ve.R16_EXT),k===i.SHORT&&ve&&(ee=ve.R16_SNORM_EXT)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(ee=i.R8UI),k===i.UNSIGNED_SHORT&&(ee=i.R16UI),k===i.UNSIGNED_INT&&(ee=i.R32UI),k===i.BYTE&&(ee=i.R8I),k===i.SHORT&&(ee=i.R16I),k===i.INT&&(ee=i.R32I)),y===i.RG&&(k===i.FLOAT&&(ee=i.RG32F),k===i.HALF_FLOAT&&(ee=i.RG16F),k===i.UNSIGNED_BYTE&&(ee=i.RG8),k===i.UNSIGNED_SHORT&&ve&&(ee=ve.RG16_EXT),k===i.SHORT&&ve&&(ee=ve.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(ee=i.RG8UI),k===i.UNSIGNED_SHORT&&(ee=i.RG16UI),k===i.UNSIGNED_INT&&(ee=i.RG32UI),k===i.BYTE&&(ee=i.RG8I),k===i.SHORT&&(ee=i.RG16I),k===i.INT&&(ee=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),k===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),k===i.UNSIGNED_INT&&(ee=i.RGB32UI),k===i.BYTE&&(ee=i.RGB8I),k===i.SHORT&&(ee=i.RGB16I),k===i.INT&&(ee=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),k===i.UNSIGNED_INT&&(ee=i.RGBA32UI),k===i.BYTE&&(ee=i.RGBA8I),k===i.SHORT&&(ee=i.RGBA16I),k===i.INT&&(ee=i.RGBA32I)),y===i.RGB&&(k===i.UNSIGNED_SHORT&&ve&&(ee=ve.RGB16_EXT),k===i.SHORT&&ve&&(ee=ve.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),y===i.RGBA){let ae=be?Gs:_t.getTransfer(ne);k===i.FLOAT&&(ee=i.RGBA32F),k===i.HALF_FLOAT&&(ee=i.RGBA16F),k===i.UNSIGNED_BYTE&&(ee=ae===Mt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ve&&(ee=ve.RGBA16_EXT),k===i.SHORT&&ve&&(ee=ve.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(A,y){let k;return A?y===null||y===kn||y===va?k=i.DEPTH24_STENCIL8:y===Gn?k=i.DEPTH32F_STENCIL8:y===hs&&(k=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===kn||y===va?k=i.DEPTH_COMPONENT24:y===Gn?k=i.DEPTH_COMPONENT32F:y===hs&&(k=i.DEPTH_COMPONENT16),k}function w(A,y){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Jt&&A.minFilter!==cn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function I(A){let y=new WeakRef(A);n.get(A).__ref=y,v.add(y),T.register(A,y,y)}function C(A){let y=n.get(A).__ref;y!==void 0&&(v.delete(y),T.unregister(y))}function O(A){H(A.target)}function B(A){N(A.target)}function H(A){A.removeEventListener("dispose",O),C(A),W(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&p.delete(A)}function N(A){A.removeEventListener("dispose",B),C(A),de(A)}function G(){for(let A of v){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?N(y):H(y))}v.clear(),p.clear()}function W(A){let y=n.get(A);if(y.__webglInit===void 0)return;let k=A.source,pe=d.get(k);if(pe){let ne=pe[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&V(A),Object.keys(pe).length===0&&d.delete(k)}n.remove(A)}function V(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let k=A.source,pe=d.get(k);delete pe[y.__cacheKey],r.memory.textures--}function de(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&H(k),A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(y.__webglFramebuffer[ne]))for(let be=0;be<y.__webglFramebuffer[ne].length;be++)i.deleteFramebuffer(y.__webglFramebuffer[ne][be]);else i.deleteFramebuffer(y.__webglFramebuffer[ne]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ne])}else{if(Array.isArray(y.__webglFramebuffer))for(let ne=0;ne<y.__webglFramebuffer.length;ne++)i.deleteFramebuffer(y.__webglFramebuffer[ne]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ne=0;ne<y.__webglColorRenderbuffer.length;ne++)y.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ne]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let pe=A.textures;for(let ne=0,be=pe.length;ne<be;ne++){let ve=n.get(pe[ne]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),r.memory.textures--),n.remove(pe[ne])}n.remove(A)}let Y=0;function J(){Y=0}function oe(){return Y}function Ue(A){Y=A}function We(){let A=Y;return A>=a.maxTextures&&it("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+a.maxTextures),Y+=1,A}function j(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function we(A,y){let k=n.get(A);if(A.isVideoTexture&&Xe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let pe=A.image;if(pe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(k,A,y);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function ke(A,y){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Te(k,A,y);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function et(A,y){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Te(k,A,y);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function Ce(A,y){let k=n.get(A);if(A.version>0&&k.__version!==A.version){ze(k,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}let Ge={[yo]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},vt={[Jt]:i.NEAREST,[pf]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Zo]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},je={[vf]:i.NEVER,[dh]:i.ALWAYS,[_f]:i.LESS,[uh]:i.LEQUAL,[bf]:i.EQUAL,[fh]:i.GEQUAL,[yf]:i.GREATER,[Sf]:i.NOTEQUAL};function ht(A,y){if(y.type===Gn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===cn||y.magFilter===Zo||y.magFilter===vr||y.magFilter===wi||y.minFilter===cn||y.minFilter===Zo||y.minFilter===vr||y.minFilter===wi)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ge[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ge[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ge[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,vt[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,vt[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,je[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Jt||y.minFilter!==vr&&y.minFilter!==wi||y.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function at(A,y){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",O),I(y));let pe=y.source,ne=d.get(pe);ne===void 0&&(ne={},d.set(pe,ne));let be=j(y);if(be!==A.__cacheKey){ne[be]===void 0&&(ne[be]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,k=!0),ne[be].usedTimes++;let ve=ne[A.__cacheKey];ve!==void 0&&(ne[A.__cacheKey].usedTimes--,ve.usedTimes===0&&V(y)),A.__cacheKey=be,A.__webglTexture=ne[be].texture}return k}function fe(A,y,k){return Math.floor(Math.floor(A/k)/y)}function xe(A,y,k,pe){let be=A.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,pe,y.data);else{be.sort((D,re)=>D.start-re.start);let ve=0;for(let D=1;D<be.length;D++){let re=be[ve],te=be[D],Ee=re.start+re.count,Se=fe(te.start,y.width,4),Me=fe(re.start,y.width,4);te.start<=Ee+1&&Se===Me&&fe(te.start+te.count-1,y.width,4)===Se?re.count=Math.max(re.count,te.start+te.count-re.start):(++ve,be[ve]=te)}be.length=ve+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let D=0,re=be.length;D<re;D++){let te=be[D],Ee=Math.floor(te.start/4),Se=Math.ceil(te.count/4),Me=Ee%y.width,Ke=Math.floor(Ee/y.width),rt=Se,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ke),t.texSubImage2D(i.TEXTURE_2D,0,Me,Ke,rt,me,k,pe,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Te(A,y,k){let pe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(pe=i.TEXTURE_3D);let ne=at(A,y),be=y.source;t.bindTexture(pe,A.__webglTexture,i.TEXTURE0+k);let ve=n.get(be);if(be.version!==ve.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let me=_t.getPrimaries(_t.workingColorSpace),Je=y.colorSpace===Ti?null:_t.getPrimaries(y.colorSpace),nt=y.colorSpace===Ti||me===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ae=m(y.image,!1,a.maxTextureSize);ae=_e(y,ae);let Ae=s.convert(y.format,y.colorSpace),D=s.convert(y.type),re=M(y.internalFormat,Ae,D,y.normalized,y.colorSpace,y.isVideoTexture);ht(pe,y);let te,Ee=y.mipmaps,Se=y.isVideoTexture!==!0,Me=ve.__version===void 0||ne===!0,Ke=be.dataReady,rt=w(y,ae);if(y.isDepthTexture)re=_(y.format===Ei,y.type),Me&&(Se?t.texStorage2D(i.TEXTURE_2D,1,re,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,re,ae.width,ae.height,0,Ae,D,null));else if(y.isDataTexture)if(Ee.length>0){Se&&Me&&t.texStorage2D(i.TEXTURE_2D,rt,re,Ee[0].width,Ee[0].height);for(let me=0,Je=Ee.length;me<Je;me++)te=Ee[me],Se?Ke&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,te.width,te.height,Ae,D,te.data):t.texImage2D(i.TEXTURE_2D,me,re,te.width,te.height,0,Ae,D,te.data);y.generateMipmaps=!1}else Se?(Me&&t.texStorage2D(i.TEXTURE_2D,rt,re,ae.width,ae.height),Ke&&xe(y,ae,Ae,D)):t.texImage2D(i.TEXTURE_2D,0,re,ae.width,ae.height,0,Ae,D,ae.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Se&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,re,Ee[0].width,Ee[0].height,ae.depth);for(let me=0,Je=Ee.length;me<Je;me++)if(te=Ee[me],y.format!==Vn)if(Ae!==null)if(Se){if(Ke)if(y.layerUpdates.size>0){let nt=wh(te.width,te.height,y.format,y.type);for(let Oe of y.layerUpdates){let ft=te.data.subarray(Oe*nt/te.data.BYTES_PER_ELEMENT,(Oe+1)*nt/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Oe,te.width,te.height,1,Ae,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,te.width,te.height,ae.depth,Ae,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,re,te.width,te.height,ae.depth,0,te.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,te.width,te.height,ae.depth,Ae,D,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,re,te.width,te.height,ae.depth,0,Ae,D,te.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Se&&Me&&t.texStorage2D(i.TEXTURE_2D,rt,re,Ee[0].width,Ee[0].height);for(let me=0,Je=Ee.length;me<Je;me++)te=Ee[me],y.format!==Vn?Ae!==null?Se?Ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,te.width,te.height,Ae,te.data):t.compressedTexImage2D(i.TEXTURE_2D,me,re,te.width,te.height,0,te.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ke&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,te.width,te.height,Ae,D,te.data):t.texImage2D(i.TEXTURE_2D,me,re,te.width,te.height,0,Ae,D,te.data)}else if(y.isDataArrayTexture)if(Se){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,re,ae.width,ae.height,ae.depth),Ke)if(y.layerUpdates.size>0){let me=wh(ae.width,ae.height,y.format,y.type);for(let Je of y.layerUpdates){let nt=ae.data.subarray(Je*me/ae.data.BYTES_PER_ELEMENT,(Je+1)*me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,ae.width,ae.height,1,Ae,D,nt)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ae,D,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,ae.width,ae.height,ae.depth,0,Ae,D,ae.data);else if(y.isData3DTexture)Se?(Me&&t.texStorage3D(i.TEXTURE_3D,rt,re,ae.width,ae.height,ae.depth),Ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ae,D,ae.data)):t.texImage3D(i.TEXTURE_3D,0,re,ae.width,ae.height,ae.depth,0,Ae,D,ae.data);else if(y.isFramebufferTexture){if(Me)if(Se)t.texStorage2D(i.TEXTURE_2D,rt,re,ae.width,ae.height);else{let me=ae.width,Je=ae.height;for(let nt=0;nt<rt;nt++)t.texImage2D(i.TEXTURE_2D,nt,re,me,Je,0,Ae,D,null),me>>=1,Je>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let me=i.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),ae.parentNode!==me){me.appendChild(ae),p.add(y),me.onpaint=Je=>{let nt=Je.changedElements;for(let Oe of p)nt.includes(Oe.image)&&(Oe.needsUpdate=!0)},me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let nt=i.RGBA,Oe=i.RGBA,ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,nt,Oe,ft,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Se&&Me){let me=Fe(Ee[0]);t.texStorage2D(i.TEXTURE_2D,rt,re,me.width,me.height)}for(let me=0,Je=Ee.length;me<Je;me++)te=Ee[me],Se?Ke&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ae,D,te):t.texImage2D(i.TEXTURE_2D,me,re,Ae,D,te);y.generateMipmaps=!1}else if(Se){if(Me){let me=Fe(ae);t.texStorage2D(i.TEXTURE_2D,rt,re,me.width,me.height)}Ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,D,ae)}else t.texImage2D(i.TEXTURE_2D,0,re,Ae,D,ae);g(y)&&y.mipmapsAutoUpdate===!0&&b(pe),ve.__version=be.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ze(A,y,k){if(y.image.length!==6)return;let pe=at(A,y),ne=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let be=n.get(ne);if(ne.version!==be.__version||pe===!0){t.activeTexture(i.TEXTURE0+k);let ve=_t.getPrimaries(_t.workingColorSpace),ee=y.colorSpace===Ti?null:_t.getPrimaries(y.colorSpace),ae=y.colorSpace===Ti||ve===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Ae=y.isCompressedTexture||y.image[0].isCompressedTexture,D=y.image[0]&&y.image[0].isDataTexture,re=[];for(let Oe=0;Oe<6;Oe++)!Ae&&!D?re[Oe]=m(y.image[Oe],!0,a.maxCubemapSize):re[Oe]=D?y.image[Oe].image:y.image[Oe],re[Oe]=_e(y,re[Oe]);let te=re[0],Ee=s.convert(y.format,y.colorSpace),Se=s.convert(y.type),Me=M(y.internalFormat,Ee,Se,y.normalized,y.colorSpace),Ke=y.isVideoTexture!==!0,rt=be.__version===void 0||pe===!0,me=ne.dataReady,Je=w(y,te);ht(i.TEXTURE_CUBE_MAP,y);let nt;if(y.isDepthTexture){if(Me=_(y.format===Ei,y.type),rt)if(Ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,te.width,te.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Me,te.width,te.height,0,Ee,Se,null)}else if(Ae){Ke&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Me,te.width,te.height);for(let Oe=0;Oe<6;Oe++){nt=re[Oe].mipmaps;for(let ft=0;ft<nt.length;ft++){let Ot=nt[ft];y.format!==Vn?Ee!==null?Ke?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft,0,0,Ot.width,Ot.height,Ee,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft,Me,Ot.width,Ot.height,0,Ot.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft,0,0,Ot.width,Ot.height,Ee,Se,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft,Me,Ot.width,Ot.height,0,Ee,Se,Ot.data)}}}else{if(nt=y.mipmaps,Ke&&rt){nt.length>0&&Je++;let Oe=Fe(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Me,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(D){Ke?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,re[Oe].width,re[Oe].height,Ee,Se,re[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Me,re[Oe].width,re[Oe].height,0,Ee,Se,re[Oe].data);for(let ft=0;ft<nt.length;ft++){let _n=nt[ft].image[Oe].image;Ke?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft+1,0,0,_n.width,_n.height,Ee,Se,_n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft+1,Me,_n.width,_n.height,0,Ee,Se,_n.data)}}else{Ke?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Ee,Se,re[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Me,Ee,Se,re[Oe]);for(let ft=0;ft<nt.length;ft++){let Ot=nt[ft];Ke?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft+1,0,0,Ee,Se,Ot.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ft+1,Me,Ee,Se,Ot.image[Oe])}}}g(y)&&y.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),be.__version=ne.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function L(A,y,k,pe,ne,be){let ve=s.convert(k.format,k.colorSpace),ee=s.convert(k.type),ae=M(k.internalFormat,ve,ee,k.normalized,k.colorSpace),Ae=n.get(y),D=n.get(k);if(D.__renderTarget=y,!Ae.__hasExternalTextures){let re=Math.max(1,y.width>>be),te=Math.max(1,y.height>>be);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,be,ae,re,te,y.depth,0,ve,ee,null):t.texImage2D(ne,be,ae,re,te,0,ve,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),he(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ne,D.__webglTexture,0,Ne(y)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ne,D.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(A,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let pe=y.depthTexture,ne=pe&&pe.isDepthTexture?pe.type:null,be=_(y.stencilBuffer,ne),ve=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(y),be,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(y),be,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,be,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,A)}else{let pe=y.textures;for(let ne=0;ne<pe.length;ne++){let be=pe[ne],ve=s.convert(be.format,be.colorSpace),ee=s.convert(be.type),ae=M(be.internalFormat,ve,ee,be.normalized,be.colorSpace);he(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(y),ae,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(y),ae,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ae,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function X(A,y,k){let pe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(y.depthTexture);ne.__renderTarget=y;let be=pe?y.depthTexture.image[0]:y.depthTexture.image;(!ne.__webglTexture||be.width!==y.width||be.height!==y.height)&&(be.width=y.width,be.height=y.height,y.depthTexture.needsUpdate=!0),pe?Ce(y.depthTexture,0):we(y.depthTexture,0);let ve=ne.__webglTexture,ee=Ne(y),ae=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,Ae=y.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===_i)he(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ae,ve,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ae,ve,0);else if(y.depthTexture.format===Ei)he(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ae,ve,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ae,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(A){let y=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let pe=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),pe){let ne=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,pe.removeEventListener("dispose",ne)};pe.addEventListener("dispose",ne),y.__depthDisposeCallback=ne}y.__boundDepthTexture=pe}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let pe=0;pe<6;pe++)X(y.__webglFramebuffer[pe],A,pe);else A.texture.mipmaps.length>0?X(y.__webglFramebuffer[0],A,0):X(y.__webglFramebuffer,A,0);else if(k){y.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[pe]),y.__webglDepthbuffer[pe]===void 0)y.__webglDepthbuffer[pe]=i.createRenderbuffer(),se(y.__webglDepthbuffer[pe],A,!1);else{let ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=y.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,be)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),se(y.__webglDepthbuffer,A,!1);else{let ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(A,y,k){let pe=n.get(A);y!==void 0&&L(pe.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&le(A)}function ue(A){let y=A.texture,k=n.get(A),pe=n.get(y);A.addEventListener("dispose",B),I(A);let ne=A.textures,be=A.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=y.version,r.memory.textures++),be){k.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(y.mipmaps.length>0){k.__webglFramebuffer[ee]=[];for(let ae=0;ae<y.mipmaps.length;ae++)k.__webglFramebuffer[ee][ae]=i.createFramebuffer()}else k.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let ee=0;ee<y.mipmaps.length;ee++)k.__webglFramebuffer[ee]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ee=0,ae=ne.length;ee<ae;ee++){let Ae=n.get(ne[ee]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),r.memory.textures++)}if(A.samples>0&&he(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let ae=ne[ee];k.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ee]);let Ae=s.convert(ae.format,ae.colorSpace),D=s.convert(ae.type),re=M(ae.internalFormat,Ae,D,ae.normalized,ae.colorSpace,A.isXRRenderTarget===!0),te=Ne(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,re,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,k.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),se(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),ht(i.TEXTURE_CUBE_MAP,y);for(let ee=0;ee<6;ee++)if(y.mipmaps.length>0)for(let ae=0;ae<y.mipmaps.length;ae++)L(k.__webglFramebuffer[ee][ae],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ae);else L(k.__webglFramebuffer[ee],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);g(y)?b(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ee=0,ae=ne.length;ee<ae;ee++){let Ae=ne[ee],D=n.get(Ae),re=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,D.__webglTexture),ht(re,Ae),L(k.__webglFramebuffer,A,Ae,i.COLOR_ATTACHMENT0+ee,re,0),g(Ae)&&b(re)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ee=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,pe.__webglTexture),ht(ee,y),y.mipmaps.length>0)for(let ae=0;ae<y.mipmaps.length;ae++)L(k.__webglFramebuffer[ae],A,y,i.COLOR_ATTACHMENT0,ee,ae);else L(k.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,ee,0);g(y)?b(ee):y.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&le(A)}function R(A){let y=A.textures;for(let k=0,pe=y.length;k<pe;k++){let ne=y[k];if(g(ne)&&ne.mipmapsAutoUpdate===!0){let be=S(A),ve=n.get(ne).__webglTexture;t.bindTexture(be,ve),b(be),t.unbindTexture()}}}let Ie=[];function ye(A){if(A.samples>0){if(he(A)===!1){let y=A.textures,k=A.width,pe=A.height,ne=i.COLOR_BUFFER_BIT,be=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(A),ee=y.length>1;if(ee)for(let Ae=0;Ae<y.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ae=0;Ae<y.length;Ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ae]);let D=n.get(y[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,k,pe,0,0,k,pe,ne,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+Ae),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ie.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let Ae=0;Ae<y.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ae]);let D=n.get(y[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ne(A){return Math.min(a.maxSamples,A.samples)}function he(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Xe(A){let y=r.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function _e(A,y){let k=A.colorSpace,pe=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==ks&&k!==Ti&&(_t.getTransfer(k)===Mt?(pe!==Vn||ne!==mn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",k)),y}function Fe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=J,this.getTextureUnits=oe,this.setTextureUnits=Ue,this.setTexture2D=we,this.setTexture2DArray=ke,this.setTexture3D=et,this.setTextureCube=Ce,this.rebindTextures=Qe,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=L,this.useMultisampledRTT=he,this.dispose=G}function t_(i,e){function t(n,a=Ti){let s,r=_t.getTransfer(a);if(n===mn)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===sh)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Vn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===il)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===_r||n===br||n===yr||n===Sr)if(r===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===ll)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===fl||n===dl||n===Mr||n===pl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===cl||n===hl)return r===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ul)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return s.COMPRESSED_R11_EAC;if(n===dl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Mr)return s.COMPRESSED_RG11_EAC;if(n===pl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===xl||n===vl||n===_l||n===bl||n===yl||n===Sl||n===Ml||n===wl||n===El||n===Tl||n===Al||n===Rl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ml)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Ll||n===Pl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Cl)return r===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Nl||n===wr||n===Dl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Il)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===va?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ei({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends zn{constructor(e,t){super();let n=this,a=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,d=null,v=null,T=typeof XRWebGLBinding<"u",x=new Nh,f={},m=t.getContextAttributes(),g=null,b=null,S=[],M=[],_=new ge,w=null,I=null,C=new nn;C.viewport=new Pt;let O=new nn;O.viewport=new Pt;let B=[C,O],H=new Yo,N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let we=S[j];return we===void 0&&(we=new Za,S[j]=we),we.getTargetRaySpace()},this.getControllerGrip=function(j){let we=S[j];return we===void 0&&(we=new Za,S[j]=we),we.getGripSpace()},this.getHand=function(j){let we=S[j];return we===void 0&&(we=new Za,S[j]=we),we.getHandSpace()};function W(j){let we=M.indexOf(j.inputSource);if(we===-1)return;let ke=S[we];ke!==void 0&&(ke.update(j.inputSource,j.frame,c||r),ke.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){a.removeEventListener("select",W),a.removeEventListener("selectstart",W),a.removeEventListener("selectend",W),a.removeEventListener("squeeze",W),a.removeEventListener("squeezestart",W),a.removeEventListener("squeezeend",W),a.removeEventListener("end",V),a.removeEventListener("inputsourceschange",de);for(let j=0;j<S.length;j++){let we=M[j];we!==null&&(M[j]=null,S[j].disconnect(we))}N=null,G=null,x.reset();for(let j in f)delete f[j];if(e.setRenderTarget(g),d=null,u=null,p=null,a=null,b=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(a,t)),p},this.getFrame=function(){return v},this.getSession=function(){return a},this.setSession=async function(j){if(a=j,a!==null){if(g=e.getRenderTarget(),a.addEventListener("select",W),a.addEventListener("selectstart",W),a.addEventListener("selectend",W),a.addEventListener("squeeze",W),a.addEventListener("squeezestart",W),a.addEventListener("squeezeend",W),a.addEventListener("end",V),a.addEventListener("inputsourceschange",de),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,et=null,Ce=null;m.depth&&(Ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=m.stencil?Ei:_i,et=m.stencil?va:kn);let Ge={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};p=this.getBinding(),u=p.createProjectionLayer(Ge),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new En(u.textureWidth,u.textureHeight,{format:Vn,type:mn,depthTexture:new Si(u.textureWidth,u.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ke={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(a,t,ke),a.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new En(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),We.setContext(a),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function de(j){for(let we=0;we<j.removed.length;we++){let ke=j.removed[we],et=M.indexOf(ke);et>=0&&(M[et]=null,S[et].disconnect(ke))}for(let we=0;we<j.added.length;we++){let ke=j.added[we],et=M.indexOf(ke);if(et===-1){for(let Ge=0;Ge<S.length;Ge++)if(Ge>=M.length){M.push(ke),et=Ge;break}else if(M[Ge]===null){M[Ge]=ke,et=Ge;break}if(et===-1)break}let Ce=S[et];Ce&&Ce.connect(ke)}}function Y(j,we){we===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(we.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(a===null)return;let we=j.near,ke=j.far;x.texture!==null&&(x.depthNear>0&&(we=x.depthNear),x.depthFar>0&&(ke=x.depthFar)),H.near=O.near=C.near=we,H.far=O.far=C.far=ke,(N!==H.near||G!==H.far)&&(a.updateRenderState({depthNear:H.near,depthFar:H.far}),N=H.near,G=H.far),H.layers.mask=j.layers.mask|6,C.layers.mask=H.layers.mask&-5,O.layers.mask=H.layers.mask&-3;let et=j.parent,Ce=H.cameras;Y(H,et);for(let Ge=0;Ge<Ce.length;Ge++)Y(Ce[Ge],et);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),J(j,H,et)};function J(j,we,ke){ke===null?j.matrix.copy(we.matrixWorld):(j.matrix.copy(ke.matrixWorld),j.matrix.invert(),j.matrix.multiply(we.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(we.projectionMatrix),j.projectionMatrixInverse.copy(we.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ya*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(j){return f[j]};let oe=null;function Ue(j,we){if(h=we.getViewerPose(c||r),v=we,h!==null){let ke=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let et=!1;ke.length!==H.cameras.length&&(H.cameras.length=0,et=!0);for(let je=0;je<ke.length;je++){let ht=ke[je],at=null;if(d!==null)at=d.getViewport(ht);else{let xe=p.getViewSubImage(u,ht);at=xe.viewport,je===0&&(e.setRenderTargetTextures(b,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(b))}let fe=B[je];fe===void 0&&(fe=new nn,fe.layers.enable(je),fe.viewport=new Pt,B[je]=fe),fe.matrix.fromArray(ht.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ht.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(at.x,at.y,at.width,at.height),je===0&&(H.matrix.copy(fe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),et===!0&&H.cameras.push(fe)}let Ce=a.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&T){p=n.getBinding();let je=p.getDepthInformation(ke[0]);je&&je.isValid&&je.texture&&x.init(je,a.renderState)}if(Ce&&Ce.includes("camera-access")&&T){e.state.unbindTexture(),p=n.getBinding();for(let je=0;je<ke.length;je++){let ht=ke[je].camera;if(ht){let at=f[ht];at||(at=new Zs,f[ht]=at);let fe=p.getCameraImage(ht);at.sourceTexture=fe}}}}for(let ke=0;ke<S.length;ke++){let et=M[ke],Ce=S[ke];et!==null&&Ce!==void 0&&Ce.update(et,we,c||r)}oe&&oe(j,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),v=null}let We=new id;We.setAnimationLoop(Ue),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}},a_=new Tt,dd=new ct;dd.set(-1,0,0,0,1,0,0,0,1);function s_(i,e){function t(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,yh(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function a(x,f,m,g,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(x,f):f.isMeshLambertMaterial?(s(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(x,f),p(x,f)):f.isMeshPhongMaterial?(s(x,f),h(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(x,f),u(x,f),f.isMeshPhysicalMaterial&&d(x,f,b)):f.isMeshMatcapMaterial?(s(x,f),v(x,f)):f.isMeshDepthMaterial?s(x,f):f.isMeshDistanceMaterial?(s(x,f),T(x,f)):f.isMeshNormalMaterial?s(x,f):f.isLineBasicMaterial?(r(x,f),f.isLineDashedMaterial&&o(x,f)):f.isPointsMaterial?l(x,f,m,g):f.isSpriteMaterial?c(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,t(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===un&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,t(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===un&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,t(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,t(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let m=e.get(f),g=m.envMap,b=m.envMapRotation;g&&(x.envMap.value=g,x.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(b)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(dd),x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,x.aoMapTransform))}function r(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform))}function o(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function l(x,f,m,g){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*m,x.scale.value=g*.5,f.map&&(x.map.value=f.map,t(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function c(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function p(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function u(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function d(x,f,m){x.ior.value=f.ior,f.diffuseRoughness>0&&(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===un&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.retroreflectivity>0&&(x.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=m.texture,x.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,f){f.matcap&&(x.matcap.value=f.matcap)}function T(x,f){let m=e.get(f).light;x.referencePosition.value.setFromMatrixPosition(m.matrixWorld),x.nearDistance.value=m.shadow.camera.near,x.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function r_(i,e,t,n){let a={},s={};function r(m,g){let b=g.program;n.uniformBlockBinding(m,b,a[m.id])}function o(m,g){let b=a[m.id];b===void 0&&(v(m),b=l(m),a[m.id]=b,m.addEventListener("dispose",x));let S=g.program;n.updateUBOMapping(m,S);let M=e.render.frame;s[m.id]!==M&&(c(m),s[m.id]=M)}function l(m){let g=i.createBuffer(),b=m.__size,S=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),g}function c(m){let g=a[m.id],b=m.uniforms,S=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let M=0,_=b.length;M<_;M++){let w=b[M];if(Array.isArray(w))for(let I=0,C=w.length;I<C;I++)h(w[I],M,I,S);else h(w,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(m,g,b,S){if(u(m,g,b,S)===!0){let M=m.__offset,_=m.value;if(Array.isArray(_)){let w=0;for(let I=0;I<_.length;I++){let C=_[I],O=T(C,!0);p(C,m.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,m.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,m.__data)}}function p(m,g,b){typeof m=="number"||typeof m=="boolean"?g[b]=m:m.isMatrix3?(g[b]=m.elements[0],g[b+1]=m.elements[1],g[b+2]=m.elements[2],g[b+3]=0,g[b+4]=m.elements[3],g[b+5]=m.elements[4],g[b+6]=m.elements[5],g[b+7]=0,g[b+8]=m.elements[6],g[b+9]=m.elements[7],g[b+10]=m.elements[8],g[b+11]=0):ArrayBuffer.isView(m)?g.set(m.subarray(0,g.length-b),b):m.toArray(g,b)}function u(m,g,b,S){let M=m.value,_=g+"_"+b;if(Array.isArray(M)){S[_]===void 0&&(S[_]=[]);let w=S[_],I=!1;for(let C=0;C<M.length;C++)d(M[C],w,C)===!0&&(I=!0);return I}return d(M,S,_)}function d(m,g,b){if(g[b]===void 0)return typeof m=="number"||typeof m=="boolean"?g[b]=m:ArrayBuffer.isView(m)?g[b]=m.slice():g[b]=m.clone(),!0;{let S=g[b];if(typeof m=="number"||typeof m=="boolean"){if(S!==m)return g[b]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(S.equals(m)===!1)return S.copy(m),!0}}return!1}function v(m){let g=m.uniforms,b=0,S=16;for(let _=0,w=g.length;_<w;_++){let I=Array.isArray(g[_])?g[_]:[g[_]];for(let C=0,O=I.length;C<O;C++){let B=I[C],H=Array.isArray(B.value)?B.value:[B.value],N=Array.isArray(g[_])||Array.isArray(B.value),G=b;for(let V=0,de=H.length;V<de;V++){let Y=H[V],J=T(Y,N),oe=b%S,Ue=oe%J.boundary,We=oe+Ue;b+=Ue,We!==0&&S-We<J.storage&&(b+=S-We),V===0&&(G=b),b+=J.storage}let W=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new W((b-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}let M=b%S;return M>0&&(b+=S-M),m.__size=b,m.__cache={},this}function T(m,g){let b={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(b.boundary=4,b.storage=4):m.isVector2?(b.boundary=8,b.storage=8):m.isVector3||m.isColor?(b.boundary=16,b.storage=12):m.isVector4?(b.boundary=16,b.storage=16):m.isMatrix3?(b.boundary=16,b.storage=48):m.isMatrix4?(b.boundary=16,b.storage=64):m.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(b.boundary=16,b.storage=m.byteLength):it("WebGLRenderer: Unsupported uniform value type.",m),g===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function x(m){let g=m.target;g.removeEventListener("dispose",x),i.deleteBuffer(a[g.id]),delete a[g.id],delete s[g.id]}function f(){for(let m in a)i.deleteBuffer(a[m]);a={},s={}}return{bind:r,update:o,dispose:f}}var o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function l_(){return ii===null&&(ii=new Ro(o_,16,16,Yi,Hn),ii.name="DFG_LUT",ii.minFilter=cn,ii.magFilter=cn,ii.wrapS=Jn,ii.wrapT=Jn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var kl=class{constructor(e={}){let{canvas:t=Mf(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=mn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=r;let T=d,x=new Set([al,il,nl]),f=new Set([mn,kn,hs,va,el,tl]),m=new Uint32Array(4),g=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},S=null,M=null,_=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,B=null,H=null,N=null,G=null;this._outputColorSpace=Yt;let W=0,V=0,de=null,Y=-1,J=null,oe=new Pt,Ue=new Pt,We=null,j=new ut(0),we=0,ke=t.width,et=t.height,Ce=1,Ge=null,vt=null,je=new Pt(0,0,ke,et),ht=new Pt(0,0,ke,et),at=!1,fe=new ki,xe=new Co,Te=!1,ze=!1,L=new Tt,se=new U,X=new Pt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function ue(){return de===null?Ce:1}let R=n;function Ie(E,F){return t.getContext(E,F)}let ye,Ne,he,Xe,_e,Fe,A,y,k,pe,ne,be,ve,ee,ae,Ae,D,re,te,Ee,Se,Me,Ke;try{let E={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),R===null){let F="webgl2";if(R=Ie(F,E),R===null)throw Ie(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(E){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),st("WebGLRenderer: "+E.message),E}function rt(){ye=new _x(R),ye.init(),Se=new t_(R,ye),Ne=new lx(R,ye,e,Se),he=new jv(R,ye),Ne.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),H=R.createFramebuffer(),N=R.createFramebuffer(),G=R.createFramebuffer(),Xe=new Sx(R),_e=new zv,Fe=new e_(R,ye,he,_e,Ne,Se,Xe),A=new vx(C),y=new wm(R),Me=new rx(R,y),k=new bx(R,y,Xe,Me),pe=new wx(R,k,y,Me,Xe),re=new Mx(R,Ne,Fe),ae=new cx(_e),ne=new Bv(C,A,ye,Ne,Me,ae),be=new s_(C,_e),ve=new Gv,ee=new qv(ye),D=new sx(C,A,he,pe,v,l),Ae=new Zv(C,pe,Ne),Ke=new r_(R,Xe,Ne,he),te=new ox(R,ye,Xe),Ee=new yx(R,ye,Xe),Xe.programs=ne.programs,C.capabilities=Ne,C.extensions=ye,C.properties=_e,C.renderLists=ve,C.shadowMap=Ae,C.state=he,C.info=Xe}T!==mn&&(I=new Tx(T,t.width,t.height,o,a,s));let me=new Dh(C,R);this.xr=me,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(E){E!==void 0&&(Ce=E,this.setSize(ke,et,!1))},this.getSize=function(E){return E.set(ke,et)},this.setSize=function(E,F,$=!0){if(me.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=E,et=F,t.width=Math.floor(E*Ce),t.height=Math.floor(F*Ce),$===!0&&(t.style.width=E+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(ke*Ce,et*Ce).floor()},this.setDrawingBufferSize=function(E,F,$){ke=E,et=F,Ce=$,t.width=Math.floor(E*$),t.height=Math.floor(F*$),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(T===mn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(oe)},this.getViewport=function(E){return E.copy(je)},this.setViewport=function(E,F,$,q){E.isVector4?je.set(E.x,E.y,E.z,E.w):je.set(E,F,$,q),he.viewport(oe.copy(je).multiplyScalar(ue()).round())},this.getScissor=function(E){return E.copy(ht)},this.setScissor=function(E,F,$,q){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,F,$,q),he.scissor(Ue.copy(ht).multiplyScalar(ue()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(E){he.setScissorTest(at=E)},this.setOpaqueSort=function(E){Ge=E},this.setTransparentSort=function(E){vt=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,$=!0){let q=0;if(E){let K=!1;if(de!==null){let De=de.texture.format;K=x.has(De)}if(K){let De=de.texture.type,He=f.has(De),Le=D.getClearColor(),Pe=D.getClearAlpha(),$e=Le.r,ot=Le.g,mt=Le.b;He?(m[0]=$e,m[1]=ot,m[2]=mt,m[3]=Pe,R.clearBufferuiv(R.COLOR,0,m)):(g[0]=$e,g[1]=ot,g[2]=mt,g[3]=Pe,R.clearBufferiv(R.COLOR,0,g))}else q|=R.COLOR_BUFFER_BIT}F&&(q|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&R.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),D.dispose(),ve.dispose(),ee.dispose(),Fe.dispose(),_e.dispose(),A.dispose(),pe.dispose(),k.dispose(),Me.dispose(),Ke.dispose(),ne.dispose(),me.dispose(),me.removeEventListener("sessionstart",Ir),me.removeEventListener("sessionend",vs),Gt.stop()};function Je(E){E.preventDefault(),Vs("WebGLRenderer: Context Lost."),O=!0}function nt(){Vs("WebGLRenderer: Context Restored."),O=!1;let E=Xe.autoReset,F=Ae.enabled,$=Ae.autoUpdate,q=Ae.needsUpdate,K=Ae.type;rt(),Xe.autoReset=E,Ae.enabled=F,Ae.autoUpdate=$,Ae.needsUpdate=q,Ae.type=K}function Oe(E){st("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ft(E){let F=E.target;F.removeEventListener("dispose",ft),Ot(F)}function Ot(E){_n(E),_e.remove(E)}function _n(E){let F=_e.get(E).programs;F!==void 0&&(F.forEach(function($){ne.releaseProgram($)}),E.isShaderMaterial&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,$,q,K,De){F===null&&(F=le);let He=K.isMesh&&K.matrixWorld.determinantAffine()<0,Le=Jl(E,F,$,q,K);he.setMaterial(q,He);let Pe=$.index,$e=1;if(q.wireframe===!0){if(Pe=k.getWireframeAttribute($),Pe===void 0)return;$e=2}let ot=$.drawRange,mt=$.attributes.position,Ye=ot.start*$e,gt=(ot.start+ot.count)*$e;De!==null&&(Ye=Math.max(Ye,De.start*$e),gt=Math.min(gt,(De.start+De.count)*$e)),Pe!==null?(Ye=Math.max(Ye,0),gt=Math.min(gt,Pe.count)):mt!=null&&(Ye=Math.max(Ye,0),gt=Math.min(gt,mt.count));let It=gt-Ye;if(It<0||It===1/0)return;Me.setup(K,q,Le,$,Pe);let wt,bt=te;if(Pe!==null&&(wt=y.get(Pe),bt=Ee,bt.setIndex(wt)),K.isMesh)q.wireframe===!0?(he.setLineWidth(q.wireframeLinewidth*ue()),bt.setMode(R.LINES)):bt.setMode(R.TRIANGLES);else if(K.isLine){let Ut=q.linewidth;Ut===void 0&&(Ut=1),he.setLineWidth(Ut*ue()),K.isLineSegments?bt.setMode(R.LINES):K.isLineLoop?bt.setMode(R.LINE_LOOP):bt.setMode(R.LINE_STRIP)}else K.isPoints?bt.setMode(R.POINTS):K.isSprite&&bt.setMode(R.TRIANGLES);if(K.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))bt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ut=K._multiDrawStarts,qe=K._multiDrawCounts,Xt=K._multiDrawCount,yt=Pe?y.get(Pe).bytesPerElement:1,ci=_e.get(q).currentProgram.getUniforms();for(let Ft=0;Ft<Xt;Ft++)ci.setValue(R,"_gl_DrawID",Ft),bt.render(Ut[Ft]/yt,qe[Ft])}else if(K.isInstancedMesh)bt.renderInstances(Ye,It,K.count);else if($.isInstancedBufferGeometry){let Ut=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,qe=Math.min($.instanceCount,Ut);bt.renderInstances(Ye,It,qe)}else bt.render(Ye,It)};function Pr(E,F,$,q){B!==null&&E.isNodeMaterial&&B.setObject(q,E),Te===!0&&ae.setState(E,$,!1),E.transparent===!0&&E.side===ti&&E.forceSinglePass===!1?(E.side=un,E.needsUpdate=!0,li(E,F,q),E.side=Ki,E.needsUpdate=!0,li(E,F,q),E.side=ti):li(E,F,q)}this.compile=function(E,F,$=null){$===null&&($=E),B!==null&&B.renderStart(E,F,$),M=ee.get($),M.init(F),w.push(M),$.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),E!==$&&E.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),ze=this.localClippingEnabled,Te=ae.init(this.clippingPlanes,ze),Te===!0&&ae.setGlobalState(this.clippingPlanes,F),B!==null&&Ae.render(M.state.shadowsArray,$,F);let q=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let De=K.material;if(De)if(Array.isArray(De))for(let He=0;He<De.length;He++){let Le=De[He];Pr(Le,$,F,K),q.add(Le)}else Pr(De,$,F,K),q.add(De)}),M=w.pop(),B!==null&&B.renderEnd(),q},this.compileAsync=function(E,F,$=null){let q=this.compile(E,F,$);return new Promise(K=>{function De(){if(q.forEach(function(He){let Pe=_e.get(He).currentProgram;(Pe===void 0||Pe.isReady())&&q.delete(He)}),q.size===0){K(E);return}setTimeout(De,10)}ye.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let ji=null;function $l(E){ji&&ji(E)}function Ir(){Gt.stop()}function vs(){Gt.start()}let Gt=new id;Gt.setAnimationLoop($l),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(E){ji=E,me.setAnimationLoop(E),E===null?Gt.stop():Gt.start()},me.addEventListener("sessionstart",Ir),me.addEventListener("sessionend",vs),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;B!==null&&B.renderStart(E,F);let $=me.enabled===!0&&me.isPresenting===!0,q=I!==null&&(de===null||$)&&I.begin(C,de);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(F),F=me.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,F,de),M=ee.get(E,w.length),M.init(F),M.state.textureUnits=Fe.getTextureUnits(),w.push(M),L.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?xe.setFromArrayCamera(F):fe.setFromProjectionMatrix(L,In,F.reversedDepth),ze=this.localClippingEnabled,Te=ae.init(this.clippingPlanes,ze),S=ve.get(E,_.length),S.init(),_.push(S),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let He=C.xr.getDepthSensingMesh();He!==null&&Cn(He,F,-1/0,C.sortObjects)}Cn(E,F,0,C.sortObjects),S.finish(),B!==null&&B.updateLights(M.state.lightsArray),C.sortObjects===!0&&S.sort(Ge,vt),Qe=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Qe&&D.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),Te===!0&&ae.beginShadows();let K=M.state.shadowsArray;if(Ae.render(K,E,F),Te===!0&&ae.endShadows(),(q&&I.hasRenderPass())===!1){let He=S.opaque,Le=S.transmissive;if(M.setupLights(),F.isArrayCamera){let Pe=F.cameras;if(Le.length>0)for(let $e=0,ot=Pe.length;$e<ot;$e++){let mt=Pe[$e];qn(He,Le,E,mt)}Qe&&D.render(E);for(let $e=0,ot=Pe.length;$e<ot;$e++){let mt=Pe[$e];Xn(S,E,mt,mt.viewport)}}else Le.length>0&&qn(He,Le,E,F),Qe&&D.render(E),Xn(S,E,F)}de!==null&&V===0&&(Fe.updateMultisampleRenderTarget(de),Fe.updateRenderTargetMipmap(de)),q&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,F),Me.resetDefaultState(),Y=-1,J=null,w.pop(),w.length>0?(M=w[w.length-1],Fe.setTextureUnits(M.state.textureUnits),Te===!0&&ae.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,B!==null&&B.renderEnd()};function Cn(E,F,$,q){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let He=F.isArrayCamera?xe:fe;if(!E.frustumCulled||E.intersectsFrustum(He)){q&&X.setFromMatrixPosition(E.matrixWorld).applyMatrix4(L);let Le=pe.update(E),Pe=E.material;Pe.visible&&S.push(E,Le,Pe,$,X.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let He=F.isArrayCamera?xe:fe;if(!E.frustumCulled||E.intersectsFrustum(He)){let Le=pe.update(E),Pe=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),X.copy(E.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),X.copy(Le.boundingSphere.center)),X.applyMatrix4(E.matrixWorld).applyMatrix4(L)),Array.isArray(Pe)){let $e=Le.groups;for(let ot=0,mt=$e.length;ot<mt;ot++){let Ye=$e[ot],gt=Pe[Ye.materialIndex];gt&&gt.visible&&S.push(E,Le,gt,$,X.z,Ye,F)}}else Pe.visible&&S.push(E,Le,Pe,$,X.z,null,F)}}}let De=E.children;for(let He=0,Le=De.length;He<Le;He++)Cn(De[He],F,$,q)}function Xn(E,F,$,q){let{opaque:K,transmissive:De,transparent:He}=E;M.setupLightsView($),Te===!0&&ae.setGlobalState(C.clippingPlanes,$),q&&he.viewport(oe.copy(q)),K.length>0&&ya(K,F,$),De.length>0&&ya(De,F,$),He.length>0&&ya(He,F,$),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function qn(E,F,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let Ye=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new En(1,1,{generateMipmaps:!0,type:Ye?Hn:mn,minFilter:wi,samples:Math.max(4,Ne.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let De=M.state.transmissionRenderTarget[q.id],He=q.viewport||oe;De.setSize(He.z*C.transmissionResolutionScale,He.w*C.transmissionResolutionScale);let Le=C.getRenderTarget(),Pe=C.getActiveCubeFace(),$e=C.getActiveMipmapLevel();C.setRenderTarget(De),C.getClearColor(j),we=C.getClearAlpha(),we<1&&C.setClearColor(16777215,.5),C.clear(),Qe&&D.render($);let ot=C.toneMapping;C.toneMapping=ni;let mt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),Te===!0&&ae.setGlobalState(C.clippingPlanes,q),ya(E,$,q),Fe.updateMultisampleRenderTarget(De),Fe.updateRenderTargetMipmap(De),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let gt=0,It=F.length;gt<It;gt++){let wt=F[gt],{object:bt,geometry:Ut,material:qe,group:Xt}=wt;if(qe.side===ti&&bt.layers.test(q.layers)){let yt=qe.side;qe.side=un,qe.needsUpdate=!0,Nr(bt,$,q,Ut,qe,Xt),qe.side=yt,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(Fe.updateMultisampleRenderTarget(De),Fe.updateRenderTargetMipmap(De))}C.setRenderTarget(Le,Pe,$e),C.setClearColor(j,we),mt!==void 0&&(q.viewport=mt),C.toneMapping=ot}function ya(E,F,$){let q=F.isScene===!0?F.overrideMaterial:null;for(let K=0,De=E.length;K<De;K++){let He=E[K],{object:Le,geometry:Pe,group:$e}=He,ot=He.material;ot.allowOverride===!0&&q!==null&&(ot=q),Le.layers.test($.layers)&&Nr(Le,F,$,Pe,ot,$e)}}function Nr(E,F,$,q,K,De){B!==null&&K.isNodeMaterial&&B.setObject(E,K),E.onBeforeRender(C,F,$,q,K,De),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(C,F,$,q,E,De),K.transparent===!0&&K.side===ti&&K.forceSinglePass===!1?(K.side=un,K.needsUpdate=!0,C.renderBufferDirect($,F,q,K,E,De),K.side=Ki,K.needsUpdate=!0,C.renderBufferDirect($,F,q,K,E,De),K.side=ti):C.renderBufferDirect($,F,q,K,E,De),E.onAfterRender(C,F,$,q,K,De)}function Ci(E){let F=0;for(let $ of E)$.texture!==null&&F++;return F}function li(E,F,$){F.isScene!==!0&&(F=le);let q=_e.get(E),K=M.state.lights,De=M.state.shadowsArray,He=K.state.version,Le=ne.getParameters(E,K.state,De,F,$,M.state.lightProbeGridArray),Pe=ne.getProgramCacheKey(Le),$e=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;let ot=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=A.get(E.envMap||q.environment,ot),q.envMapRotation=q.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,$e===void 0&&(E.addEventListener("dispose",ft),$e=new Map,q.programs=$e,q.programVariants=new Map);let mt=$e.get(Pe);if(mt!==void 0){if(q.currentProgram===mt&&q.lightsStateVersion===He)return ea(E,Le),mt}else Le.uniforms=ne.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,$,Le),E.onBeforeCompile(Le,C),mt=ne.acquireProgram(Le,Pe),$e.set(Pe,mt),q.uniforms=Le.uniforms;let Ye=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ye.clippingPlanes=ae.uniform),ea(E,Le),q.needsLights=Li(E),q.lightsStateVersion=He,q.needsLights&&(Ye.ambientLightColor.value=K.state.ambient,Ye.lightProbe.value=K.state.probe,Ye.sunLights.value=K.state.sun,Ye.sunLightShadows.value=K.state.sunShadow,Ye.directionalLights.value=K.state.directional,Ye.directionalLightShadows.value=K.state.directionalShadow,Ye.spotLights.value=K.state.spot,Ye.spotLightShadows.value=K.state.spotShadow,Ye.rectAreaLights.value=K.state.rectArea,Ye.ltc_1.value=K.state.rectAreaLTC1,Ye.ltc_2.value=K.state.rectAreaLTC2,Ye.pointLights.value=K.state.point,Ye.pointLightShadows.value=K.state.pointShadow,Ye.hemisphereLights.value=K.state.hemi,Ye.sunShadowMatrix.value=K.state.sunShadowMatrix,Ye.sunShadowCascade.value=K.state.sunShadowCascade,Ye.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ye.spotLightMatrix.value=K.state.spotLightMatrix,Ye.spotLightMap.value=K.state.spotLightMap,Ye.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=Ci(M.state.lightProbeGridArray),q.currentProgram=mt,q.uniformsList=null,mt}function Dr(E,F,$,q,K){let De=_e.get(E),He=De.currentProgram.id+","+q+","+K,Le=De.programVariants.get(He);return Le===void 0?(Le=li(E,F,$),De.programVariants.set(He,Le)):(De.currentProgram=Le,De.uniformsList=null,De.outputColorSpace=q,De.toneMapping=K),Le}function Sa(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=us.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function ea(E,F){let $=_e.get(E);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function Jl(E,F,$,q,K){F.isScene!==!0&&(F=le),Fe.resetTextureUnits();let De=F.fog,He=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,Le=de===null?C.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:_t.workingColorSpace,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,$e=A.get(q.envMap||He,Pe),ot=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,mt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ye=!!$.morphAttributes.position,gt=!!$.morphAttributes.normal,It=!!$.morphAttributes.color,wt=ni;q.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(wt=C.toneMapping);let bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ut=bt!==void 0?bt.length:0,qe=_e.get(q),Xt=M.state.lights;if(Te===!0&&(ze===!0||E!==J)){let Z=E===J&&q.id===Y;ae.setState(q,E,Z)}let yt=!1,ci=!1;q.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Xt.state.version||K.isBatchedMesh&&qe.batching===!1||!K.isBatchedMesh&&qe.batching===!0||K.isBatchedMesh&&qe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&qe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&qe.instancing===!1||!K.isInstancedMesh&&qe.instancing===!0||K.isSkinnedMesh&&qe.skinning===!1||!K.isSkinnedMesh&&qe.skinning===!0||K.isInstancedMesh&&qe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&qe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&qe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&qe.instancingMorph===!1&&K.morphTexture!==null||qe.envMap!==$e||q.fog===!0&&qe.fog!==De||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ae.numPlanes||qe.numIntersection!==ae.numIntersection)||qe.vertexAlphas!==ot||qe.vertexTangents!==mt||qe.morphTargets!==Ye||qe.morphNormals!==gt||qe.morphColors!==It||qe.morphTargetsCount!==Ut||qe.numLightProbeGrids!==Ci(M.state.lightProbeGridArray)?yt=!0:(qe.outputColorSpace!==Le||qe.toneMapping!==wt)&&(ci=!0):(yt=!0,qe.__version=q.version);let Ft=qe.currentProgram;(yt===!0||ci===!0)&&(Ft=ci===!0?Dr(q,F,K,Le,wt):li(q,F,K),B&&q.isNodeMaterial&&B.onUpdateProgram(q,Ft,qe));let ta=!1,Ln=!1,Kn=!1,P=Ft.getUniforms(),z=qe.uniforms;if(he.useProgram(Ft.program)&&(ta=!0,Ln=!0,Kn=!0),q.id!==Y&&(Y=q.id,Ln=!0),ta||J!==E){he.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),P.setValue(R,"projectionMatrix",E.projectionMatrix),P.setValue(R,"viewMatrix",E.matrixWorldInverse);let ce=P.map.cameraPosition;ce!==void 0&&ce.setValue(R,se.setFromMatrixPosition(E.matrixWorld)),Ne.logarithmicDepthBuffer&&P.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&P.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,Ln=!0,Kn=!0)}if(qe.needsLights&&(Xt.state.sunShadowMap.length>0&&P.setValue(R,"sunShadowMap",Xt.state.sunShadowMap,Fe),Xt.state.directionalShadowMap.length>0&&P.setValue(R,"directionalShadowMap",Xt.state.directionalShadowMap,Fe),Xt.state.spotShadowMap.length>0&&P.setValue(R,"spotShadowMap",Xt.state.spotShadowMap,Fe),Xt.state.pointShadowMap.length>0&&P.setValue(R,"pointShadowMap",Xt.state.pointShadowMap,Fe)),K.isSkinnedMesh){P.setOptional(R,K,"bindMatrix"),P.setOptional(R,K,"bindMatrixInverse");let Z=K.skeleton;Z&&(Z.boneTexture===null&&Z.computeBoneTexture(),P.setValue(R,"boneTexture",Z.boneTexture,Fe))}K.isBatchedMesh&&(P.setOptional(R,K,"batchingTexture"),P.setValue(R,"batchingTexture",K._matricesTexture,Fe),P.setOptional(R,K,"batchingIdTexture"),P.setValue(R,"batchingIdTexture",K._indirectTexture,Fe),P.setOptional(R,K,"batchingColorTexture"),K._colorsTexture!==null&&P.setValue(R,"batchingColorTexture",K._colorsTexture,Fe));let Q=$.morphAttributes;if((Q.position!==void 0||Q.normal!==void 0||Q.color!==void 0)&&re.update(K,$,Ft),(Ln||qe.receiveShadow!==K.receiveShadow)&&(qe.receiveShadow=K.receiveShadow,P.setValue(R,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null&&(z.envMapIntensity.value=F.environmentIntensity),z.dfgLUT!==void 0&&(z.dfgLUT.value=l_()),Ln){if(P.setValue(R,"toneMappingExposure",C.toneMappingExposure),qe.needsLights&&Zl(z,Kn),De&&q.fog===!0&&be.refreshFogUniforms(z,De),be.refreshMaterialUniforms(z,q,Ce,et,M.state.transmissionRenderTarget[E.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Z=b,ce=0;for(let Re of M.state.lightProbeGridArray)Re.texture!==null&&(Z.textures[ce]=Re.texture,Z.min[ce]=Re.boundingBox.min,Z.max[ce]=Re.boundingBox.max,Z.resolution[ce]=Re.resolution,ce++);for(let Re in Z)Z[Re].length=ce;z.probesSH.value=Z.textures,z.probesMin.value=Z.min,z.probesMax.value=Z.max,z.probesResolution.value=Z.resolution}us.upload(R,Sa(qe),z,Fe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(us.upload(R,Sa(qe),z,Fe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&P.setValue(R,"center",K.center),P.setValue(R,"modelViewMatrix",K.modelViewMatrix),P.setValue(R,"normalMatrix",K.normalMatrix),P.setValue(R,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let Z=q.uniformsGroups;for(let ce=0,Re=Z.length;ce<Re;ce++){let Ve=Z[ce];Ke.update(Ve,Ft),Ke.bind(Ve,Ft)}}return Ft}function Zl(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Li(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(E,F,$){let q=_e.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),_e.get(E.texture).__webglTexture=F,_e.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let $=_e.get(E);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,$=0){de=E,W=F,V=$;let q=null,K=!1,De=!1;if(E){let Le=_e.get(E);if(Le.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(R.FRAMEBUFFER,Le.__webglFramebuffer),oe.copy(E.viewport),Ue.copy(E.scissor),We=E.scissorTest,he.viewport(oe),he.scissor(Ue),he.setScissorTest(We),Y=-1;return}else if(Le.__webglFramebuffer===void 0)Fe.setupRenderTarget(E);else if(Le.__hasExternalTextures)Fe.rebindTextures(E,_e.get(E.texture).__webglTexture,_e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ot=E.depthTexture;if(Le.__boundDepthTexture!==ot){if(ot!==null&&_e.has(ot)&&(E.width!==ot.image.width||E.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(E)}}let Pe=E.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(De=!0);let $e=_e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[F])?q=$e[F][$]:q=$e[F],K=!0):E.samples>0&&Fe.useMultisampledRTT(E)===!1?q=_e.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?q=$e[$]:q=$e,oe.copy(E.viewport),Ue.copy(E.scissor),We=E.scissorTest}else oe.copy(je).multiplyScalar(Ce).floor(),Ue.copy(ht).multiplyScalar(Ce).floor(),We=at;if($!==0&&(q=H),he.bindFramebuffer(R.FRAMEBUFFER,q)&&he.drawBuffers(E,q),he.viewport(oe),he.scissor(Ue),he.setScissorTest(We),K){let Le=_e.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,Le.__webglTexture,$)}else if(De){let Le=F;for(let Pe=0;Pe<E.textures.length;Pe++){let $e=_e.get(E.textures[Pe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Pe,$e.__webglTexture,$,Le)}}else if(E!==null&&$!==0){let Le=_e.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Le.__webglTexture,$)}Y=-1};function Or(E){let F=_e.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Ne.textureFormatReadable(E.format),F.__typeReadable=Ne.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,$,q,K,De,He,Le=0){if(!(E&&E.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(Pe=Pe[He],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){he.bindFramebuffer(R.FRAMEBUFFER,Pe);try{let $e=E.textures[Le],ot=$e.format,mt=$e.type;E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le);let Ye=Or($e);if(Ye.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-q&&$>=0&&$<=E.height-K&&R.readPixels(F,$,q,K,Se.convert(ot),Se.convert(mt),De)}finally{let $e=de!==null?_e.get(de).__webglFramebuffer:null;he.bindFramebuffer(R.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(E,F,$,q,K,De,He,Le=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(Pe=Pe[He],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(F>=0&&F<=E.width-q&&$>=0&&$<=E.height-K){he.bindFramebuffer(R.FRAMEBUFFER,Pe);let $e=E.textures[Le],ot=$e.format,mt=$e.type;E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le);let Ye=Or($e);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,gt),R.bufferData(R.PIXEL_PACK_BUFFER,De.byteLength,R.STREAM_READ),R.readPixels(F,$,q,K,Se.convert(ot),Se.convert(mt),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let It=de!==null?_e.get(de).__webglFramebuffer:null;he.bindFramebuffer(R.FRAMEBUFFER,It);let wt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ef(R,wt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,gt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,De),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(gt),R.deleteSync(wt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,$=0){let q=Math.pow(2,-$),K=Math.floor(E.image.width*q),De=Math.floor(E.image.height*q),He=F!==null?F.x:0,Le=F!==null?F.y:0;Fe.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,$,0,0,He,Le,K,De),he.unbindTexture()},this.copyTextureToTexture=function(E,F,$=null,q=null,K=0,De=0){let He,Le,Pe,$e,ot,mt,Ye,gt,It,wt=E.isCompressedTexture?E.mipmaps[De]:E.image;if($!==null)He=$.max.x-$.min.x,Le=$.max.y-$.min.y,Pe=$.isBox3?$.max.z-$.min.z:1,$e=$.min.x,ot=$.min.y,mt=$.isBox3?$.min.z:0;else{let P=Math.pow(2,-K);He=Math.floor(wt.width*P),Le=Math.floor(wt.height*P),E.isDataArrayTexture?Pe=wt.depth:E.isData3DTexture?Pe=Math.floor(wt.depth*P):Pe=1,$e=0,ot=0,mt=0}q!==null?(Ye=q.x,gt=q.y,It=q.z):(Ye=0,gt=0,It=0);let bt=Se.convert(F.format),Ut=Se.convert(F.type),qe;F.isData3DTexture?(Fe.setTexture3D(F,0),qe=R.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Fe.setTexture2DArray(F,0),qe=R.TEXTURE_2D_ARRAY):(Fe.setTexture2D(F,0),qe=R.TEXTURE_2D),he.activeTexture(R.TEXTURE0),he.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),he.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),he.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);let Xt=he.getParameter(R.UNPACK_ROW_LENGTH),yt=he.getParameter(R.UNPACK_IMAGE_HEIGHT),ci=he.getParameter(R.UNPACK_SKIP_PIXELS),Ft=he.getParameter(R.UNPACK_SKIP_ROWS),ta=he.getParameter(R.UNPACK_SKIP_IMAGES);he.pixelStorei(R.UNPACK_ROW_LENGTH,wt.width),he.pixelStorei(R.UNPACK_IMAGE_HEIGHT,wt.height),he.pixelStorei(R.UNPACK_SKIP_PIXELS,$e),he.pixelStorei(R.UNPACK_SKIP_ROWS,ot),he.pixelStorei(R.UNPACK_SKIP_IMAGES,mt);let Ln=E.isDataArrayTexture||E.isData3DTexture,Kn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let P=_e.get(E),z=_e.get(F),Q=_e.get(P.__renderTarget),Z=_e.get(z.__renderTarget);he.bindFramebuffer(R.READ_FRAMEBUFFER,Q.__webglFramebuffer),he.bindFramebuffer(R.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let ce=0;ce<Pe;ce++)Ln&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_e.get(E).__webglTexture,K,mt+ce),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_e.get(F).__webglTexture,De,It+ce)),R.blitFramebuffer($e,ot,$e+He,ot+Le,Ye,gt,Ye+He,gt+Le,R.DEPTH_BUFFER_BIT,R.NEAREST);he.bindFramebuffer(R.READ_FRAMEBUFFER,null),he.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||_e.has(E)){let P=_e.get(E),z=_e.get(F);he.bindFramebuffer(R.READ_FRAMEBUFFER,N),he.bindFramebuffer(R.DRAW_FRAMEBUFFER,G);for(let Q=0;Q<Pe;Q++)Ln?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,P.__webglTexture,K,mt+Q):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,P.__webglTexture,K),Kn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,z.__webglTexture,De,It+Q):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,z.__webglTexture,De),K!==0?R.blitFramebuffer($e,ot,$e+He,ot+Le,Ye,gt,Ye+He,gt+Le,R.COLOR_BUFFER_BIT,R.NEAREST):Kn?R.copyTexSubImage3D(qe,De,Ye,gt,It+Q,$e,ot,He,Le):R.copyTexSubImage2D(qe,De,Ye,gt,$e,ot,He,Le);he.bindFramebuffer(R.READ_FRAMEBUFFER,null),he.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Kn?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(qe,De,Ye,gt,It,He,Le,Pe,bt,Ut,wt.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(qe,De,Ye,gt,It,He,Le,Pe,bt,wt.data):R.texSubImage3D(qe,De,Ye,gt,It,He,Le,Pe,bt,Ut,wt):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,De,Ye,gt,He,Le,bt,Ut,wt.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,De,Ye,gt,wt.width,wt.height,bt,wt.data):R.texSubImage2D(R.TEXTURE_2D,De,Ye,gt,He,Le,bt,Ut,wt);he.pixelStorei(R.UNPACK_ROW_LENGTH,Xt),he.pixelStorei(R.UNPACK_IMAGE_HEIGHT,yt),he.pixelStorei(R.UNPACK_SKIP_PIXELS,ci),he.pixelStorei(R.UNPACK_SKIP_ROWS,Ft),he.pixelStorei(R.UNPACK_SKIP_IMAGES,ta),De===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&R.generateMipmap(qe),he.unbindTexture()},this.initRenderTarget=function(E){_e.get(E).__webglFramebuffer===void 0&&Fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Fe.setTextureCube(E,0):E.isData3DTexture?Fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Fe.setTexture2DArray(E,0):Fe.setTexture2D(E,0),he.unbindTexture()},this.resetState=function(){W=0,V=0,de=null,he.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var pd={type:"change"},Uh={type:"start"},gd={type:"end"},Vl=new ca,md=new Mn,h_=Math.cos(70*Ri.DEG2RAD),Qt=new U,gn=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oh=1e-6,Wl=class extends xr{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:qi.ROTATE,TWO:qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new wn,this._lastTargetPosition=new U,this._quat=new wn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new rs,this._sphericalDelta=new rs,this._scale=1,this._panOffset=new U,this._rotateStart=new ge,this._rotateEnd=new ge,this._rotateDelta=new ge,this._panStart=new ge,this._panEnd=new ge,this._panDelta=new ge,this._dollyStart=new ge,this._dollyEnd=new ge,this._dollyDelta=new ge,this._dollyDirection=new U,this._mouse=new ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=f_.bind(this),this._onPointerDown=u_.bind(this),this._onPointerUp=d_.bind(this),this._onContextMenu=b_.bind(this),this._onMouseWheel=g_.bind(this),this._onKeyDown=x_.bind(this),this._onTouchStart=v_.bind(this),this._onTouchMove=__.bind(this),this._onMouseDown=p_.bind(this),this._onMouseMove=m_.bind(this),this._interceptControlDown=y_.bind(this),this._interceptControlUp=S_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pd),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Qt.copy(t).sub(this.target),Qt.applyQuaternion(this._quat),this._spherical.setFromVector3(Qt),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(n)&&isFinite(a)&&(n<-Math.PI?n+=gn:n>Math.PI&&(n-=gn),a<-Math.PI?a+=gn:a>Math.PI&&(a-=gn),n<=a?this._spherical.theta=Math.max(n,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+a)/2?Math.max(n,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Qt.setFromSpherical(this._spherical),Qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Qt.length();r=this._clampDistance(o*this._scale);let l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Vl.origin.copy(this.object.position),Vl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vl.direction))<h_?this.object.lookAt(this.target):(md.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vl.intersectPlane(md,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Oh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oh||this._lastTargetPosition.distanceToSquared(this.target)>Oh?(this.dispatchEvent(pd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?gn/60*this.autoRotateSpeed*e:gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Qt.setFromMatrixColumn(t,0),Qt.multiplyScalar(-e),this._panOffset.add(Qt)}_panUp(e,t){this.screenSpacePanning===!0?Qt.setFromMatrixColumn(t,1):(Qt.setFromMatrixColumn(t,0),Qt.crossVectors(this.object.up,Qt)),Qt.multiplyScalar(e),this._panOffset.add(Qt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let a=this.object.position;Qt.copy(a).sub(this.target);let s=Qt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),a=e-n.left,s=t-n.top,r=n.width,o=n.height;this._mouse.x=a/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(n,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(n,a)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(n*n+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(n,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(n*n+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ge,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function u_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function f_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function d_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gd),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function p_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=St.DOLLY;break;case Xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}break;case Xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Uh)}function m_(i){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function g_(i){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(i.preventDefault(),this.dispatchEvent(Uh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(gd))}function x_(i){this.enabled!==!1&&this._handleKeyDown(i)}function v_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qi.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(i),this.state=St.TOUCH_ROTATE;break;case qi.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(i),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=St.TOUCH_DOLLY_PAN;break;case qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Uh)}function __(i){switch(this._trackPointer(i),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=St.NONE}}function b_(i){this.enabled!==!1&&i.preventDefault()}function y_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function S_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var xd=i=>-6.6+(i<5?i:i-5)*3.25,vd=i=>i<5?-3.7:3.7,Fh=-8.7,Bh=new U(-14,0,0),Wn={x:9.9,z:4.1,yaw:.36,scale:1.3};function _d(i,{onHover:e,onFollow:t}={}){let n=matchMedia("(prefers-reduced-motion: reduce)"),a=()=>n.matches,s=new kl({antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio||1,1.75)),s.shadowMap.enabled=!0,s.shadowMap.type=pa,s.outputColorSpace=Yt,i.appendChild(s.domElement),s.domElement.setAttribute("aria-hidden","true"),s.domElement.classList.add("scene-canvas");let r=new Xs,o=new nn(36,16/9,.5,400),l=new Wl(o,s.domElement);Object.assign(l,{enableDamping:!0,dampingFactor:.09,enablePan:!0,screenSpacePanning:!1,minDistance:6,maxDistance:95,maxPolarAngle:Math.PI/2.18,minPolarAngle:.001,zoomSpeed:.8});let c=document.createElement("canvas");c.width=4,c.height=256;let h=new ha(c);h.colorSpace=Yt,r.background=h,r.fog=new Qs("#b8c6c4",70,190);let p=new fr(15922406,4871234,2.1);r.add(p);let u=new mr(16773586,3);u.position.set(-14,30,16),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-24,right:24,top:20,bottom:-20,near:1,far:80}),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,u.shadow.radius=3,r.add(u),r.add(u.target);let d=new Map,v=(P,z={})=>{let Q=P+JSON.stringify(z);return d.has(Q)||d.set(Q,new zt({color:P,roughness:.82,...z})),d.get(Q)},T=[],x=(P,z)=>(P.userData.info=z,T.push(P),P);function f(P,z,Q,Z,ce,Re,Ve,tt=r,lt=!0){let xt=new Rt(new Gi(P,z,Q),Ve);return xt.position.set(Z,ce,Re),xt.castShadow=lt,xt.receiveShadow=!0,tt.add(xt),xt}function m(P,z,Q,Z,ce,Re,Ve,tt=r,lt=16){let xt=new Rt(new ua(P,z,Q,lt),Ve);return xt.position.set(Z,ce,Re),xt.castShadow=!0,xt.receiveShadow=!0,tt.add(xt),xt}function g(P,{w:z=512,h:Q=128,color:Z="#e9e6cf",bg:ce=null,font:Re="bold",size:Ve=.56,align:tt="center"}={}){let lt=document.createElement("canvas");lt.width=z,lt.height=Q;let xt=new ha(lt);xt.colorSpace=Yt,xt.anisotropy=4;let Zt=(Pi=P,Ma=Z)=>{let qt=lt.getContext("2d");qt.clearRect(0,0,z,Q),ce&&(qt.fillStyle=ce,qt.fillRect(0,0,z,Q));let sn=Array.isArray(Pi)?Pi:[Pi];qt.textAlign=tt,qt.textBaseline="middle",sn.forEach((na,Nn)=>{let rn=Nn===0,Ii=Math.round(Q*(sn.length>1?rn?Ve*.62:Ve*.4:Ve));for(qt.font=`${rn?Re:"600"} ${Ii}px "Segoe UI", Arial, sans-serif`;Ii>8&&qt.measureText(na).width>z*.92;)Ii-=2,qt.font=`${rn?Re:"600"} ${Ii}px "Segoe UI", Arial, sans-serif`;qt.fillStyle=rn?Ma:"#c3c8b8";let _s=sn.length>1?Q*(rn?.36:.74):Q/2;qt.fillText(na,tt==="center"?z/2:tt==="left"?z*.04:z*.96,_s)}),xt.needsUpdate=!0};return Zt(),{tex:xt,draw:Zt}}function b(P,z,Q,{x:Z=0,y:ce=.03,z:Re=0,parent:Ve=r,rotX:tt=-Math.PI/2,transparent:lt=!0}={}){let xt=new Zn({map:Q,transparent:lt,depthWrite:!lt,toneMapped:!1}),Zt=new Rt(new jn(P,z),xt);return Zt.rotation.x=tt,Zt.position.set(Z,ce,Re),Ve.add(Zt),Zt}function S(P,z){let Q=document.createElement("canvas");Q.width=Q.height=128;let Z=Q.getContext("2d"),ce=Z.createRadialGradient(64,64,0,64,64,64);ce.addColorStop(0,P),ce.addColorStop(1,z),Z.fillStyle=ce,Z.fillRect(0,0,128,128);let Re=new ha(Q);return Re.colorSpace=Yt,Re}let M=S("rgba(255,220,150,0.85)","rgba(255,200,120,0)"),_=S("rgba(255,255,255,1)","rgba(255,255,255,0)"),w=new zt({color:"#3a4436",roughness:1}),I=new Rt(new jn(400,400),w);I.rotation.x=-Math.PI/2,I.position.y=-.08,I.receiveShadow=!0,r.add(I);let C=v("#3d423e",{roughness:.95}),O=v("#a9a89a"),B=v("#8d8c80"),H=v("#e4c251",{emissive:"#3a2f08",emissiveIntensity:.25}),N=v("#dedcc0"),G=v("#1e2320");f(26.6,.06,16.6,0,-.06,0,B,r,!1),f(24,.1,14,0,-.03,0,C,r,!1),f(60,.06,3.8,-41.6,-.05,0,C,r,!1),f(5.2,.065,160,-20,-.05,0,v("#353a36",{roughness:.95}),r,!1);for(let P=-78;P<80;P+=4)f(.16,.01,1.8,-20,-.015,P,N,r,!1);for(let P=-38;P<-23;P+=3)f(1.4,.01,.12,P,-.015,0,N,r,!1);let W=(P,z,Q,Z)=>f(P,.14,z,Q,.05,Z,O);W(23.7,.35,0,-6.85),W(23.7,.35,0,6.85),W(.35,5.2,-11.85,-4.4),W(.35,5.2,-11.85,4.4),W(.35,14,11.85,0);let V=[];for(let P=0;P<9;P++){let z=P<5,Q=xd(P),Z=vd(P);f(2.85,.012,.075,Q,.03,Z+(z?-1.95:1.95),N,r,!1);for(let Ve of[-1.45,1.45])f(.075,.012,4,Q+Ve,.03,Z,N,r,!1);f(1.6,.13,.22,Q,.08,Z+(z?-1.55:1.55),H);let ce=g(String(P+1).padStart(2,"0"),{w:256,h:128,color:"#e7e4c8"});b(1.3,.65,ce.tex,{x:Q,z:Z+(z?1.3:-1.3),y:.035});let Re=f(.9,.02,.16,Q,.04,Z+(z?2.05:-2.05),new zt({color:"#7fd18b",emissive:"#1d5a27",emissiveIntensity:.6}),r,!1);x(Re,"plazas"),V.push(Re)}for(let P=-8;P<10;P+=2)f(.9,.012,.08,P,.03,0,H,r,!1);let de=g("\u2192",{w:256,h:128,color:"#e9e6cf",size:.9});b(1.4,.8,de.tex,{x:-5,z:-.9}),b(1.4,.8,de.tex,{x:3,z:-.9});let Y=g("\u2190",{w:256,h:128,color:"#e9e6cf",size:.9});b(1.4,.8,Y.tex,{x:-5,z:.9}),b(1.4,.8,Y.tex,{x:3,z:.9});let J=g("AFORO 9",{w:1024,h:128,color:"#e4c251",size:.7});b(5.4,.68,J.tex,{x:2,z:-6.2,y:.036});for(let P=-1.5;P<=1.5;P+=.6)f(1.05,.012,.28,-10.4,.03,P,N,r,!1);x(f(.6,1.25,.65,Fh,.625,-1.95,H),"barrera"),f(.64,.17,.69,Fh,1.31,-1.95,G);let oe=new $t;oe.position.set(Fh,1.35,-1.95),r.add(oe),x(f(.14,.15,3.9,0,0,1.95,N,oe),"barrera");for(let P=.25;P<3.9;P+=.7)f(.16,.17,.3,0,0,P,v("#c8392f"),oe);let Ue=new Rt(new da(.09,10,8),new zt({color:"#ff4d3d",emissive:"#ff2a1a",emissiveIntensity:.4}));Ue.position.set(0,.12,3.8),oe.add(Ue);let We=new $t;We.position.set(-10.2,0,-4.4),r.add(We),x(f(2,2,1.9,0,1,0,v("#6f7b68"),We),"caseta"),f(2.4,.18,2.3,0,2.09,0,G,We);let j=new zt({color:"#2b3d44",roughness:.15,metalness:.4,emissive:"#000000"});x(f(1.5,.7,.05,0,1.35,.96,j,We,!1),"caseta"),x(f(.05,.7,1.2,1.01,1.35,0,j,We,!1),"caseta"),f(.6,1.3,.05,-.55,.65,.96,v("#4a5246"),We,!1);let we=g("P",{w:128,h:128,color:"#20251f",bg:"#e4c251",size:.8}),ke=b(.9,.9,we.tex,{x:0,y:2.85,z:0,parent:We,rotX:0,transparent:!1});ke.rotation.y=.5,f(.08,.7,.08,0,2.35,-.05,G,We);let et=g("CASETA",{w:512,h:128,color:"#e4c251",bg:"#1b201c",size:.6});b(1.6,.4,et.tex,{x:0,y:1.86,z:.97,parent:We,rotX:0,transparent:!1});for(let P of[2.3,3.1,3.9])f(.13,.65,.13,-8.9,.33,P,H),f(.14,.12,.14,-8.9,.42,P,G);let Ce=9.7;f(26,.08,4,-.9,-.02,Ce,v("#1a1f1b",{roughness:.7}),r,!1);for(let P of[-1.98,1.98])f(26,.012,.06,-.9,.025,Ce+P,H,r,!1);let Ge=g("FLUJO DE SE\xD1ALES \xB7 del pulsador al display",{w:1024,h:96,color:"#e4c251",size:.5,align:"left"});b(9,.85,Ge.tex,{x:-9.2,z:Ce+2.45,y:.02});let vt={},je=new $t;je.position.set(-12.2,0,0),r.add(je),x(f(2.3,.35,3.3,0,.17,9.85,v("#2e352f"),je),"pulsadores");for(let[P,z,Q,Z]of[["ENTRADA","E",8.85,"#f1c84a"],["SALIDA","S",9.85,"#6fcff5"],["CLK","CLK",10.85,"#ff8f5e"]]){let ce=m(.36,.38,.22,.55,.47,Q,new zt({color:Z,emissive:Z,emissiveIntensity:.15,roughness:.45}),je,20);x(ce,P);let Re=g(z,{w:256,h:128,color:"#f3f0dc",size:.7});b(1.1,.55,Re.tex,{x:-.45,z:Q,y:.36,parent:je}),vt[P]={cap:ce,press:0}}for(let[P,z,Q,Z]of[["captura",-6.6,"CAPTURA","latch SR"],["control",-2.2,"CONTROL","UP / DN"],["contador_JK",2.2,"CONTADOR","flip-flops JK"],["bcd_7seg",6.6,"BCD\u21927SEG","display a\u2013g"]]){let ce=new $t;ce.position.set(z,0,Ce),r.add(ce),x(f(2.7,.5,2.3,0,.27,0,v("#29302a"),ce),P),f(2.74,.05,2.34,0,.54,0,v("#e4c251",{emissive:"#e4c251",emissiveIntensity:.05}),ce,!1);let Re=g([Q,Z],{w:512,h:420,color:"#f6f0cf",bg:"#1d231e",size:.5});x(b(2.56,2.1,Re.tex,{x:0,y:.575,z:0,parent:ce,transparent:!1}),P);for(let Ve of[-1,-.6,-.2,.2,.6,1])for(let tt of[-1.2,1.2])f(.12,.1,.16,Ve,.05,tt,v("#c9ccc4",{metalness:.6,roughness:.4}),ce,!1)}let ht={"cable-E":{pts:[[-11.05,8.85],[-7.95,8.85]],color:"#f1c84a",stage:0},"cable-S":{pts:[[-11.05,9.85],[-7.95,9.85]],color:"#6fcff5",stage:0},"cable-CLK":{pts:[[-11.05,10.85],[-9.6,10.85],[-9.6,11.3],[2.2,11.3],[2.2,10.85]],color:"#ff8f5e",stage:0},"cable-LE":{pts:[[-5.25,9.1],[-3.55,9.1]],color:"#f1c84a",stage:1},"cable-LS":{pts:[[-5.25,10.1],[-3.55,10.1]],color:"#6fcff5",stage:1},"cable-UP":{pts:[[-.85,9.1],[.85,9.1]],color:"#9be27a",stage:2},"cable-DN":{pts:[[-.85,10.1],[.85,10.1]],color:"#ff9f9f",stage:2},"cable-Q":{pts:[[3.55,9.6],[5.25,9.6]],color:"#f1c84a",stage:3,r:.12},"cable-SEG":{pts:[[7.95,9.6],[9.9,9.6],[9.9,7.2],[Wn.x,4.5]],color:"#f1c84a",stage:4,r:.1}},at={},fe=new da(.17,14,10);for(let[P,z]of Object.entries(ht)){let Q=new ts,Z=z.pts.map(([Ve,tt])=>new U(Ve,tt<7.6?.18:.08,tt));for(let Ve=1;Ve<Z.length;Ve++)Q.add(new Hi(Z[Ve-1],Z[Ve]));let ce=new zt({color:"#2f3530",emissive:z.color,emissiveIntensity:.05,roughness:.5});for(let Ve=1;Ve<Z.length;Ve++){let tt=new Rt(new as(new Hi(Z[Ve-1],Z[Ve]),2,z.r||.075,8,!1),ce);tt.receiveShadow=!0,r.add(tt),x(tt,P);let lt=new Rt(new as(new Hi(Z[Ve-1],Z[Ve]),2,.35,6,!1),new Zn({visible:!1}));r.add(lt),x(lt,P)}let Re=Array.from({length:4},()=>{let Ve=new $t,tt=new Rt(fe,new Zn({color:z.color})),lt=new la(new zi({map:_,color:z.color,transparent:!0,depthWrite:!1,blending:Mi,opacity:.9}));return lt.scale.set(1.3,1.3,1),Ve.add(tt,lt),Ve.visible=!1,r.add(Ve),Ve});at[P]={...z,path:Q,tubeMat:ce,pool:Re,pulses:[],level:0,count:0}}let xe=new $t;xe.position.set(Wn.x,0,Wn.z),xe.rotation.y=Wn.yaw,xe.scale.setScalar(Wn.scale),r.add(xe);for(let P of[-.75,.75])f(.18,1,.18,P,.5,0,G,xe);f(2,.12,.7,0,.06,0,O,xe),x(f(3,3.15,.45,0,2.55,0,v("#1b201c"),xe),"totem"),f(3.08,.08,.5,0,4.15,0,H,xe);let Te=g("AFORO",{w:512,h:112,color:"#1b201c",bg:"#e4c251",size:.7});b(2.8,.42,Te.tex,{x:0,y:3.83,z:.231,parent:xe,rotX:0,transparent:!1});let ze=new zt({color:"#2c3127",emissive:"#000000",roughness:.6}),L=new zt({color:"#ffd24a",emissive:"#ffb81f",emissiveIntensity:1.6,roughness:.4}),se=new $t;se.position.set(-.78,2.6,.25),xe.add(se);let X=.82,le=1.5,Qe=.15,ue={a:[0,le/2,X,Qe],d:[0,-le/2,X,Qe],g:[0,0,X,Qe],f:[-X/2,le/4,Qe,le/2-.04],b:[X/2,le/4,Qe,le/2-.04],e:[-X/2,-le/4,Qe,le/2-.04],c:[X/2,-le/4,Qe,le/2-.04]},R={};for(let[P,[z,Q,Z,ce]]of Object.entries(ue))R[P]=x(f(Z,ce,.06,z,Q,0,ze,se,!1),"display");let Ie={};[["VACIO","VAC\xCDO","#3ee06a"],["LLENO","LLENO","#ff3b30"],["CONFLICTO","CONFLICTO","#ffb020"],["RECHAZO","RECHAZO","#ff7a1a"]].forEach(([P,z,Q],Z)=>{let ce=3.28-Z*.43,Re=new zt({color:Q,emissive:Q,emissiveIntensity:1.8}),Ve=new zt({color:"#30352d",emissive:"#000",roughness:.5}),tt=new Rt(new da(.11,16,12),Ve);tt.position.set(.1,ce,.24),xe.add(tt),x(tt,P);let lt=new la(new zi({map:_,color:Q,transparent:!0,depthWrite:!1,blending:Mi,opacity:0}));lt.scale.set(.62,.62,1),lt.position.set(.1,ce,.32),xe.add(lt);let xt=g(z,{w:512,h:128,color:"#ecead6",size:.72,align:"left"});x(b(1.2,.3,xt.tex,{x:.85,y:ce,z:.232,parent:xe,rotX:0}),P),Ie[P]={led:tt,on:Re,off:Ve,halo:lt}});let ye=g("LIBRES 9",{w:512,h:112,color:"#e4c251",bg:"#121512",size:.62});b(2.7,.5,ye.tex,{x:0,y:1.3,z:.231,parent:xe,rotX:0,transparent:!1});let Ne=[],he=new zt({color:"#fff6dc",emissive:"#ffd890",emissiveIntensity:.1}),Xe=new Zn({map:M,transparent:!0,depthWrite:!1,blending:Mi,opacity:0});for(let[P,z,Q]of[[-6.5,-7.6,1],[1.5,-7.6,1],[9.5,-7.6,1],[-13.4,2.6,-1],[12.7,-1.5,0]]){let Z=new $t;Z.position.set(P,0,z),r.add(Z),m(.07,.1,4.4,0,2.2,0,G,Z,10);let ce=Q===0?-.8:0,Re=Q===0?0:.8*Q;f(Math.abs(ce)+.08,.07,Math.abs(Re)+.08,ce/2,4.38,Re/2,G,Z),f(.5,.12,.32,ce,4.32,Re,G,Z);let Ve=f(.4,.05,.24,ce,4.25,Re,he,Z,!1),tt=new Rt(new jn(7.5,7.5),Xe);tt.rotation.x=-Math.PI/2,tt.position.set(ce,.06,Re),Z.add(tt);let lt=new la(new zi({map:_,color:"#ffd890",transparent:!0,depthWrite:!1,blending:Mi,opacity:0}));lt.scale.set(1.6,1.6,1),lt.position.set(ce,4.2,Re),Z.add(lt),Ne.push({bulb:Ve,pool:tt,halo:lt})}let _e=v("#6b5640"),Fe=v("#5f7a4a"),A=v("#4b6340");for(let[P,z,Q]of[[-14.2,-6.4,1],[-14.6,6.2,.9],[14.3,-6.2,1.1],[14.6,6.3,.95],[-2.5,-9.3,.85],[6.5,-9.4,1]]){m(.12*Q,.17*Q,1.7*Q,P,.85*Q,z,_e,r,8);for(let[Z,ce,Re]of[[1.9,.95,Fe],[2.6,.7,A]]){let Ve=new Rt(new cr(ce*Q,1),Re);Ve.position.set(P,Z*Q,z),Ve.castShadow=!0,r.add(Ve)}}for(let P=-11;P<12;P+=2.2)f(1.6,.5,.6,P,.25,-8.6,A);let y=["#b8322a","#2f5d8a","#e6e4dc","#9ea3a6","#2b2e31","#3f6b4a","#6fa3b8","#7a2a35","#c9b48a"],k=["sedan","suv","hatch","pickup"],pe=new zt({color:"#1c2a33",roughness:.12,metalness:.55}),ne=v("#161818",{roughness:.9}),be=v("#c3c6c4",{metalness:.7,roughness:.35}),ve=v("#1c1f1e",{roughness:.6}),ee=v("#f0efe6"),ae=(P,z,Q,Z,ce=.05)=>{let Re=new ns(P.map(([lt,xt])=>new ge(lt,xt))),Ve=new lr(Re,{depth:z,bevelEnabled:ce>0,bevelThickness:ce,bevelSize:ce,bevelSegments:2,curveSegments:4});Ve.translate(0,0,-z/2),Ve.rotateY(-Math.PI/2);let tt=new Rt(Ve,Q);return tt.castShadow=!0,tt.receiveShadow=!0,Z.add(tt),tt},Ae={sedan:{L:2.9,W:1.5,r:.31,wu:.98,body:[[-1.45,.3],[1.45,.3],[1.48,.52],[1.36,.7],[.55,.8],[-1,.82],[-1.42,.76],[-1.48,.5]],cabin:[[.52,.79],[.06,1.2],[-.62,1.2],[-1,.81]],roof:[.02,-.6,1.2],lights:.58},suv:{L:3.05,W:1.58,r:.37,wu:1,body:[[-1.52,.36],[1.52,.36],[1.55,.64],[1.42,.9],[.7,.96],[-1.5,.98],[-1.55,.62]],cabin:[[.68,.95],[.3,1.48],[-1.32,1.48],[-1.46,.98]],roof:[.26,-1.3,1.48],lights:.74,rails:!0},hatch:{L:2.5,W:1.46,r:.29,wu:.82,body:[[-1.25,.28],[1.25,.28],[1.28,.5],[1.16,.68],[.42,.78],[-1.22,.82],[-1.28,.5]],cabin:[[.4,.77],[-.02,1.22],[-1,1.22],[-1.2,.82]],roof:[-.04,-.98,1.22],lights:.56},pickup:{L:3.3,W:1.56,r:.36,wu:1.1,body:[[-1.65,.36],[1.65,.36],[1.68,.62],[1.55,.86],[.8,.9],[-1.65,.9],[-1.68,.6]],cabin:[[.78,.89],[.42,1.42],[-.2,1.42],[-.28,.9]],roof:[.38,-.2,1.42],lights:.7,bed:!0}},D=[],re=[];function te(P){let z=k[P%k.length],Q=Ae[z],Z=y[P],ce=new $t;ce.name=`auto-${P+1}`;let Re=new zt({color:Z,roughness:.35,metalness:.35});x(ae(Q.body,Q.W,Re,ce),"auto"),x(ae(Q.cabin,Q.W-.16,pe,ce,.04),"auto");let[Ve,tt,lt]=Q.roof;if(f(Q.W-.12,.07,Math.abs(Ve-tt)+.06,0,lt+.035,(Ve+tt)/2,Re,ce),f(Q.W-.1,(lt-Q.cabin[0][1])*.92,.09,0,(lt+Q.cabin[0][1])/2,(Ve+tt)/2+.05,Re,ce,!1),Q.rails)for(let sn of[-.6,.6])f(.05,.06,Math.abs(Ve-tt),sn,lt+.1,(Ve+tt)/2,ve,ce,!1);if(Q.bed){for(let sn of[-Q.W/2+.05,Q.W/2-.05])f(.08,.3,1.25,sn,1.05,-1,Re,ce);f(Q.W-.05,.3,.08,0,1.05,-1.62,Re,ce),f(Q.W-.1,.03,1.25,0,.92,-1,ve,ce,!1)}let xt=Q.L/2;f(Q.W+.06,.16,.12,0,.38,xt+.05,ve,ce,!1),f(Q.W+.06,.16,.12,0,.38,-xt-.05,ve,ce,!1),f(.6,.14,.05,0,Q.lights-.06,xt+.06,ve,ce,!1),f(.42,.13,.03,0,.5,-xt-.07,ee,ce,!1);let Zt=new zt({color:"#fff8e2",emissive:"#fff1c2",emissiveIntensity:.35}),Pi=new zt({color:"#7a1410",emissive:"#ff2a1a",emissiveIntensity:.25});for(let sn of[-1,1])f(.34,.12,.05,sn*(Q.W/2-.24),Q.lights,xt+.04,Zt,ce,!1),f(.32,.12,.05,sn*(Q.W/2-.22),Q.lights,-xt-.04,Pi,ce,!1),f(.08,.08,.16,sn*(Q.W/2+.06),Q.cabin[0][1]+.06,Q.cabin[0][0]-.12,Re,ce,!1);let Ma=[];for(let sn of[-1,1])for(let na of[Q.wu,-Q.wu]){let Nn=new $t;Nn.position.set(sn*(Q.W/2-.04),Q.r,na),ce.add(Nn);let rn=new Rt(new ua(Q.r,Q.r,.24,18),ne);rn.rotation.z=Math.PI/2,Nn.add(rn);let Dn=new Rt(new ua(Q.r*.55,Q.r*.55,.25,10),be);Dn.rotation.z=Math.PI/2,Nn.add(Dn),Ma.push(Nn)}let qt=new Rt(new jn(2.2,4.4),new Zn({map:M,transparent:!0,opacity:0,depthWrite:!1,blending:Mi}));return qt.rotation.x=-Math.PI/2,qt.position.set(0,.07,xt+2.3),ce.add(qt),Object.assign(ce.userData,{aforoCar:!0,wheels:Ma,r:Q.r,head:Zt,tail:Pi,beam:qt,type:z,color:Z}),r.add(ce),ce}for(let P=0;P<9;P++){let z=te(P);z.position.set(xd(P),0,vd(P)),P>=5&&(z.rotation.y=Math.PI),z.visible=!1,D.push(z),re.push({position:z.position.clone(),rotation:z.rotation.y})}let Ee=0,Se=!1,Me=0,Ke=0,rt="perspectiva",me=null,Je=!1,nt=null,Oe=0,ft=new Map;function Ot(P,z){let Q=D[P];Q.position.copy(z?re[P].position:Bh),Q.rotation.y=z?re[P].rotation:-Math.PI/2,Q.visible=z,ft.delete(P)}function _n(P){Ee=P,ft.clear(),oe.rotation.x=0,D.forEach((z,Q)=>{z.position.copy(re[Q].position),z.rotation.y=re[Q].rotation,z.visible=P<=9&&Q<P})}function Pr(P,z){if(P>9||z>9||Math.abs(z-P)!==1)return;Ee=z;let Q=z>P,Z=Q?P:z,ce=D[Z];if(a()){Ot(Z,Q);return}ce.visible||ce.position.copy(Bh);let Re=[ce.position.clone()],Ve=new U(ce.position.x,0,0);Re.at(-1).distanceTo(Ve)>.001&&Re.push(Ve);let tt=Q?re[Z].position:Bh,lt=new U(tt.x,0,0);Re.at(-1).distanceTo(lt)>.001&&Re.push(lt),Re.at(-1).distanceTo(tt)>.001&&Re.push(tt.clone()),ce.visible=!0,ft.set(Z,{points:Re,entering:Q,start:performance.now()+250,last:ce.position.clone()}),Je&&(nt={i:Z})}let ji=new U,$l=new U;function Ir(P){for(let[z,Q]of ft){let Z=Math.max(0,P-Q.start)*.008,ce=!0;for(let tt=1;tt<Q.points.length;tt++){let lt=Q.points[tt-1],xt=Q.points[tt],Zt=lt.distanceTo(xt);if(Z<Zt){D[z].position.lerpVectors(lt,xt,Z/Zt),D[z].rotation.y=Math.abs(xt.x-lt.x)>.001?xt.x>lt.x?Math.PI/2:-Math.PI/2:re[z].rotation,ce=!1;break}Z-=Zt}let Re=D[z],Ve=Re.position.distanceTo(Q.last);if(Ve>0){ji.set(Math.sin(Re.rotation.y),0,Math.cos(Re.rotation.y));let tt=Math.sign(ji.dot($l.copy(Re.position).sub(Q.last)))||1;for(let lt of Re.userData.wheels)lt.rotation.x+=tt*Ve/Re.userData.r;Q.last.copy(Re.position)}ce&&Ot(z,Q.entering)}}let vs=()=>{if(a()){for(let[P,z]of ft)Ot(P,z.entering);oe.rotation.x=0;for(let P of Object.values(at))P.pulses=[],P.pool.forEach(z=>{z.visible=!1})}};n.addEventListener("change",vs);let Gt=0,Cn=0,Xn={sky:["#7fa3bd","#cfdad6"],fog:"#c3cfcb",hemi:2.1,sun:3,sunColor:"#fff1d2",ground:"#3a4436"},qn={sky:["#050a18","#1b2740"],fog:"#0d1424",hemi:.5,sun:.6,sunColor:"#9fb6ff",ground:"#1a201c"},ya=new ut,Nr=new ut,Ci=(P,z,Q)=>ya.set(P).lerp(Nr.set(z),Q).getStyle();function li(P){let z=c.getContext("2d"),Q=z.createLinearGradient(0,0,0,256);Q.addColorStop(0,Ci(Xn.sky[0],qn.sky[0],P)),Q.addColorStop(1,Ci(Xn.sky[1],qn.sky[1],P)),z.fillStyle=Q,z.fillRect(0,0,4,256),h.needsUpdate=!0,r.fog.color.set(Ci(Xn.fog,qn.fog,P)),p.intensity=Ri.lerp(Xn.hemi,qn.hemi,P),u.intensity=Ri.lerp(Xn.sun,qn.sun,P),u.color.set(Ci(Xn.sunColor,qn.sunColor,P)),w.color.set(Ci(Xn.ground,qn.ground,P)),he.emissiveIntensity=.1+P*2.6,Xe.opacity=P*.6;for(let Z of Ne)Z.halo.material.opacity=P*.9;j.emissive.set("#a88a3c"),j.emissiveIntensity=P*.9,Ue.material.emissiveIntensity=.4+P*1.5;for(let Z of D)Z.userData.head.emissiveIntensity=.35+P*1.8,Z.userData.tail.emissiveIntensity=.25+P*1.4}li(0);let Dr={perspectiva:{dir:[.3,.92,.8],box:[[-13.5,0,-8.6],[12.4,1.2,12.2]],margin:1},planta:{dir:[0,1,1e-4],box:[[-13.5,0,-8.6],[12.4,0,12.2]],margin:1.02},caseta:{dir:[.78,.55,1],box:[[-13.6,0,-5.6],[-7.6,2.9,11.2]],margin:1.02},totem:{dir:[Math.sin(Wn.yaw),.26,Math.cos(Wn.yaw)],box:[[Wn.x-1.9,1.2,Wn.z-.3],[Wn.x+1.9,5.6,Wn.z+.3]],margin:1.1}};function Sa(){let P=i.clientWidth||1,z=i.clientHeight||1;return{w:P,h:z,vw:Math.max(1,P-Me),vh:Math.max(1,z-Ke)}}let ea=new nn;function Jl(P){let z=Dr[P],{vw:Q,vh:Z,h:ce}=Sa(),[Re,Ve]=z.box,tt=new U((Re[0]+Ve[0])/2,(Re[1]+Ve[1])/2,(Re[2]+Ve[2])/2),lt=new U(...z.dir).normalize(),xt=Math.tan(Ri.degToRad(o.fov)/2)/z.margin,Zt=ce+Ke,Pi=xt*Z/Zt,Ma=xt*Q/Zt,qt=[];for(let rn of[Re[0],Ve[0]])for(let Dn of[Re[1],Ve[1]])for(let Ii of[Re[2],Ve[2]])qt.push(new U(rn,Dn,Ii));let sn=rn=>{ea.position.copy(tt).addScaledVector(lt,rn),ea.lookAt(tt),ea.updateMatrixWorld();let Dn=ea.matrixWorldInverse;return qt.every(Ii=>{let _s=Ii.clone().applyMatrix4(Dn),jl=-_s.z;return jl>.5&&Math.abs(_s.x/jl)<=Ma&&Math.abs(_s.y/jl)<=Pi})},na=2,Nn=300;for(let rn=0;rn<40;rn++){let Dn=(na+Nn)/2;sn(Dn)?Nn=Dn:na=Dn}return{pos:tt.clone().addScaledVector(lt,Nn),target:tt}}function Zl(P,z,Q=900){if(a()||Q===0){o.position.copy(P),l.target.copy(z),o.lookAt(z),l.update(),me=null;return}me={p0:o.position.clone(),t0:l.target.clone(),p1:P,t1:z,start:performance.now(),dur:Q}}function Li(P,z=900){if(!Dr[P])return;rt=P,nt&&(nt=null,t?.(!1)),l.enabled=!0;let Q=Jl(P);Zl(Q.pos,Q.target,z)}let Or=P=>P<.5?4*P*P*P:1-Math.pow(-2*P+2,3)/2,E=new U,F=new U,$=new U(3.2,6.2,4.2);function q(P){if(nt&&Je&&!a()){let z=D[nt.i],Q=ft.get(nt.i);if(Q){nt.on||(nt.on=!0,t?.(!0)),l.enabled=!1,me=null,Oe=P+1200;let Z=Q.points.at(-1).clone().sub(z.position),ce=Z.lengthSq()>.01?Z.normalize():ji.set(Math.sin(z.rotation.y),0,Math.cos(z.rotation.y));E.copy(z.position).addScaledVector(ce,-7.5).add($),F.copy(z.position).addScaledVector(ce,2).setY(.6),o.position.lerp(E,.06),l.target.lerp(F,.1),o.lookAt(l.target);return}P>Oe&&(nt=null,t?.(!1),Li(rt,1300));return}if(me){let z=Math.min(1,(P-me.start)/me.dur),Q=Or(z);o.position.lerpVectors(me.p0,me.p1,Q),l.target.lerpVectors(me.t0,me.t1,Q),o.lookAt(l.target),z>=1&&(me=null);return}l.update()}function K(){let{w:P,h:z}=Sa();s.setSize(P,z,!1);let Q=P+Me,Z=z+Ke;o.aspect=Q/Z,Me>0||Ke>0?o.setViewOffset(Q,Z,Me,Ke,P,z):o.clearViewOffset(),o.updateProjectionMatrix()}let De=0,He=0,Le=new ResizeObserver(()=>{let{w:P,h:z}=Sa();P===De&&z===He||(De=P,He=z,K(),nt||Li(rt,0))});Le.observe(i),K(),Li("perspectiva",0);let Pe=null,$e=280,ot=900;function mt(P,z){let Q=at[P];Q.count++,!a()&&(Q.pulses.push({t0:performance.now()+z}),Q.pulses.length>Q.pool.length&&Q.pulses.shift())}function Ye(P){let z=P.q;z==null?(Ee!==0||ft.size)&&_n(0):z!==Ee&&_n(z),V.forEach((Z,ce)=>{let Re=z!=null&&z<=9&&ce<z;Z.material.color.set(Re?"#e4c251":"#7fd18b"),Z.material.emissive.set(Re?"#5a4508":"#1d5a27")});for(let Z of"abcdefg")R[Z].material=P.segments.includes(Z)?L:ze;for(let[Z,ce]of Object.entries(Ie)){let Re=P[Z]===1;ce.led.material=Re?ce.on:ce.off,ce.halo.material.opacity=Re?.95:0}ye.draw(z==null?"Q INDEFINIDO":z>9?"INV\xC1LIDO":z===9?"LLENO":`LIBRES ${9-z}`,z===9?"#ff6b5e":"#e4c251");let Q={"cable-E":P.ENTRADA,"cable-S":P.SALIDA,"cable-CLK":P.CLK,"cable-LE":P.LE,"cable-LS":P.LS,"cable-UP":P.UP,"cable-DN":P.DN,"cable-Q":z?1:0,"cable-SEG":P.segments?1:0};for(let[Z,ce]of Object.entries(at))ce.level=Q[Z]===1?1:0,ce.tubeMat.emissiveIntensity=ce.level?1.1:.05,ce.tubeMat.color.set(ce.level?ce.color:"#2f3530");if(Pe){let Z=[];if(P.ENTRADA===1&&Pe.ENTRADA!==1&&(Z.push("cable-E"),vt.ENTRADA.press=1),P.SALIDA===1&&Pe.SALIDA!==1&&(Z.push("cable-S"),vt.SALIDA.press=1),P.CLK===1&&Pe.CLK!==1&&(Z.push("cable-CLK"),vt.CLK.press=1),P.LE!==Pe.LE&&Z.push("cable-LE"),P.LS!==Pe.LS&&Z.push("cable-LS"),P.UP!==Pe.UP&&Z.push("cable-UP"),P.DN!==Pe.DN&&Z.push("cable-DN"),P.q!==Pe.q&&Z.push("cable-Q"),P.segments!==Pe.segments&&Z.push("cable-SEG"),Z.length){let ce=Math.min(...Z.map(Re=>at[Re].stage));for(let Re of Z)mt(Re,(at[Re].stage-ce)*$e)}}Pe={...P},i.setAttribute("aria-label",`Estacionamiento 3D: ${z!=null&&z<=9?z:"estado indefinido"} de 9 plazas ocupadas. Autos, barrera y pulsos son representaci\xF3n did\xE1ctica; el aforo cambia en el flanco de reloj.`)}function gt(P){for(let z of Object.values(at))z.pool.forEach(Q=>{Q.visible=!1}),z.pulses=z.pulses.filter(Q=>P-Q.t0<ot),z.pulses.forEach((Q,Z)=>{let ce=(P-Q.t0)/ot;if(ce<0)return;let Re=z.pool[Z];Re.visible=!0,z.path.getPointAt(Math.min(1,ce),Re.position),Re.position.y+=.12});for(let z of Object.values(vt))z.press=Math.max(0,z.press-.05),z.cap.position.y=.47-z.press*.12,z.cap.material.emissiveIntensity=.15+z.press*1.2}let It=new gr,wt=new ge,bt=null,Ut=null,qe=P=>{bt=P},Xt=()=>{bt=null,Ut&&(Ut=null,e?.(null))};s.domElement.addEventListener("pointermove",qe),s.domElement.addEventListener("pointerleave",Xt);let yt=P=>{for(let z=P;z;z=z.parent)if(z.visible===!1&&!z.userData.info?.startsWith?.("cable"))return!1;return!0};function ci(){if(!bt)return;let P=bt;bt=null;let z=s.domElement.getBoundingClientRect();wt.set((P.clientX-z.left)/z.width*2-1,-((P.clientY-z.top)/z.height)*2+1),It.setFromCamera(wt,o);let Q=It.intersectObjects(T,!1).find(ce=>ce.object.userData.info.startsWith("cable")||yt(ce.object)),Z=Q?Q.object.userData.info:null;s.domElement.style.cursor=Z?"help":"",(Z||Ut)&&(Ut=Z,e?.(Z?{key:Z,x:P.clientX,y:P.clientY}:null))}let Ft=!0,ta=0,Ln=performance.now();function Kn(){if(Se)return;let P=performance.now(),z=Math.min(.1,(P-Ln)/1e3);Ln=P,Gt!==Cn&&(Gt=a()?Cn:Ri.clamp(Gt+Math.sign(Cn-Gt)*z*1.4,0,1),Math.abs(Gt-Cn)<.01&&(Gt=Cn),li(Gt)),Ir(P),gt(P);for(let[Z,ce]of D.entries())ce.userData.beam.material.opacity=ft.has(Z)?.6*Gt:0;let Q=ft.size?-Math.PI*.43:0;oe.rotation.x=a()?0:Ri.lerp(oe.rotation.x,Q,.12),q(P),ci(),s.render(r,o),ta++}return s.setAnimationLoop(Kn),{update:Ye,accepted:Pr,reset(){_n(0)},sync(P){_n(P??0)},setPreset:Li,setCinematic(P){Je=!!P,!Je&&nt&&(nt=null,t?.(!1),Li(rt,900))},setNight(P,z=!1){Cn=P?1:0,(z||a())&&(Gt=Cn,li(Gt))},setInset(P,z=0){let Q=Math.max(0,Math.round(P)),Z=Math.max(0,Math.round(z));Q===Me&&Z===Ke||(Me=Q,Ke=Z,K(),nt||Li(rt,500))},setActive(P){P!==Ft&&(Ft=P,s.setAnimationLoop(P?Kn:null),P&&(Ln=performance.now(),K()))},stats(){return{webgl:s.getContext()instanceof WebGL2RenderingContext,drawCalls:s.info.render.calls,triangles:s.info.render.triangles,visibleCars:D.filter(P=>P.visible).length,targetCars:Ee<=9?Ee:0,movingCars:ft.size,slots:V.length,night:Cn===1,nightLevel:Gt,preset:rt,cinematic:Je,following:!!nt?.on,active:Ft,frames:ta,pulses:Object.fromEntries(Object.entries(at).map(([P,z])=>[P,z.count])),activePulses:Object.values(at).reduce((P,z)=>P+z.pulses.length,0),canvas:{w:s.domElement.width,h:s.domElement.height},pixelRatio:s.getPixelRatio(),segments:Object.entries(R).filter(([,P])=>P.material===L).map(([P])=>P).join(""),leds:Object.fromEntries(Object.entries(Ie).map(([P,z])=>[P,z.led.material===z.on?1:0])),carTypes:D.map(P=>P.userData.type),carColors:D.map(P=>P.userData.color)}},dispose(){Se=!0,ft.clear(),n.removeEventListener("change",vs),Le.disconnect(),s.domElement.removeEventListener("pointermove",qe),s.domElement.removeEventListener("pointerleave",Xt),l.dispose(),s.setAnimationLoop(null),s.dispose()}}}var ds=[["CLK","#ff8f5e"],["ENTRADA","#f1c84a"],["SALIDA","#6fcff5"],["LE","#f1c84a"],["LS","#6fcff5"],["UP","#9be27a"],["DN","#ff9f9f"],["Q3","#e9e6cf"],["Q2","#e9e6cf"],["Q1","#e9e6cf"],["Q0","#e9e6cf"],["Q","#e4c251","bus"],["LLENO","#ff5a4e"],["VACIO","#3ee06a"],["CONFLICTO","#ffb020"],["RECHAZO","#ff7a1a"]],M_={VACIO:"VAC\xCDO",Q:"Q (dec)"},bd=4e3;function yd(i,{onCursor:e}={}){let t=[],n=30,a=0,s=!0,r=null,o=!0,l=!1,c=null,h=m=>getComputedStyle(document.documentElement).getPropertyValue(m).trim();function p(m){let g={step:t.length?t.at(-1).step+1:0,t:performance.now()};for(let[S]of ds)g[S]=S==="Q"?m.q:m[S];let b=t.at(-1);return b&&ds.every(([S])=>b[S]===g[S])?!1:(t.push(g),t.length>bd&&t.splice(0,t.length-bd),o=!0,!0)}function u(){let m=Math.min(devicePixelRatio||1,2),g=i.clientWidth,b=i.clientHeight;(i.width!==Math.round(g*m)||i.height!==Math.round(b*m))&&(i.width=Math.round(g*m),i.height=Math.round(b*m));let S=Math.max(118,Math.min(170,g*.11)),M=34,w=(b-M-8)/ds.length,I=g-S-14,C=Math.max(1,Math.floor(I/n));return{dpr:m,w:g,h:b,labelW:S,top:M,rowH:w,plotW:I,visibleSteps:C}}function d(m){let g=Math.max(0,t.length-m.visibleSteps);return s&&(a=g),a=Math.max(0,Math.min(a,g)),g}function v(){let m=u(),g=i.getContext("2d");g.setTransform(m.dpr,0,0,m.dpr,0,0);let b=d(m),S=h("--chrono-bg")||"#141815";g.fillStyle=S,g.fillRect(0,0,m.w,m.h);let M=Math.round(Math.max(13,Math.min(17,m.rowH*.42)));g.font=`600 ${Math.max(11,M-3)}px Consolas, "Cascadia Code", monospace`,g.textAlign="center",g.textBaseline="middle";let _=Math.max(1,Math.ceil(56/n));for(let I=0;I<=m.visibleSteps;I++){let C=a+I,O=m.labelW+I*n;if(C>t.length)break;g.strokeStyle=C%_===0?"rgba(233,230,207,0.12)":"rgba(233,230,207,0.04)",g.beginPath(),g.moveTo(O+.5,m.top-6),g.lineTo(O+.5,m.h-6),g.stroke(),C%_===0&&C<t.length&&(g.fillStyle="#9aa294",g.fillText(String(t[C].step),O+n/2,15))}g.textAlign="left",g.fillStyle="#9aa294",g.fillText("paso",10,15);let w=r!=null&&t[r]?t[r]:t.at(-1);if(ds.forEach(([I,C,O],B)=>{let H=m.top+B*m.rowH,N=H+m.rowH*.2,G=H+m.rowH*.8;if(B%2===0&&(g.fillStyle="rgba(255,255,255,0.025)",g.fillRect(0,H,m.w,m.rowH)),g.fillStyle="#e9e6cf",g.font=`700 ${M}px "Segoe UI", Arial, sans-serif`,g.textAlign="left",g.textBaseline="middle",g.fillText(M_[I]||I,10,H+m.rowH/2),w){let W=w[I];g.font=`700 ${M}px Consolas, "Cascadia Code", monospace`,g.textAlign="right",g.fillStyle=W===1||O==="bus"&&W!=null?C:"#7d857a",g.fillText(W==null?"x":String(W),m.labelW-10,H+m.rowH/2)}if(g.save(),g.beginPath(),g.rect(m.labelW,H,m.plotW,m.rowH),g.clip(),O==="bus"){let W=a;for(let V=a;V<=Math.min(t.length,a+m.visibleSteps+1);V++)if(V===t.length||V===a+m.visibleSteps+1||t[V][I]!==t[W][I]){if(V>W){let Y=m.labelW+(W-a)*n+1,J=m.labelW+(V-a)*n-1,oe=(N+G)/2,Ue=Math.min(5,(J-Y)/3);g.beginPath(),g.moveTo(Y,oe),g.lineTo(Y+Ue,N),g.lineTo(J-Ue,N),g.lineTo(J,oe),g.lineTo(J-Ue,G),g.lineTo(Y+Ue,G),g.closePath(),g.fillStyle="rgba(228,194,81,0.16)",g.fill(),g.strokeStyle=C,g.lineWidth=2,g.stroke(),J-Y>M*.9&&(g.fillStyle="#f4efcf",g.textAlign="center",g.font=`700 ${M}px Consolas, monospace`,g.fillText(t[W][I]==null?"x":String(t[W][I]),(Y+J)/2,oe+1))}W=V}}else{g.beginPath();let W=null;for(let V=a;V<Math.min(t.length,a+m.visibleSteps+1);V++){let de=t[V][I],Y=de===1?N:G,J=m.labelW+(V-a)*n,oe=J+n;de===1&&(g.fillStyle=C+"2e",g.fillRect(J,N,n,G-N)),W==null?g.moveTo(J,Y):W!==Y&&g.lineTo(J,Y),g.lineTo(oe,Y),W=Y}g.strokeStyle=C,g.lineWidth=2.2,g.stroke()}g.restore(),g.strokeStyle="rgba(233,230,207,0.08)",g.beginPath(),g.moveTo(0,H+m.rowH+.5),g.lineTo(m.w,H+m.rowH+.5),g.stroke()}),g.strokeStyle="rgba(228,194,81,0.5)",g.beginPath(),g.moveTo(m.labelW+.5,0),g.lineTo(m.labelW+.5,m.h),g.stroke(),r!=null&&r>=a&&r<a+m.visibleSteps+1){let I=m.labelW+(r-a+.5)*n;g.strokeStyle="#ffffff",g.setLineDash([4,4]),g.lineWidth=1.5,g.beginPath(),g.moveTo(I,m.top-8),g.lineTo(I,m.h),g.stroke(),g.setLineDash([])}return t.length||(g.fillStyle="#c3c8b8",g.textAlign="center",g.font=`600 ${M+2}px "Segoe UI", sans-serif`,g.fillText("Sin muestras todav\xEDa: usa ENTRADA, SALIDA o CLK.",m.labelW+m.plotW/2,m.h/2)),o=!1,{maxStart:b,visibleSteps:m.visibleSteps}}function T(){if(l&&o){let m=v();e?.({cursor:r,start:a,total:t.length,follow:s,...m,px:n})}requestAnimationFrame(T)}requestAnimationFrame(T),new ResizeObserver(()=>{o=!0}).observe(i);let x=m=>{let g=u(),b=i.getBoundingClientRect(),S=m.clientX-b.left;if(S<g.labelW)return null;let M=a+Math.floor((S-g.labelW)/n);return M<t.length?M:null};i.addEventListener("pointermove",m=>{if(c){let b=Math.round((c.x-m.clientX)/n);s=!1,a=Math.max(0,c.start+b),o=!0;return}let g=x(m);g!==r&&(r=g,o=!0)}),i.addEventListener("pointerleave",()=>{r=null,c=null,o=!0}),i.addEventListener("pointerdown",m=>{c={x:m.clientX,start:a},i.setPointerCapture?.(m.pointerId)}),i.addEventListener("pointerup",()=>{c=null}),i.addEventListener("wheel",m=>{m.preventDefault(),m.ctrlKey||m.metaKey?f.zoom(m.deltaY<0?1.25:.8):(s=!1,a=Math.max(0,a+Math.sign(m.deltaY||m.deltaX)*Math.max(1,Math.round(180/n))),o=!0)},{passive:!1});let f={record:p,samples:()=>t,count:()=>t.length,setVisible(m){l=m,o=!0},zoom(m){n=Math.max(6,Math.min(120,n*m)),o=!0},fit(){let m=u();n=Math.max(4,Math.min(120,m.plotW/Math.max(1,t.length))),s=!0,o=!0},scrollTo(m){let g=u();s=m>=.999,a=Math.round(m*Math.max(0,t.length-g.visibleSteps)),o=!0},follow(){s=!0,o=!0},clear(m){t.length=0,r=null,a=0,s=!0,m&&p(m),o=!0},state:()=>({count:t.length,pxPerStep:n,start:a,follow:s,cursor:r}),redraw(){o=!0},csv(){return[["paso",...ds.map(([g])=>g==="Q"?"Q_dec":g)].join(","),...t.map(g=>[g.step,...ds.map(([b])=>g[b]==null?"x":g[b])].join(","))].join(`\r
`)},png(){return v(),i.toDataURL("image/png")}};return f}var Qn=[{title:"Reinicio",text:"RESET es as\xEDncrono: el contador vuelve a 0000 sin esperar al reloj y se borran LE, LS, CONFLICTO y RECHAZO. El estacionamiento empieza vac\xEDo, por eso VAC\xCDO = 1.",run:async i=>{i.reset()},expect:{q:0,VACIO:1}},{title:"Llega un auto",text:"ENTRADA env\xEDa un pulso con CLK = 0. El latch SR del bloque captura lo memoriza: LE = 1 aunque el bot\xF3n ya se solt\xF3. El conteo sigue en 0: nada cambia hasta el flanco de reloj.",run:async i=>{i.entry()},expect:{q:0,LE:1,UP:1}},{title:"Flanco de reloj",text:"CLK sube de 0 a 1. Como LE = 1, el control activa UP y los flip-flops JK pasan de 0000 a 0001: el display muestra 1. El mismo flanco consume la solicitud (LE vuelve a 0).",run:async i=>{i.clock()},expect:{q:1,LE:0}},{title:"Otra entrada",text:"Nueva solicitud y nuevo flanco: 0001 \u2192 0010. Cada solicitud aceptada suma exactamente uno, sin importar cu\xE1nto dure el pulso.",run:async(i,e)=>{i.entry(),await e(1300),i.clock()},expect:{q:2}},{title:"Sale un auto",text:"SALIDA captura LS = 1. En el flanco el control activa DN y el contador baja de 2 a 1.",run:async(i,e)=>{i.exit(),await e(1300),i.clock()},expect:{q:1}},{title:"Entrada y salida a la vez",text:"LE = LS = 1 en el mismo flanco: el control no activa UP ni DN y el bloque eventos registra CONFLICTO = 1. El aforo se mantiene en 1.",run:async(i,e)=>{i.both(),await e(1300),i.clock()},expect:{q:1,CONFLICTO:1}},{title:"Rechazo con el estacionamiento vac\xEDo",text:"RESET deja el aforo en 0. Una SALIDA con VAC\xCDO = 1 no puede restar: DN queda en 0 y el flanco marca RECHAZO = 1.",run:async(i,e)=>{i.reset(),await e(1100),i.exit(),await e(1300),i.clock()},expect:{q:0,RECHAZO:1}},{title:"Llenar hasta 9",text:"Nueve entradas seguidas, cada una con su flanco: 1, 2, \u2026 9. Al llegar a 1001 (9) el bloque estado enciende LLENO.",run:async(i,e)=>{for(let t=0;t<9;t++)i.entry(),await e(260),i.clock(),await e(420)},expect:{q:9,LLENO:1}},{title:"Rechazo con el estacionamiento lleno",text:"Con LLENO = 1 una nueva ENTRADA no se cuenta: UP queda en 0, el aforo sigue en 9 y el flanco marca RECHAZO = 1.",run:async(i,e)=>{i.entry(),await e(1300),i.clock()},expect:{q:9,RECHAZO:1}},{title:"Fin: reinicio",text:"RESET vuelve todo a 0. Repite la demo o prueba t\xFA: E entrada, S salida, C reloj, R reset.",run:async i=>{i.reset()},expect:{q:0,VACIO:1}}];function Sd({actions:i,logic:e,onState:t,dwellFor:n=a=>Math.max(6500,a.text.length*38)}){let a=-1,s=0,r=!1,o=!1,l=0,c=null,h=!1,p=()=>({active:a>=0,index:a,total:Qn.length,playing:r,running:o,step:Qn[a]??null,finishedAt:l,dwell:a>=0?n(Qn[a]):0}),u=()=>t?.(p());function d(m,g){return new Promise(b=>{if(h||m<=0){b(g===s);return}setTimeout(()=>b(g===s),m)})}function v(){if(clearTimeout(c),!r||o||a<0)return;let m=Qn[a];c=setTimeout(()=>{r&&!o&&x(a+1)},n(m))}async function T(m,g){o=!0,u();let b=S=>d(S,g);await Qn[m].run(i,async S=>{if(!await b(S))throw Error("cancel")}),g===s&&(o=!1,l=performance.now(),u(),v())}async function x(m){if(clearTimeout(c),m>=Qn.length){f();return}m=Math.max(0,m);let g=++s;if(!(m===0||m===a+1&&!o)){i.quiet(!0),h=!0;try{for(let S=0;S<m;S++)await Qn[S].run(i,async()=>{})}finally{h=!1,i.quiet(!1)}}a=m,o=!1;try{await T(m,g)}catch(S){if(S.message!=="cancel")throw S}}function f(){clearTimeout(c),s++,a=-1,r=!1,o=!1,u()}return{start(){r=!0,x(0)},next(){x(a+1)},prev(){x(Math.max(0,a-1))},toggle(){if(a<0){r=!0,x(0);return}r=!r,u(),v()},pause(){r=!1,clearTimeout(c),u()},exit:f,state:p,verify(m=a){let g=Qn[m]?.expect??{},b=e.snapshot();return Object.entries(g).every(([S,M])=>b[S]===M)}}}var $i={captura:["captura","Memoria de solicitudes. Dos latch SR guardan los pulsos de ENTRADA y SALIDA mientras CLK = 0 y RESET = 0; salen como LE y LS. El flanco de reloj los borra."],latch_SR:["latch_SR","Biestable SR con compuertas NOR. S = 1 fija la salida en 1 y la conserva al soltar el pulso; R = 1 la borra."],control:["control","L\xF3gica combinacional de decisi\xF3n. Con LE, LS, LLENO y VAC\xCDO genera UP (sumar), DN (restar), CONF (LE y LS a la vez) y RECH (entrada en 9 o salida en 0)."],contador_JK:["contador_JK","Contador s\xEDncrono de 4 bits con flip-flops JK. En cada flanco de subida aplica UP o DN; RESET lo lleva a 0000 de forma as\xEDncrona."],logica_JK:["logica_JK","Ecuaciones de excitaci\xF3n J/K de cada bit, simplificadas por mapas de Karnaugh para contar hacia arriba o hacia abajo."],estado:["estado","Detector de extremos: LLENO = 1 cuando Q = 1001 (9) y VAC\xCDO = 1 cuando Q = 0000 (0)."],eventos:["eventos","Registra CONFLICTO y RECHAZO en flip-flops: el indicador se conserva hasta el siguiente flanco o RESET."],bcd_7seg:["bcd_7seg","Decodificador BCD a 7 segmentos: convierte Q3..Q0 en los segmentos a\u2013g del display."],ENTRADA:["ENTRADA (E)","Pulsador de solicitud de entrada. Es un pulso: al soltarlo, la solicitud queda guardada en LE."],SALIDA:["SALIDA (S)","Pulsador de solicitud de salida. Es un pulso: al soltarlo, la solicitud queda guardada en LS."],CLK:["CLK","Reloj del sistema. S\xF3lo el flanco de subida (0 \u2192 1) cambia el conteo; con CLK = 1 la captura est\xE1 bloqueada."],RESET:["RESET","Reinicio as\xEDncrono: Q = 0000, borra LE, LS, CONFLICTO y RECHAZO sin esperar al reloj."],LE:["LE","Latch de entrada: 1 = hay una solicitud de entrada pendiente para el pr\xF3ximo flanco."],LS:["LS","Latch de salida: 1 = hay una solicitud de salida pendiente para el pr\xF3ximo flanco."],UP:["UP","Salida del bloque control: 1 = el pr\xF3ximo flanco suma un auto (s\xF3lo LE, y no LLENO)."],DN:["DN","Salida del bloque control: 1 = el pr\xF3ximo flanco resta un auto (s\xF3lo LS, y no VAC\xCDO)."],Q:["Q3..Q0","Estado del contador en BCD (0000 a 1001). Es el aforo: cu\xE1ntos autos hay dentro."],LLENO:["LLENO","Bloque estado: 1 cuando Q = 9. Bloquea nuevas entradas."],VACIO:["VAC\xCDO","Bloque estado: 1 cuando Q = 0. Bloquea nuevas salidas."],CONFLICTO:["CONFLICTO","Bloque eventos: 1 si en el \xFAltimo flanco hab\xEDa LE = LS = 1. El conteo no cambia."],RECHAZO:["RECHAZO","Bloque eventos: 1 si el \xFAltimo flanco pidi\xF3 entrar con LLENO o salir con VAC\xCDO."],caseta:["Caseta de control","Representaci\xF3n did\xE1ctica de la entrada. Los pulsadores ENTRADA, SALIDA y CLK son los de la interfaz: no hay sensores reales."],barrera:["Barrera","Animaci\xF3n did\xE1ctica: se levanta mientras un auto aceptado entra o sale. No es una salida del circuito."],pulsadores:["Pulsadores","ENTRADA, SALIDA y CLK: las mismas acciones que los botones del panel y las teclas E, S y C."],display:["Display de 7 segmentos","Muestra Q en decimal. Cada segmento a\u2013g lo enciende el bloque bcd_7seg."],totem:["T\xF3tem de aforo","Display de 7 segmentos y LEDs VAC\xCDO, LLENO, CONFLICTO y RECHAZO, conectados a las se\xF1ales reales de la simulaci\xF3n."],plazas:["Plazas","Nueve plazas numeradas. Los autos representan el conteo total, no sensores por plaza."],auto:["Auto","Representaci\xF3n did\xE1ctica del aforo: un auto aceptado recorre el carril cuando el flanco cambia Q."],"cable-E":["Cable ENTRADA \u2192 captura","Un pulso luminoso viaja cuando cambia LE (la solicitud de entrada queda capturada o se consume)."],"cable-S":["Cable SALIDA \u2192 captura","Un pulso luminoso viaja cuando cambia LS."],"cable-CLK":["Cable CLK \u2192 contador","Un pulso viaja en cada flanco de subida del reloj."],"cable-LE":["LE: captura \u2192 control","Solicitud de entrada memorizada. Brilla mientras LE = 1."],"cable-LS":["LS: captura \u2192 control","Solicitud de salida memorizada. Brilla mientras LS = 1."],"cable-UP":["UP: control \u2192 contador","Orden de sumar. Brilla mientras UP = 1."],"cable-DN":["DN: control \u2192 contador","Orden de restar. Brilla mientras DN = 1."],"cable-Q":["Q3..Q0: contador \u2192 bcd_7seg","Bus de 4 bits con el estado. Un pulso viaja cuando cambia Q."],"cable-SEG":["a\u2013g: bcd_7seg \u2192 display","Segmentos del display. Un pulso viaja cuando cambia el n\xFAmero mostrado."]};function ps(i){let e=$i[i];if(!e)return null;let t=n=>String(n).replace(/[&<>]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[a]);return`<strong>${t(e[0])}</strong><span>${t(e[1])}</span>`}var xn=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Md({logic:i,els:e,tooltip:t}){let n=i.engine,a=null,s=[],r=[];function o(f){let m=[["ENTRADA",f.ENTRADA],["SALIDA",f.SALIDA],["CLK",f.CLK],["RESET",f.RESET],["LE",f.LE],["LS",f.LS],["UP",f.UP],["DN",f.DN],["Q3..Q0",[f.Q3,f.Q2,f.Q1,f.Q0].join("")],["Q",f.q??"x"],["LLENO",f.LLENO],["VACIO",f.VACIO],["CONFLICTO",f.CONFLICTO],["RECHAZO",f.RECHAZO]];e.values.innerHTML=m.map(([g,b])=>`<div class="val${b===1?" on":""}" data-info="${g==="Q3..Q0"||g==="Q"?"Q":g}"><dt>${g==="VACIO"?"VAC\xCDO":g}</dt><dd>${xn(b)}</dd></div>`).join("")}function l(){let f=[["main",[]],...s.map((m,g)=>[m,s.slice(0,g+1)])];e.crumbs.innerHTML=f.map(([m,g],b)=>b===f.length-1?`<span aria-current="page">${xn(m)}</span>`:`<button type="button" class="crumb" data-path="${xn(JSON.stringify(g))}">${xn(m)}</button><span aria-hidden="true">\u203A</span>`).join("")}function c(f){Array.isArray(f)||(f=f?[f]:[]);let m=[],g=(b,S)=>{let M=b.label||b.id||b.name||b.circuit||String(b),_=Array.isArray(b.path)?b.path:[...S,M];m.push({name:M,circuit:b.circuit||b.name||M,path:_,depth:_.length}),(b.children||[]).forEach(w=>g(w,_))};return f.forEach(b=>g(b,[])),m}function h(){let f=[{name:"main",circuit:"main",path:[],depth:0},...r.filter(m=>m.path.length)];e.tree.innerHTML=f.map(m=>`<li data-d="${Math.min(4,Number(m.depth)||0)}"><button type="button" class="tree-item${JSON.stringify(m.path)===JSON.stringify(s)?" current":""}" data-path="${xn(JSON.stringify(m.path))}" data-info="${xn(m.circuit)}">${xn(m.name)}${m.circuit!==m.name?` <small>${xn(m.circuit)}</small>`:""}</button></li>`).join("")}function p(f){if(!n)return;s=f,a?.destroy?.(),e.svg.innerHTML="",a=n.api.renderCircuit(e.svg,n.sim,s),a.onEnter?.(g=>p(Array.isArray(g)?g:[...s,g])),a.onHover?.(g=>{if(!g){t.hide();return}if(typeof g=="string"){t.show(ps(g)||`<strong>${xn(g)}</strong>`,u.x,u.y);return}let b=g.circuit||g.label||g.name||g.kind,S=g.label||g.name||g.kind||"",M=$i[b]||$i[String(S).replace(/#\d+$/,"")],_=M?null:n.api.describe?.(b)||n.api.describe?.(g.kind),w=M?M[1]:_?typeof _=="string"?_:_.texto||_.text||"":"",I=g.value!=null&&g.value!==""?` = ${g.value}`:"";t.show(`<strong>${xn(S)}${xn(I)}</strong>${w?`<span>${xn(w)}</span>`:""}`,g.x??u.x,g.y??u.y)}),a.fit?.(),v=T(),l(),h();let m=s.at(-1)||"main";e.help.innerHTML=$i[m]?`<strong>${xn(m)}</strong> \u2014 ${xn($i[m][1])}`:"Pasa el cursor sobre un componente o cable para ver qu\xE9 es. Doble clic en un subcircuito para entrar."}let u={x:0,y:0};e.svg.addEventListener("pointermove",f=>{u.x=f.clientX,u.y=f.clientY}),e.root.addEventListener("click",f=>{let m=f.target.closest("[data-path]");m&&p(JSON.parse(m.dataset.path))});function d(f){if(!n||!a)return;if(a.zoom){a.zoom(f);return}let m=e.svg.viewBox.baseVal;if(!m||!m.width)return;let g=m.x+m.width/2,b=m.y+m.height/2,S=m.width/f,M=m.height/f;e.svg.setAttribute("viewBox",`${g-S/2} ${b-M/2} ${S} ${M}`)}e.zoomIn.onclick=()=>d(1.25),e.zoomOut.onclick=()=>d(.8),e.fit.onclick=()=>{a?.fit?.(),v=T()};let v="",T=()=>{let f=e.svg.getBoundingClientRect();return f.width>0&&f.height>0?`${Math.round(f.width)}x${Math.round(f.height)}`:""};function x(){let f=T();!a||!f||f===v||(v=f,a.fit?.())}if(typeof ResizeObserver=="function"&&new ResizeObserver(()=>requestAnimationFrame(x)).observe(e.svg),n){e.empty.hidden=!0,e.source.textContent="Fuente: Control_Aforo_Estacionamiento.circ (re-simulaci\xF3n fiel del archivo, no Logisim en ejecuci\xF3n)";try{r=c(n.api.listInstances(n.project))}catch{r=[]}p([])}else{e.empty.hidden=!1,e.tree.innerHTML='<li class="tree-wait">Subcircuitos del archivo (se abrir\xE1n cuando cargue el motor):</li>'+["captura","latch_SR","control","estado","contador_JK","logica_JK","eventos","bcd_7seg"].map(f=>`<li><span class="tree-item disabled" data-info="${f}" tabindex="0">${f}</span></li>`).join(""),l();for(let f of[e.zoomIn,e.zoomOut,e.fit])f.disabled=!0;e.source.textContent=`Fuente l\xF3gica actual: ${i.source}. Los valores de la derecha son reales; el dibujo del .circ llega con el motor.`,e.help.textContent="La vista Circuito dibujar\xE1 el archivo .circ con su geometr\xEDa exacta. Mientras tanto, los valores de la simulaci\xF3n se actualizan en vivo."}return{update(f){o(f),a?.update?.()},setActive(f){f&&(a?.update?.(),requestAnimationFrame(x))},path:()=>[...s],hasEngine:!!n}}var ie=i=>document.getElementById(i),Dt=lu(),Cr=[],w_=0,Gh=!1,Xl=Dt.snapshot(),gs="3d",Rn=null;$i.engine=["Fuente l\xF3gica",Dt.kind==="circ"?"Simulaci\xF3n del archivo Control_Aforo_Estacionamiento.circ (re-simulaci\xF3n fiel, no Logisim en ejecuci\xF3n).":"Modelo de ecuaciones del circuito (src/model.js), contrastado con el modelo Python. La vista Circuito usar\xE1 el motor del .circ."];ie("engine-chip").textContent=Dt.kind==="circ"?".circ":"modelo JS";ie("help-source").textContent=`Fuente l\xF3gica de esta compilaci\xF3n: ${Dt.source}.`;var Ji=ie("tooltip"),oi={show(i,e,t){if(!i){oi.hide();return}Ji.innerHTML=i,Ji.hidden=!1;let n=Ji.getBoundingClientRect(),a=14,s=e+18,r=t+18;s+n.width>innerWidth-a&&(s=e-n.width-18),r+n.height>innerHeight-a&&(r=t-n.height-18),Ji.style.left=`${Math.max(a,s)}px`,Ji.style.top=`${Math.max(a,r)}px`},hide(){Ji.hidden=!0}};document.addEventListener("pointerover",i=>{let e=i.target.closest?.("[data-info]");!e||e.closest("#view-3d canvas")||oi.show(ps(e.dataset.info),i.clientX,i.clientY)});document.addEventListener("pointermove",i=>{!Ji.hidden&&i.target.closest?.("[data-info]")&&oi.show(Ji.innerHTML,i.clientX,i.clientY)});document.addEventListener("pointerout",i=>{let e=i.target.closest?.("[data-info]");e&&!e.contains(i.relatedTarget)&&oi.hide()});document.addEventListener("focusin",i=>{let e=i.target.closest?.("[data-info]");if(e&&e.matches(":focus-visible")){let t=e.getBoundingClientRect();oi.show(ps(e.dataset.info),t.left,t.bottom)}});document.addEventListener("focusout",()=>oi.hide());try{Rn=_d(ie("scene"),{onHover:i=>i?oi.show(ps(i.key),i.x,i.y):oi.hide(),onFollow:i=>{ie("follow-badge").hidden=!i,document.body.classList.toggle("following",i)}})}catch(i){ie("scene-error").hidden=!1,console.error(i)}var E_={a:"20,8 80,8 88,16 80,24 20,24 12,16",b:"82,26 90,18 96,26 96,70 88,78 80,70",c:"82,90 90,82 96,90 96,134 88,142 80,134",d:"20,136 80,136 88,144 80,152 20,152 12,144",e:"4,90 12,82 20,90 20,134 12,142 4,134",f:"4,26 12,18 20,26 20,70 12,78 4,70",g:"20,72 80,72 88,80 80,88 20,88 12,80"};ie("segments").innerHTML=Object.entries(E_).map(([i,e])=>`<polygon id="seg-${i}" class="seg" points="${e}"/>`).join("");var Td=["LE","LS","UP","DN","CLK","RESET"];ie("chips").innerHTML=Td.map(i=>`<span class="chip" id="chip-${i}" data-info="${i}">${i}<b>0</b></span>`).join("");var Ad=[["VACIO","VAC\xCDO","green"],["LLENO","LLENO","red"],["CONFLICTO","CONFLICTO","amber"],["RECHAZO","RECHAZO","orange"]];ie("leds").innerHTML=Ad.map(([i,e,t])=>`<span class="led ${t}" id="led-${i}" data-info="${i}"><i></i>${e}<b>0</b></span>`).join("");var vn=yd(ie("chrono"),{onCursor:i=>{ie("ch-info").textContent=`${i.total} muestras${i.cursor!=null?` \xB7 cursor en paso ${vn.samples()[i.cursor]?.step}`:""}`,ie("ch-live").setAttribute("aria-pressed",String(i.follow)),ie("ch-scroll").value=i.maxStart?Math.round(i.start/i.maxStart*1e3):1e3}});vn.record(Xl);var Rd=Md({logic:Dt,tooltip:oi,els:{root:ie("view-circ"),svg:ie("circ-svg"),tree:ie("circ-tree"),values:ie("circ-values"),crumbs:ie("circ-crumbs"),zoomIn:ie("circ-zoom-in"),zoomOut:ie("circ-zoom-out"),fit:ie("circ-fit"),empty:ie("circ-empty"),help:ie("circ-help"),source:ie("circ-source")}}),ri=i=>{ie("feedback").textContent=i};function wd(i,e,t,n){let a=i==="RESET"?"RESET":t.CONFLICTO?"CONFLICTO":t.RECHAZO?"RECHAZO":t.q>e?"ENTRADA":t.q<e?"SALIDA":"RETENCI\xD3N";return Cr.unshift({step:++w_,action:i,before:e,after:t.q,LE:n?.LE??0,LS:n?.LS??0,result:a}),Cr.splice(100),ie("trace-empty").hidden=!0,ie("trace-body").innerHTML=Cr.map(s=>`<tr class="r-${s.result.toLowerCase().replace("\xF3","o")}"><td>${String(s.step).padStart(2,"0")}</td><td>${s.action}</td><td>${s.before??"x"} \u2192 ${s.after??"x"}</td><td>${s.LE} / ${s.LS}</td><td>${s.result}</td></tr>`).join(""),a}var T_={ENTRADA:(i,e)=>`Flanco \u2191: ENTRADA aceptada, ${i} \u2192 ${e}. UP sum\xF3 uno y la solicitud se consumi\xF3.`,SALIDA:(i,e)=>`Flanco \u2191: SALIDA aceptada, ${i} \u2192 ${e}. DN rest\xF3 uno y la solicitud se consumi\xF3.`,CONFLICTO:i=>`Flanco \u2191: CONFLICTO (LE = LS = 1). El aforo se mantiene en ${i}.`,RECHAZO:i=>`Flanco \u2191: RECHAZO (${i===9?"entrada con LLENO":"salida con VAC\xCDO"}). El aforo se mantiene en ${i}.`,RETENCI\u00D3N:i=>`Flanco \u2191 sin solicitudes: el aforo se mantiene en ${i}.`};function A_(i,e){if(e.RESET===1&&i.RESET!==1){wd("RESET",i.q,e),Rn?.reset(),ri("RESET as\xEDncrono: Q = 0000; LE, LS, CONFLICTO y RECHAZO borrados.");return}if(e.CLK===1&&i.CLK!==1&&e.RESET!==1){Et.edges++;let t=wd(Et.auto?"CLK \u2191 (auto)":"CLK \u2191",i.q,e,{LE:i.LE,LS:i.LS});i.q!=null&&e.q!=null&&Math.abs(e.q-i.q)===1&&Rn?.accepted(i.q,e.q),(!Et.auto||t!=="RETENCI\xD3N")&&ri(T_[t](i.q,e.q))}}function Hh(i){let e=i.q,t=e!=null&&e<=9;Rn?.update(i),ie("count").textContent=t?e:"x",ie("aforo-count").textContent=t?e:"x",ie("pill-q").textContent=t?e:"x",ie("aforo-free").textContent=t?e===9?"LLENO":`${9-e} libres`:"\u2014",ie("aforo-pill").classList.toggle("full",e===9),ie("aforo-pill").classList.toggle("empty",e===0);let n=`Aforo ${t?e:"indefinido"} de 9.`;ie("aforo-live").textContent!==n&&(ie("aforo-live").textContent=n),ie("bcd").textContent=[i.Q3,i.Q2,i.Q1,i.Q0].join(" "),ie("display").setAttribute("aria-label",`Display: ${t?e:"indefinido"}`);for(let a of"abcdefg")ie("seg-"+a).classList.toggle("on",i.segments.includes(a));for(let a of Td){let s=ie("chip-"+a);s.classList.toggle("on",i[a]===1),s.querySelector("b").textContent=i[a]}for(let[a]of Ad){let s=ie("led-"+a);s.classList.toggle("on",i[a]===1),s.querySelector("b").textContent=i[a]}ie("clock-state").textContent=`CLK ${i.CLK} \xB7 ${i.RESET?"RESET activo":i.CLK?"captura bloqueada":"captura habilitada"}`,Rd.update(i),vn.record(i)}Dt.onChange(i=>{let e=Xl;Xl=i,!Gh&&(A_(e,i),Hh(i))});var ba=null;function Ql(i,e){if(Dt.get("RESET")===1){ri("Solicitud ignorada: RESET est\xE1 activo.");return}if(Dt.get("CLK")===1){ba={E:(ba?.E||0)|i,S:(ba?.S||0)|e},ri("CLK est\xE1 en 1: la solicitud se enviar\xE1 como pulso en cuanto baje el reloj.");return}Dt.pulse(i,e);let t=Dt.snapshot();Gh||ri(i&&e?`Solicitudes simult\xE1neas retenidas: LE = ${t.LE}, LS = ${t.LS}. En el flanco habr\xE1 CONFLICTO.`:`Solicitud retenida: ${i?"LE":"LS"} = 1. El conteo sigue en ${t.q} hasta el flanco de reloj.`)}function Vh(){if(ba&&Dt.get("CLK")===0){let i=ba;ba=null,Ql(i.E,i.S)}}var si={entry:()=>Ql(1,0),exit:()=>Ql(0,1),both:()=>Ql(1,1),clock:()=>{Dt.cycle(),Vh()},reset:()=>{ba=null,Dt.reset()},quiet(i){if(Gh=i,!i){let e=Dt.snapshot();Rn?.sync(e.q),Hh(e)}}},Et={auto:!1,hz:1,paused:!1,edges:0,timer:null,fallTimer:null};function R_(){clearInterval(Et.timer),clearTimeout(Et.fallTimer),Et.timer=null,Dt.get("CLK")===1&&(Dt.fall(),Vh())}function Wh(){if(R_(),!Et.auto||Et.paused)return;let i=1e3/Et.hz;Et.timer=setInterval(()=>{Dt.get("CLK")!==1&&(Dt.rise(),Et.fallTimer=setTimeout(()=>{Dt.fall(),Vh()},Math.min(i/2,300)))},i)}function Kl(i){Et.auto=i,Et.paused=!1,ie("clk-manual").setAttribute("aria-pressed",String(!i)),ie("clk-auto").setAttribute("aria-pressed",String(i)),ie("auto-row").classList.toggle("enabled",i),ie("clk-pause").disabled=!i,ie("clk-speed").disabled=!i,ie("clk-pause").setAttribute("aria-pressed","false"),ie("clk-pause").textContent="Pausa",Wh(),ri(i?`Reloj autom\xE1tico a ${Et.hz} Hz: cada flanco de subida aplica las solicitudes capturadas.`:"Reloj manual: usa CLK \u2191\u2193 o la tecla C.")}function Cd(){Et.auto&&(Et.paused=!Et.paused,ie("clk-pause").setAttribute("aria-pressed",String(Et.paused)),ie("clk-pause").textContent=Et.paused?"Continuar":"Pausa",Wh(),ri(Et.paused?"Reloj autom\xE1tico en pausa.":"Reloj autom\xE1tico en marcha."))}ie("clk-manual").onclick=()=>Kl(!1);ie("clk-auto").onclick=()=>Kl(!0);ie("clk-pause").onclick=Cd;ie("clk-speed").oninput=()=>{Et.hz=Number(ie("clk-speed").value),ie("clk-speed-out").textContent=`${String(Et.hz).replace(".",",")} Hz`,Wh()};Kl(!1);var kt=Sd({actions:si,logic:Dt,onState:C_});ie("demo-steps").innerHTML=Qn.map((i,e)=>`<span data-i="${e}" title="${i.title}"></span>`).join("");var zh=0;function C_(i){if(ie("demo").hidden=!i.active,document.body.classList.toggle("demo-on",i.active),ie("btn-demo").textContent=i.active?"\u25A0 Salir de la demo":"\u25B6 Demo guiada",!i.active){cancelAnimationFrame(zh),Zi();return}Et.auto&&Kl(!1),ie("demo-kicker").textContent=`Demo guiada \xB7 paso ${i.index+1} de ${i.total}${i.playing?"":" \xB7 en pausa"}`,ie("demo-title").textContent=i.step.title,ie("demo-body").textContent=i.step.text,ie("demo-play").textContent=i.playing?"\u275A\u275A Pausa":"\u25B6 Continuar",ie("demo-play").setAttribute("aria-label",i.playing?"Pausar demo (Espacio)":"Continuar demo (Espacio)"),ie("demo-prev").disabled=i.index===0,ie("demo-next").textContent=i.index===i.total-1?"Terminar \u2713":"Siguiente \u25B6",[...ie("demo-steps").children].forEach((n,a)=>{n.className=a<i.index?"done":a===i.index?"current":""}),cancelAnimationFrame(zh);let e=ie("demo-dwell"),t=()=>{let n=kt.state(),a=n.running||!n.playing?0:Math.min(1,(performance.now()-n.finishedAt)/n.dwell);e.style.transform=`scaleX(${a})`,n.active&&(zh=requestAnimationFrame(t))};t(),Zi()}ie("btn-demo").onclick=()=>kt.state().active?kt.exit():kt.start();ie("demo-prev").onclick=()=>kt.prev();ie("demo-next").onclick=()=>kt.next();ie("demo-play").onclick=()=>kt.toggle();ie("demo-exit").onclick=()=>kt.exit();ie("entry").onclick=si.entry;ie("exit").onclick=si.exit;ie("both").onclick=si.both;ie("clock").onclick=si.clock;ie("reset").onclick=si.reset;function Qh(i){Rn?.setNight(i),ie("day").setAttribute("aria-pressed",String(!i)),ie("night").setAttribute("aria-pressed",String(i)),document.body.classList.toggle("night",i)}ie("day").onclick=()=>Qh(!1);ie("night").onclick=()=>Qh(!0);for(let i of document.querySelectorAll("[data-cam]"))i.onclick=()=>{Rn?.setPreset(i.dataset.cam);for(let e of document.querySelectorAll("[data-cam]"))e.setAttribute("aria-pressed",String(e===i))};ie("cinematic").onchange=()=>{Rn?.setCinematic(ie("cinematic").checked),ri(ie("cinematic").checked?"C\xE1mara cinematogr\xE1fica: seguir\xE1 al pr\xF3ximo auto que entre o salga y luego volver\xE1.":"C\xE1mara cinematogr\xE1fica desactivada.")};var xs=!0,kh={"3d":!0,circ:!1,chrono:!0};function Zi(){let i=matchMedia("(min-width: 900px)").matches,e=ie("panel").getBoundingClientRect(),t=ie("stage").getBoundingClientRect(),n=i&&xs?Math.round(t.right-e.left):0;document.documentElement.style.setProperty("--panel-space",`${n}px`);let a=ie("panel-pill").getBoundingClientRect();document.documentElement.style.setProperty("--pill-space",i&&!xs&&a.width?`${Math.round(t.right-a.left+8)}px`:"0px");let s=ie("demo"),r=i&&!s.hidden?Math.round(t.bottom-s.getBoundingClientRect().top):0;Rn?.setInset(gs==="3d"?n:0,gs==="3d"?r:0)}function Yl(i,e=!0){xs=i,kh[gs]=i,ie("panel").classList.toggle("collapsed",!i),ie("panel-body").hidden=!i,ie("panel-pill").hidden=i,ie("panel-toggle").hidden=!i,ie("panel-toggle").setAttribute("aria-expanded",String(i)),ie("panel-pill").setAttribute("aria-expanded",String(i)),Zi(),e&&ie(i?"panel-toggle":"panel-pill").focus({preventScroll:!0})}ie("panel-toggle").onclick=()=>Yl(!1);ie("panel-pill").onclick=()=>Yl(!0);new ResizeObserver(Zi).observe(ie("panel"));new ResizeObserver(Zi).observe(ie("demo"));addEventListener("resize",Zi);var Ld={"3d":"view-3d",circ:"view-circ",chrono:"view-chrono"};function ms(i,e=!1){gs=i;for(let[t,n]of Object.entries(Ld)){ie(n).hidden=t!==i;let a=document.querySelector(`.tabs [data-view="${t}"]`);a.setAttribute("aria-selected",String(t===i)),a.tabIndex=t===i?0:-1,t===i&&e&&a.focus()}Rn?.setActive(i==="3d"&&!document.hidden),vn.setVisible(i==="chrono"),Rd.setActive(i==="circ"),document.body.dataset.activeView=i,kh[i]!==xs&&Yl(kh[i],!1),oi.hide(),Zi()}for(let i of document.querySelectorAll("[role=tab]"))i.onclick=()=>ms(i.dataset.view),i.onkeydown=e=>{let t=Object.keys(Ld),n=t.indexOf(i.dataset.view);(e.key==="ArrowRight"||e.key==="ArrowLeft")&&(e.preventDefault(),ms(t[(n+(e.key==="ArrowRight"?1:t.length-1))%t.length],!0))};document.addEventListener("visibilitychange",()=>Rn?.setActive(gs==="3d"&&!document.hidden));var Xh=(i,e)=>{let t=document.createElement("a");t.href=e,t.download=i,document.body.append(t),t.click(),t.remove()},Pd=i=>URL.createObjectURL(new Blob(["\uFEFF"+i],{type:"text/csv;charset=utf-8"}));ie("ch-zoom-in").onclick=()=>vn.zoom(1.4);ie("ch-zoom-out").onclick=()=>vn.zoom(1/1.4);ie("ch-fit").onclick=()=>vn.fit();ie("ch-live").onclick=()=>vn.follow();ie("ch-clear").onclick=()=>{vn.clear(Dt.snapshot()),ri("Cronograma limpio: se conserva el estado actual como primera muestra.")};ie("ch-scroll").oninput=()=>vn.scrollTo(Number(ie("ch-scroll").value)/1e3);ie("ch-csv").onclick=()=>{let i=Pd(vn.csv());Xh("aforo9-cronograma.csv",i),setTimeout(()=>URL.revokeObjectURL(i),1e3)};ie("ch-png").onclick=()=>Xh("aforo9-cronograma.png",vn.png());function ql(i){ie("trace").hidden=!i,ie("btn-trace").setAttribute("aria-expanded",String(i)),i?ie("trace-close").focus():ie("btn-trace").focus({preventScroll:!0})}ie("btn-trace").onclick=()=>ql(ie("trace").hidden);ie("trace-close").onclick=()=>ql(!1);ie("download").onclick=()=>{let i=["paso,accion,q_antes,q_despues,LE,LS,resultado",...Cr.slice().reverse().map(t=>[t.step,t.action,t.before,t.after,t.LE,t.LS,t.result].join(","))].join(`\r
`),e=Pd(i);Xh("aforo9-traza.csv",e),setTimeout(()=>URL.revokeObjectURL(e),1e3)};var Ed=null;function Lr(i){ie("help").hidden=!i,i?(Ed=document.activeElement,ie("help-close").focus()):Ed?.focus?.({preventScroll:!0})}ie("btn-help").onclick=()=>Lr(!0);ie("help-close").onclick=()=>Lr(!1);ie("help").addEventListener("click",i=>{i.target===ie("help")&&Lr(!1)});ie("help").addEventListener("keydown",i=>{if(i.key!=="Tab")return;let e=[...ie("help").querySelectorAll("button")];e.length&&(i.shiftKey&&document.activeElement===e[0]?(i.preventDefault(),e.at(-1).focus()):!i.shiftKey&&document.activeElement===e.at(-1)&&(i.preventDefault(),e[0].focus()))});async function Id(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen({navigationUI:"hide"});else throw Error("sin API")}catch{document.body.classList.toggle("pseudo-fs"),ri("El navegador no permiti\xF3 la pantalla completa. Usa F11 (o el men\xFA del navegador).")}}document.addEventListener("fullscreenchange",()=>ie("btn-fs").setAttribute("aria-pressed",String(!!document.fullscreenElement)));ie("btn-fs").onclick=Id;document.addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let e=i.target;if(e.closest?.("input[type=text],input[type=number],textarea,select,[contenteditable=true]"))return;let n=!ie("help").hidden;if(i.key==="Escape"){n?Lr(!1):ie("trace").hidden?kt.state().active&&kt.exit():ql(!1);return}if(i.key==="?"){i.preventDefault(),Lr(!n);return}if(n)return;if(i.key===" "){kt.state().active?(i.preventDefault(),kt.toggle()):Et.auto&&!e.closest?.("button,input")&&(i.preventDefault(),Cd());return}if(i.repeat)return;let a=i.key.toLowerCase(),s={e:si.entry,s:si.exit,c:si.clock,r:si.reset,f:Id,1:()=>ms("3d"),2:()=>ms("circ"),3:()=>ms("chrono"),n:()=>kt.state().active?kt.next():kt.start(),a:()=>kt.state().active&&kt.prev(),l:()=>Qh(ie("night").getAttribute("aria-pressed")!=="true"),p:()=>Yl(!xs),t:()=>ql(ie("trace").hidden)};s[a]&&(i.preventDefault(),s[a]())});document.addEventListener("keyup",i=>{i.key===" "&&kt.state().active&&i.target.closest?.("button")&&i.preventDefault()},!0);Hh(Xl);ms({"#circuito":"circ","#cronograma":"chrono"}[location.hash]||"3d");Zi();window.aforo9=Object.freeze({snapshot:()=>{let i=Dt.snapshot();return{q:i.q,LE:i.LE,LS:i.LS,CLK:i.CLK,RESET:i.RESET,CONF:i.CONFLICTO,RECH:i.RECHAZO,signals:{...i},engine:Dt.kind,scene:Rn?.stats()??null,history:Cr.map(e=>({...e})),view:gs,panelOpen:xs,demo:(({step:e,...t})=>({...t,title:e?.title??null,verified:t.active?kt.verify():null}))(kt.state()),clock:{auto:Et.auto,hz:Et.hz,paused:Et.paused,edges:Et.edges},chrono:vn.state()}},chronoSamples:()=>vn.samples().map(i=>({...i})),demoSteps:()=>Qn.map(i=>({title:i.title,expect:{...i.expect}}))});window.addEventListener("pagehide",()=>Rn?.dispose(),{once:!0});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
