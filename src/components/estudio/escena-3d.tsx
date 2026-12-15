"use client";
// Una vista del formato Mundo y del Estado existentes, NO otro motor de juego.
// Three pertenece a familia-tres (config de Next); render bajo demanda, sin bucle continuo.
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { LADO, type Mundo } from '@/lib/estudio/modelo';
import type { Estado } from '@/lib/estudio/motor';
import { cieloPorHora, colorCasilla } from '@/lib/estudio/terreno';
import type { StudioTextos } from '@/lib/estudio/studio-idiomas';
type Props={mundo:Mundo;estado:Estado|null;seleccion:string;onCasilla?:(x:number,y:number)=>void;onObjeto?:(id:string)=>void;onPersonaje?:()=>void;t:StudioTextos};
type Vista={actualizar:(p:Props)=>void;reiniciar:()=>void};
export default function Escena3D(props:Props){
 const host=useRef<HTMLDivElement>(null),vista=useRef<Vista|null>(null),ultimo=useRef(props);
 const [error,setError]=useState(false);
 useEffect(()=>{ultimo.current=props;vista.current?.actualizar(props);},[props]);
 useEffect(()=>{
  const el=host.current;if(!el)return;
  let renderer:THREE.WebGLRenderer|undefined,controls:OrbitControls|undefined,observer:ResizeObserver|undefined,frame=0,vivo=true;
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(45,1,.1,160),grupo=new THREE.Group();scene.add(grupo);
  const disposeGrupo=()=>{grupo.traverse(o=>{if(o instanceof THREE.Mesh){if(o instanceof THREE.InstancedMesh)o.dispose();o.geometry.dispose();const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>m.dispose());}});grupo.clear();};
  const render=()=>{if(!vivo||frame)return;frame=requestAnimationFrame(()=>{frame=0;if(renderer&&el.getBoundingClientRect().width>0)renderer.render(scene,camera);});};
  const reset=()=>{camera.position.set(20,22,24);controls?.target.set(0,0,0);controls?.update();render();};
  const actualizar=(p:Props)=>{
   disposeGrupo();scene.background=new THREE.Color(cieloPorHora(p.mundo.tema.hora).arriba);
   scene.fog=new THREE.Fog(scene.background,35,100-p.mundo.tema.niebla*.35);
   const suelo=new THREE.InstancedMesh(new THREE.BoxGeometry(.98,.16,.98),new THREE.MeshLambertMaterial(),LADO*LADO);suelo.userData.suelo=true;
   const matrix=new THREE.Matrix4();for(let y=0;y<LADO;y++)for(let x=0;x<LADO;x++){const i=y*LADO+x;matrix.makeTranslation(x-LADO/2+.5,-.08,y-LADO/2+.5);suelo.setMatrixAt(i,matrix);suelo.setColorAt(i,new THREE.Color(colorCasilla(p.mundo.tema,x,y)));}grupo.add(suelo);
   for(const o of p.mundo.objetos){const estado=p.estado?.objetos[o.id];if(estado?.oculto)continue;const altura=(o.tipo==='torre'?2.4:o.tipo==='arbol'?1.9:o.tipo==='agua'?.15:o.tipo==='meta'?.25:1)*o.escala;
    const geo=o.tipo==='arbol'?new THREE.ConeGeometry(.5*o.escala,altura,7):o.tipo==='meta'?new THREE.CylinderGeometry(.4,.4,altura,12):new THREE.BoxGeometry(.76*o.escala,altura,.76*o.escala);
    const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:estado?.color??o.color,emissive:o.id===p.seleccion?'#6f581d':'#000000'}));m.position.set((estado?.x??o.x)-LADO/2+.5,altura/2,(estado?.y??o.y)-LADO/2+.5);m.userData.objeto=o.id;grupo.add(m);
   }
   for(const c of p.mundo.personajes){const j=p.estado?.jugador;const pos=j?.id===c.id?j:c;const m=new THREE.Mesh(new THREE.CapsuleGeometry(.22,.5,3,7),new THREE.MeshLambertMaterial({color:c.color}));m.position.set(pos.x-LADO/2+.5,.55,pos.y-LADO/2+.5);m.userData.personaje=true;grupo.add(m);}
   render();
  };
  let down={x:0,y:0};
  const pointerDown=(e:PointerEvent)=>{down={x:e.clientX,y:e.clientY};};
  const pointerUp=(e:PointerEvent)=>{if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>6||e.button!==0)return;const r=el.getBoundingClientRect();const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);const hit=ray.intersectObjects(grupo.children,false)[0];if(!hit)return;const p=ultimo.current;if(hit.object.userData.objeto)p.onObjeto?.(hit.object.userData.objeto);else if(hit.object.userData.personaje)p.onPersonaje?.();else{const x=Math.floor(hit.point.x+LADO/2),y=Math.floor(hit.point.z+LADO/2);if(x>=0&&y>=0&&x<LADO&&y<LADO)p.onCasilla?.(x,y);}};
  const lost=(e:Event)=>{e.preventDefault();if(vivo)setError(true);};
  try{
   renderer=new THREE.WebGLRenderer({antialias:false,alpha:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;el.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-label',ultimo.current.t.view3d);renderer.domElement.setAttribute('role','img');
   scene.add(new THREE.HemisphereLight('#ffffff','#26344b',2));const luz=new THREE.DirectionalLight('#fff1cc',2);luz.position.set(10,25,8);scene.add(luz);
   controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.minDistance=8;controls.maxDistance=60;controls.maxPolarAngle=Math.PI*.48;controls.addEventListener('change',render);
   observer=new ResizeObserver(()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h||!renderer)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();render();});observer.observe(el);
   el.addEventListener('pointerdown',pointerDown);el.addEventListener('pointerup',pointerUp);renderer.domElement.addEventListener('webglcontextlost',lost);vista.current={actualizar,reiniciar:reset};reset();actualizar(ultimo.current);
  }catch{queueMicrotask(()=>{if(vivo)setError(true);});}
  return()=>{vivo=false;vista.current=null;if(frame)cancelAnimationFrame(frame);observer?.disconnect();el.removeEventListener('pointerdown',pointerDown);el.removeEventListener('pointerup',pointerUp);controls?.dispose();disposeGrupo();if(renderer){renderer.domElement.removeEventListener('webglcontextlost',lost);renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();}};
 },[]);
 return <div className="studio-3d"><div ref={host} className="studio-3d-host" hidden={error}/>{error?<p role="alert" className="studio-3d-note">{props.t.failed3d}</p>:<><p className="studio-3d-note">{props.t.camera}</p><button type="button" className="vg-est-btn" onClick={()=>vista.current?.reiniciar()}>{props.t.reset}</button></>}</div>;
}
