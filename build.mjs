import {build} from 'esbuild';
import fs from 'node:fs/promises';
// `.circ: 'text'` embebe el XML de Logisim en el bundle (import circText from '../circ/…circ'):
// funciona por file:// sin fetch y respeta la CSP connect-src 'none'.
await build({entryPoints:['src/app.js'],bundle:true,format:'iife',target:['es2022'],minify:true,outfile:'assets/app.js',legalComments:'eof',loader:{'.circ':'text'}});
await fs.copyFile('node_modules/three/LICENSE','assets/THREE-LICENSE.txt');
await fs.mkdir('dist',{recursive:true});
for(const name of ['index.html','styles.css','design.css','robots.txt']) await fs.copyFile(name,`dist/${name}`);
await fs.cp('assets','dist/assets',{recursive:true});
console.log('Offline index.html and deployable dist/ built.');
