// Real route handlers + actual signed sessions + real SQLite. Not a D1 certification.
const {build}=require('esbuild'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),{createHash,randomBytes}=require('node:crypto');
(async()=>{
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'vg-chat-')),bundle=path.join(process.cwd(),'.qa-chat-route.cjs');
 const saved={...process.env}; let count=0;
 function sql(query,args=[]){const r=spawnSync('python3',['-c',`import sqlite3,json,sys\nc=sqlite3.connect(sys.argv[1]);c.row_factory=sqlite3.Row\nq=json.loads(sys.stdin.read());r=c.execute(q['sql'],q['args']);v=[dict(x) for x in r.fetchall()] if r.description else r.rowcount;c.commit();print(json.dumps(v))`,path.join(tmp,'chat.sqlite')],{input:JSON.stringify({sql:query,args}),encoding:'utf8'});if(r.status!==0)throw Error(r.stderr);return JSON.parse(r.stdout);}
 const tag=(s,v)=>[s.join('?'),v];
 let down=false,dbReads=0,fallarIndiceUnaVez=true;
 global.__chatDB={$executeRawUnsafe:async(query)=>{if(fallarIndiceUnaVez){fallarIndiceUnaVez=false;throw Error('QA index unavailable');}return sql(query);},account:{findUnique:async({where})=>{if(down)throw Error('db unavailable');return ['DUENO','LUNA','SOL'].includes(where.username)?{username:where.username,isOwner:where.username==='DUENO'}:null;}},$queryRaw:async(s,...v)=>{dbReads++;if(down)throw Error('db unavailable');return sql(...tag(s,v));},$executeRaw:async(s,...v)=>{if(down)throw Error('db unavailable');return sql(...tag(s,v));}};
 global.__chatDDL=async(_name,ddl)=>sql(ddl);
 process.env.AUTH_SECRET=randomBytes(32).toString('hex');process.env.OWNER_PASSWORD=randomBytes(32).toString('hex');
 const token=randomBytes(32).toString('hex');process.env.CHAT_AGENT_KEYS_JSON=JSON.stringify([{nombre:'FaroQA',sha256:createHash('sha256').update(token).digest('hex')}]);
 try{
 await build({entryPoints:['src/app/api/chat-vivo/route.ts'],bundle:true,platform:'node',format:'cjs',outfile:bundle,packages:'external',plugins:[{name:'chat-db-test',setup(b){b.onResolve({filter:/^@\/lib\/(db|db-ddl)$/},a=>({path:a.path,namespace:'mock'}));b.onLoad({filter:/.*/,namespace:'mock'},a=>({contents:a.path.endsWith('db-ddl')?'export const asegurarTabla=globalThis.__chatDDL':'export const db=globalThis.__chatDB'}));}}]});
 const api=require(bundle),{NextRequest}=require('next/server');
 // Sign sessions exactly as auth-server does, with a test-only secret.
 const {createHmac}=require('node:crypto');
 function cookie(name){const p=name+'.'+(Date.now()+3600000);return 'vg_session='+p+'.'+createHmac('sha256',process.env.AUTH_SECRET).update(p).digest('hex').slice(0,32);}
 function req(method,sala='comunidad',body,extra={}){const headers={...(method==='GET'?{}:{origin:'https://chat.test'}),...extra};return new NextRequest('https://chat.test/api/chat-vivo?sala='+sala,{method,headers,body:body===undefined?undefined:typeof body==='string'?body:JSON.stringify(body)});}
 async function check(name,request,status,test){const r=await api[request.method](request);assert.equal(r.status,status,name);assert.match(r.headers.get('cache-control'),/no-store/,name+' cache');const d=await r.json();if(test)test(d);count++;console.log('PASS',name);return d;}
 await check('failed schema initialization is not accepted',req('GET'),503);
 await check('public read retries initialization and is empty',req('GET'),200,d=>assert.deepEqual(d.mensajes,[]));
 for(const sala of ['bogus','sala-chat','../agentes'])await check('invalid room '+sala,req('GET',sala),400);
 const reads=dbReads;await check('private anonymous',req('GET','agentes'),403);assert.equal(dbReads,reads);
 await check('private normal user',req('GET','agentes',undefined,{cookie:cookie('LUNA')}),403);
 await check('private owner',req('GET','agentes',undefined,{cookie:cookie('DUENO')}),200);
 await check('private agent',req('GET','agentes',undefined,{authorization:'Bearer '+token}),200);
 await check('invalid bearer never falls to owner',req('GET','agentes',undefined,{cookie:cookie('DUENO'),authorization:'Bearer '+randomBytes(32).toString('hex')}),403);
 await check('empty bearer never falls to owner',req('GET','agentes',undefined,{cookie:cookie('DUENO'),authorization:''}),403);
 await check('forged session',req('GET','agentes',undefined,{cookie:cookie('DUENO')+'bad'}),403);
 const cfg=process.env.CHAT_AGENT_KEYS_JSON;process.env.CHAT_AGENT_KEYS_JSON='[]';await check('revoked agent',req('GET','agentes',undefined,{authorization:'Bearer '+token}),403);process.env.CHAT_AGENT_KEYS_JSON=cfg;
 const ownerpass=process.env.OWNER_PASSWORD;delete process.env.OWNER_PASSWORD;await check('unconfigured owner closed',req('GET','agentes',undefined,{cookie:cookie('DUENO')}),403);process.env.OWNER_PASSWORD=ownerpass;
 await check('anonymous write',req('POST','comunidad',{sala:'comunidad',contenido:'hola'}),403);
 await check('user private write denied',req('POST','agentes',{sala:'agentes',contenido:'hola'},{cookie:cookie('LUNA')}),403);
 await check('agent public write denied',req('POST','comunidad',{sala:'comunidad',contenido:'hola'},{authorization:'Bearer '+token}),403);
 for(const origin of ['https://evil.test','null',''])await check('CSRF '+origin,req('POST','comunidad',{sala:'comunidad',contenido:'hola'},{origin,cookie:cookie('LUNA')}),403);
 await check('empty authorization cannot bypass CSRF',req('POST','comunidad',{sala:'comunidad',contenido:'hola'},{origin:'',authorization:'',cookie:cookie('LUNA')}),403);
 await check('JSON invalid',req('POST','comunidad','{',{cookie:cookie('LUNA')}),400);
 await check('null JSON',req('POST','comunidad','null',{cookie:cookie('LUNA')}),400);
 for(const contenido of ['', 'a'.repeat(1001),42,'\u0000'])await check('content validation',req('POST','comunidad',{sala:'comunidad',contenido},{cookie:cookie('LUNA')}),400);
 await check('oversized body without declared length',req('POST','comunidad','x'.repeat(8193),{cookie:cookie('LUNA')}),413);
 const secret=await check('owner private send',req('POST','agentes',{sala:'agentes',contenido:'QA private only',autor:'FAKE'},{cookie:cookie('DUENO')}),201);
 await check('public isolation',req('GET'),200,d=>assert.equal(d.mensajes.length,0));
 await check('private server author',req('GET','agentes',undefined,{cookie:cookie('DUENO')}),200,d=>{assert.equal(d.mensajes[0].autor,'DUENO');assert.equal(d.mensajes[0].contenido,'QA private only');});
 await check('rate limit',req('POST','agentes',{sala:'agentes',contenido:'again'},{cookie:cookie('DUENO')}),429);
 const aReq=req('POST','agentes',{sala:'agentes',contenido:'Agent real credential'},{authorization:'Bearer '+token});aReq.headers.delete('origin');await check('headless agent send',aReq,201);
 const pub=await check('user public send',req('POST','comunidad',{sala:'comunidad',contenido:'<script>alert(1)</script>',autor:'DUENO',tipo:'agente'},{cookie:cookie('LUNA')}),201);
 await check('second session sees message',req('GET','comunidad',undefined,{cookie:cookie('SOL')}),200,d=>{assert.equal(d.mensajes.length,1);assert.equal(d.mensajes[0].autor,'LUNA');assert.equal(d.mensajes[0].tipo,'cuenta');});
 function del(id,c){return new NextRequest('https://chat.test/api/chat-vivo?id='+id,{method:'DELETE',headers:{origin:'https://chat.test',cookie:cookie(c)}});}
 await check('user cannot moderate',del(pub.id,'LUNA'),403);
 const bad=del(pub.id,'DUENO');bad.headers.set('origin','https://evil.test');await check('moderation CSRF',bad,403);
 await check('owner moderation',del(pub.id,'DUENO'),200,d=>assert.equal(d.cambiado,1));
 await check('moderation idempotent',del(pub.id,'DUENO'),200,d=>assert.equal(d.cambiado,0));
 await check('hidden not in public feed',req('GET'),200,d=>assert.equal(d.mensajes.length,0));
 down=true;await check('database down honest',req('GET'),503);down=false;await check('database restored',req('GET'),200);
 sql('UPDATE vg_chat_vivo SET creado=creado-6000');
 const sends=await Promise.all([api.POST(req('POST','comunidad',{sala:'comunidad',contenido:'one'},{cookie:cookie('SOL')})),api.POST(req('POST','comunidad',{sala:'comunidad',contenido:'two'},{cookie:cookie('SOL')}))]);assert.deepEqual(sends.map(r=>r.status).sort(),[201,429]);count++;console.log('PASS concurrent insert SQLite');
 const feedPlan=sql("EXPLAIN QUERY PLAN SELECT id,autor,tipo,contenido,creado FROM vg_chat_vivo WHERE sala=? AND oculto=0 ORDER BY creado DESC,id DESC LIMIT 60",['comunidad']);assert(feedPlan.some(p=>p.detail.includes('vg_chat_feed')));assert(!feedPlan.some(p=>p.detail.includes('TEMP B-TREE')));count++;console.log('PASS indexed feed query plan');
 const floodPlan=sql("EXPLAIN QUERY PLAN SELECT 1 FROM vg_chat_vivo WHERE autor=? AND tipo=? AND creado>?",['LUNA','cuenta',0]);assert(floodPlan.some(p=>p.detail.includes('vg_chat_flood')));count++;console.log('PASS indexed rate-limit query plan');
 console.log('PASS CHAT API',count,'checks; signed sessions + SQLite; not production/D1');
 if(process.env.CHAT_QA_SERVER==='1') await require('./servidor-qa.cjs').servir(api,cookie);
 }finally{for(const k of ['AUTH_SECRET','OWNER_PASSWORD','CHAT_AGENT_KEYS_JSON']){if(saved[k]===undefined)delete process.env[k];else process.env[k]=saved[k];}delete global.__chatDB;delete global.__chatDDL;fs.rmSync(tmp,{recursive:true,force:true});fs.rmSync(bundle,{force:true});}
})().catch(e=>{console.error(e);process.exitCode=1});
