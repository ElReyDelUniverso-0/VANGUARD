"use client";

// ═══════════════════════════════════════════════════════════════════
// VANGUARD ECOSISTEMA 3D · ecosistema-3d-cliente.tsx
//
// Un CÍRCULO 3D donde orbitan las diez familias de la casa. El visitante
// SACA nodos al círculo —módulos, mapas, archivos— y los lleva a su
// MESA PERSONAL (estilo Zona Cero), puede EXPLORAR archivos, CREAR
// archivos y RELACIONARlos. Animaciones bien hechas: círculo que gira y
// late, nodos orbitando, pull-out al clic, partículas ambientales.
//
// El 3D corre solo en el cliente (three.js por ruta); la página se construye
// una vez (revalidate = false) y nada de force-dynamic: cero CPU en el
// Worker. Todo lo dinámico vive en el navegador (localStorage).
// ═══════════════════════════════════════════════════════════════════

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { presupuesto3D } from "@/lib/3d/vivo";
import {
  ICONO_TIPO,
  MESA_KEY,
  borrarMesa,
  cargarMesa,
  crearArchivo,
  crearRelacion,
  guardarMesa,
  itemDeExperiencia,
  nodosFamilias,
  sacarDeFamilia,
  type ItemEco,
  type ItemTipo,
  type MesaEco,
  type NodoFamilia,
} from "@/lib/ecosistema/ecosistema-lib";

const FAMILIAS = nodosFamilias();
const R = 4.6; // radio de orbita de los nodos

/* ── Tipos del 3D ────────────────────────────────────────────────── */

type Nodo3D = {
  familia: NodoFamilia;
  grupo: THREE.Group;
  /** posición base en el orbita (ángulo) */
  angulo: number;
  /** posición objetivo (orbita o pull-out) */
  objetivo: THREE.Vector3;
  /** estado pull-out */
  sacado: boolean;
};

/* ── UI pequeña ─────────────────────────────────────────────────── */

const Btn = ({
  children,
  onClick,
  variant = "normal",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "normal" | "primario" | "sutil";
}) => {
  const base: React.CSSProperties = {
    border: "none",
    borderRadius: 8,
    padding: "9px 14px",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
    fontFamily: "inherit",
    transition: "filter .15s ease, transform .1s ease",
  };
  const variantes: Record<string, React.CSSProperties> = {
    normal: { background: "rgba(124,109,214,0.25)", color: "#ddd6fe" },
    primario: { background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "#fff" },
    sutil: { background: "rgba(255,255,255,0.06)", color: "#c4b5fd" },
  };
  return (
    <button
      style={{ ...base, ...variantes[variant] }}
      onClick={onClick}
      onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.25)")}
      onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "none")}
    >
      {children}
    </button>
  );
};

const tipoLabel = (t: ItemTipo) => (t === "modulo" ? "Módulo" : t === "mapa" ? "Mapa" : "Archivo");

/* ── Cliente principal ──────────────────────────────────────────── */

