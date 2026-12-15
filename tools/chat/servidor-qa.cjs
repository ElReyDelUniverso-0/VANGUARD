// Test-only server; exported only by the API test runner, never imported by app.
exports.servir=async function(api,cookie){
 const {build}=require('esbuild'),http=require('node:http'),{NextRequest}=require('next/server');
 const root=process.cwd(),b=await build({stdin:{contents:"import React from 'react';import{createRoot}from'react-dom/client';import{ChatVivo}from'./src/app/chat/sala';createRoot(document.getElementById('root')).render(<ChatVivo/>);",resolveDir:root,loader:'tsx'},bundle:true,write:false,outfile:'chat-qa.js',jsx:'automatic',plugins:[{name:'link',setup(b){b.onResolve({filter:/^next\/link$/},()=>({path:'link',namespace:'mock-link'}));b.onLoad({filter:/.*/,namespace:'mock-link'},()=>({resolveDir:root,contents:"import React from 'react';export default function Link(p){return React.createElement('a',p)}"}));}}]});
 const js=b.outputFiles.find(f=>f.path.endsWith('.js')).text,css=b.outputFiles.find(f=>f.path.endsWith('.css')).text;
 const server=http.createServer(async(req,res)=>{try{
 const url=new URL(req.url,'http://'+req.headers.host);
 if(url.pathname==='/__qa/session'){const name=url.searchParams.get('name');if(!['DUENO','LUNA','SOL'].includes(name)){res.writeHead(400);return res.end();}res.setHeader('set-cookie',cookie(name)+'; Path=/; HttpOnly; SameSite=Lax');return res.end('QA session');}
 if(url.pathname==='/api/chat-vivo'){
 const chunks=[];for await(const c of req)chunks.push(c);const body=Buffer.concat(chunks);const r=new NextRequest(url,{method:req.method,headers:req.headers,body:['GET','HEAD'].includes(req.method)?undefined:body});const response=await api[req.method](r);res.writeHead(response.status,Object.fromEntries(response.headers));return res.end(await response.text());}
 if(url.pathname==='/chat-qa.js'){res.setHeader('content-type','text/javascript');return res.end(js);}
 res.setHeader('content-type','text/html; charset=utf-8');res.end('<!doctype html><html lang="es"><meta name="viewport" content="width=device-width,initial-scale=1"><title>QA chat</title><style>body{margin:0;background:#0a101b;color:#eee}'+css+'</style><div id="root"></div><script src="/chat-qa.js"></script></html>');
 }catch(e){res.writeHead(500);res.end('QA server error');console.error(e);}});
 server.listen(3121,'0.0.0.0',()=>console.log('QA_CHAT_READY port3121; test identities only; not production'));
 await new Promise(resolve=>server.on('close',resolve));
};
