import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const url=process.env.AFORO_URL||'https://fed-aforo9-web.vercel.app';
const hash=b=>createHash('sha256').update(b).digest('hex');
const report={url,checkedAt:new Date().toISOString(),assets:{}};
for(const name of ['index.html','assets/app.js','styles.css','assets/logo_fis.png','assets/logo_unica.png']){
  const res=await fetch(url+'/'+(name==='index.html'?'':name),{cache:'no-store'});
  const remote=Buffer.from(await res.arrayBuffer()),local=await fs.readFile(new URL('../'+name,import.meta.url));
  const result={status:res.status,match:remote.equals(local),sha256:hash(remote),localSha256:hash(local)};
  report.assets[name]=result;
  assert.equal(res.status,200,name+' HTTP');assert.ok(result.match,name+' bytes match local artifact');
  if(name==='index.html'){
    report.status=res.status;report.headers=Object.fromEntries(res.headers);report.matches_local_html=result.match;
    report.noindex_meta=/<meta\s+name="robots"\s+content="noindex,\s*nofollow,\s*noarchive">/.test(remote.toString());
    assert.match(res.headers.get('x-robots-tag')||'',/noindex/);assert.ok(report.noindex_meta,'noindex meta');
  }
}
await fs.writeFile(new URL('./results/production-http.json',import.meta.url),JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
