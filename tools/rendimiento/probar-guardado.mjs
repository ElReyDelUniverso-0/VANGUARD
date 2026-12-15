import { buildSync } from 'esbuild';import { createRequire } from 'node:module';import os from 'node:os';import path from 'node:path';import fs from 'node:fs';import assert from 'node:assert/strict';
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'vg-mapa-'));const out=path.join(dir,'modelo.cjs');
try{buildSync({entryPoints:['src/lib/mapas/taller.ts'],bundle:true,platform:'node',format:'cjs',outfile:out});const m=createRequire(import.meta.url)(out);const doc=m.documentoVacio();let crudo=null,ok;
global.window={localStorage:{getItem:()=>crudo,setItem:(_k,v)=>{crudo=v}}};
let lista=m.guardarDocumento(doc,v=>{ok=v});assert.equal(ok,true);assert.equal(lista[0].id,doc.id);assert.equal(m.leerLista()[0].id,doc.id);
window.localStorage.setItem=()=>{throw new Error('sin espacio')};ok=undefined;m.guardarDocumento({...doc,nombre:'NO GUARDADO'},v=>{ok=v});assert.equal(ok,false);assert.notEqual(m.leerLista()[0].nombre,'NO GUARDADO');assert.equal(m.escribirLista([]),false);
delete global.window;assert.equal(m.escribirLista([]),false);console.log('PASS: confirmación real, persistencia, fallo, sin falso éxito, memoria preservada y SSR seguro.');}finally{fs.rmSync(dir,{recursive:true,force:true})}
