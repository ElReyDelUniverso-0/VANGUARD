const url=process.argv[2];let ok=false;
for(let i=0;i<90;i++){try{const r=await fetch(url,{signal:AbortSignal.timeout(2000)});if(r.ok){ok=true;break}}catch{}await new Promise(r=>setTimeout(r,1000))}
if(!ok)throw new Error('El servidor de pruebas no respondió');
