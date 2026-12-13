import { CATALOGO } from '../../src/lib/mi-universo/catalogo';
import { ESPACIOS_REBIRTH, espacioDeHref } from '../../src/lib/rebirth/espacios';
import census from '../../src/lib/arquitectura/censo.json';
for(const e of ESPACIOS_REBIRTH) console.log(e.id,CATALOGO.filter(p=>espacioDeHref(p.href)===e.id).length);
const patterns=census.rutas.map(r=>new RegExp('^'+r.ruta.replace(/\[\.\.\.[^\]]+\]/g,'.+').replace(/\[[^\]]+\]/g,'[^/]+')+'$'));
const missing=CATALOGO.filter(p=>!patterns.some(r=>r.test(p.href.split('?')[0]))); console.log('Catalog entries',CATALOGO.length,'not in census',missing.map(p=>p.href));
