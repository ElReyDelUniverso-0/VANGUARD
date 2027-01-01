// Local only: isolated workerd + ephemeral D1, no remote environment or credentials.
const assert=require('node:assert/strict'); const fs=require('node:fs'); const path=require('node:path'); const {createRequire}=require('node:module');
const repo=process.cwd(); const dep=createRequire(path.join(repo,'package.json')); const {build}=dep('esbuild'); const {Miniflare,convertV4MiniflareOptions}=dep('miniflare'); const work=repo; const dbSource=path.join(repo,'src/lib/db.ts');
const prisma=path.join(repo,'node_modules/.prisma/client');
const worker = `
import { db, motivoBd } from 'qa-db';
import { runLocal } from '@opennextjs/cloudflare';
const jsonSeguro = value => JSON.parse(JSON.stringify(value, (_key, val) => typeof val === 'bigint' ? val.toString() : val));
export default { async fetch(req, env) {
  return runLocal(env, async () => {
    const modo = new URL(req.url).pathname;
    try {
      if (modo === '/batch') {
        const a = db.$queryRaw\`SELECT 1 AS n\`;
        const b = db.siteCounter.findUnique({ where: { k: 'prueba' } });
        const tags = [a[Symbol.toStringTag], b[Symbol.toStringTag]];
        try {
          const result = await db.$transaction([a, b]);
          return Response.json({ tags, result: jsonSeguro(result) });
        } catch {
          await Promise.allSettled([a, b]);
          return Response.json({ tags, fallo: 'lote_rechazado' }, { status: 409 });
        }
      }
      if (modo === '/fallo') await db.$queryRaw\`SELECT 1 FROM vg_tabla_ausente_qa\`;
      return Response.json({ conteo: await db.siteCounter.count(), motivo: motivoBd().motivo });
    } catch {
      return Response.json({ motivo: motivoBd().motivo }, { status: 503 });
    }
  });
} };`;
async function ensayo(){
 const bundle=await build({stdin:{contents:worker,resolveDir:repo,sourcefile:'entrada.ts',loader:'ts'},bundle:true,platform:'neutral',target:'es2022',format:'esm',conditions:['workerd','worker'],write:false,external:['node:*'],plugins:[{name:'adaptador-qa',setup(b){
  b.onResolve({filter:/^qa-db$/},()=>({path:dbSource}));
  b.onResolve({filter:/^@prisma\/adapter-d1$/},()=>({path:dep.resolve('@prisma/adapter-d1')}));
  b.onResolve({filter:/^@prisma\/client$/},()=>({path:path.join(prisma,'wasm.js')}));
  b.onResolve({filter:/^#wasm-engine-loader$/},()=>({path:'loader',namespace:'qa'}));
  b.onResolve({filter:/^wasm-module:sqlite$/},()=>({path:'./query_engine_bg.wasm',external:true}));
  b.onResolve({filter:/^@opennextjs\/cloudflare$/},()=>({path:'context',namespace:'qa'}));
  b.onResolve({filter:/^(fs|path|async_hooks|module|util|os|events|process|buffer|url|stream|assert|crypto)$/},a=>({path:'node:'+a.path,external:true}));
  b.onLoad({filter:/.*/,namespace:'qa'},a=>({contents:a.path==='loader'?`import W from 'wasm-module:sqlite';export default {default:W};`:`import {AsyncLocalStorage} from 'node:async_hooks';const ctx=new AsyncLocalStorage();export const runLocal=(env,fn)=>ctx.run({env},fn);export const getCloudflareContext=()=>{const s=ctx.getStore();if(!s)throw Error('Sin contexto local');return s;};`,resolveDir:repo}));
 }}]});
 const mf=new Miniflare((convertV4MiniflareOptions ?? (opts=>opts))({compatibilityDate:'2026-10-01',compatibilityFlags:['nodejs_compat'],d1Databases:{DB:'solo-local-vg'},modules:[{type:'ESModule',path:'index.mjs',contents:bundle.outputFiles[0].text},{type:'CompiledWasm',path:'query_engine_bg.wasm',contents:fs.readFileSync(path.join(prisma,'query_engine_bg.wasm'))}],modulesRoot:work}));
 try{
  const db=await mf.getD1Database('DB');await db.batch([db.prepare('CREATE TABLE site_counter (k TEXT PRIMARY KEY, n INTEGER NOT NULL)'),db.prepare("INSERT INTO site_counter (k,n) VALUES ('prueba',7)")]);
  const resultados={}; for(const endpoint of ['/batch','/lectura','/fallo','/lectura']){const res=await mf.dispatchFetch('http://localhost'+endpoint);(resultados[endpoint]??=[]).push({status:res.status,data:await res.json()});}
  return resultados;
 }finally{await mf.dispose()}
}
(async()=>{
 const candidato=await ensayo();
 assert.equal(candidato['/batch'][0].status,200);
 assert.deepEqual(candidato['/batch'][0].data.tags,['PrismaPromise','PrismaPromise']);
 assert.deepEqual(candidato['/batch'][0].data.result,[[{n:1}],{k:'prueba',n:'7'}]);
 assert.deepEqual(candidato['/fallo'][0],{status:503,data:{motivo:'consulta rechazada por Prisma'}});
 assert.deepEqual(candidato['/lectura'].map(r=>r.data.conteo),[1,1]);
 console.log('PASS Workerd + D1 efímera: PrismaPromise en las dos operaciones, lote de lectura, error saneado y recuperación. No acredita atomicidad en D1.');
})().catch(e=>{console.error(e);process.exitCode=1});