export default function Ecosistema3DCliente() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const labelsRef = useRef<HTMLDivElement | null>(null);
  const nodosRef = useRef<Nodo3D[]>([]);
  const selectedRef = useRef<string | null>(null);

  const [mesa, setMesa] = useState<MesaEco>({ items: [], relaciones: [] });
  const [seleccionado, setSeleccionado] = useState<NodoFamilia | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [relacionando, setRelacionando] = useState<string | null>(null);
  const [relMotivo, setRelMotivo] = useState("");
  const [archivoTitulo, setArchivoTitulo] = useState("");
  const [archivoNota, setArchivoNota] = useState("");

  // referencia a seleccionarFamilia para el ciclo 3D (declarada antes del efecto)
  const seleccionarFamiliaRef = useRef<(id: string) => void>(() => {});

  // Cargar mesa al iniciar
  useEffect(() => {
    const m = cargarMesa();
    if (m) setMesa(m);
  }, []);

  // Guardar mesa al cambiar
  useEffect(() => {
    guardarMesa(mesa);
  }, [mesa]);

  /* ── Seleccionar familia (desde el 3D o el detalle) ───────────── */
  const seleccionarFamilia = useCallback((id: string) => {
    const fam = FAMILIAS.find((f) => f.id === id) ?? null;
    setSeleccionado(fam);
    selectedRef.current = id;
    // marcar pull-out en los nodos 3D
    nodosRef.current.forEach((n) => (n.sacado = n.familia.id === id));
    if (fam) setMsg(`${fam.nombre} sacada al círculo. Elige qué sacar para tu mesa.`);
  }, []);

  /* ── Acciones de la mesa ──────────────────────────────────────── */
  const sacar = useCallback(
    (exp: { tipo: ItemTipo; titulo: string; href: string; detalle: string }) => {
      if (!seleccionado) return;
      const item = itemDeExperiencia(seleccionado, exp);
      setMesa((prev) => ({ ...prev, items: [item, ...prev.items].slice(0, 40) }));
      setMsg(`Sacado a tu mesa: ${item.titulo} (${tipoLabel(item.tipo)}).`);
    },
    [seleccionado]
  );

  const crearArchivoHandler = useCallback(() => {
    const item = crearArchivo(archivoTitulo, archivoNota);
    setMesa((prev) => ({ ...prev, items: [item, ...prev.items].slice(0, 40) }));
    setMsg(`Archivo creado: ${item.titulo}.`);
    setArchivoTitulo("");
    setArchivoNota("");
  }, [archivoTitulo, archivoNota]);

  const relacionarHandler = useCallback(() => {
    if (!relacionando || !seleccionado || !relMotivo) return;
    // necesitamos dos items: el primero en relacionANDO y el segundo elegimos
    // aquí usamos el item seleccionado en la mesa + el primero de la lista
    setMesa((prev) => {
      const primera = prev.items.find((i) => i.id === relacionando);
      const segunda = prev.items.find((i) => i.id !== relacionando);
      if (!primera || !segunda) return prev;
      const rel = crearRelacion(primera.id, segunda.id, relMotivo);
      return { ...prev, relaciones: [...prev.relaciones, rel] };
    });
    setMsg("Relación creada entre dos cosas de tu mesa.");
    setRelacionando(null);
    setRelMotivo("");
  }, [relacionando, relMotivo]);

  // Construir la lista de "cosas por sacar" de la familia seleccionada
  const sacarOpciones = useCallback(() => {
    if (!seleccionado) return [];
    return sacarDeFamilia(seleccionado);
  }, [seleccionado]);

  /* ── Ciclo 3D ─────────────────────────────────────────────────── */
  useEffect(() => {
    const mount = mountRef.current;
    const labelsEl = labelsRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let raf = 0;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let nodos: Nodo3D[] = [];
    let toro: THREE.Mesh | null = null;
    let clave: THREE.Mesh | null = null;
    let particulas: THREE.Points | null = null;
    let visible = true;
    let girar = 0;
    let pulsacion = 0;

    try {
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x07050f);
      scene.fog = new THREE.Fog(0x07050f, 14, 34);

      camera = new THREE.PerspectiveCamera(
        55,
        mount.clientWidth / Math.max(1, mount.clientHeight),
        0.1,
        100
      );
      camera.position.set(0, 4.2, 10.5);
      camera.lookAt(0, 0.4, 0);

      const p3d = presupuesto3D();
      renderer = new THREE.WebGLRenderer({ antialias: p3d.dpr > 1.2, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(p3d.dpr, window.devicePixelRatio || 1));
      renderer.setSize(mount.clientWidth, Math.max(320, mount.clientHeight));
      mount.appendChild(renderer.domElement);
      renderer.domElement.style.touchAction = "none";
      renderer.domElement.style.display = "block";

      // luces
      scene.add(new THREE.HemisphereLight(0x8b7cf6, 0x0a0820, 0.9));
      const key = new THREE.DirectionalLight(0xffffff, 1.1);
      key.position.set(5, 9, 6);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x7c3aed, 0.8);
      rim.position.set(-6, 3, -7);
      scene.add(rim);

      // ── CÍRCULO CENTRAL (toro) ────────────────────────────────────
      const toroGeo = new THREE.TorusGeometry(2.6, 0.13, 16, 120);
      const toroMat = new THREE.MeshStandardMaterial({
        color: 0x6d28d9,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.7,
        metalness: 0.4,
        roughness: 0.3,
      });
      toro = new THREE.Mesh(toroGeo, toroMat);
      toro.rotation.x = Math.PI / 2; // horizontal
      scene.add(toro);

      // segundo toro más grande y delgado (brillo)
      const toro2Geo = new THREE.TorusGeometry(2.6, 0.05, 8, 120);
      const toro2Mat = new THREE.MeshBasicMaterial({ color: 0xc4b5fd, transparent: true, opacity: 0.5 });
      const toro2 = new THREE.Mesh(toro2Geo, toro2Mat);
      toro2.rotation.x = Math.PI / 2;
      scene.add(toro2);

      // ── CLAVE CENTRAL (núcleo pulsante) ──────────────────────────
      const claveGeo = new THREE.SphereGeometry(0.9, 32, 32);
      const claveMat = new THREE.MeshStandardMaterial({
        color: 0x4c1d95,
        emissive: 0xa78bfa,
        emissiveIntensity: 0.9,
        metalness: 0.3,
        roughness: 0.2,
      });
      clave = new THREE.Mesh(claveGeo, claveMat);
      scene.add(clave);

      // ── NODOS ORBITALES (las diez familias) ───────────────────────
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();

      FAMILIAS.forEach((fam, i) => {
        const angulo = (i / FAMILIAS.length) * Math.PI * 2;
        const grupo = new THREE.Group();

        // disco del nodo
        const discoGeo = new THREE.CircleGeometry(0.55, 40);
        const discoMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(fam.color),
          emissive: new THREE.Color(fam.color),
          emissiveIntensity: 0.55,
          metalness: 0.3,
          roughness: 0.3,
          side: THREE.DoubleSide,
        });
        const disco = new THREE.Mesh(discoGeo, discoMat);
        disco.rotation.x = -Math.PI / 2.4;
        grupo.add(disco);

        // aro de borde
        const aroGeo = new THREE.RingGeometry(0.5, 0.62, 40);
        const aroMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(fam.color), side: THREE.DoubleSide, transparent: true, opacity: 0.8 });
        const aro = new THREE.Mesh(aroGeo, aroMat);
        aro.rotation.x = -Math.PI / 2.4;
        grupo.add(aro);

        const objetivo = new THREE.Vector3(Math.cos(angulo) * R, 0, Math.sin(angulo) * R);
        grupo.position.copy(objetivo);
        scene.add(grupo);

        // label HTML
        let labelEl: HTMLDivElement | null = null;
        if (labelsEl) {
          labelEl = document.createElement("div");
          labelEl.textContent = fam.nombre;
          labelEl.style.cssText = `
            position:absolute; left:0; top:0; transform:translate(-50%,-100%);
            color:#fff; font-size:12px; font-weight:700; padding:3px 9px;
            border-radius:999px; white-space:nowrap; pointer-events:none;
            background:rgba(10,8,24,0.72); border:1px solid ${fam.color};
            box-shadow:0 2px 10px rgba(0,0,0,.5); transition:opacity .2s ease;
            opacity:0.85;
          `;
          labelsEl.appendChild(labelEl);
        }

        const nodo: Nodo3D = { familia: fam, grupo, angulo, objetivo, sacado: false };
        // guardar label para actualizar
        (grupo as any)._label = labelEl;
        nodos.push(nodo);

      });

      // ── CLIC EN LOS NODOS (raycast único, sobre todo el lienzo) ──
      renderer.domElement.addEventListener("pointerdown", (ev) => {
        const rect = mount.getBoundingClientRect();
        pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        for (const n of nodos) {
          const hit = raycaster.intersectObject(n.grupo, true);
          if (hit.length > 0) {
            seleccionarFamiliaRef.current(n.familia.id);
            break;
          }
        }
      });

      // ── PARTÍCULAS AMBIENTALES ───────────────────────────────────
      const pCount = 220;
      const pGeo = new THREE.BufferGeometry();
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        const r = 6 + Math.random() * 10;
        const a = Math.random() * Math.PI * 2;
        pPos[i * 3] = Math.cos(a) * r;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
        pPos[i * 3 + 2] = Math.sin(a) * r;
      }
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0x8b7cf6,
        size: 0.08,
        transparent: true,
        opacity: 0.55,
        sizeAttenuation: true,
      });
      particulas = new THREE.Points(pGeo, pMat);
      scene.add(particulas);

      nodosRef.current = nodos;

      // ── CICLO DE RENDER ───────────────────────────────────────────
      const animate = () => {
        raf = requestAnimationFrame(animate);
        if (!visible) return;

        girar += 0.0035;
        pulsacion += 0.04;

        // círculo central gira + late
        if (toro) toro.rotation.z = girar;
        if (clave) {
          const p = 1 + Math.sin(pulsacion) * 0.08;
          clave.scale.setScalar(p);
        }

        // nodos orbitan + pull-out
        for (const n of nodos) {
          if (!n.sacado) {
            n.objetivo.set(Math.cos(n.angulo + girar * 0.6) * R, 0, Math.sin(n.angulo + girar * 0.6) * R);
          } else {
            // pull-out: subir hacia la cámara
            n.objetivo.lerp(new THREE.Vector3(0, 2.2, 6.2), 0.08);
          }
          n.grupo.position.lerp(n.objetivo, 0.12);
          // escala del pull-out
          const targetScale = n.sacado ? 1.6 : 1;
          n.grupo.scale.x += (targetScale - n.grupo.scale.x) * 0.12;
          n.grupo.scale.y = n.grupo.scale.x;
          n.grupo.scale.z = n.grupo.scale.x;
          // el disco mira a la cámara
          n.grupo.lookAt(camera.position);
        }

        // partículas giran lentamente
        if (particulas) particulas.rotation.y = girar * 0.2;

        // actualizar labels
        if (labelsEl) {
          const v = new THREE.Vector3();
          for (const n of nodos) {
            const labelEl = (n.grupo as any)._label as HTMLDivElement | null;
            if (!labelEl) continue;
            v.copy(n.grupo.position);
            v.project(camera);
            const x = (v.x * 0.5 + 0.5) * mount.clientWidth;
            const y = (-v.y * 0.5 + 0.5) * mount.clientHeight;
            labelEl.style.transform = `translate(${x}px, ${y}px) translate(-50%,-120%)`;
            labelEl.style.opacity = v.z < 1 ? "0.9" : "0";
          }
        }

        renderer!.render(scene, camera);
      };
      animate();

      // pausa cuando no se ve (presupuesto)
      const io = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
        },
        { rootMargin: "120px" }
      );
      io.observe(mount);

      // resize
      const onResize = () => {
        if (!renderer || !camera) return;
        camera.aspect = mount.clientWidth / Math.max(1, mount.clientHeight);
        camera.updateProjectionMatrix();
        renderer.setSize(mount.clientWidth, Math.max(320, mount.clientHeight));
      };
      window.addEventListener("resize", onResize);

      return () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("resize", onResize);
        labelsEl?.replaceChildren();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
        nodosRef.current = [];
      };
    } catch (err) {
      // WebGL no disponible: mostrar aviso, la mesa sigue funcionando
      console.error("Ecosistema 3D:", err);
    }
  }, []);

  // mantener actualizada la referencia usada por el ciclo 3D
  useEffect(() => {
    seleccionarFamiliaRef.current = seleccionarFamilia;
  }, [seleccionarFamilia]);

  const opciones = sacarOpciones();

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(circle at 50% 0%, #1e1b4b 0%, #0b0a1f 55%, #050510 100%)", color: "#e5e7eb", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <header style={{ maxWidth: 1180, margin: "0 auto", padding: "28px clamp(14px, 4vw, 40px) 8px", textAlign: "center" }}>
        <p style={{ color: "#a5b4fc", fontSize: 12, letterSpacing: "0.3em", textTransform: "uppercase", margin: 0 }}>VANGUARD · ECOSISTEMA 3D</p>
        <h1 style={{ color: "#fff", fontSize: "clamp(26px, 4vw, 42px)", margin: "8px 0 6px" }}>
          Un círculo, diez familias, <em style={{ color: "#c4b5fd", fontStyle: "normal" }}>tu mesa personal</em>
        </h1>
        <p style={{ color: "#a5b4fc", maxWidth: 720, margin: "0 auto", fontSize: 14 }}>
          Un círculo 3D donde orbitan las diez familias de Vanguard. Toca un nodo para sacarlo —módulos, mapas,
          archivos— y arrastra lo que saques a tu mesa personal. Explorarás archivos, crearás los tuyos y
          relacionarás lo que importa. Todo en tu navegador.
        </p>
      </header>

      {msg ? (
        <div
          style={{
            maxWidth: 1180,
            margin: "10px auto 0",
            background: "rgba(124,58,237,0.18)",
            border: "1px solid rgba(167,139,250,0.5)",
            borderRadius: 10,
            padding: "10px 14px",
            fontSize: 13,
            color: "#ddd6fe",
          }}
          onClick={() => setMsg(null)}
        >
          {msg}
        </div>
      ) : null}

      {/* CÍRCULO 3D */}
      <div style={{ maxWidth: 1180, margin: "16px auto 0", position: "relative" }}>
        <div ref={mountRef} style={{ width: "100%", height: "min(60vh, 560px)", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(167,139,250,0.25)", background: "#07050f" }} />
        <div ref={labelsRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", borderRadius: 16 }} />
        <div style={{ position: "absolute", left: 12, bottom: 12, color: "#818cf8", fontSize: 11, background: "rgba(10,8,24,0.6)", padding: "4px 10px", borderRadius: 999 }}>
          ▶ toca un nodo para sacarlo · círculo 3D en vivo
        </div>
      </div>

      {/* DETALLE DE LA FAMILIA SELECCIONADA */}
      {seleccionado ? (
        <div style={{ maxWidth: 1180, margin: "20px auto 0" }}>
          <div style={{ ...cardStyle, borderColor: seleccionado.color }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
              <div>
                <span style={{ color: seleccionado.color, fontWeight: 800, fontSize: 13 }}>{seleccionado.numero} · {seleccionado.nombre}</span>
                <h2 style={{ color: "#fff", margin: "4px 0 2px", fontSize: 20 }}>{seleccionado.lema}</h2>
                <p style={{ color: "#a5b4fc", margin: 0, fontSize: 13 }}>{seleccionado.promesa}</p>
              </div>
              <Btn onClick={() => setSeleccionado(null)}>✕ cerrar</Btn>
            </div>
            <div style={{ marginTop: 14 }}>
              <div style={{ ...labelStyle, color: "#fbbf24" }}>Cosas que puedes sacar</div>
              {opciones.length === 0 ? (
                <p style={{ color: "#818cf8", fontSize: 13, margin: "8px 0 0" }}>Esta familia no tiene módulos, mapas o archivos clasificados para sacar.</p>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10, marginTop: 8 }}>
                  {opciones.map((o) => (
                    <button
                      key={o.href + o.titulo}
                      onClick={() => sacar(o)}
                      style={{ ...chipStyle(o.tipo), textAlign: "left" }}
                    >
                      <span>{ICONO_TIPO[o.tipo]}</span>
                      <span style={{ flex: 1 }}>
                        <b style={{ color: "#fff" }}>{o.titulo}</b>
                        <div style={{ color: "#a5b4fc", fontSize: 11 }}>{tipoLabel(o.tipo)} · {o.detalle}</div>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {/* MESA PERSONAL */}
      <section style={{ maxWidth: 1180, margin: "28px auto 60px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
          <div>
            <h2 style={{ color: "#fff", margin: 0, fontSize: 22 }}>Tu mesa personal</h2>
            <p style={{ color: "#a5b4fc", margin: "2px 0 0", fontSize: 13 }}>
              {mesa.items.length} cosas · {mesa.relaciones.length} relaciones · guardada en tu navegador
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Btn variant="primario" onClick={() => { setArchivoTitulo(""); setArchivoNota(""); setMsg("Escribe el archivo y guarda."); }}>＋ Crear archivo</Btn>
            <Btn onClick={() => { setRelacionando(null); setRelMotivo(""); }}>🤝 Relacionar</Btn>
            <Btn
              variant="sutil"
              onClick={() => {
                if (confirm("¿Borrar tu mesa personal?")) {
                  borrarMesa();
                  setMesa({ items: [], relaciones: [] });
                  setMsg("Mesa borrada.");
                }
              }}
            >✕ Borrar</Btn>
          </div>
        </div>

        {/* creador de archivo */}
        <div style={{ ...cardStyle, marginBottom: 14 }}>
          <div style={{ ...labelStyle, color: "#fbbf24" }}>Crear archivo (nota personal)</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
            <input
              style={inputStyle}
              placeholder="Título del archivo"
              value={archivoTitulo}
              onChange={(e) => setArchivoTitulo(e.target.value)}
            />
            <input
              style={{ ...inputStyle, flex: 2 }}
              placeholder="Nota (qué guardas, qué relacionas)"
              value={archivoNota}
              onChange={(e) => setArchivoNota(e.target.value)}
            />
            <Btn variant="primario" onClick={crearArchivoHandler}>Guardar archivo</Btn>
          </div>
        </div>

        {/* relacionar */}
        {relacionando ? (
          <div style={{ ...cardStyle, marginBottom: 14, borderColor: "#fbbf24" }}>
            <div style={{ ...labelStyle, color: "#fbbf24" }}>Relacionar</div>
            <p style={{ color: "#c4b5fd", fontSize: 13, margin: "6px 0 8px" }}>
              Pulsa en un item para elegir el primero, luego escribe el motivo y confirma.
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input style={{ ...inputStyle, flex: 2 }} placeholder="Motivo de la relación" value={relMotivo} onChange={(e) => setRelMotivo(e.target.value)} />
              <Btn variant="primario" onClick={relacionarHandler}>Confirmar relación</Btn>
              <Btn onClick={() => { setRelacionando(null); setRelMotivo(""); }}>Cancelar</Btn>
            </div>
          </div>
        ) : null}

        {/* items de la mesa */}
        {mesa.items.length === 0 ? (
          <div style={{ ...cardStyle, textAlign: "center", color: "#818cf8" }}>
            Toca un nodo del círculo 3D y saca algo para tu mesa. También puedes crear un archivo arriba.
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }}>
            {mesa.items.map((item) => (
              <div key={item.id} style={{ ...cardStyle, borderColor: item.color }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 18, color: item.color }}>{ICONO_TIPO[item.tipo]}</span>
                    <div>
                      <strong style={{ color: "#fff", fontSize: 14 }}>{item.titulo}</strong>
                      <div style={{ color: "#818cf8", fontSize: 11 }}>{tipoLabel(item.tipo)}{item.familia ? ` · ${item.familia}` : ""}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setRelacionando((p) => (p === item.id ? null : item.id));
                      setRelMotivo("");
                    }}
                    style={{ ...miniBtn, borderColor: relacionando === item.id ? "#fbbf24" : "rgba(255,255,255,0.15)", color: relacionando === item.id ? "#fbbf24" : "#a5b4fc" }}
                  >
                    {relacionando === item.id ? "● seleccionado" : "🤝"}
                  </button>
                </div>
                <p style={{ color: "#c4b5fd", fontSize: 12, margin: "8px 0 10px", minHeight: 32 }}>{item.descripcion}</p>
                {item.href ? (
                  <a href={item.href} style={{ color: "#7dd3fc", fontSize: 12, textDecoration: "none" }}>abrir →</a>
                ) : (
                  <span style={{ color: "#6b7280", fontSize: 11 }}>archivo personal</span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* relaciones */}
        {mesa.relaciones.length > 0 ? (
          <div style={{ marginTop: 22 }}>
            <div style={{ ...labelStyle, color: "#fbbf24" }}>Relaciones</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
              {mesa.relaciones.map((rel) => {
                const a = mesa.items.find((i) => i.id === rel.desde);
                const b = mesa.items.find((i) => i.id === rel.hasta);
                return (
                  <div key={rel.id} style={{ ...cardStyle, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", padding: "10px 14px" }}>
                    <b style={{ color: "#fff" }}>{a?.titulo ?? "—"}</b>
                    <span style={{ color: "#fbbf24" }}>⇄</span>
                    <b style={{ color: "#fff" }}>{b?.titulo ?? "—"}</b>
                    <span style={{ color: "#818cf8", fontSize: 12 }}>· {rel.motivo}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </section>

      <footer style={{ maxWidth: 1180, margin: "0 auto 40px", color: "#6366f1", fontSize: 11, textAlign: "center" }}>
        Guardado en {MESA_KEY} · Vanguard Ecosistema 3D · tres.js en el cliente
      </footer>
    </div>
  );
}

/* ── estilos inline (sin CSS externo: el preview sin red los carga) ── */
const cardStyle: React.CSSProperties = {
  background: "rgba(17,12,40,0.72)",
  border: "1px solid rgba(167,139,250,0.25)",
  borderRadius: 12,
  padding: 16,
};
const labelStyle: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  fontWeight: 700,
};
const inputStyle: React.CSSProperties = {
  background: "rgba(0,0,0,0.4)",
  border: "1px solid rgba(167,139,250,0.3)",
  borderRadius: 8,
  padding: "9px 12px",
  color: "#fff",
  fontFamily: "inherit",
  fontSize: 13,
  minWidth: 140,
};
const chipStyle = (tipo: ItemTipo): React.CSSProperties => ({
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: "10px 12px",
  borderRadius: 10,
  cursor: "pointer",
  border: `1px solid ${tipo === "modulo" ? "#7c3aed" : tipo === "mapa" ? "#22d3ee" : "#a78bfa"}55`,
  background: `rgba(255,255,255,0.04)`,
  color: "#e5e7eb",
  fontFamily: "inherit",
  fontSize: 13,
});
const miniBtn: React.CSSProperties = {
  background: "transparent",
  border: "1px solid",
  borderRadius: 999,
  padding: "4px 10px",
  fontSize: 11,
  cursor: "pointer",
  fontFamily: "inherit",
};
