import { calcular, duracion, piezaEnTiempo, validarProyecto, type Pieza, type Proyecto } from "./modelo";
import { cargarImagenesProyecto } from "./imagenes";
import type { TextosTaller } from "./idiomas";
export function escapar(s: string): string { return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!)); }
function lineas(s: string, max: number, total: number): string[] {
  const out: string[] = []; let linea = "";
  for (const palabra of s.replace(/\s+/g, " ").split(" ")) {
    // Evitar que una palabra de 2000 caracteres desborde el lienzo.
    const trozos = palabra.match(new RegExp(`.{1,${max}}`, "gu")) ?? [""];
    for (const trozo of trozos) {
      if ((linea + " " + trozo).trim().length > max && linea) { out.push(linea); linea = trozo; } else linea = (linea + " " + trozo).trim();
    }
  }
  if (linea) out.push(linea);
  if (out.length > total) { const visibles = out.slice(0, total); visibles[total - 1] = visibles[total - 1].slice(0, max - 1) + "…"; return visibles; }
  return out;
}
export function svgPieza(p: Pieza): string {
  const fondo = p.imagen && p.tipo !== "personaje" ? `<image href="${escapar(p.imagen)}" width="1280" height="720" preserveAspectRatio="xMidYMid slice"/><rect width="1280" height="720" fill="#0b0d10" opacity=".74"/>` : "";
  const retrato = p.imagen && p.tipo === "personaje" ? `<image href="${escapar(p.imagen)}" x="74" y="180" width="330" height="410" preserveAspectRatio="xMidYMid meet"/>` : "";
  const x = p.tipo === "personaje" ? 440 : 64;
  const titulo = lineas(p.titulo, p.tipo === "personaje" ? 22 : 35, 3);
  const texto = lineas(p.texto, p.tipo === "personaje" ? 38 : 68, 5);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-label="${escapar(p.titulo)}"><defs><radialGradient id="g"><stop stop-color="${p.color}" stop-opacity=".22"/><stop offset="1" stop-color="#0b0d10"/></radialGradient></defs><rect width="1280" height="720" fill="#0b0d10"/><rect width="1280" height="720" fill="url(#g)"/>${fondo}<path d="M64 70h1152M64 650h1152" stroke="${p.color}" opacity=".5"/><text x="64" y="115" font-family="sans-serif" font-size="18" letter-spacing="6" fill="${p.color}">VANGUARD / TALLER</text>${retrato || (p.tipo === "personaje" ? `<circle cx="242" cy="310" r="95" fill="${p.color}"/><path d="M95 567c0-171 294-171 294 0" fill="${p.color}" opacity=".65"/><circle cx="210" cy="300" r="10" fill="#0b0d10"/><circle cx="274" cy="300" r="10" fill="#0b0d10"/><path d="M214 346q28 18 56 0" fill="none" stroke="#0b0d10" stroke-width="6"/>` : `<circle cx="1120" cy="225" r="75" fill="none" stroke="${p.color}" stroke-width="2" opacity=".4"/>`)}${titulo.map((l, i) => `<text x="${x}" y="${235 + i * 65}" font-family="sans-serif" font-size="52" font-weight="700" fill="#f5f3ed">${escapar(l)}</text>`).join("")}${texto.map((l, i) => `<text x="${x}" y="${465 + i * 30}" font-family="sans-serif" font-size="23" fill="#bcbcc3">${escapar(l)}</text>`).join("")}</svg>`;
}
export function htmlProyecto(entrada: Proyecto, t: TextosTaller, idioma = "es", vista = false, inicio = 0): string {
  const p = validarProyecto(entrada);
  const botones = p.piezas.map((v, i) => `<button type="button" data-tab="${i}" aria-pressed="${i === inicio}">${escapar(v.titulo || t.emptyTitle)}</button>`).join("");
  const piezas = p.piezas.map((v, i) => `<section data-scene="${i}" ${i !== inicio ? "hidden" : ""} style="--accent:${v.color}"><p class="eyebrow">${escapar(t[v.tipo])}</p><h2>${escapar(v.titulo || t.emptyTitle)}</h2>${v.imagen ? `<img class="user-asset" src="${escapar(v.imagen)}" alt="${escapar(v.titulo)}"/>` : v.tipo === "personaje" ? `<svg viewBox="0 0 220 200" width="180" aria-hidden="true"><circle cx="110" cy="65" r="45" fill="${v.color}"/><path d="M30 195c0-110 160-110 160 0" fill="${v.color}" opacity=".6"/><circle cx="95" cy="62" r="5"/><circle cx="125" cy="62" r="5"/></svg>` : ""}<p class="body">${escapar(v.texto)}</p>${v.tipo === "juego" ? `<fieldset><legend>${escapar(t.answers)}</legend>${v.opciones.map((o, n) => `<button type="button" data-answer="${n}" data-correct="${v.correcta}">${escapar(o || `${t.option} ${n + 1}`)}</button>`).join("")}<p role="status" data-feedback></p></fieldset>` : ""}${v.tipo === "herramienta" ? `<div role="group" aria-label="${escapar(t.operation)}" data-op="${v.operacion}"><label>${escapar(v.campoA)}<input type="number" step="any" name="a" required/></label><label>${escapar(v.campoB)}<input type="number" step="any" name="b" required/></label><button type="button" data-calc>${escapar(t.check)}</button><p role="status" data-result></p></div>` : ""}${v.enlaces.map((e) => vista ? `<span class="link">${escapar(e.etiqueta)} · ${escapar(e.ruta)}</span>` : `<a href="${escapar(e.ruta)}">${escapar(e.etiqueta)}</a>`).join("")}</section>`).join("");
  const mensajes = JSON.stringify({ right: t.right, wrong: t.wrong, result: t.result, numberError: t.numberError }).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `<!doctype html><html lang="${escapar(idioma)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'"><title>${escapar(p.nombre)}</title><style>*{box-sizing:border-box}body{margin:0;background:#0b0d10;color:#f3f1e9;font:16px/1.6 system-ui}header,main{max-width:960px;margin:auto;padding:24px}header{border-bottom:1px solid #36383e}h1{font-size:18px}h2{font-size:clamp(28px,6vw,62px);line-height:1.1;overflow-wrap:anywhere}nav{display:flex;gap:8px;flex-wrap:wrap}button,a,.link{border:1px solid #555861;border-radius:8px;padding:10px 14px;color:inherit;background:#1b1e24;cursor:pointer;text-decoration:none;display:inline-block}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #f6c453;outline-offset:3px}button[aria-pressed=true]{border-color:#f6c453;color:#f6c453}section{border-top:3px solid var(--accent);padding:24px 0;min-height:300px}.eyebrow{color:var(--accent);letter-spacing:.15em}.user-asset{display:block;max-width:100%;max-height:360px;object-fit:contain;border-radius:10px;margin:20px 0}.body{white-space:pre-wrap;overflow-wrap:anywhere;color:#c1c2c8}fieldset{border:0;padding:0;display:flex;gap:8px;flex-wrap:wrap}fieldset p{width:100%}label{display:block;margin:12px 0}input{display:block;max-width:100%;padding:10px;background:#11151c;color:#fff;border:1px solid #777}a,.link{margin:6px}.link{cursor:default}p[role=status]{color:#f6c453}</style></head><body><header><h1>${escapar(p.nombre)}</h1><nav aria-label="${escapar(t.pieces)}">${botones}</nav></header><main>${piezas}</main><script>const m=${mensajes};document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-scene]').forEach(s=>s.hidden=s.dataset.scene!==b.dataset.tab);document.querySelectorAll('[data-tab]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)))}));document.querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>{b.parentElement.querySelector('[data-feedback]').textContent=b.dataset.answer===b.dataset.correct?m.right:m.wrong}));document.querySelectorAll('[data-calc]').forEach(button=>button.addEventListener('click',()=>{const f=button.closest('[data-op]');const a=f.querySelector('[name=a]').value,b=f.querySelector('[name=b]').value;const n=Number(a),q=Number(b);const v=f.dataset.op==='suma'?n+q:f.dataset.op==='media'?(n+q)/2:n*q;f.querySelector('[data-result]').textContent=a.trim()&&b.trim()&&Number.isFinite(v)?m.result+': '+v:m.numberError}));</script></body></html>`;
}
export function descargar(blob: Blob, nombre: string): void {
  const url = URL.createObjectURL(blob); const a = document.createElement("a");
  a.href = url; a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
export function nombreArchivo(nombre: string): string { return (nombre.normalize("NFKD").replace(/[^a-z0-9_-]/gi, "-").replace(/-+/g, "-").slice(0, 65) || "vanguard-taller"); }
export async function pngPieza(p: Pieza): Promise<Blob> {
  const canvas = document.createElement("canvas"); canvas.width = 1280; canvas.height = 720;
  const ctx = canvas.getContext("2d"); if (!ctx) throw new Error("exportError");
  const url = URL.createObjectURL(new Blob([svgPieza(p)], { type: "image/svg+xml" }));
  try {
    const img = new Image(); img.src = url; await img.decode(); ctx.drawImage(img, 0, 0);
    return await new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => b ? resolve(b) : reject(new Error("exportError")), "image/png"));
  } finally { URL.revokeObjectURL(url); }
}
export function formatoVideo(): string | null {
  if (typeof MediaRecorder === "undefined" || typeof HTMLCanvasElement === "undefined" || !HTMLCanvasElement.prototype.captureStream) return null;
  return ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find((tipo) => MediaRecorder.isTypeSupported(tipo)) ?? null;
}
export function pintarFotograma(ctx: CanvasRenderingContext2D, p: Pieza, progreso: number, imagen?: HTMLImageElement): void {
  ctx.fillStyle = "#0b0d10"; ctx.fillRect(0, 0, 1280, 720);
  const g = ctx.createRadialGradient(1050, 200, 0, 1050, 200, 700); g.addColorStop(0, p.color + "60"); g.addColorStop(1, "#0b0d10"); ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 720);
  if (imagen && p.tipo !== "personaje") {
    const escala = Math.max(1280 / imagen.naturalWidth, 720 / imagen.naturalHeight);
    const ancho = imagen.naturalWidth * escala, alto = imagen.naturalHeight * escala;
    ctx.drawImage(imagen, (1280 - ancho) / 2, (720 - alto) / 2, ancho, alto);
    ctx.fillStyle = "#0b0d10bd"; ctx.fillRect(0, 0, 1280, 720);
  }
  if (imagen && p.tipo === "personaje") {
    const escala = Math.min(330 / imagen.naturalWidth, 410 / imagen.naturalHeight);
    const ancho = imagen.naturalWidth * escala, alto = imagen.naturalHeight * escala;
    ctx.drawImage(imagen, 74 + (330 - ancho) / 2, 180 + (410 - alto) / 2, ancho, alto);
  }
  ctx.fillStyle = p.color; ctx.font = "18px sans-serif"; ctx.fillText("VANGUARD / TALLER", 64, 95);
  const x = p.tipo === "personaje" ? 420 : 64;
  if (p.tipo === "personaje" && !imagen) { ctx.beginPath(); ctx.arc(220, 300, 90, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(220, 510, 140, 105, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = "#0b0d10"; [190, 250].forEach((cx) => { ctx.beginPath(); ctx.arc(cx, 290, 9, 0, Math.PI * 2); ctx.fill(); }); }
  ctx.fillStyle = "#f3f1ea"; ctx.font = "bold 52px sans-serif";
  lineas(p.titulo, p.tipo === "personaje" ? 23 : 35, 3).forEach((s, i) => ctx.fillText(s, x, 225 + 65 * i));
  ctx.fillStyle = "#c1c2c8"; ctx.font = "24px sans-serif";
  lineas(p.texto, p.tipo === "personaje" ? 38 : 68, 5).forEach((s, i) => ctx.fillText(s, x, 470 + 30 * i));
  ctx.fillStyle = p.color; ctx.fillRect(64, 665, 1152 * Math.min(1, Math.max(0, progreso)), 4);
}
function grabarPreparado(p: Proyecto, imagenes: Map<string, HTMLImageElement>): { promesa: Promise<Blob | null>; cancelar: () => void } {
  const tipo = formatoVideo(); if (!tipo) throw new Error("unsupported");
  const total = duracion(p); if (total > 60) throw new Error("limitVideo");
  let cancelar = () => {};
  const promesa = new Promise<Blob | null>((resolve, reject) => {
    const canvas = document.createElement("canvas"); canvas.width = 1280; canvas.height = 720;
    const ctx = canvas.getContext("2d"); if (!ctx) { reject(new Error("exportError")); return; }
    const stream = canvas.captureStream(30); let rec: MediaRecorder;
    try { rec = new MediaRecorder(stream, { mimeType: tipo, videoBitsPerSecond: 2_500_000 }); } catch { stream.getTracks().forEach((t) => t.stop()); reject(new Error("exportError")); return; }
    let frame = 0; let cancelado = false; let fallo = false; let terminado = false;
    const partes: Blob[] = []; const inicio = performance.now();
    const limpiar = () => { cancelAnimationFrame(frame); clearTimeout(limite); document.removeEventListener("visibilitychange", visibilidad); stream.getTracks().forEach((t) => t.stop()); };
    const parar = (cancela = false) => { cancelado ||= cancela; if (rec.state !== "inactive") rec.stop(); else { limpiar(); if (!terminado) { terminado = true; resolve(null); } } };
    const visibilidad = () => { if (document.visibilityState === "hidden") parar(true); };
    const limite = window.setTimeout(() => { fallo = true; parar(); }, (total + 10) * 1000);
    cancelar = () => parar(true);
    rec.ondataavailable = (e) => { if (e.data.size) partes.push(e.data); };
    rec.onerror = () => { fallo = true; parar(); };
    rec.onstop = () => { limpiar(); if (terminado) return; terminado = true; if (fallo || (!cancelado && partes.length === 0)) reject(new Error("exportError")); else resolve(cancelado ? null : new Blob(partes, { type: tipo })); };
    const dibujar = () => { const segundos = (performance.now() - inicio) / 1000; const pieza = piezaEnTiempo(p, segundos); pintarFotograma(ctx, pieza, segundos / total, imagenes.get(pieza.id)); if (segundos >= total) parar(); else frame = requestAnimationFrame(dibujar); };
    try { pintarFotograma(ctx, p.piezas[0], 0, imagenes.get(p.piezas[0].id)); rec.start(250); document.addEventListener("visibilitychange", visibilidad); frame = requestAnimationFrame(dibujar); } catch { limpiar(); reject(new Error("exportError")); }
  });
  return { promesa, cancelar: () => cancelar() };
}
// Se exporta para el motor del editor, evitando eval o fórmulas introducidas por usuario.
export { calcular };

/** La cancelación también cubre la preparación de imágenes, no solo MediaRecorder. */
export function grabarProyecto(entrada: Proyecto): { promesa: Promise<Blob | null>; cancelar: () => void } {
  const p = validarProyecto(entrada);
  if (!formatoVideo()) throw new Error("unsupported");
  if (duracion(p) > 60) throw new Error("limitVideo");
  const ctrl = new AbortController(); let cancelado = false;
  let proceso: ReturnType<typeof grabarPreparado> | null = null;
  const cancelar = () => { cancelado = true; ctrl.abort(); proceso?.cancelar(); };
  const visibilidad = () => { if (document.visibilityState === "hidden") cancelar(); };
  document.addEventListener("visibilitychange", visibilidad);
  const promesa = cargarImagenesProyecto(p, ctrl.signal).then((imagenes) => {
    if (cancelado || document.visibilityState === "hidden") return null;
    proceso = grabarPreparado(p, imagenes); return proceso.promesa;
  }).catch((e: unknown) => { if (cancelado) return null; throw e; }).finally(() => document.removeEventListener("visibilitychange", visibilidad));
  return { promesa, cancelar };
}
