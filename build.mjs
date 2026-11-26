import {build} from 'esbuild';
import fs from 'node:fs/promises';
await build({entryPoints:['src/app.js'],bundle:true,format:'iife',target:['es2022'],minify:true,outfile:'assets/app.js',legalComments:'eof'});
await fs.copyFile('node_modules/three/LICENSE','assets/THREE-LICENSE.txt');
await fs.mkdir('dist',{recursive:true});
for(const name of ['index.html','styles.css','robots.txt']) await fs.copyFile(name,`dist/${name}`);
await fs.cp('assets','dist/assets',{recursive:true});
console.log('Offline index.html and deployable dist/ built.');
