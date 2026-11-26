import eq from './equations.json' with {type:'json'};
export const bits=q=>[3,2,1,0].map(i=>(q>>i)&1);
export const evaluate=(f,v)=>Number(f.terms.some(t=>[...t].every((c,i)=>c==='-'||Number(c)===v[i])));
export class Model {
  constructor(q=0){this.q=q;this.LE=0;this.LS=0;this.CONF=0;this.RECH=0;this.E=0;this.S=0;this.CLK=0;this.RESET=0;this.last=null;}
  signals(){
    const v=bits(this.q),INV=evaluate(eq.invalid,v),LLENO=evaluate(eq.full,v),VACIO=evaluate(eq.empty,v);
    const control=Object.fromEntries(Object.entries(eq.control).map(([k,f])=>[k,evaluate(f,[this.LE,this.LS,LLENO,VACIO])]));
    const jk={};
    for(const k of '3210'){
      jk['J'+k]=Number(!INV&&((control.UP&&evaluate(eq.up['J'+k],v))||(control.DN&&evaluate(eq.dn['J'+k],v))));
      jk['K'+k]=Number(INV||(control.UP&&evaluate(eq.up['K'+k],v))||(control.DN&&evaluate(eq.dn['K'+k],v)));
    }
    return {v,INV,LLENO,VACIO,...control,jk,segments:Object.entries(eq.segments).filter(([,f])=>evaluate(f,v)).map(([s])=>s).join('')};
  }
  pins(patch){
    const oldClock=this.CLK;
    for(const [k,v] of Object.entries(patch)){
      if(!['E','S','CLK','RESET'].includes(k)||![0,1].includes(v))throw Error('Invalid pin');
      this[k]=v;
    }
    if(this.RESET){this.q=0;this.LE=0;this.LS=0;this.CONF=0;this.RECH=0;this.last=null;return;}
    if(!oldClock&&this.CLK){
      const s=this.signals(),oldQ=this.q;
      this.q=s.v.reduce((n,qi,i)=>{
        const k=3-i,J=s.jk['J'+k],K=s.jk['K'+k];
        return (n<<1)|(J*(1-qi)+(1-K)*qi);
      },0);
      this.CONF=s.INV?0:s.CONF;this.RECH=s.INV?0:s.RECH;
      this.last={from:oldQ,to:this.q,LE:this.LE,LS:this.LS,...s};
    }
    if(this.CLK){this.LE=0;this.LS=0;}
    else{this.LE|=this.E;this.LS|=this.S;}
  }
  pulse(E,S){this.pins({E,S});this.pins({E:0,S:0});}
  cycle(){this.pins({CLK:0});this.pins({CLK:1});this.pins({CLK:0});}
  reset(){this.pins({RESET:1});this.pins({RESET:0});}
}
export {eq};
