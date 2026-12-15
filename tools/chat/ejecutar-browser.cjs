const {spawn}=require('node:child_process');
(async()=>{let server;try{
 server=spawn(process.execPath,['tools/chat/probar-api.cjs'],{env:{...process.env,CHAT_QA_SERVER:'1'},stdio:['ignore','pipe','inherit']});
 await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('QA server readiness timeout')),60000);let ready=false;server.stdout.on('data',chunk=>{process.stdout.write(chunk);if(!ready&&chunk.toString().includes('QA_CHAT_READY')){ready=true;clearTimeout(t);resolve();}});server.once('exit',code=>{clearTimeout(t);if(!ready)reject(Error('QA server exited '+code));});});
 const code=await new Promise((resolve,reject)=>{const p=spawn(process.execPath,['tools/chat/qa-navegador.cjs'],{env:process.env,stdio:'inherit'});p.once('error',reject);p.once('exit',resolve);});if(code!==0)throw Error('Browser QA failed '+code);
 }finally{server?.kill('SIGTERM');}})().catch(e=>{console.error(e);process.exitCode=1});
