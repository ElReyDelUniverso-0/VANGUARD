import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd();
function walk(dir) { return fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]); }
const pages = walk('src/app').filter(f => /\/(page|route)\.(tsx?|jsx?)$/.test(f));
const rows = pages.map(f => { const s=fs.readFileSync(f,'utf8'); return {ruta:'/'+path.dirname(f).replace(/^src\/app\/?/,''),tipo:f.includes('route.')?'endpoint':'pagina',archivo:f,estado:'inventariado; funcionalidad no certificada por presencia de archivo',imports:[...s.matchAll(/(?:from\s+|import\s*)["']([^"']+)["']/g)].map(m=>m[1])}; });
const files=walk('src').filter(f => /\.(ts|tsx)$/.test(f));
const services=new Map();
for(const f of files) { for(const m of fs.readFileSync(f,'utf8').matchAll(/https:\/\/([a-zA-Z0-9.-]+)(?=[\/:"'`])/g)){ const host=m[1];if(!services.has(host))services.set(host,new Set());services.get(host).add(f); } }
fs.mkdirSync('docs/rebirth',{recursive:true});
fs.writeFileSync('docs/rebirth/inventario.json',JSON.stringify({base:'c1618e7c47f71c32ae70051cce754bcd7bf5243d',nota:'Censo de archivos, no prueba funcional. route.ts y route.js pueden coexistir; ver censo de arquitectura para URL normalizadas y rutas especiales.',paginas:rows.filter(r=>r.tipo==='pagina').length,endpoints:rows.filter(r=>r.tipo==='endpoint').length,rutas:rows,servicios:[...services].map(([host,f])=>({host,archivos:[...f],estado:'referencia en código; credenciales, cuota y disponibilidad no verificadas'}))},null,2)+'\n');
console.log(`${rows.length} archivos de ruta, ${services.size} hosts inventariados.`);
