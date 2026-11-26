"""Read-only export of central equations and independent expected vectors. Run python -B."""
import sys, json, hashlib, itertools
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
source = ROOT.parent / 'generador/logica.py'
sys.dont_write_bytecode = True
sys.path.insert(0, str(source.parent))
import logica as L

def serialize(f):
    return {'variables': f.variables, 'terms': f.terminos, 'expression': f.expresion}

data = {'sourceSHA256': hashlib.sha256(source.read_bytes()).hexdigest(),
        'up': {k: serialize(v) for k,v in L.JK_UP.items()},
        'dn': {k: serialize(v) for k,v in L.JK_DN.items()},
        'control': {k: serialize(v) for k,v in L.CONTROL.items()},
        'segments': {k: serialize(v) for k,v in L.SEG.items()},
        'full': serialize(L.LLENO), 'empty': serialize(L.VACIO), 'invalid': serialize(L.INV)}
(ROOT/'src/equations.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf8')
vectors=[]
for q,le,ls in itertools.product(range(16),range(2),range(2)):
    v=L.bits(q); inv=L.INV(*v)
    d={k:f(le,ls,L.LLENO(*v),L.VACIO(*v)) for k,f in L.CONTROL.items()}
    jk={}
    for k in '3210':
        jk['J'+k]=int(not inv and (d['UP']*L.JK_UP['J'+k](*v) or d['DN']*L.JK_DN['J'+k](*v)))
        jk['K'+k]=int(inv or d['UP']*L.JK_UP['K'+k](*v) or d['DN']*L.JK_DN['K'+k](*v))
    vectors.append({'q':q,'LE':le,'LS':ls,'next':L.paso_reloj(q,le,ls), 'jk':jk,
                    'segments': ''.join(s for s,f in L.SEG.items() if f(*v))})
cases=[{'id':c[0],'initial':c[4],'actions':[a[0] for a in c[5]],'expected':L.ejecutar_caso(c[4],c[5])[0]} for c in L.CASOS]
(ROOT/'tests/reference.json').write_text(json.dumps({'sourceSHA256':data['sourceSHA256'],'vectors':vectors,'cases':cases},indent=2),encoding='utf8')
print(json.dumps({'exported_vectors':len(vectors),'academic_cases':len(cases),'sha256':data['sourceSHA256']}))
