// Redacta rutas personales de los resultados versionados, conservando una copia cruda fuera del repo.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';
const root = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
const parent = path.dirname(root), home = os.homedir();
const backup = path.join(home, 'AppData/Local/hermes/cache/scratch/fed2p-web3/raw-results', new Date().toISOString().replace(/[:.]/g,'-'));
await fs.mkdir(backup,{recursive:true});
const replacements = [[root,'<WEB_ROOT>'],[parent,'<PROJECT_ROOT>'],[home,'<HOME>']].flatMap(([p,v]) => {
  const n=p.replaceAll('\\','/'), encoded=encodeURI(n);
  return [[n,v],[n.replaceAll('/','\\'),v],[n.replaceAll('/','\\\\'),v],[encoded,v]];
}).sort((a,b)=>b[0].length-a[0].length);
let changed=0;
for(const ent of await fs.readdir(path.join(root,'tests/results'),{withFileTypes:true})){
  if(!ent.isFile() || !/\.(json|log|txt)$/.test(ent.name)) continue;
  const p=path.join(root,'tests/results',ent.name),raw=await fs.readFile(p,'utf8');let text=raw;
  for(const [from,to] of replacements) text=text.split(from).join(to);
  if(text!==raw){
    if(ent.name.endsWith('.json')) JSON.parse(text);
    await fs.writeFile(path.join(backup,ent.name),raw);await fs.writeFile(p,text);changed++;
  }
}
console.log(JSON.stringify({redactedFiles:changed,rawBackup:backup}));
