/**
 * EL NEXO · v452.0 — el hub que reúne todo (tercer módulo de VANGUARD).
 * Mapas · Noticias · Datos · Fotos · Modelos 3D · Arsenal. Solo local.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

type Any = Record<string, any>;
interface Pais { iso2: string; iso3: string; en: string; nombre: string; capital: string; region: string; sub: string; km2: number; interior: boolean; isla: boolean; fronteras: string[]; lat: number; lng: number; moneda: string; colores: string[]; tipo?: string | null; estatus?: string | null; extra?: { idiomas?: string[]; prefijo?: string | null; tld?: string[]; gent?: string | null } | null; especie: { forma: string; alto: number; rango: number; nombre: string }; rareza: string; cifras: Any; indices: Any; }

const RAIZ = document.getElementById("nexo-raiz") as HTMLElement;
const CLAVE = "vanguard-nexo-v1";
let D: Any = null;               // datos/paises.json
let GUARDO: Any = { favsPaises: [], favsFotos: {}, ultimo: {}, mapa: null, zonas: {} };
try { GUARDO = { ...GUARDO, ...JSON.parse(localStorage.getItem(CLAVE) || "{}") }; } catch { /* primera vez */ }
const guardar = () => localStorage.setItem(CLAVE, JSON.stringify(GUARDO));
const $ = (sel: string, r: ParentNode = document) => r.querySelector(sel) as HTMLElement | null;
const esc = (s: string) => s.replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c] as string));
const num = (n: number | null | undefined) => (n == null ? "—" : n >= 1e9 ? (n / 1e9).toFixed(1) + " mil M" : n >= 1e6 ? (n / 1e6).toFixed(1) + " M" : n >= 1e3 ? Math.round(n).toLocaleString("es") : String(Math.round(n * 10) / 10));
const porIso = (iso: string) => (D.paises as Pais[]).find((p) => p.iso2 === iso.toUpperCase());
/** códigos WMO de Open-Meteo, con su texto en español */
const WMO: Record<number, { e: string; t: string }> = { 0: { e: "☀️", t: "despejado" }, 1: { e: "🌤️", t: "poco nublado" }, 2: { e: "⛅", t: "parcialmente nublado" }, 3: { e: "☁️", t: "nublado" }, 45: { e: "🌫️", t: "niebla" }, 48: { e: "🌫️", t: "niebla con escarcha" }, 51: { e: "🌦️", t: "llovizna ligera" }, 53: { e: "🌦️", t: "llovizna" }, 55: { e: "🌦️", t: "llovizna intensa" }, 61: { e: "🌧️", t: "lluvia ligera" }, 63: { e: "🌧️", t: "lluvia" }, 65: { e: "🌧️", t: "lluvia fuerte" }, 66: { e: "🌧️", t: "lluvia helada" }, 67: { e: "🌧️", t: "lluvia helada fuerte" }, 71: { e: "🌨️", t: "nieve ligera" }, 73: { e: "❄️", t: "nieve" }, 75: { e: "❄️", t: "nieve intensa" }, 77: { e: "❄️", t: "granos de nieve" }, 80: { e: "🌦️", t: "chubascos ligeros" }, 81: { e: "🌧️", t: "chubascos" }, 82: { e: "⛈️", t: "chubascos fuertes" }, 85: { e: "🌨️", t: "chubascos de nieve" }, 86: { e: "🌨️", t: "chubascos de nieve fuertes" }, 95: { e: "⛈️", t: "tormenta" }, 96: { e: "⛈️", t: "tormenta con granizo" }, 99: { e: "⛈️", t: "tormenta fuerte con granizo" } };
const climaDe = async (p: Pais) => {
  const t = await textoAlFallo(`https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lng}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`);
  if (!t) return null;
  try { const c = JSON.parse(t).current; return { temp: c.temperature_2m, sens: c.apparent_temperature, viento: c.wind_speed_10m, cod: c.weather_code, zona: JSON.parse(t).timezone }; } catch { return null; }
};
const bandera = (iso: string, w = 32) => `<img src="https://flagcdn.com/w${w}/${iso.toLowerCase()}.png" width="${w}" alt="bandera ${iso}" loading="lazy">`;
async function textoAlFallo(url: string, ms = 9000): Promise<string | null> {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, { signal: c.signal }); clearTimeout(t); return r.ok ? await r.text() : null; } catch { return null; }
}

/* ───────────────────────────── MAPAS ───────────────────────────── */
const CAPAS: { nombre: string; url: string; credito: string }[] = [
  { nombre: "🛣️ Callejero", url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png", credito: "© <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener\">OpenStreetMap</a>" },
  { nombre: "⛰️ Topográfico", url: "https://tile.opentopomap.org/{z}/{x}/{y}.png", credito: "© <a href=\"https://www.opentopomap.org/\" target=\"_blank\" rel=\"noopener\">OpenTopoMap</a> (CC-BY-SA)" },
  { nombre: "🚑 Humanitario", url: "https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png", credito: "© OpenStreetMap · <a href=\"https://www.hotosm.org/\" target=\"_blank\" rel=\"noopener\">HOT</a>" },
  { nombre: "🚴 Ciclos", url: "https://tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png", credito: "© <a href=\"https://www.cyclosm.org/\" target=\"_blank\" rel=\"noopener\">CyclOSM</a> · OpenStreetMap" },
];
let capa = 0;
let capasOn = new Set<string>();
let sismos: { la: number; lo: number; m: number; n: string }[] | null = null;
let alertas: { la: number; lo: number; n: string }[] | null = null;
let iss: { la: number; lo: number } | null = null;
let issTimer: ReturnType<typeof setInterval> | null = null;
function lonApx(lng: number, z: number) { return ((lng + 180) / 360) * Math.pow(2, z) * 256; }
function latApx(lat: number, z: number) { const r = (lat * Math.PI) / 180; return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * Math.pow(2, z) * 256; }
function pxAlon(px: number, z: number) { return (px / (256 * Math.pow(2, z))) * 360 - 180; }
function pxAlat(py: number, z: number) { const n = Math.PI - (2 * Math.PI * py) / (256 * Math.pow(2, z)); return (180 / Math.PI) * Math.atan(Math.sinh(n)); }

function pintaMapas(sel?: string) {
  const p0 = sel ? porIso(sel) : null;
  const guardo = GUARDO.mapa || {};
  RAIZ.innerHTML = `
  <div class="nexo-panel">
    <p class="nexo-etq">Mapas · ${D.total} lugares · teselas de OpenStreetMap</p>
    <div class="nexo-fila">
      <input class="nexo-entrada" id="nx-buscar" placeholder="Busca un país, territorio o capital… (${D.total})" aria-label="Buscar lugar">
      <span class="nexo-chico">Arrastra para mover · rueda o botones para acercar · toca un punto para saber qué es.</span>
    </div>
    <div class="nexo-resultados" id="nx-res"></div>
    <div class="nexo-resultados" id="nx-capas" style="margin-top:6px"></div>
    <div class="nexo-mapa-caja" style="margin-top:10px">
      <canvas class="nexo-mapa" id="nx-mapa" width="1180" height="560"></canvas>
      <div class="nexo-mapa-controles">
        <button id="nx-zmas" aria-label="Acercar">＋</button>
        <button id="nx-zmenos" aria-label="Alejar">－</button>
        <button id="nx-casa" title="Vista completa" aria-label="Vista completa">🌍</button>
      </div>
      <div class="nexo-mapa-meta" id="nx-meta"></div>
      <div class="nexo-ficha-mapa" id="nx-ficha"></div>
    </div>
  </div>`;
  const cv = $("#nx-mapa") as HTMLCanvasElement;
  const ctx = cv.getContext("2d")!;
  const ajusta = () => { const w = cv.clientWidth; if (cv.width !== w) { cv.width = w; cv.height = Math.min(560, Math.max(340, Math.round(w * 0.52))); } };
  ajusta();
  let z = Number(guardo.z ?? 3), cx = Number(guardo.cx ?? lonApx(-60, z)), cy = Number(guardo.cy ?? latApx(20, z));
  if (p0) { z = Math.max(z, 5); cx = lonApx(p0.lng, z); cy = latApx(p0.lat, z); }
  const tesoros = new Map<string, HTMLImageElement>();
  const ficha = $("#nx-ficha")!;
  let selIso: string | null = p0?.iso2 ?? null;

  const muestraFicha = (p: Pais) => {
    selIso = p.iso2;
    const ci = p.cifras || {};
    ficha.innerHTML = `<button class="nx-cerrar" aria-label="Cerrar">✕</button>
      <p style="margin:0">${bandera(p.iso2, 30)} <b style="font-size:17px">${esc(p.nombre)}</b></p>
      <small class="nexo-chico">${esc(p.capital !== "—" ? "Capital: " + p.capital : "Territorio o estado")} · ${num(ci.poblacion)} hab · ${num(p.km2)} km²</small>
      <small class="nexo-chico" id="nx-f-clima" style="display:block;margin-top:6px">buscando clima en vivo…</small>
      <div style="margin-top:8px" class="nexo-fila"><a class="nexo-boton chico" href="#datos/${p.iso2}">Ver ficha completa →</a> <button class="nexo-boton chico" id="nx-cerca">📖 Wikipedia cerca</button></div>
      <div id="nx-cerca-res" style="margin-top:6px"></div>`;
    ficha.classList.add("abierta");
    $("#nx-cerca")?.addEventListener("click", async () => {
      const caja = document.getElementById("nx-cerca-res");
      if (!caja) return;
      caja.innerHTML = `<span class="nexo-chico">Buscando lo que hay cerca…</span>`;
      const t = await textoAlFallo(`https://es.wikipedia.org/w/api.php?action=query&list=geosearch&gscoord=${p.lat}%7C${p.lng}&gsradius=10000&gslimit=8&format=json&origin=*`, 9000);
      if (!caja.isConnected) return;
      try {
        const j = JSON.parse(t);
        const arts = (j.query?.geosearch || []) as { title: string; dist: number }[];
        caja.innerHTML = arts.length ? arts.map((a) => `<div><a href="https://es.wikipedia.org/wiki/${encodeURIComponent(a.title.replace(/ /g, "_"))}" target="_blank" rel="noopener">${esc(a.title)}</a> <small class="nexo-chico">a ${Math.round(a.dist / 100) / 10} km</small></div>`).join("") : `<span class="nexo-chico">Sin artículos de Wikipedia en 10 km a la redonda.</span>`;
      } catch { caja.innerHTML = `<span class="nexo-chico">Wikipedia no respondió.</span>`; }
    });
    climaDe(p).then((c) => { const el = document.getElementById("nx-f-clima"); if (el && c) el.innerHTML = `${WMO[c.cod]?.e || "🌡️"} <b>${Math.round(c.temp)} °C</b> · ${WMO[c.cod]?.t || ""} · viento ${Math.round(c.viento)} km/h · Open-Meteo`; else if (el) el.textContent = "clima no disponible ahora mismo"; });
    $(".nx-cerrar", ficha)?.addEventListener("click", () => ficha.classList.remove("abierta"));
  };

  const dibuja = () => {
    const W = cv.width, H = cv.height;
    ctx.fillStyle = "#061726"; ctx.fillRect(0, 0, W, H);
    const x0 = Math.floor((cx - W / 2) / 256), x1 = Math.floor((cx + W / 2) / 256);
    const y0 = Math.floor((cy - H / 2) / 256), y1 = Math.floor((cy + H / 2) / 256);
    const n = Math.pow(2, z);
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
      if (y < 0 || y >= n) continue;
      const tx = ((x % n) + n) % n, ty = y;
      const k = `${z}/${tx}/${ty}`;
      let im = tesoros.get(k);
      if (!im) { im = new Image(); im.crossOrigin = "anonymous"; im.src = CAPAS[capa].url.replace("{z}", String(z)).replace("{x}", String(tx)).replace("{y}", String(ty)); tesoros.set(k, im); }
      const px = Math.round(x * 256 - cx + W / 2), py = Math.round(y * 256 - cy + H / 2);
      if (im.complete && im.naturalWidth) ctx.drawImage(im, px, py);
    }
    // marcadores
    for (const p of D.paises as Pais[]) {
      const px = lonApx(p.lng, z) - cx + W / 2, py = latApx(p.lat, z) - cy + H / 2;
      if (px < -20 || px > W + 20 || py < -20 || py > H + 20) continue;
      const esSel = p.iso2 === selIso, grande = z >= 4 || (p.cifras?.poblacion ?? 0) > 2e7;
      ctx.beginPath(); ctx.arc(px, py, esSel ? 7 : grande ? 4 : 3, 0, Math.PI * 2);
      ctx.fillStyle = esSel ? "#ffd84d" : p.tipo ? "#8fb6c9" : "#4fd1c5";
      ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.55)"; ctx.stroke();
      if (esSel || (z >= 5 && grande)) { ctx.fillStyle = esSel ? "#ffd84d" : "#dceefb"; ctx.font = "11px Arial"; ctx.fillText(p.nombre, px + 8, py + 4); }
    }
    // overlays de teselas
    const OVL: Record<string, { url: string; al: number; zmin?: number; zmax?: number }> = {
      ferro: { url: "https://tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png", al: 0.5, zmin: 3 },
      nautico: { url: "https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png", al: 0.7, zmin: 6 },
      gibs: { url: "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/" + new Date(Date.now() - 86400_000).toISOString().slice(0, 10) + "/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg", al: 0.9, zmax: 9 },
    };
    ctx.globalAlpha = 1;
    for (const nombre of capasOn) if (OVL[nombre]) {
      const o = OVL[nombre];
      if ((o.zmin && z < o.zmin) || (o.zmax && z > o.zmax)) continue;
      const ov = new Map<string, HTMLImageElement>();
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
        if (y < 0 || y >= n) continue;
        const k = nombre + z + "/" + x + "/" + y;
        let im2 = ov.get(k);
        if (!im2) { im2 = new Image(); im2.crossOrigin = "anonymous"; im2.src = o.url.replace("{z}", String(z)).replace("{x}", String(x)).replace("{y}", String(y)); ov.set(k, im2); }
        if (im2.complete && im2.naturalWidth) { ctx.globalAlpha = o.al; ctx.drawImage(im2, Math.round(x * 256 - cx + W / 2), Math.round(y * 256 - cy + H / 2)); }
      }
      ctx.globalAlpha = 1;
    }
    if (punto) {
      const px = lonApx(punto.lng, z) - cx + W / 2, py = latApx(punto.lat, z) - cy + H / 2;
      ctx.font = "22px Arial"; ctx.fillText("📍", px - 10, py + 8);
      ctx.fillStyle = "#ffd84d"; ctx.font = "bold 12px Arial";
      const t = punto.nombre.split(",").slice(0, 2).join(",");
      ctx.fillText(t, px + 14, py + 5);
    }
    for (const si of sismos || []) {
      const px = lonApx(si.lo, z) - cx + W / 2, py = latApx(si.la, z) - cy + H / 2;
      if (px < -30 || px > W + 30 || py < -30 || py > H + 30) continue;
      ctx.beginPath(); ctx.arc(px, py, Math.max(3, si.m * 2.2), 0, Math.PI * 2);
      ctx.fillStyle = si.m >= 5 ? "rgba(255,59,71,.65)" : si.m >= 3 ? "rgba(255,150,59,.55)" : "rgba(255,216,77,.45)"; ctx.fill();
    }
    for (const al of alertas || []) {
      const px = lonApx(al.lo, z) - cx + W / 2, py = latApx(al.la, z) - cy + H / 2;
      if (px < -30 || px > W + 30 || py < -30 || py > H + 30) continue;
      ctx.font = "16px Arial"; ctx.fillText("⚠️", px - 8, py + 6);
    }
    if (iss) {
      const px = lonApx(iss.lo, z) - cx + W / 2, py = latApx(iss.la, z) - cy + H / 2;
      ctx.font = "20px Arial"; ctx.fillText("🛰️", px - 10, py + 7);
    }
    const lat = pxAlat(cy, z), lng = pxAlon(cx, z);
    $("#nx-meta")!.innerHTML = `z${z} · centro ${lat.toFixed(2)}, ${lng.toFixed(2)} · ${CAPAS[capa].credito}`;
    GUARDO.mapa = { z, cx, cy }; guardar();
  };
  cv.addEventListener("wheel", (e) => { e.preventDefault(); const r = cv.getBoundingClientRect(); const mx = e.clientX - r.left, my = e.clientY - r.top; const oz = z; z = Math.max(1, Math.min(12, z + (e.deltaY < 0 ? 1 : -1))); if (z !== oz) { const f = Math.pow(2, z - oz); cx = mx + f * (cx - (W0() - mx)); cy = my + f * (cy - (H0() - my)); } dibuja(); }, { passive: false });
  const W0 = () => cv.width, H0 = () => cv.height;
  let arrastre: { x: number; y: number } | null = null;
  cv.addEventListener("pointerdown", (e) => { arrastre = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", (e) => { if (!arrastre) return; const r = cv.getBoundingClientRect(); cx -= e.clientX - arrastre.x; cy -= e.clientY - arrastre.y; arrastre = { x: e.clientX, y: e.clientY }; dibuja(); });
  cv.addEventListener("pointerup", (e) => { const movio = arrastre && (Math.abs(e.clientX - arrastre.x) > 4 || Math.abs(e.clientY - arrastre.y) > 4); arrastre = null; if (movio) return; const r = cv.getBoundingClientRect(); const mx = e.clientX - r.left, my = e.clientY - r.top; const wx = mx - W0() / 2 + cx, wy = my - H0() / 2 + cy; const lat = pxAlat(wy, z), lng = pxAlon(wx, z); let mejor: Pais | null = null, md = 1e9; for (const p of D.paises as Pais[]) { const d = (p.lat - lat) ** 2 * 2 + (p.lng - lng) ** 2 * Math.cos((lat * Math.PI) / 180); if (d < md) { md = d; mejor = p; } } if (mejor && md < 12) muestraFicha(mejor); else ficha.classList.remove("abierta"); });
  $("#nx-zmas")!.onclick = () => { z = Math.min(12, z + 1); dibuja(); };
  $("#nx-zmenos")!.onclick = () => { z = Math.max(1, z - 1); dibuja(); };
  $("#nx-casa")!.onclick = () => { z = 3; cx = lonApx(-60, z); cy = latApx(20, z); dibuja(); };
  const inp = $("#nx-buscar") as HTMLInputElement, res = $("#nx-res")!;
  let punto: { lat: number; lng: number; nombre: string } | null = null;
  const busca = () => {
    const q = inp.value.trim().toLowerCase();
    if (q.length < 2) { res.innerHTML = ""; return; }
    const hits = (D.paises as Pais[]).filter((p) => p.nombre.toLowerCase().includes(q) || p.en.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)).slice(0, 8);
    res.innerHTML = hits.map((p) => `<button data-iso="${p.iso2}">${bandera(p.iso2, 20)} ${esc(p.nombre)}</button>`).join("");
    res.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { const p = porIso((b as HTMLElement).dataset.iso!); if (!p) return; z = Math.max(z, 6); punto = null; cx = lonApx(p.lng, z); cy = latApx(p.lat, z); dibuja(); muestraFicha(p); }));
  };
  inp.addEventListener("input", busca);
  // Enter: busca CUALQUIER lugar del mundo con Nominatim (miles de mapas en uno)
  inp.addEventListener("keydown", async (ev) => {
    if (ev.key !== "Enter") return;
    const q = inp.value.trim();
    if (q.length < 2) return;
    res.innerHTML = `<span class="nexo-chico">Buscando «${esc(q)}» en el mundo… (Nominatim)</span>`;
    const t = await textoAlFallo(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=8&accept-language=es&q=${encodeURIComponent(q)}`, 12000);
    if (!res.isConnected) return;
    if (!t) { res.innerHTML = `<span class="nexo-chico">Nominatim no respondió. Intenta de nuevo en unos segundos (permite 1 búsqueda por segundo).</span>`; return; }
    try {
      const j = JSON.parse(t) as { lat: string; lon: string; display_name: string; type: string }[];
      res.innerHTML = j.map((r, i) => `<button data-i="${i}" title="${esc(r.type)}">📍 ${esc(r.display_name.slice(0, 60))}</button>`).join("") || `<span class="nexo-chico">Sin resultados en el mundo para «${esc(q)}».</span>`;
      res.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { const r = j[Number((b as HTMLElement).dataset.i)]; if (!r) return; z = Math.max(z, 8); punto = { lat: Number(r.lat), lng: Number(r.lon), nombre: r.display_name }; cx = lonApx(punto.lng, z); cy = latApx(punto.lat, z); dibuja(); ficha.classList.remove("abierta"); }));
    } catch { res.innerHTML = `<span class="nexo-chico">No se pudo leer la respuesta de Nominatim.</span>`; }
  });
  inp.addEventListener("input", busca);
  // capas
  const capas = $("#nx-capas")!;
  const pintaCapas = () => { capas.innerHTML = CAPAS.map((c, i) => `<button data-i="${i}" class="${i === capa ? "activa" : ""}">${c.nombre}</button>`).join(""); capas.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { capa = Number((b as HTMLElement).dataset.i); tesoros.clear(); pintaCapas(); dibuja(); })); };
  pintaCapas();
  // eventos vivos y overlays
  const capas2 = document.createElement("div");
  capas2.className = "nexo-resultados"; capas2.style.marginTop = "6px"; capas2.id = "nx-capas2";
  capas.after(capas2);
  const TOGGLES: [string, string][] = [["sismos", "🚨 Sismos 24 h"], ["iss", "🛰️ ISS en vivo"], ["gdacs", "⚠️ Alertas GDACS"], ["gibs", "🌍 Terra (ayer)"], ["ferro", "🚂 Ferrocarril"], ["nautico", "⚓ Náutico"]];
  const pintaTog = () => { capas2.innerHTML = TOGGLES.map(([k, t]) => `<button data-k="${k}" class="${capasOn.has(k) ? "activa" : ""}">${t}</button>`).join(""); capas2.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => alterna((b as HTMLElement).dataset.k!))); };
  const alterna = async (k: string) => {
    if (capasOn.has(k)) { capasOn.delete(k); if (k === "iss" && issTimer) { clearInterval(issTimer); issTimer = null; iss = null; } pintaTog(); dibuja(); return; }
    capasOn.add(k); pintaTog(); dibuja();
    if (k === "sismos" && !sismos) { try { const j = JSON.parse(await textoAlFallo("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson", 12000) || "null"); sismos = (j.features || []).map((f: Any) => ({ la: f.geometry.coordinates[1], lo: f.geometry.coordinates[0], m: f.properties.mag ?? 0, n: f.properties.place || "" })); $("#nx-meta")!.innerHTML += ` · ${sismos.length} sismos (USGS)`; dibuja(); } catch { /* sin red */ } }
    if (k === "gdacs" && !alertas) { const t = await textoAlFallo("/rss?url=https%3A%2F%2Fwww.gdacs.org%2Fxml%2Frss.xml", 15000); try { const j = JSON.parse(t || "null"); alertas = (j.articulos || []).filter((a: Any) => a.g).map((a: Any) => ({ la: a.g[0], lo: a.g[1], n: a.t })); dibuja(); } catch { /* sin red */ } }
    if (k === "iss" && !issTimer) { const pasa = async () => { try { const j = JSON.parse(await textoAlFallo("https://api.wheretheiss.at/v1/satellites/25544", 8000) || "null"); iss = j ? { la: j.latitude, lo: j.longitude } : null; if (cv.isConnected) dibuja(); } catch { /* sin red */ } }; pasa(); issTimer = setInterval(pasa, 5000); }
  };
  pintaTog();
  if (p0) muestraFicha(p0);
  dibuja();
  const espera = setInterval(() => { if (!cv.isConnected) { clearInterval(espera); return; } let nuevas = 0; for (const im of tesoros.values()) if (im.complete && im.naturalWidth) nuevas++; if (nuevas) dibuja(); if (tesoros.size && [...tesoros.values()].every((i) => i.complete)) clearInterval(espera); }, 350);
  setTimeout(() => clearInterval(espera), 12000);
}

/* ──────────────────────────── NOTICIAS ──────────────────────────── */
type Art = { t: string; u: string; s: string; c?: string; f: string; l?: string };
async function pintaNoticias() {
  RAIZ.innerHTML = `
  <div class="nexo-panel">
    <p class="nexo-etq">Noticias <span class="nexo-aviso-modo" id="nx-modo">cargando…</span></p>
    <div class="nexo-fila">
      <input class="nexo-entrada" id="nx-buscar" placeholder="Filtra por palabra, país o medio…" aria-label="Filtrar noticias">
      <span class="nexo-contador" id="nx-cuenta"></span>
      <button class="nexo-boton chico" id="nx-live">🔎 Buscar en vivo</button>
      <div class="nexo-resultados" id="nx-canales" style="width:100%"></div>
    </div>
    <div class="nexo-lista-noticias nexo-panel" style="margin-top:10px;background:rgba(4,18,31,.5)" id="nx-lista"><p class="nexo-carga">Consultando GDELT en vivo…</p></div>
    <p class="nexo-chico" style="margin-top:8px">Los titulares son reales y enlazan a su medio. La vista en vivo consulta GDELT DOC (últimas horas). Si tu red lo bloquea, se muestra la captura guardada del ${esc(String(D.noticias?.captura || "—"))}.</p>
  </div>`;
  const lista = $("#nx-lista")!, modo = $("#nx-modo")!;
  let arts: Art[] = [];
  const live = async (lang: string): Promise<Art[]> => {
    const txt = await textoAlFallo(`/gdelt?query=sourcelang%3A${lang}&mode=artlist&maxrecords=120&format=json&timespan=3h&sort=datedesc`);
    if (!txt) return [];
    try { const j = JSON.parse(txt); return (j.articles || []).map((a: Any) => ({ t: a.title, u: a.url, s: a.domain, f: a.seendate, l: lang })); } catch { return []; }
  };
  const sigue = () => !!$("#nx-modo");
  const es = await live("spanish");
  await new Promise((r) => setTimeout(r, 6000)); // ritmo GDELT: 1 consulta cada ~5 s
  const en = await live("english");
  if (!sigue()) return; // el usuario cambió de pestaña mientras respondía GDELT
  if (es.length + en.length > 0) { arts = [...es, ...en]; modo.textContent = "EN VIVO · GDELT últimas horas"; modo.className = "nexo-aviso-modo vivo"; }
  else { arts = (D.noticias?.articulos || []) as Art[]; modo.textContent = "CAPTURA guardada · " + esc(String(D.noticias?.captura || "")); modo.className = "nexo-aviso-modo captura"; }
  const pinta = () => {
    const q = ($("#nx-buscar") as HTMLInputElement).value.trim().toLowerCase();
    const ver = q ? arts.filter((a) => (a.t + " " + a.s + " " + (a.c || "")).toLowerCase().includes(q)) : arts;
    $("#nx-cuenta")!.textContent = `${ver.length} noticias`;
    lista.innerHTML = ver.slice(0, 240).map((a) => `<div class="nexo-noticia"><a href="${esc(a.u)}" target="_blank" rel="noopener">${esc(a.t)}</a><small><span class="fuente">${esc(a.s)}</span> · ${esc(String(a.f || "").replace("T", " ").replace("Z", " UTC").slice(0, 16))}${a.l ? " · " + (a.l === "spanish" ? "es" : "en") : ""}</small></div>`).join("") || `<p class="nexo-carga">Sin resultados para «${esc(q)}».</p>`;
  };
  const liveQ = async (q: string, lang: string): Promise<Art[]> => {
    const qs = lang ? q + " sourcelang:" + lang : q;
    const txt = await textoAlFallo(`/gdelt?query=${encodeURIComponent(qs)}&mode=artlist&maxrecords=60&format=json&timespan=7d&sort=datedesc`);
    if (!txt) return [];
    try { const j = JSON.parse(txt); return (j.articles || []).map((a: Any) => ({ t: a.title, u: a.url, s: a.domain, f: a.seendate, l: lang })); } catch { return []; }
  };
  $("#nx-live")?.addEventListener("click", async () => {
    const q = ($("#nx-buscar") as HTMLInputElement).value.trim();
    if (q.length < 2) return;
    modo.textContent = "buscando en vivo…"; modo.className = "nexo-aviso-modo";
    const a = await liveQ(q, "spanish");
    const b = await liveQ(q, "english");
    if (!sigue()) return;
    const got = [...a, ...b];
    if (got.length) { arts = got; modo.textContent = "EN VIVO · búsqueda «" + q + "»"; modo.className = "nexo-aviso-modo vivo"; pinta(); }
    else { modo.textContent = "sin respuesta en vivo ahora mismo"; modo.className = "nexo-aviso-modo captura"; }
  });
  // canales: una pulsación, un tema
  const CANALES: [string, string, string][] = [
    ["🌍 Mundo (es)", "sourcelang:spanish", ""],
    ["⚔️ Guerra y paz", "guerra OR conflicto OR alto\u0020el\u0020fuego sourcelang:spanish", ""],
    ["💰 Economía", "(economía OR inflación OR mercado) sourcelang:spanish", ""],
    ["🔬 Ciencia", "(ciencia OR espacio OR descubrimiento) sourcelang:spanish", ""],
    ["⚽ Deportes", "(deportes OR fútbol OR béisbol) sourcelang:spanish", ""],
    ["🇩🇴 Rep. Dominicana", '"Dominican Republic"', "spanish"],
    ["🌍 Mundo (en)", "sourcelang:english", ""],
    ["🕊️ ONU News (es)", "https://news.un.org/feed/subscribe/es/news/all/rss.xml", "rss"],
  ];
  const canales = $("#nx-canales")!;
  canales.innerHTML = CANALES.map((c, i) => `<button data-i="${i}">${c[0]}</button>`).join("");
  canales.querySelectorAll("button").forEach((b) => b.addEventListener("click", async () => {
    const c = CANALES[Number((b as HTMLElement).dataset.i)];
    modo.textContent = "buscando canal " + c[0] + "…"; modo.className = "nexo-aviso-modo";
    let got: Art[] = [];
    if (c[2] === "rss") {
      const t = await textoAlFallo("/rss?url=" + encodeURIComponent(c[1]), 15000);
      try { got = (JSON.parse(t || "null").articulos || []).map((a: Any) => ({ t: a.t, u: a.u, s: "ONU News", f: a.f, l: "rss" })); } catch { got = []; }
    } else got = await liveQ(c[1], c[2]);
    if (!sigue()) return;
    if (got.length) { arts = got; modo.textContent = "EN VIVO · canal " + c[0]; modo.className = "nexo-aviso-modo vivo"; pinta(); }
    else { modo.textContent = "GDELT no respondió ahora mismo para " + c[0]; modo.className = "nexo-aviso-modo captura"; }
  }));
  ($("#nx-buscar") as HTMLInputElement).addEventListener("input", pinta);
  pinta();
  if (!arts.length) { await new Promise((r) => setTimeout(r, 500)); if (!sigue()) return; if (!arts.length) return; modo.textContent = "sin respuesta de GDELT"; }
}

/** tipo de cambio real (open.er-api.com, cacheado 6 h) */
let CAMBIO: { t: number; tasas: Record<string, number> } | null = null;
async function cambioDe(cod: string): Promise<number | null> {
  if (!cod) return null;
  try {
    if (!CAMBIO || Date.now() - CAMBIO.t > 6 * 3600_000) {
      const t = await textoAlFallo("https://open.er-api.com/v6/latest/USD", 10000);
      if (!t) return null;
      const j = JSON.parse(t);
      if (!j?.rates) return null;
      CAMBIO = { t: Date.now(), tasas: j.rates };
    }
    const r = CAMBIO.tasas[cod];
    return typeof r === "number" ? r : null;
  } catch { return null; }
}
/** reloj local en vivo por zona horaria */
let relojTimer: ReturnType<typeof setInterval> | null = null;
function arrancaReloj(zona: string) {
  if (relojTimer) clearInterval(relojTimer);
  const pintaHora = () => {
    const el = document.getElementById("nx-reloj");
    const el2 = document.getElementById("nx-reloj2");
    let h = "";
    try { h = new Intl.DateTimeFormat("es", { timeZone: zona, hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date()); } catch { h = ""; }
    if (el) { el.textContent = h; const box = document.getElementById("nx-reloj-box"); if (box) box.style.display = "inline-block"; }
    if (el2) el2.textContent = h;
    if (!el && !el2) clearInterval(relojTimer!);
    if (el2) el2.textContent = h;
    if (!el && !el2) { clearInterval(relojTimer!); relojTimer = null; }
  };
  pintaHora();
  relojTimer = setInterval(pintaHora, 1000);
}

/* ───────────────────────────── DATOS ───────────────────────────── */
const INDICADORES = [["economia", "Economía"], ["poblacion", "Población"], ["militar", "Poder militar"], ["vida", "Esperanza de vida"], ["superficie", "Superficie"], ["densidad", "Densidad"]];
function pintaDatos(sel?: string) {
  const paises = D.paises as Pais[];
  RAIZ.innerHTML = `
  <div class="nexo-dos">
    <div class="nexo-panel">
      <p class="nexo-etq">Los ${D.total} lugares</p>
      <input class="nexo-entrada" id="nx-buscar" style="width:100%" placeholder="Filtra la lista…" aria-label="Filtrar países">
      <div class="nexo-lista-paises" id="nx-lista" style="margin-top:8px"></div>
      <div id="nx-tops" style="margin-top:12px"></div>
    </div>
    <div class="nexo-panel nexo-ficha" id="nx-ficha"><p class="nexo-carga">Elige un lugar de la lista.</p></div>
  </div>`;
  const lista = $("#nx-lista")!;
  const pintaLista = () => {
    const q = ($("#nx-buscar") as HTMLInputElement).value.trim().toLowerCase();
    const ver = q ? paises.filter((p) => (p.nombre + " " + p.en + " " + p.capital).toLowerCase().includes(q)) : paises;
    lista.innerHTML = ver.map((p) => `<button data-iso="${p.iso2}" class="${p.iso2 === sel ? "activa" : ""}">${bandera(p.iso2, 20)} ${esc(p.nombre)}${p.tipo ? ` <small class="nexo-chico">${esc(p.tipo)}</small>` : ""}</button>`).join("");
    lista.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { location.hash = `datos/${(b as HTMLElement).dataset.iso}`; }));
  };
  ($("#nx-buscar") as HTMLInputElement).addEventListener("input", pintaLista);
  pintaLista();
  // rankings: los 10 primeros de cada métrica real
  const METRICAS_TOP: [string, (x: Pais) => number | null][] = [["población", (x) => x.cifras?.poblacion ?? null], ["PIB", (x) => x.cifras?.pib ?? null], ["superficie", (x) => x.km2 ?? null], ["PIB per cápita", (x) => x.cifras?.pibPC ?? null], ["esperanza de vida", (x) => x.cifras?.esperanzaVida ?? null]];
  const tops = $("#nx-tops")!;
  tops.innerHTML = `<p class="nexo-etq">🏆 Los 10 primeros por…</p><select class="nexo-entrada" id="nx-top-sel" style="width:100%">${METRICAS_TOP.map((m, i) => `<option value="${i}">${m[0]}</option>`).join("")}</select><div id="nx-top-lista" style="margin-top:8px"></div>`;
  const pintaTop = () => {
    const [t, f] = METRICAS_TOP[Number(($("#nx-top-sel") as HTMLSelectElement).value)];
    const ver = (D.paises as Pais[]).filter((x) => f(x) != null).sort((a, b) => (f(b) ?? 0) - (f(a) ?? 0)).slice(0, 10);
    $("#nx-top-lista")!.innerHTML = ver.map((x, i) => `<button data-iso="${x.iso2}" style="width:100%">${bandera(x.iso2, 20)} <b>${i + 1}.</b> ${esc(x.nombre)} <small class="nexo-chico">${num(f(x) ?? 0)}</small></button>`).join("");
    $("#nx-top-lista")!.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { location.hash = `datos/${(b as HTMLElement).dataset.iso}`; }));
  };
  ($("#nx-top-sel") as HTMLSelectElement).addEventListener("change", pintaTop);
  pintaTop();
  if (sel) fichaDatos(sel);
}
async function fichaDatos(iso: string) {
  const p = porIso(iso);
  const ficha = $("#nx-ficha");
  if (!p || !ficha) return;
  pintaDatos.__sel = iso;
  [...($("#nx-lista")?.querySelectorAll("button") || [])].forEach((b) => b.classList.toggle("activa", (b as HTMLElement).dataset.iso === iso));
  const ci = p.cifras || {}, ind = p.indices || {};
  const fav = GUARDO.favsPaises.includes(iso);
  ficha.innerHTML = `
    <div class="nexo-fila">
      <h2>${bandera(p.iso2, 34)} ${esc(p.nombre)}</h2>
      <button class="nexo-estrella ${fav ? "on" : ""}" id="nx-fav" title="Guardar en favoritos">${fav ? "★" : "☆"}</button>
    </div>
    <p class="nexo-chico">${esc(p.sub || p.region)}${p.estatus ? " · " + esc(p.estatus) : ""} · moneda ${esc(p.moneda)}${p.interior ? " · sin salida al mar" : ""}${p.isla ? " · isla o archipiélago" : ""}</p>
    <div class="nexo-extra" id="nx-extra"></div>
    <div id="nx-divisa" style="margin-top:8px"></div>
    <div class="nexo-cifras">
      <div class="nexo-cifra"><b>${num(ci.poblacion)}</b><small>habitantes (${ci.anios?.poblacion ?? "—"})</small></div>
      <div class="nexo-cifra"><b>${ci.pib == null ? "—" : "$" + num(ci.pib)}</b><small>PIB (${ci.anios?.pib ?? "—"})</small></div>
      <div class="nexo-cifra"><b>${ci.pibPC == null ? "—" : "$" + num(ci.pibPC)}</b><small>PIB per cápita (${ci.anios?.pibPC ?? "—"})</small></div>
      <div class="nexo-cifra"><b>${num(p.km2)} km²</b><small>superficie</small></div>
      <div class="nexo-cifra"><b>${ci.esperanzaVida == null ? "—" : ci.esperanzaVida + " años"}</b><small>esperanza de vida (${ci.anios?.esperanzaVida ?? "—"})</small></div>
      <div class="nexo-cifra"><b>${ci.gastoMilitar == null ? "—" : num(ci.gastoMilitar)}</b><small>gasto militar (${ci.anios?.gastoMilitar ?? "—"})</small></div>
    </div>
    <div id="nx-clima" style="margin-top:10px"></div>
    <p class="nexo-chico" style="margin-top:10px">Índices de juego 0–100, derivados de esas cifras (los datos son reales; los índices son mecánica de VANGUARD):</p>
    <div class="nexo-barras">${INDICADORES.filter(([k]) => ind[k] != null).map(([k, t]) => `<div class="nexo-barra"><span>${t}</span><div class="cinta"><i style="width:${Math.min(100, ind[k])}%"></i></div><b>${ind[k]}</b></div>`).join("")}</div>
    ${p.fronteras?.length ? `<p class="nexo-chico" style="margin-top:10px">Fronteras terrestres:</p><div class="nexo-chips">${p.fronteras.map((f) => `<a href="#datos/${f}">${esc(porIso(f)?.nombre || f)}</a>`).join("")}</div>` : ""}
    <div class="nexo-wiki" id="nx-wiki"><p class="nexo-carga">Buscando resumen de Wikipedia…</p></div>
    <div class="nexo-fila" style="margin-top:12px">
      <a class="nexo-boton chico" href="#mapas/${p.iso2}">Ver en el mapa</a>
      <a class="nexo-boton chico" href="#fotos/${p.iso2}">Fotos reales</a>
      <button class="nexo-boton chico" id="nx-comparar">⚖️ Comparar</button>
      <button class="nexo-boton chico" id="nx-card">🪪 NEXO CARD</button>
      <a class="nexo-boton chico" href="https://es.wikipedia.org/wiki/${encodeURIComponent(p.nombre.replace(/ /g, "_"))}" target="_blank" rel="noopener">Wikipedia</a>
    </div>
    <div class="nexo-comparar" id="nx-comp"></div>
    <div id="nx-notipais"></div>
    <div id="nx-mas" style="margin-top:14px"></div>`;
  $("#nx-fav")?.addEventListener("click", () => {
    const i = GUARDO.favsPaises.indexOf(iso);
    if (i >= 0) GUARDO.favsPaises.splice(i, 1); else GUARDO.favsPaises.push(iso);
    guardar(); fichaDatos(iso);
  });
  // extra: idiomas, gentilicio, teléfono, TLD (mledoze/countries)
  const ex = p.extra;
  const extraEl = document.getElementById("nx-extra");
  if (extraEl) {
    const trozos: string[] = [];
    if (ex?.idiomas?.length) trozos.push("🗣️ " + ex.idiomas.join(", "));
    if (ex?.gent) trozos.push("👥 " + esc(ex.gent));
    if (ex?.prefijo) trozos.push("📞 " + ex.prefijo);
    if (ex?.tld?.length) trozos.push("🌐 " + ex.tld.join(" · "));
    extraEl.innerHTML = trozos.map((t) => `<span>${t}</span>`).join("") + `<span id="nx-reloj-box" style="display:none">🕒 <b id="nx-reloj"></b> hora local</span>`;
  }
  // tipo de cambio real + conversor (open.er-api.com, sin clave)
  (async () => {
    const caja = document.getElementById("nx-divisa");
    if (!caja) return;
    const tasa = await cambioDe(p.moneda);
    if (!caja.isConnected) return;
    if (!tasa) { caja.innerHTML = `<span class="nexo-chico">Sin tipo de cambio para ${esc(p.moneda)} (moneda histórica o de juego).</span>`; return; }
    caja.innerHTML = `<div class="nexo-cifra"><b>💱 1 USD = ${tasa < 1 ? tasa.toFixed(4) : Math.round(tasa * 100) / 100} ${esc(p.moneda)}</b><small>tipo de cambio real de open.er-api.com · convierte: <input class="nexo-entrada" id="nx-usd" type="number" min="0" value="100" style="width:110px;padding:5px 8px"> USD = <b id="nx-usd-res"></b> ${esc(p.moneda)}</small></div>`;
    const conv = () => { const v = Number(($("#nx-usd") as HTMLInputElement).value || 0); const el = document.getElementById("nx-usd-res"); if (el) el.textContent = (v * tasa).toLocaleString("es", { maximumFractionDigits: 2 }); };
    ($("#nx-usd") as HTMLInputElement)?.addEventListener("input", conv);
    conv();
  })();
  // clima en vivo (Open-Meteo, sin clave)
  (async () => {
    const caja = document.getElementById("nx-clima");
    pintaMas(p);
    if (!caja) return;
    const c = await climaDe(p);
    if (!caja.isConnected) return;
    caja.innerHTML = c ? `<div class="nexo-cifra nexo-clima"><b>${WMO[c.cod]?.e || "🌡️"} ${Math.round(c.temp)} °C ahora mismo</b><small>${WMO[c.cod]?.t || "clima"} · sensación ${Math.round(c.sens)} °C · viento ${Math.round(c.viento)} km/h · Open-Meteo en vivo · <b id="nx-reloj2"></b> hora local</small></div>` : `<span class="nexo-chico">Clima no disponible ahora mismo (Open-Meteo).</span>`;
    if (c?.zona) { GUARDO.zonas[p.iso2] = c.zona; guardar(); arrancaReloj(c.zona); }
  })();
  // reloj: si ya conocemos la zona horaria de este lugar (guardada del clima), arranca sin llamar a nada
  const zonaGuardada = GUARDO.zonas?.[p.iso2];
  if (zonaGuardada && !relojTimer) arrancaReloj(zonaGuardada);
  const wiki = $("#nx-wiki")!;
  const txt = await textoAlFallo(`https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(p.nombre.replace(/ /g, "_"))}`);
  if (txt) { try { const j = JSON.parse(txt); wiki.innerHTML = `${j.thumbnail?.source ? `<img src="${esc(j.thumbnail.source)}" alt="foto de ${esc(p.nombre)}">` : ""}<div><p>${esc(j.extract || "")}</p><small class="nexo-chico">Fuente: Wikipedia (CC BY-SA) · <a href="${esc(j.content_urls?.desktop?.page || "#")}" target="_blank" rel="noopener">abrir</a></small></div>`; return; } catch { /* sigue */ } }
  wiki.innerHTML = `<p class="nexo-chico">Wikipedia no respondió ahora mismo (puede ser la red local). El resto de la ficha usa el censo guardado.</p>`;
}

/** comparador: dos lugares cara a cara con barras proporcionales */
const METRICAS: [string, (x: Pais) => number | null, (n: number) => string][] = [
  ["Población", (x) => x.cifras?.poblacion ?? null, (n) => num(n)],
  ["PIB", (x) => x.cifras?.pib ?? null, (n) => "$" + num(n)],
  ["PIB per cápita", (x) => x.cifras?.pibPC ?? null, (n) => "$" + num(n)],
  ["Superficie km²", (x) => x.km2 ?? null, (n) => num(n)],
  ["Esperanza de vida", (x) => x.cifras?.esperanzaVida ?? null, (n) => (Math.round(n * 10) / 10).toString()],
  ["Gasto militar", (x) => x.cifras?.gastoMilitar ?? null, (n) => num(n)],
  ["Índice economía (juego)", (x) => x.indices?.economia ?? null, (n) => String(n)],
  ["Índice poder militar (juego)", (x) => x.indices?.militar ?? null, (n) => String(n)],
];
function tablaComp(a: Pais, b: Pais) {
  const caja = $("#nx-comp-tabla");
  if (!caja) return;
  const filas = METRICAS.map(([t, f, fmt]) => {
    const va = f(a), vb = f(b);
    const max = Math.max(va ?? 0, vb ?? 0, 1e-9);
    const pa = va == null ? 0 : Math.max(4, Math.round((va / max) * 100));
    const pb = vb == null ? 0 : Math.max(4, Math.round((vb / max) * 100));
    const ganaA = va != null && vb != null ? va > vb : va != null && vb == null;
    return `<div class="nexo-comp-fila">
      <span class="${ganaA ? "gana" : ""}"><i style="width:${pa}%"></i><b>${va == null ? "—" : fmt(va)}</b></span>
      <em>${t}</em>
      <span class="der ${!ganaA && vb != null && (va == null || vb > va) ? "gana" : ""}"><b>${vb == null ? "—" : fmt(vb)}</b><i style="width:${pb}%"></i></span>
    </div>`;
  }).join("");
  caja.innerHTML = `<div class="nexo-comp-caja nexo-panel" style="margin-top:12px">
    <div class="nexo-comp-fila cabecera"><span>${bandera(a.iso2, 24)} <b>${esc(a.nombre)}</b></span><em>vs</em><span class="der"><b>${esc(b.nombre)}</b> ${bandera(b.iso2, 24)}</span></div>
    ${filas}
    <small class="nexo-chico" style="display:block;margin-top:8px">Las barras miden quién tiene más de cada cosa (el máximo de los dos = 100%). Datos reales del censo; los índices marcados «juego» son derivados.</small>
  </div>`;
}

/* ───────────────────────────── FOTOS ───────────────────────────── */
function pintaFotos(sel?: string) {
  const paises = D.paises as Pais[];
  RAIZ.innerHTML = `
  <div class="nexo-panel">
    <p class="nexo-etq">Fotos reales · Wikimedia Commons</p>
    <div class="nexo-fila">
      <input class="nexo-entrada" id="nx-buscar" placeholder="Busca un lugar para ver sus fotos…" value="${sel ? esc(porIso(sel)?.nombre || "") : ""}" aria-label="Buscar fotos">
      <button class="nexo-boton chico" id="nx-mias">★ Guardadas (${Object.keys(GUARDO.favsFotos).length})</button>
    </div>
    <div class="nexo-resultados" id="nx-res"></div>
    <div class="nexo-galeria" style="margin-top:12px" id="nx-gal"><p class="nexo-carga">Elige un lugar y buscaremos fotos reales de Commons, con su crédito y licencia.</p></div>
  </div>`;
  const inp = $("#nx-buscar") as HTMLInputElement, res = $("#nx-res")!, gal = $("#nx-gal")!;
  inp.addEventListener("input", () => {
    const q = inp.value.trim().toLowerCase();
    if (q.length < 2) { res.innerHTML = ""; return; }
    res.innerHTML = paises.filter((p) => (p.nombre + " " + p.en).toLowerCase().includes(q)).slice(0, 8).map((p) => `<button data-iso="${p.iso2}">${bandera(p.iso2, 20)} ${esc(p.nombre)}</button>`).join("");
    res.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { location.hash = `fotos/${(b as HTMLElement).dataset.iso}`; }));
  });
  $("#nx-mias")!.addEventListener("click", () => { const urls = Object.keys(GUARDO.favsFotos); gal.innerHTML = urls.length ? urls.map((u) => `<figure class="nexo-foto"><img src="${esc(u)}" alt="foto guardada"><figcaption>${esc(GUARDO.favsFotos[u])}</figcaption></figure>`).join("") : `<p class="nexo-carga">Aún no guardas ninguna foto.</p>`; });
  if (!sel) return;
  const p = porIso(sel); if (!p) return;
  gal.innerHTML = `<p class="nexo-carga">Buscando fotos de ${esc(p.nombre)}…</p>`;
  commons(sel, p.en || p.nombre, gal);
}
async function commons(iso: string, tema: string, gal: HTMLElement) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent("filetype:bitmap " + tema)}&gsrlimit=14&gsrnamespace=6&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=640&format=json&origin=*`;
  const txt = await textoAlFallo(url, 12000);
  if (!txt) { gal.innerHTML = `<p class="nexo-fallo">Commons no respondió (red local). Intenta de nuevo o revisa tu conexión.</p>`; return; }
  try {
    const j = JSON.parse(txt);
    const fotos = Object.values(j.query?.pages || {}) as Any[];
    if (!fotos.length) { gal.innerHTML = `<p class="nexo-carga">Sin fotos para «${esc(tema)}» en Commons.</p>`; return; }
    gal.innerHTML = fotos.map((f) => {
      const ii = f.imageinfo?.[0]; if (!ii?.thumburl) return "";
      const md = ii.extmetadata || {};
      const lic = md.LicenseShortName?.value || "ver licencia";
      const autor = String(md.Artist?.value || "Autor en Commons").replace(/<[^>]*>/g, "").slice(0, 60);
      const on = GUARDO.favsFotos[ii.thumburl] ? "on" : "";
      return `<figure class="nexo-foto"><img src="${esc(ii.thumburl)}" alt="${esc(f.title)}" loading="lazy"><button class="guar ${on}" data-u="${esc(ii.thumburl)}" data-c="${esc(tema)}">★</button><figcaption>${autor} · <a href="${esc(ii.descriptionurl)}" target="_blank" rel="noopener">${esc(lic)}</a></figcaption></figure>`;
    }).join("");
    gal.querySelectorAll(".guar").forEach((b) => b.addEventListener("click", () => {
      const u = (b as HTMLElement).dataset.u!, c = (b as HTMLElement).dataset.c || "";
      if (GUARDO.favsFotos[u]) delete GUARDO.favsFotos[u]; else GUARDO.favsFotos[u] = c;
      guardar(); b.classList.toggle("on");
    }));
  } catch { gal.innerHTML = `<p class="nexo-fallo">No se pudo leer la respuesta de Commons.</p>`; }
}

/* ──────────────────────────── MODELO 3D ──────────────────────────── */
let escena: Any = null;
function pintaModelo(sel?: string) {
  RAIZ.innerHTML = `
  <div class="nexo-panel">
    <p class="nexo-etq">Modelos 3D · esqueleto CC0 + piezas generadas</p>
    <div class="nexo-3d-chips" id="nx-chips">
      <button data-m="esqueleto" class="nexo-boton chico ${sel !== "planeta" && sel !== "anillo" ? "activa" : ""}">💀 Esqueleto (CC0)</button>
      <button data-m="planeta" class="nexo-boton chico ${sel === "planeta" ? "activa" : ""}">🪐 Planeta</button>
      <button data-m="anillo" class="nexo-boton chico ${sel === "anillo" ? "activa" : ""}">🔭 Anillo de datos</button>
    </div>
    <div class="nexo-3d-caja"><canvas class="nexo-3d" id="nx-3d" width="1180" height="560"></canvas></div>
    <p class="nexo-chico" style="margin-top:8px">Arrastra para girar · rueda para acercar. El esqueleto es el mismo CC0 de El Mundo Muerto (innerscene, dominio público). El planeta y el anillo se generan por código, sin archivos.</p>
  </div>`;
  arranca3D(sel === "planeta" || sel === "anillo" ? sel : "esqueleto");
  $("#nx-chips")!.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { [...($("#nx-chips")!.querySelectorAll("button"))].forEach((x) => x.classList.remove("activa")); b.classList.add("activa"); arranca3D((b as HTMLElement).dataset.m!); }));
}
async function arranca3D(cual: string) {
  const cv = $("#nx-3d") as HTMLCanvasElement;
  if (!cv) return;
  try {
    if (escena) { escena.renderizar = false; }
    const T = THREE;
    const escenaNueva: Any = { renderizar: true };
    escena = escenaNueva;
    const renderer = new T.WebGLRenderer({ canvas: cv, antialias: true });
    renderer.setSize(cv.clientWidth, cv.clientHeight, false);
    const esc = new T.Scene(); esc.background = new T.Color("#04101c"); esc.fog = new T.Fog("#04101c", 40, 120);
    const cam = new T.PerspectiveCamera(50, cv.clientWidth / cv.clientHeight, 0.1, 300);
    cam.position.set(0, 2.2, 9);
    const controles = new OrbitControls(cam, cv); controles.enableDamping = true; controles.target.set(0, 1.2, 0);
    esc.add(new T.HemisphereLight("#9fd8ff", "#0a1a28", 1.1));
    const sol = new T.DirectionalLight("#ffffff", 1.4); sol.position.set(6, 10, 6); esc.add(sol);
    const grupo = new T.Group(); esc.add(grupo);
    const cargo = (texto: string) => { const el = RAIZ.querySelector(".nexo-3d-caja .nx-carga") as HTMLElement | null; if (el) el.textContent = texto; };
    if (cual === "esqueleto") {
      const cargador = new GLTFLoader();
      cargador.setMeshoptDecoder(MeshoptDecoder);
      const rutaGlb = /^\/nexo(\/index.html)?$/.test(location.pathname) ? "/mundo-muerto/esqueleto.glb" : "../mundo-muerto/esqueleto.glb";
      cargador.load(rutaGlb,
        (g: Any) => {
          const modelo = g.scene;
          const caja = new T.Box3().setFromObject(modelo);
          const tam = caja.getSize(new T.Vector3());
          if (tam.z > tam.y * 1.5) modelo.rotation.x = -Math.PI / 2;
          const k = 6.2 / Math.max(0.001, Math.max(tam.x, tam.y, tam.z));
          modelo.scale.setScalar(k);
          modelo.updateMatrixWorld(true);
          const c2 = new T.Box3().setFromObject(modelo).getCenter(new T.Vector3());
          modelo.position.sub(c2); modelo.position.y += 3.1;
          grupo.add(modelo);
          controles.target.set(0, 3.1, 0);
          cam.position.set(0, 3.2, 12.5);
          controles.update();
        },
        undefined,
        () => { const el = RAIZ.querySelector(".nexo-3d-caja") as HTMLElement | null; if (el) el.insertAdjacentHTML("beforeend", `<p class="nexo-fallo" style="padding:10px">El esqueleto no pudo cargarse; recarga la página.</p>`); });
    } else if (cual === "planeta") {
      const g = new T.IcosahedronGeometry(2.6, 4);
      const pos = g.attributes.position; const v = new T.Vector3();
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); const ruido = 1 + 0.06 * Math.sin(v.x * 2.1) * Math.cos(v.y * 1.7) + 0.03 * Math.sin(v.z * 3.3); pos.setXYZ(i, v.x * ruido, v.y * ruido, v.z * ruido); }
      g.computeVertexNormals();
      grupo.add(new T.Mesh(g, new T.MeshStandardMaterial({ color: "#1a6f8f", roughness: 0.7, flatShading: true })));
      const atm = new T.Mesh(new T.SphereGeometry(3.05, 32, 24), new T.MeshBasicMaterial({ color: "#4fd1c5", transparent: true, opacity: 0.12, side: T.BackSide })); grupo.add(atm);
      controles.target.set(0, 0, 0);
    } else {
      grupo.add(new T.Mesh(new T.TorusGeometry(3.2, 0.12, 24, 120), new T.MeshStandardMaterial({ color: "#ffd84d", roughness: 0.4, metalness: 0.6 })));
      const n = 900, arr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, r = 3.2 + (Math.random() - 0.5) * 0.9; arr[i * 3] = Math.cos(a) * r; arr[i * 3 + 1] = (Math.random() - 0.5) * 0.35; arr[i * 3 + 2] = Math.sin(a) * r; }
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(arr, 3));
      grupo.add(new T.Points(g, new T.PointsMaterial({ color: "#9fd8ff", size: 0.06 })));
      const nucleo = new T.Mesh(new T.OctahedronGeometry(0.9), new T.MeshStandardMaterial({ color: "#ff5a1f", roughness: 0.3, metalness: 0.5 })); nucleo.position.y = 0; grupo.add(nucleo);
      controles.target.set(0, 0, 0);
    }
    const estrellas = (() => { const n = 500, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = (Math.random() - 0.5) * 120; a[i * 3 + 1] = (Math.random() - 0.5) * 80; a[i * 3 + 2] = (Math.random() - 0.5) * 120; } const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(a, 3)); return new T.Points(g, new T.PointsMaterial({ color: "#234a63", size: 0.5 })); })();
    esc.add(estrellas);
    const paso = () => {
      if (!escenaNueva.renderizar || !cv.isConnected) { renderer.dispose(); return; }
      const w = cv.clientWidth, h = cv.clientHeight;
      if (cv.width !== w * devicePixelRatio) { renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
      grupo.rotation.y += 0.0035;
      controles.update(); renderer.render(esc, cam);
      requestAnimationFrame(paso);
    };
    paso();
  } catch (e: Any) {
    cv.outerHTML = `<p class="nexo-fallo nexo-panel">Tu navegador no pudo iniciar WebGL (o three.js falló): ${esc(String(e?.message || e))}. El resto de EL NEXO funciona igual.</p>`;
  }
}

/* ──────────────────────────── ARSENAL ──────────────────────────── */
function pintaArsenal() {
  const A = D.arsenal || {};
  const tabla = (titulo: string, items: Any,fmt: (k: string, v: Any) => string) => `
    <div class="nexo-panel" style="margin-top:14px">
      <p class="nexo-etq">${titulo}</p>
      <div class="nexo-rejilla-ars">${Object.entries(items).map(([k, v]: any) => `<div class="nexo-ars"><h3>${esc(v.nombre || k)}</h3>${fmt(k, v)}<small>${esc(String(v.desc || v.dato || ""))}</small></div>`).join("")}</div>
    </div>`;
  RAIZ.innerHTML = `
  <div class="nexo-panel">
    <p class="nexo-etq">Arsenal de la temporada · precios y datos de Abyss v451 (de juego)</p>
    <p class="nexo-chico">Las herramientas del submarino, el equipo de los recipientes, las mejoras del casco y los modelos de nave. Todo esto funciona dentro de <a href="/abyss/">Abyss</a>; aquí está el catálogo completo.</p>
  </div>
  ${tabla("⚔️ Herramientas de captura", A.HERRAMIENTAS || {}, (_k, v) => `<span class="precio">${v.precio ? v.precio.toLocaleString("es") + " ◈" : "inicial"}</span> <small class="nexo-chico">tecla ${esc(String(v.tecla || ""))} · daño ${v.dano ?? "—"} · alcance ${v.alcance ?? "—"} m · enfriamiento ${v.enfriar ?? "—"} s</small>`)}
  ${tabla("🧰 Equipo de recipientes", A.EQUIPO || {}, () => `<small class="nexo-chico">precio según el recipiente donde se instala</small>`)}
  ${tabla("🔧 Mejoras del submarino (5 niveles)", A.MEJORAS || {}, (_k, v) => `<span class="precio">${(v.precios || []).join(" · ")} ◈ por nivel</span>`)}
  ${tabla("🎨 Pinturas", A.PINTURAS || {}, (_k, v) => `<span class="precio">${v.precio?.toLocaleString?.("es") ?? "—"} ◈</span>`)}
  ${tabla("🚀 Modelos de submarino", A.MODELOS_SUB || {}, (_k, v) => `<span class="precio">${v.precio?.toLocaleString?.("es") ?? "—"} ◈</span> <small class="nexo-chico">bonos: ${esc(JSON.stringify(v.bono || {}))}</small>`)}
  ${tabla("🏠 Recipientes", A.RECIPIENTES || {}, (_k, v) => `<span class="precio">${v.precio?.toLocaleString?.("es") ?? "—"} ◈</span> <small class="nexo-chico">${v.capacidad ?? "—"} plazas</small>`)}
  <div class="nexo-panel" style="margin-top:14px">
    <p class="nexo-etq">Recursos libres para hacer MÁS modelos, armas y animaciones</p>
    <div class="nexo-recursos">
      <a href="https://quaternius.com/" target="_blank" rel="noopener"><b>Quaternius</b><small>paquetes CC0 de peces, armas, edificios y animaciones (el origen de los modelos de Abyss)</small></a>
      <a href="https://kenney.nl/assets" target="_blank" rel="noopener"><b>Kenney</b><small>miles de piezas CC0: naves, torretas, herramientas, UI</small></a>
      <a href="https://polyhaven.com/" target="_blank" rel="noopener"><b>Poly Haven</b><small>texturas y HDRIs CC0 con calidad de cine</small></a>
      <a href="https://sketchfab.com/search?features=downloadable&licenses=cc0&type=models" target="_blank" rel="noopener"><b>Sketchfab CC0</b><small>buscador de modelos descargables en dominio público</small></a>
      <a href="https://opengameart.org/" target="_blank" rel="noopener"><b>OpenGameArt</b><small>sonidos, sprites y modelos con licencia libre</small></a>
      <a href="https://www.ambientcg.com/" target="_blank" rel="noopener"><b>ambientCG</b><small>materiales PBR CC0 para el taller</small></a>
    </div>
  </div>`;
}

/* ───────────────────────────── ACERCA ───────────────────────────── */
function pintaAcerca() {
  RAIZ.innerHTML = `
  <div class="nexo-panel nexo-acerca">
    <p class="nexo-etq">Qué es EL NEXO</p>
    <p><b>EL NEXO es la respuesta a una idea simple:</b> en internet hay miles de sitios con mapas, noticias, datos, fotos y modelos; VANGUARD no puede (ni debe) copiarlos todos. En su lugar, este módulo <b>reúne en un solo sitio</b> lo mejor de los servicios públicos que no piden claves ni dinero, y te deja trabajar con ellos desde aquí.</p>
    <ul>
      <li><b>🗺️ Mapas:</b> teselas vivas de OpenStreetMap sobre un lienzo propio, con los ${D.total} lugares del censo de VANGUARD (censo regenerado v457.0: naciones y territorios de mledoze/countries + población real del Banco Mundial; el censo original de 372 se perdió con el entorno y se reconstruirá sumando sus territorios y leyendas extintas).</li>
      <li><b>📰 Noticias:</b> GDELT DOC en vivo (últimas horas, español e inglés). Si tu red lo bloquea, la captura guardada del ${esc(String(D.noticias?.captura || "—"))} — siempre rotulada, nunca mezclada.</li>
      <li><b>📊 Datos:</b> el censo real de cada lugar (Banco Mundial, capturado para Abyss, con su año) + resumen de Wikipedia en vivo. Los índices 0–100 son derivados de juego y van rotulados.</li>
      <li><b>📷 Fotos:</b> búsqueda real en Wikimedia Commons con crédito, licencia y enlace, y tus favoritas guardadas.</li>
      <li><b>🧊 Modelos 3D:</b> el esqueleto CC0 de El Mundo Muerto más piezas generadas por código. La lista de recursos CC0 apunta a los talleres de donde salen los modelos de VANGUARD.</li>
      <li><b>⚔️ Arsenal:</b> el catálogo completo de herramientas, equipo, mejoras, pinturas, naves y recipientes de la temporada MEGA de Abyss, con sus precios.</li>
    </ul>
    <p><b>Guardado:</b> tus favoritos, fotos guardadas, último lugar visitado y la posición del mapa viven en tu navegador (clave <code>vanguard-nexo-v1</code>). Nada sale de tu máquina.</p>
    <p><b>Reglas:</b> datos reales con fuente y año; nada inventado; las capturas se rotulan con su fecha; los servicios usados son públicos y gratuitos (OpenStreetMap pide atribución — va en cada mapa).</p>
    <div class="nexo-sellos">
      <span class="nexo-aviso-modo captura">v452.0 · local</span>
      <span class="nexo-aviso-modo">3.er módulo de VANGUARD</span>
      <span class="nexo-aviso-modo">${D.total} lugares</span>
      <span class="nexo-aviso-modo">generado: ${esc(String(D.generado || "—").slice(0, 10))}</span>
    </div>
  </div>`;
}

/* ───────────────────────────── ARRANQUE ───────────────────────────── */
const PESTANAS: [string, string][] = [["mapas", "🗺️ Mapas"], ["noticias", "📰 Noticias"], ["datos", "📊 Datos"], ["fotos", "📷 Fotos"], ["modelo", "🧊 Modelos 3D"], ["arsenal", "⚔️ Arsenal"], ["indice", "📚 Las 100"], ["acerca", "ⓘ Acerca"]];
function enruta() {
  const h = location.hash.replace(/^#/, "");
  const [tab, arg] = h.split("/");
  const t = PESTANAS.some(([k]) => k === tab) ? tab : (GUARDO.ultimo?.tab || "mapas");
  document.querySelectorAll(".nexo-pestanas button").forEach((b) => b.classList.toggle("activa", (b as HTMLElement).dataset.t === t));
  GUARDO.ultimo = { tab: t, arg }; guardar();
  if (t === "mapas") pintaMapas(arg);
  else if (t === "noticias") pintaNoticias();
  else if (t === "datos") pintaDatos(arg);
  else if (t === "fotos") pintaFotos(arg);
  else if (t === "modelo") pintaModelo(arg);
  else if (t === "arsenal") pintaArsenal();
  else if (t === "indice") pintaIndice();
  else pintaAcerca();
}
window.addEventListener("hashchange", enruta);
document.querySelectorAll(".nexo-pestanas button").forEach((b) => b.addEventListener("click", () => { location.hash = (b as HTMLElement).dataset.t!; }));
(async () => {
  RAIZ.innerHTML = `<p class="nexo-carga">Reuniendo todo en el Nexo…</p>`;
  const txt = await textoAlFallo("datos/paises.json", 15000);
  if (!txt) { RAIZ.innerHTML = `<p class="nexo-fallo nexo-panel">No se pudo abrir <code>datos/paises.json</code>. Sirve la carpeta <b>public/nexo</b> con el servidor local (puerto 3001) y recarga.</p>`; return; }
  D = JSON.parse(txt);
  try { const n = await (await fetch("datos/noticias-captura.json")).json(); D.noticias = n; } catch { D.noticias = { captura: "—", articulos: [] }; }
  enruta();
})();

/* ══════════════ v452.4 · LAS 100 FUENTES ══════════════ */
/** distancia haversine en km */
const hav = (la1: number, lo1: number, la2: number, lo2: number) => { const R = 6371, r = Math.PI / 180, a = Math.sin((la2 - la1) * r / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin((lo2 - lo1) * r / 2) ** 2; return Math.round(2 * R * Math.asin(Math.sqrt(a))); };
/** SPARQL de Wikidata → filas planas */
async function sparql(q: string): Promise<Any[]> {
  const t = await textoAlFallo(`https://query.wikidata.org/sparql?query=${encodeURIComponent(q)}&format=json`, 15000);
  if (!t) return [];
  try { return (JSON.parse(t).results?.bindings || []).map((b: Any) => { const f: Any = {}; for (const k of Object.keys(b)) f[k] = b[k].value; return f; }); } catch { return []; }
}
/** Q-id de Wikidata por país (cacheado) */
async function qidDe(p: Pais): Promise<string | null> {
  GUARDO.qids = GUARDO.qids || {};
  if (GUARDO.qids[p.en]) return GUARDO.qids[p.en];
  const t = await textoAlFallo(`https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(p.en)}&language=en&type=item&limit=1&format=json&origin=*`);
  if (!t) return null;
  try { const id = JSON.parse(t).search?.[0]?.id || null; if (id) { GUARDO.qids[p.en] = id; guardar(); } return id; } catch { return null; }
}

type BotonMas = [string, string, (p: Pais, caja: HTMLElement) => Promise<void>];
const BOTONES_MAS: BotonMas[] = [
  ["feriados", "🎉 Feriados", async (p, caja) => {
    const t = await textoAlFallo(`https://date.nager.at/api/v3/NextPublicHolidays/${p.iso2}`);
    const j = t ? JSON.parse(t) : null;
    caja.innerHTML = j?.length ? j.slice(0, 8).map((f: Any) => `<div class="nexo-noticia">📅 <b>${esc(f.localName)}</b> <small class="nexo-chico">${f.date} · Nager.Date</small></div>`).join("") : `<span class="nexo-chico">Nager.Date no cubre este país (o no respondió). Cubre ~110 países.</span>`;
  }],
  ["aire", "🌬️ Calidad del aire", async (p, caja) => {
    const t = await textoAlFallo(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${p.lat}&longitude=${p.lng}&current=pm10,pm2_5,us_aqi`);
    const j = t ? JSON.parse(t) : null;
    const c = j?.current;
    if (!c) { caja.innerHTML = `<span class="nexo-chico">Sin datos de aire ahora mismo.</span>`; return; }
    const nivel = c.us_aqi <= 50 ? "buena ✅" : c.us_aqi <= 100 ? "moderada 😐" : c.us_aqi <= 150 ? "mala para sensibles ⚠️" : "mala 🚨";
    caja.innerHTML = `<div class="nexo-cifra"><b>PM2.5 ${c.pm2_5} µg/m³ · AQI ${c.us_aqi}</b><small>calidad ${nivel} · en la capital · Open-Meteo Air Quality</small></div>`;
  }],
  ["mar", "🌊 El mar de este lugar", async (p, caja) => {
    const t = await textoAlFallo(`https://marine-api.open-meteo.com/v1/marine?latitude=${p.lat}&longitude=${p.lng}&current=wave_height,sea_surface_temperature`);
    const j = t ? JSON.parse(t) : null;
    const c = j?.current;
    caja.innerHTML = c?.wave_height != null ? `<div class="nexo-cifra"><b>🌊 oleaje ${c.wave_height} m · agua ${c.sea_surface_temperature} °C</b><small>a menos de 40 km de la capital · Open-Meteo Marine · si el país no tiene mar, no hay datos</small></div>` : `<span class="nexo-chico">Sin mar cerca de la capital (o sin datos): ${esc(p.interior ? "es un país sin salida al mar." : "el punto del censo quedó lejos de la costa.")}</span>`;
  }],
  ["cielo", "☀️ Sol, luna y altura", async (p, caja) => {
    const sol = await textoAlFallo(`https://api.sunrise-sunset.org/json?lat=${p.lat}&lng=${p.lng}&formatted=0`);
    const ele = await textoAlFallo(`https://api.open-meteo.com/v1/elevation?latitude=${p.lat}&longitude=${p.lng}`);
    const s = sol ? JSON.parse(sol).results : null;
    const e = ele ? JSON.parse(ele).elevation?.[0] : null;
    const ref = Date.now() / 86400_000 + 2440587.5 - 2451550.1;
    const fase = ((ref % 29.530588853) / 29.530588853);
    const lunas = ["🌑 nueva", "🌒 creciente", "🌓 cuarto", "🌔 gibosa", "🌕 llena", "🌖 gibosa", "🌗 cuarto", "🌘 menguante"];
    caja.innerHTML = s ? `<div class="nexo-cifra"><b>🌅 ${new Date(s.sunrise).toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" })} → 🌇 ${new Date(s.sunset).toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" })} (UTC)</b><small>${lunas[Math.round(fase * 8) % 8]} · altura en el punto del censo: ${e != null ? e + " m sobre el mar" : "—"} · sunrise-sunset.org + Open-Meteo</small></div>` : `<span class="nexo-chico">Sin respuesta del servicio de sol ahora mismo.</span>`;
  }],
  ["wb", "📊 Indicador Banco Mundial", async (p, caja) => {
    const IND: [string, string, string][] = [["Internet % población", "IT.NET.USER.ZS", "%"], ["Móviles por 100 hab", "IT.CEL.SETS.P2", ""], ["Alfabetización %", "SE.ADT.LITR.ZS", "%"], ["Desempleo %", "SL.UEM.TOTL.ZS", "%"], ["Bosques km²", "AG.LND.FRST.K2", "km²"], ["Energía/hab (kg petróleo)", "EG.USE.PCAP.KG.OE", "kg"], ["Água dulce renovable m³/hab", "ER.H2O.FWSRC.PC", "m³"], ["Emisiones CO₂ t/hab", "EN.ATM.CO2E.PC", "t"], ["Exportaciones % del PIB", "NE.EXP.GNFS.ZS", "%"], ["Importaciones % del PIB", "NE.IMP.GNFS.ZS", "%"], ["Balanza corriente % PIB", "BN.CAB.XOKA.GD.ZS", "%"], ["Vida urbana % población", "SP.URB.TOTL.IN.ZS", "%"]];
    caja.innerHTML = `<select class="nexo-entrada" id="nx-wb-sel" style="width:100%">${IND.map((x, i) => `<option value="${i}">${x[0]}</option>`).join("")}</select><div id="nx-wb-res" style="margin-top:8px"><span class="nexo-chico">Elige un indicador…</span></div>`;
    const corre = async () => {
      const [t2, cod, u] = IND[Number(($("#nx-wb-sel") as HTMLSelectElement).value)];
      const res = $("#nx-wb-res")!;
      res.innerHTML = `<span class="nexo-chico">Consultando…</span>`;
      const t = await textoAlFallo(`https://api.worldbank.org/v2/country/${p.iso3}/indicator/${cod}?format=json&MRV=5&per_page=5`);
      const j = t ? JSON.parse(t) : null;
      const pts = (j?.[1] || []).filter((x: Any) => x.value != null).reverse();
      res.innerHTML = pts.length ? `<div class="nexo-cifra"><b>${num(pts[pts.length - 1].value)}${u}</b><small>${esc(t2)} · año ${pts[pts.length - 1].date} · serie: ${pts.map((x: Any) => x.date + ": " + num(x.value)).join(" · ")} · Banco Mundial</small></div>` : `<span class="nexo-chico">Sin datos de ${esc(t2)} para ${esc(p.nombre)}.</span>`;
    };
    ($("#nx-wb-sel") as HTMLSelectElement).addEventListener("change", corre);
    corre();
  }],
  ["dinero", "📉 Cambio histórico (BCE)", async (p, caja) => {
    const hoy = new Date(Date.now() - 90 * 86400_000).toISOString().slice(0, 10);
    const t = await textoAlFallo(`https://api.frankfurter.app/${hoy}..?from=USD&to=${p.moneda}`);
    const j = t ? JSON.parse(t) : null;
    const pts = Object.entries(j?.rates || {}) as [string, Any][];
    if (!pts.length) { caja.innerHTML = `<span class="nexo-chico">${esc(p.moneda)} no está en las 31 monedas del Banco Central Europeo (Frankfurter). El cambio actual está arriba.</span>`; return; }
    const vals = pts.map(([, r]) => r[p.moneda] as number);
    const min = Math.min(...vals), max = Math.max(...vals);
    const w = 240, h = 54;
    const ruta = vals.map((v, i) => `${(i / (vals.length - 1)) * w},${h - 6 - ((v - min) / (max - min || 1)) * (h - 14)}`).join(" ");
    caja.innerHTML = `<div class="nexo-cifra"><b>1 USD → ${esc(p.moneda)}</b><small>últimos 90 días: de ${min.toFixed(3)} a ${max.toFixed(3)} · Frankfurter (BCE)</small><svg width="${w}" height="${h}" style="margin-top:6px"><polyline points="${ruta}" fill="none" stroke="#4fd1c5" stroke-width="2"/></svg></div>`;
  }],
  ["jefes", "👔 Jefes de Estado y gobierno", async (p, caja) => {
    const q = await qidDe(p);
    if (!q) { caja.innerHTML = `<span class="nexo-chico">No encontré el país en Wikidata.</span>`; return; }
    const filas = await sparql(`SELECT DISTINCT ?perLabel ?ini WHERE { wd:${q} wdt:P35|wdt:P6 ?per . OPTIONAL { wd:${q} p:P35|p:P6 ?st . ?st ps:P35|ps:P6 ?per . ?st pq:P580 ?ini } SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". } } LIMIT 6`);
    caja.innerHTML = filas.length ? filas.map((f) => `<div class="nexo-noticia">👤 <b>${esc(f.perLabel || "—")}</b> <small class="nexo-chico">desde ${String(f.ini || "?").slice(0, 10)} · Wikidata (rotulado: puede cambiar — el dato lleva su fecha)</small></div>`).join("") : `<span class="nexo-chico">Wikidata no devolvió cargos para este país ahora mismo.</span>`;
  }],
  ["himno", "🎵 Himno nacional", async (p, caja) => {
    const q = await qidDe(p);
    if (!q) { caja.innerHTML = `<span class="nexo-chico">País no encontrado en Wikidata.</span>`; return; }
    const filas = await sparql(`SELECT ?h ?hLabel WHERE { wd:${q} wdt:P1058|wdt:P85 ?h . SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". } } LIMIT 1`);
    const f = filas[0]?.hLabel || filas[0]?.h;
    if (!f) { caja.innerHTML = `<span class="nexo-chico">Wikidata no tiene el himno de este país (con audio) todavía.</span>`; return; }
    caja.innerHTML = `<div class="nexo-cifra"><b>🎵 ${esc(String(f))}</b><small>archivo de Wikimedia Commons (dominio público o libre)</small><audio controls preload="none" style="width:100%;margin-top:6px" src="https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(String(f).replace(/ /g, "_"))}"></audio></div>`;
  }],
  ["orgs", "🤝 Organizaciones", async (p, caja) => {
    const q = await qidDe(p);
    if (!q) { caja.innerHTML = `<span class="nexo-chico">País no encontrado.</span>`; return; }
    const filas = await sparql(`SELECT ?oLabel WHERE { wd:${q} wdt:P463 ?o . SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". } } LIMIT 16`);
    caja.innerHTML = filas.length ? `<div class="nexo-chips">${filas.map((f) => `<span>${esc(f.oLabel || "?")}</span>`).join("")}</div><small class="nexo-chico" style="display:block;margin-top:6px">a qué clubes pertenece · Wikidata P463</small>` : `<span class="nexo-chico">Sin datos de membresías ahora mismo.</span>`;
  }],
  ["unesco", "🏛️ Patrimonio UNESCO", async (p, caja) => {
    const q = await qidDe(p);
    if (!q) { caja.innerHTML = `<span class="nexo-chico">País no encontrado.</span>`; return; }
    const filas = await sparql(`SELECT ?sLabel WHERE { ?s wdt:P17 wd:${q} ; wdt:P1435 wd:Q9259 . SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". } } LIMIT 12`);
    caja.innerHTML = filas.length ? `<div class="nexo-cifra"><b>${filas.length}${filas.length === 12 ? "+" : ""} sitios</b><small>Patrimonio de la Humanidad · Wikidata</small></div>` + filas.map((f) => `<div class="nexo-noticia">🏛️ ${esc(f.sLabel || "")}</div>`).join("") : `<span class="nexo-chico">Ningún sitio UNESCO con esa consulta (o sin red).</span>`;
  }],
  ["nobel", "🏅 Premios Nobel", async (p, caja) => {
    const t = await textoAlFallo(`https://api.nobelprize.org/2.1/laureates?limit=8&birthCountry=${encodeURIComponent(p.en)}`);
    const j = t ? JSON.parse(t) : null;
    const laur = j?.laureates || [];
    caja.innerHTML = laur.length ? laur.map((x: Any) => `<div class="nexo-noticia">🏅 <b>${esc(String(x.knownName?.en || x.fullName?.en || ""))}</b> <small class="nexo-chico">${(x.nobelPrizes || []).map((y: Any) => y.awardYear + " · " + (y.category?.en || "")).join(" | ")} · nobelprize.org</small></div>`).join("") : `<span class="nexo-chico">Sin laureados nacidos en ${esc(p.en)} según la API oficial (o sin red).</span>`;
  }],
  ["historia", "📜 La historia corta", async (p, caja) => {
    const t = await textoAlFallo(`https://es.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext&exsectionformat=wiki&titles=${encodeURIComponent(p.nombre)}&format=json&origin=*&redirects=1`);
    let cap = "";
    try {
      const pg: Any = Object.values(JSON.parse(t || "null")?.query?.pages || {})[0];
      const txt = String(pg?.extract || "");
      const m = txt.match(/==\s*Historia\s*==([\s\S]*?)(?=\n==[^=]|$)/i);
      cap = (m?.[1] || "").replace(/===?[^=]*?===?/g, "").replace(/\s+/g, " ").trim();
    } catch { /* sin red */ }
    caja.innerHTML = cap ? `<p style="margin:0;color:#c9dff0;font-size:14px">${esc(cap.slice(0, 1400))}…</p><small class="nexo-chico">sección «Historia» de Wikipedia (CC BY-SA)</small>` : `<span class="nexo-chico">No encontré la sección «Historia» (o la red falló).</span>`;
  }],
  ["guia", "🧭 Guía de viaje", async (p, caja) => {
    const t = await textoAlFallo(`https://es.wikivoyage.org/w/api.php?action=query&prop=extracts&exintro&explaintext&titles=${encodeURIComponent(p.nombre)}&format=json&origin=*&redirects=1`);
    let ext = "";
    try { const pg = Object.values(JSON.parse(t || "null")?.query?.pages || {})[0] as Any; ext = pg?.extract || ""; } catch { /* sin red */ }
    if (!ext) {
      const t2 = await textoAlFallo(`https://en.wikivoyage.org/w/api.php?action=query&prop=extracts&exintro&explaintext&titles=${encodeURIComponent(p.en)}&format=json&origin=*&redirects=1`);
      try { const pg = Object.values(JSON.parse(t2 || "null")?.query?.pages || {})[0] as Any; ext = pg?.extract || ""; } catch { /* sin red */ }
    }
    caja.innerHTML = ext ? `<p style="margin:0;color:#c9dff0;font-size:14px">${esc(ext.slice(0, 900))}…</p><small class="nexo-chico">Wikivoyage (CC BY-SA) — la guía libre</small>` : `<span class="nexo-chico">Wikivoyage no tiene guía para este lugar (o sin red).</span>`;
  }],
  ["libros", "📚 Libros libres", async (p, caja) => {
    const MAPA: Record<string, string> = { Spanish: "es", English: "en", French: "fr", Portuguese: "pt", German: "de", Italian: "it", Dutch: "nl", Russian: "ru", Arabic: "ar", Chinese: "zh", Japanese: "ja", Korean: "ko", Hindi: "hi", Swedish: "sv", Polish: "pl", Turkish: "tr", Greek: "el", Finnish: "fi", Danish: "da", Hebrew: "he", Norwegian: "no", Indonesian: "id" };
    const cod = MAPA[p.extra?.idiomas?.[0] as string];
    if (!cod) { caja.innerHTML = `<span class="nexo-chico">El idioma principal (${esc(String(p.extra?.idiomas?.[0] || "?"))}) aún no está en el mapa de Gutendex.</span>`; return; }
    const t = await textoAlFallo(`https://gutendex.com/books?languages=${cod}&sort=popular&page=1`, 14000);
    const j = t ? JSON.parse(t) : null;
    const bs = (j?.results || []).slice(0, 6);
    if (bs.length) {
      caja.innerHTML = bs.map((b: Any) => `<div class="nexo-noticia">📕 <b>${esc(String(b.title))}</b> <small class="nexo-chico">${esc(String((b.authors || []).map((a: Any) => a.name).join(", ") || "?"))} · ${b.download_count.toLocaleString("es")} descargas · Proyecto Gutenberg</small></div>`).join("");
      return;
    }
    // reserva: Open Library (más lento pero más ancho)
    const t2 = await textoAlFallo(`https://openlibrary.org/search.json?language=${cod}&sort=readinglog&limit=8&fields=title,author_name,first_publish_year`, 14000);
    const j2 = t2 ? JSON.parse(t2) : null;
    const bs2 = (j2?.docs || []).slice(0, 6);
    caja.innerHTML = bs2.length ? bs2.map((b: Any) => `<div class="nexo-noticia">📕 <b>${esc(String(b.title))}</b> <small class="nexo-chico">${esc(String((b.author_name || []).join(", ") || "?"))} · ${b.first_publish_year || "?"} · Open Library</small></div>`).join("") : `<span class="nexo-chico">Ni Gutendex ni Open Library respondieron para ese idioma ahora mismo.</span>`;
  }],
  ["musica", "🎵 Artistas de aquí", async (p, caja) => {
    const t = await textoAlFallo(`https://itunes.apple.com/search?term=${encodeURIComponent(p.en)}&entity=musicArtist&limit=7`);
    const j = t ? JSON.parse(t) : null;
    const as = (j?.results || []).slice(0, 7);
    if (as.length) {
      caja.innerHTML = as.map((a: Any) => `<div class="nexo-noticia">🎤 <b>${esc(String(a.artistName))}</b> <small class="nexo-chico">${esc(String(a.primaryGenreName || ""))} · iTunes Search</small></div>`).join("") + `<small class="nexo-chico" style="display:block;margin-top:6px">artistas cuyo nombre o género aparece ligado a «${esc(p.en)}» en el catálogo de Apple Music</small>`;
      return;
    }
    const t2 = await textoAlFallo(`https://musicbrainz.org/ws/2/artist?query=area:%22${encodeURIComponent(p.en)}%22&fmt=json&limit=7`, 10000);
    const j2 = t2 ? JSON.parse(t2) : null;
    const bs = (j2?.artists || []).slice(0, 7);
    caja.innerHTML = bs.length ? bs.map((a: Any) => `<div class="nexo-noticia">🎤 <b>${esc(a.name)}</b> ${a.disambiguation ? `<small class="nexo-chico">${esc(a.disambiguation)}</small>` : ""} <small class="nexo-chico">MusicBrainz</small></div>`).join("") : `<span class="nexo-chico">Ni iTunes ni MusicBrainz respondieron ahora mismo.</span>`;
  }],
  ["arte", "🖼️ Arte en museos", async (p, caja) => {
    const termino = p.extra?.gent || p.en;
    const t = await textoAlFallo(`https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(String(termino))}&limit=8&fields=id,title,image_id,date_display,artist_title,is_public_domain`);
    const j = t ? JSON.parse(t) : null;
    const obras = (j?.data || []).filter((o: Any) => o.image_id).slice(0, 4);
    caja.innerHTML = obras.length ? `<div class="nexo-galeria">${obras.map((o: Any) => `<figure class="nexo-foto"><img src="https://www.artic.edu/iiif/2/${o.image_id}/full/400,/0/default.jpg" alt="${esc(o.title)}" loading="lazy"><figcaption>${esc(String(o.title).slice(0, 44))} · ${esc(String(o.artist_title || "?"))} · Art Institute of Chicago${o.is_public_domain ? " (dominio público)" : ""}</figcaption></figure>`).join("")}</div>` : `<span class="nexo-chico">El Art Institute of Chicago no tiene obras con imagen para «${esc(String(termino))}» ahora mismo. (La búsqueda del Met se retiró en 2026-10-01.)</span>`;
  }],
  ["palabra", "🗣️ Palabra", async (_p, caja) => {
    caja.innerHTML = `<div class="nexo-fila"><input class="nexo-entrada" id="nx-pal" placeholder="Escribe una palabra en español…" style="flex:1"><button class="nexo-boton chico" id="nx-pal-go">Traducir y definir</button></div><div id="nx-pal-res" style="margin-top:8px"></div>`;
    const corre = async () => {
      const w = ($("#nx-pal") as HTMLInputElement).value.trim();
      const res = $("#nx-pal-res")!;
      if (!w) return;
      res.innerHTML = `<span class="nexo-chico">Buscando…</span>`;
      const tr = await textoAlFallo(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(w)}&langpair=es|en`);
      const en = tr ? JSON.parse(tr).responseData?.translatedText || "?" : "?";
      const dic = await textoAlFallo(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(en)}`, 9000);
      let def = "";
      try { const j = JSON.parse(dic || "null"); if (Array.isArray(j)) { const f = j[0]; const m = f.meanings?.[0]; const au = f.phonetics?.find((x: Any) => x.audio)?.audio; def = `<small class="nexo-chico">${esc(String(m?.partOfSpeech || ""))} · ${esc(String(m?.definitions?.[0]?.definition || ""))}${au ? ` · <audio controls preload="none" style="height:30px" src="${esc(au)}"></audio>` : ""}</small>`; } } catch { /* sin defs */ }
      res.innerHTML = `<div class="nexo-cifra"><b>${esc(w)} → ${esc(en)}</b>${def}<small>MyMemory + dictionaryapi.dev</small></div>`;
    };
    $("#nx-pal-go")?.addEventListener("click", corre);
    ($("#nx-pal") as HTMLInputElement)?.addEventListener("keydown", (e) => { if (e.key === "Enter") corre(); });
  }],
  ["distancia", "📏 Distancias", async (p, caja) => {
    const yo = porIso("DO") as Pais;
    const dests = (p.fronteras || []).map((f) => porIso(f)).filter(Boolean).slice(0, 4);
    const filas = [yo !== p ? [`🇩🇴 tu taller (Santo Domingo) → ${p.nombre}`, hav(yo.lat, yo.lng, p.lat, p.lng)] : null, ...dests.map((d) => [`${p.nombre} → ${d!.nombre} (vecino)`, hav(p.lat, p.lng, d!.lat, d!.lng)])].filter(Boolean) as [string, number][];
    const d0 = dests[0];
    let ruta = "";
    if (d0) {
      const t = await textoAlFallo(`https://router.project-osrm.org/route/v1/driving/${p.lng},${p.lat};${d0.lng},${d0.lat}?overview=false`, 12000);
      try { const j = JSON.parse(t || "null"); if (j?.routes?.[0]) ruta = `<small class="nexo-chico">por carretera hasta ${esc(d0.nombre)}: ${(j.routes[0].distance / 1000).toFixed(0)} km · ${(j.routes[0].duration / 3600).toFixed(1)} h · OSRM</small>`; } catch { /* sin ruta */ }
    }
    caja.innerHTML = filas.map(([n, km]) => `<div class="nexo-noticia">📏 <b>${esc(n)}: ${km.toLocaleString("es")} km en línea recta</b></div>`).join("") + ruta + `<small class="nexo-chico">haversine propio + OSRM (OpenStreetMap)</small>`;
  }],
  ["brotes", "🦠 Salud y brotes", async (p, caja) => {
    const t = await textoAlFallo(`https://disease.sh/v3/covid-19/countries/${p.iso3}`);
    const j = t ? JSON.parse(t) : null;
    caja.innerHTML = j?.cases != null ? `<div class="nexo-cifra"><b>${num(j.cases)} casos · ${num(j.deaths)} fallecidos</b><small>memoria de COVID-19 en ${esc(p.nombre)} · disease.sh (Johns Hopkins CSSE) · registro histórico, rotulado como pasado</small></div>` : `<span class="nexo-chico">disease.sh no respondió para ${esc(p.iso3)}.</span>`;
  }],
  ["ciudades", "🏙️ Sus ciudades", async (p, caja) => {
    const q = await qidDe(p);
    if (!q) { caja.innerHTML = `<span class="nexo-chico">País no encontrado en Wikidata.</span>`; return; }
    const filas0 = await sparql(`SELECT ?cLabel ?pob WHERE { ?c wdt:P31/wdt:P279* wd:Q515 ; wdt:P17 wd:${q} ; wdt:P1082 ?pob . SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". } } ORDER BY DESC(?pob) LIMIT 16`);
    const filas = filas0.filter((f, i) => filas0.findIndex((g) => g.cLabel === f.cLabel) === i).slice(0, 8);
    caja.innerHTML = filas.length ? filas.map((f) => `<div class="nexo-noticia">🏙️ <b>${esc(f.cLabel || "?")}</b> <small class="nexo-chico">${num(Number(f.pob))} hab · Wikidata</small></div>`).join("") : `<span class="nexo-chico">Wikidata no devolvió ciudades con población para este país.</span>`;
  }],
  ["monumentos", "🗿 Monumentos", async (p, caja) => {
    const els = await overpass(`[out:json][timeout:25];(node["historic"~"^(monument|memorial)$"](around:60000,${p.lat},${p.lng});way["historic"~"^(monument|memorial)$"](around:60000,${p.lat},${p.lng}););out center 14;`);
    const nom = els.map((e: Any) => e.tags?.["name:es"] || e.tags?.name).filter(Boolean).slice(0, 10);
    caja.innerHTML = nom.length ? nom.map((n: string) => `<div class="nexo-noticia">🗿 ${esc(n)} <small class="nexo-chico">OpenStreetMap (60 km alrededor de la capital)</small></div>`).join("") : `<span class="nexo-chico">Overpass no tiene monumentos etiquetados en 60 km a la redonda (o está ocupado; reintenta).</span>`;
  }],
  ["aeropuertos", "✈️ Aeropuertos y marinas", async (p, caja) => {
    const els = await overpass(`[out:json][timeout:25];(node["aeroway"="aerodrome"](around:150000,${p.lat},${p.lng});way["aeroway"="aerodrome"](around:150000,${p.lat},${p.lng});node["leisure"="marina"](around:150000,${p.lat},${p.lng}););out center 14;`);
    const nom = els.map((e: Any) => ({ n: e.tags?.["name:es"] || e.tags?.name, t: e.tags?.aeroway ? "✈️" : "⛵" })).filter((x: Any) => x.n).slice(0, 12);
    caja.innerHTML = nom.length ? nom.map((x: Any) => `<div class="nexo-noticia">${x.t} ${esc(x.n)} <small class="nexo-chico">OpenStreetMap</small></div>`).join("") : `<span class="nexo-chico">Overpass no respondió o no hay aeropuertos/marinas etiquetados en 150 km.</span>`;
  }],
  ["arqueologia", "🏛️ Yacimientos", async (p, caja) => {
    const els = await overpass(`[out:json][timeout:25];(node["historic"="archaeological_site"](around:150000,${p.lat},${p.lng});way["historic"="archaeological_site"](around:150000,${p.lat},${p.lng}););out center 12;`);
    const nom = els.map((e: Any) => e.tags?.["name:es"] || e.tags?.name).filter(Boolean).slice(0, 10);
    caja.innerHTML = nom.length ? nom.map((n: string) => `<div class="nexo-noticia">🏺 ${esc(n)} <small class="nexo-chico">historic=archaeological_site · OpenStreetMap</small></div>`).join("") : `<span class="nexo-chico">Sin yacimientos etiquetados en 150 km (o Overpass ocupado).</span>`;
  }],
  ["parques", "🌲 Parques y reservas", async (p, caja) => {
    const els = await overpass(`[out:json][timeout:25];(way["boundary"="protected_area"](around:100000,${p.lat},${p.lng});relation["boundary"="protected_area"](around:100000,${p.lat},${p.lng}););out center 12;`);
    const nom = els.map((e: Any) => e.tags?.["name:es"] || e.tags?.name).filter(Boolean).slice(0, 10);
    caja.innerHTML = nom.length ? nom.map((n: string) => `<div class="nexo-noticia">🌲 ${esc(n)} <small class="nexo-chico">zona protegida · OpenStreetMap</small></div>`).join("") : `<span class="nexo-chico">Sin áreas protegidas etiquetadas en 100 km (o Overpass ocupado).</span>`;
  }],
  ["zoos", "🦁 Zoos y acuarios", async (p, caja) => {
    const els = await overpass(`[out:json][timeout:25];(node["tourism"~"^(zoo|aquarium)$"](around:100000,${p.lat},${p.lng});way["tourism"~"^(zoo|aquarium)$"](around:100000,${p.lat},${p.lng}););out center 12;`);
    const nom = els.map((e: Any) => ({ n: e.tags?.["name:es"] || e.tags?.name, t: e.tags?.tourism === "aquarium" ? "🐠" : "🦁" })).filter((x: Any) => x.n).slice(0, 10);
    caja.innerHTML = nom.length ? nom.map((x: Any) => `<div class="nexo-noticia">${x.t} ${esc(x.n)} <small class="nexo-chico">OpenStreetMap · hermanos pequeños de Abyss</small></div>`).join("") : `<span class="nexo-chico">Ningún zoo/acuario etiquetado en 100 km.</span>`;
  }],
  ["gbif", "🦋 Biodiversidad (GBIF)", async (p, caja) => {
    const t = await textoAlFallo(`https://api.gbif.org/v1/occurrence/search?country=${p.iso2}&limit=8`, 15000);
    const j = t ? JSON.parse(t) : null;
    const n = j?.count ?? null;
    const esp = (j?.results || []).map((r: Any) => r.species).filter(Boolean).slice(0, 6);
    caja.innerHTML = n != null ? `<div class="nexo-cifra"><b>${num(n)} registros</b><small>observaciones de vida indexadas por GBIF en ${esc(p.nombre)}</small></div>` + esp.map((x: string) => `<div class="nexo-noticia">🦋 ${esc(x)} <small class="nexo-chico">registro reciente · GBIF</small></div>`).join("") : `<span class="nexo-chico">GBIF no respondió ahora mismo.</span>`;
  }],
  ["relief", "🆘 Crisis (ReliefWeb)", async (p, caja) => {
    const t = await textoAlFallo(`https://api.reliefweb.int/v1/disasters?appname=vanguard-nexo&limit=6&sort%5B%5D=date%3Adesc&filter%5Bfield%5D=primary_country.iso3&filter%5Bvalue%5D=${p.iso3}`, 15000);
    const j = t ? JSON.parse(t) : null;
    const ds = (j?.data || []).map((d: Any) => ({ n: d.fields?.name, f: d.fields?.date?.substring(0, 10) }));
    caja.innerHTML = ds.length ? ds.map((x: Any) => `<div class="nexo-noticia">🆘 ${esc(String(x.n))} <small class="nexo-chico">${x.f || ""} · ReliefWeb (OCHA, ONU)</small></div>`).join("") : `<span class="nexo-chico">ReliefWeb no tiene desastres registrados para ${esc(p.iso3)} ahora mismo (buena señal) o no respondió.</span>`;
  }],
  ["comida", "🍽️ Platos típicos", async (p, caja) => {
    const AREAS: Record<string, string> = { "United States": "American", "United Kingdom": "British", "Canada": "Canadian", "China": "Chinese", "Colombia": "Colombian", "Netherlands": "Dutch", "Egypt": "Egyptian", "France": "French", "Germany": "German", "Greece": "Greek", "India": "Indian", "Ireland": "Irish", "Italy": "Italian", "Jamaica": "Jamaican", "Japan": "Japanese", "Kenya": "Kenyan", "Malaysia": "Malaysian", "Mexico": "Mexican", "Morocco": "Moroccan", "Poland": "Polish", "Portugal": "Portuguese", "Russia": "Russian", "Spain": "Spanish", "Thailand": "Thai", "Tunisia": "Tunisian", "Turkey": "Turkish", "Ukraine": "Ukrainian", "Vietnam": "Vietnamese", "Ireland ": "Irish" };
    const area = AREAS[p.en];
    if (!area) { caja.innerHTML = `<span class="nexo-chico">TheMealDB todavía no cubre la cocina de ${esc(p.nombre)} (lleva 28 cocinas). Su fuente: themealdb.com — la lista crece.</span>`; return; }
    const t = await textoAlFallo(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`, 12000);
    const j = t ? JSON.parse(t) : null;
    const ms = (j?.meals || []).slice(0, 6);
    caja.innerHTML = ms.length ? ms.map((m: Any) => `<div class="nexo-noticia">🍽️ ${esc(String(m.strMeal))} <small class="nexo-chico">receta completa en themealdb.com · cocina ${area}</small></div>`).join("") : `<span class="nexo-chico">TheMealDB no respondió.</span>`;
  }],
  ["etimologia", "❓ ¿Por qué se llama así?", async (p, caja) => {
    const t = await textoAlFallo(`https://es.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext&exsectionformat=wiki&titles=${encodeURIComponent(p.nombre)}&format=json&origin=*&redirects=1`);
    let cap = "";
    try {
      const pg: Any = Object.values(JSON.parse(t || "null")?.query?.pages || {})[0];
      const txt = String(pg?.extract || "");
      const m = txt.match(/==\s*Etimolog[íi]a\s*==([\s\S]*?)(?=\n==[^=]|$)/i);
      cap = (m?.[1] || "").replace(/===?[^=]*?===?/g, "").replace(/\s+/g, " ").trim();
    } catch { /* sin red */ }
    caja.innerHTML = cap ? `<p style="margin:0;color:#c9dff0;font-size:14px">${esc(cap.slice(0, 900))}…</p><small class="nexo-chico">sección «Etimología» de Wikipedia (CC BY-SA)</small>` : `<span class="nexo-chico">Wikipedia no trae sección «Etimología» para este lugar.</span>`;
  }],
  ["notables", "👑 Personas notables", async (p, caja) => {
    const q = await qidDe(p);
    if (!q) { caja.innerHTML = `<span class="nexo-chico">País no encontrado.</span>`; return; }
    const filas = await sparql(`SELECT ?pLabel ?w WHERE { ?p wdt:P31 wd:Q5 ; wdt:P19 ?b . ?b wdt:P17 wd:${q} . ?p wikibase:sitelinks ?w . SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". } } ORDER BY DESC(?w) LIMIT 8`);
    caja.innerHTML = filas.length ? filas.map((f) => `<div class="nexo-noticia">👑 <b>${esc(f.pLabel || "?")}</b> <small class="nexo-chico">${f.w} artículos en las Wikipedias · nacido aquí · Wikidata</small></div>`).join("") : `<span class="nexo-chico">Wikidata no devolvió personajes ahora mismo.</span>`;
  }],
  ["volcanes", "🌋 Sus volcanes", async (p, caja) => {
    const q = await qidDe(p);
    if (!q) { caja.innerHTML = `<span class="nexo-chico">País no encontrado.</span>`; return; }
    const filas = await sparql(`SELECT DISTINCT ?vLabel WHERE { ?v wdt:P17 wd:${q} ; wdt:P31/wdt:P279* wd:Q8063 . SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". } } LIMIT 12`);
    caja.innerHTML = filas.length ? `<div class="nexo-cifra"><b>${filas.length} volcanes</b><small>según Wikidata · el anillo de fuego del país</small></div>` + filas.map((f) => `<div class="nexo-noticia">🌋 ${esc(f.vLabel || "?")}</div>`).join("") : `<span class="nexo-chico">Ningún volcán registrado en Wikidata para este país.</span>`;
  }],
  ["terremotos", "💥 Terremotos históricos", async (p, caja) => {
    const t = await textoAlFallo(`https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=1900-01-01&minmagnitude=6&latitude=${p.lat}&longitude=${p.lng}&maxradiuskm=600&limit=6&orderby=magnitude`, 20000);
    const j = t ? JSON.parse(t) : null;
    const evs = (j?.features || []).map((f: Any) => ({ m: f.properties.mag, n: f.properties.place, f: new Date(f.properties.time).toISOString().slice(0, 10) }));
    caja.innerHTML = evs.length ? evs.map((x: Any) => `<div class="nexo-noticia">💥 <b>M ${x.m}</b> · ${esc(String(x.n || ""))} <small class="nexo-chico">${x.f} · USGS (600 km, M6+)</small></div>`).join("") : `<span class="nexo-chico">Sin sismos M6+ en 600 km según USGS (o sin red).</span>`;
  }],
  ["billetes", "💵 Billetes y moneda", async (p, caja) => {
    const fotos = await commonsBusca(`${p.en} banknote`, 8);
    caja.innerHTML = fotos.length ? `<div class="nexo-galeria">${fotos.map((f: Any) => `<figure class="nexo-foto"><img src="${esc(f.img)}" alt="billete" loading="lazy"><figcaption>${esc(f.desc.slice(0, 60))} · <a href="${esc(f.page)}" target="_blank" rel="noopener">Commons</a></figcaption></figure>`).join("")}</div>` : `<span class="nexo-chico">Commons no tiene billetes de este país indexados por esa búsqueda.</span>`;
  }],
  ["mapasviejos", "🗺️ Mapas antiguos", async (p, caja) => {
    const fotos = await commonsBusca(`${p.en} old map`, 8);
    caja.innerHTML = fotos.length ? `<div class="nexo-galeria">${fotos.map((f: Any) => `<figure class="nexo-foto"><img src="${esc(f.img)}" alt="mapa antiguo" loading="lazy"><figcaption>${esc(f.desc.slice(0, 60))} · <a href="${esc(f.page)}" target="_blank" rel="noopener">Commons</a></figcaption></figure>`).join("")}</div>` : `<span class="nexo-chico">Sin mapas antiguos para «${esc(p.en)}» en Commons ahora mismo.</span>`;
  }],
  ["wikisource", "📄 En Wikisource", async (p, caja) => {
    const t = await textoAlFallo(`https://es.wikisource.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(p.nombre)}&srlimit=8&format=json&origin=*`);
    const rs = t ? (JSON.parse(t).query?.search || []) : [];
    caja.innerHTML = rs.length ? rs.map((r: Any) => `<div class="nexo-noticia">📄 <a href="https://es.wikisource.org/wiki/${encodeURIComponent(String(r.title).replace(/ /g, "_"))}" target="_blank" rel="noopener">${esc(String(r.title))}</a> <small class="nexo-chico">Wikisource (textos libres)</small></div>`).join("") : `<span class="nexo-chico">Wikisource no tiene textos que mencionen este lugar.</span>`;
  }],
  ["card", "🪪 NEXO CARD", async (p, caja) => { await nexocard(p); caja.innerHTML = `<span class="nexo-chico">La tarjeta quedó abierta encima; cópiala o ciérrala.</span>`; }],
];

/** sección «Más de este lugar»: botones que traen su fuente al vuelo */
function pintaMas(p: Pais) {
  const caja = document.getElementById("nx-mas");
  if (!caja) return;
  caja.innerHTML = `<p class="nexo-etq">🗂️ Más de este lugar — ${BOTONES_MAS.length} fuentes más, al vuelo</p>
    <div class="nexo-resultados">${BOTONES_MAS.map(([id, t], i) => `<button data-i="${i}" id="nx-mas-${id}">${t}</button>`).join("")}</div>
    <div id="nx-mas-caja" style="margin-top:10px"></div>`;
  const res = document.getElementById("nx-mas-caja")!;
  caja.querySelectorAll("button").forEach((b) => b.addEventListener("click", async () => {
    if (res.dataset.busy === "1") return; // una consulta a la vez: sin carreras
    const [, , fn] = BOTONES_MAS[Number((b as HTMLElement).dataset.i)];
    caja.querySelectorAll("button").forEach((x) => x.classList.remove("activa"));
    b.classList.add("activa");
    res.dataset.busy = "1";
    caja.querySelectorAll("button").forEach((x) => ((x as HTMLButtonElement).disabled = true));
    res.innerHTML = `<span class="nexo-chico">Consultando la fuente…</span>`;
    try { await fn(p, res); } catch (e: Any) { res.innerHTML = `<span class="nexo-fallo">Esa fuente no respondió ahora mismo (${esc(String(e?.message || e).slice(0, 60))}).</span>`; }
    caja.querySelectorAll("button").forEach((x) => ((x as HTMLButtonElement).disabled = false));
    res.dataset.busy = "0";
  }));
}

/** demos globales y pestaña «Las 100» */
let FUENTES: Any = null;
async function pintaIndice() {
  RAIZ.innerHTML = `<div class="nexo-panel"><p class="nexo-carga">Cargando el índice de las 100…</p></div>`;
  if (!FUENTES) { const t = await textoAlFallo("datos/fuentes.json", 10000); FUENTES = t ? JSON.parse(t) : { total: 100, vivos: 0, items: [] }; }
  const demo = (id: string, titulo: string) => `<div class="nexo-panel" style="margin-top:10px"><p class="nexo-etq">${titulo}</p><div id="${id}" class="nexo-lista-noticias" style="max-height:220px"><span class="nexo-chico">pulsa «traer»…</span></div><button class="nexo-boton chico" data-demo="${id}" style="margin-top:8px">traer</button></div>`;
  RAIZ.innerHTML = `
  <div class="nexo-panel">
    <p class="nexo-etq">📚 Las 100 cosas que VANGUARD copia de internet · ${FUENTES.vivos} vivas ya</p>
    <p class="nexo-chico">Cada línea es una fuente pública, gratis y sin claves. Las verdes ya funcionan dentro del NEXO (mapa, fichas, noticias o aquí mismo); las grises están en cola con su fuente anotada.</p>
    <div class="nexo-fila"><input class="nexo-entrada" id="nx-ind-buscar" placeholder="Filtra las 100…" style="flex:1"><span class="nexo-contador" id="nx-ind-cuenta"></span></div>
    <div id="nx-ind-lista" style="margin-top:10px;max-height:520px;overflow:auto"></div>
  </div>
  ${demo("demo-cohetes", "🚀 Lanzamientos espaciales próximos (TheSpacedevs)")}
  ${demo("demo-cripto", "💰 Criptomonedas ahora (CoinGecko)")}
  ${demo("demo-onu", "🕊️ Titulares de ONU News (es)")}
  ${demo("demo-apod", "🌌 Foto del día (NASA APOD)")}
  ${demo("demo-neo", "☄️ Asteroides que se acercan (NASA NeoWs)")}
  ${demo("demo-hoy", "📜 Tal día como hoy (Wikipedia)")}
  ${demo("demo-leidos", "📈 Lo más leído hoy (Wikipedia es)")}
  ${demo("demo-destacada", "🖼️ Fotos destacadas de Commons")}`;
  const pinta = () => {
    const q = ($("#nx-ind-buscar") as HTMLInputElement).value.trim().toLowerCase();
    const ver = FUENTES.items.filter((x: Any) => !q || (x.nombre + x.fuente + x.uso).toLowerCase().includes(q));
    $("#nx-ind-cuenta")!.textContent = `${ver.length} / 100`;
    $("#nx-ind-lista")!.innerHTML = ver.map((x: Any) => `<div class="nexo-noticia"><a ${x.vivo ? `href="#" data-ver="${x.n}"` : `href="#" style="color:#7fa2b6"`}>${x.vivo ? "🟢" : "⚪"} <b>${x.n}.</b> ${esc(x.nombre)}</a><small class="nexo-chico">${esc(x.fuente)}${x.uso ? " → " + esc(x.uso) : ""}</small></div>`).join("");
    $("#nx-ind-lista")!.querySelectorAll("[data-ver]").forEach((a) => a.addEventListener("click", () => {
      const n = Number((a as HTMLElement).dataset.ver);
      const mapa: Record<number, string> = { 56: "#mapas", 43: "#noticias", 68: "#datos/DO", 91: "#datos/DO", 42: "#fotos", 33: "#mapas" };
      location.hash = mapa[n] || "#mapas";
    }));
  };
  ($("#nx-ind-buscar") as HTMLInputElement).addEventListener("input", pinta);
  pinta();
  RAIZ.querySelectorAll("[data-demo]").forEach((b) => b.addEventListener("click", async () => {
    const caja = document.getElementById((b as HTMLElement).dataset.demo)!;
    caja.innerHTML = `<span class="nexo-chico">Consultando…</span>`;
    try {
      if (caja.id === "demo-cohetes") {
        const j = JSON.parse(await textoAlFallo("https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=6&mode=list", 12000) || "null");
        caja.innerHTML = (j?.results || []).map((r: Any) => `<div class="nexo-noticia">🚀 <b>${esc(String(r.name))}</b> <small class="nexo-chico">${esc(String(r.net || "").slice(0, 16))} UTC · ${esc(String(r.pad?.location?.name || ""))} · TheSpacedevs</small></div>`).join("") || `<span class="nexo-chico">sin respuesta</span>`;
      } else if (caja.id === "demo-cripto") {
        const j = JSON.parse(await textoAlFallo("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=8&page=1", 12000) || "null");
        caja.innerHTML = (j || []).map((c: Any) => `<div class="nexo-noticia">💰 <b>${esc(c.name)}</b> <small class="nexo-chico">$${c.current_price.toLocaleString("es")} · ${(c.price_change_percentage_24h >= 0 ? "+" : "") + (c.price_change_percentage_24h || 0).toFixed(2)}% 24 h · CoinGecko</small></div>`).join("") || `<span class="nexo-chico">sin respuesta</span>`;
      } else if (caja.id === "demo-onu") {
        const j = JSON.parse(await textoAlFallo("/rss?url=" + encodeURIComponent("https://news.un.org/feed/subscribe/es/news/all/rss.xml"), 15000) || "null");
        caja.innerHTML = (j?.articulos || []).slice(0, 8).map((a: Any) => `<div class="nexo-noticia">🕊️ <a href="${esc(a.u)}" target="_blank" rel="noopener">${esc(a.t)}</a><small class="nexo-chico">ONU News · ${esc(String(a.f || "").slice(0, 16))}</small></div>`).join("") || `<span class="nexo-chico">sin respuesta</span>`;
      } else if (caja.id === "demo-apod") {
        const j = JSON.parse(await textoAlFallo("https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY", 12000) || "null");
        caja.innerHTML = j?.title ? `<div class="nexo-cifra"><b>🌌 ${esc(String(j.title))}</b><small>${esc(String(j.explanation || "").slice(0, 320))}… · NASA APOD ${esc(String(j.date || ""))}</small></div>${j.media_type === "image" ? `<img src="${esc(String(j.url))}" style="width:100%;margin-top:8px;border-radius:10px" alt="APOD">` : `<a href="${esc(String(j.url))}" target="_blank" rel="noopener">video del día</a>`}` : `<span class="nexo-chico">NASA APOD no respondió (la clave DEMO tiene cupo por hora; reintenta).</span>`;
      } else if (caja.id === "demo-neo") {
        const j = JSON.parse(await textoAlFallo("https://api.nasa.gov/neo/rest/v1/feed/today?api_key=DEMO_KEY", 12000) || "null");
        const neos: Any[] = Object.values(j?.near_earth_objects || {}).flat() as Any[];
        caja.innerHTML = j?.element_count ? `<small class="nexo-chico">${j.element_count} asteroides pasan hoy cerca de la Tierra · NASA NeoWs</small>` + neos.slice(0, 6).map((n) => `<div class="nexo-noticia">☄️ <b>${esc(String(n.name))}</b> <small class="nexo-chico">Ø hasta ${Math.round(n.estimated_diameter?.meters?.estimated_diameter_max || 0)} m · pasa a ${Number(n.close_approach_data?.[0]?.miss_distance?.lunar || 0).toFixed(1)} distancias lunares</small></div>`).join("") : `<span class="nexo-chico">NeoWs no respondió (cupo DEMO por hora).</span>`;
      } else if (caja.id === "demo-hoy") {
        const d = new Date();
        const j = JSON.parse(await textoAlFallo(`https://api.wikimedia.org/feed/v1/wikipedia/es/onthisday/events/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`, 12000) || "null");
        caja.innerHTML = (j?.events || []).slice(0, 7).map((e: Any) => `<div class="nexo-noticia">📜 <b>${e.year}</b> ${esc(String(e.text))} <small class="nexo-chico">tal día como hoy · Wikipedia</small></div>`).join("") || `<span class="nexo-chico">sin respuesta</span>`;
      } else if (caja.id === "demo-leidos") {
        const f = new Date(Date.now() - 2 * 86400_000).toISOString().slice(0, 10).replace(/-/g, "/");
        const j = JSON.parse(await textoAlFallo(`https://wikimedia.org/api/rest_v1/metrics/pageviews/top/es.wikipedia.org/all-access/${f}`, 12000) || "null");
        caja.innerHTML = (j?.items?.[0]?.articles || []).slice(0, 8).map((a: Any) => `<div class="nexo-noticia">📈 <a href="https://es.wikipedia.org/wiki/${encodeURIComponent(String(a.article).replace(/_/g, " "))}" target="_blank" rel="noopener">${esc(String(a.article).replace(/_/g, " "))}</a> <small class="nexo-chico">${num(a.views)} lecturas · Pageviews</small></div>`).join("") || `<span class="nexo-chico">sin respuesta</span>`;
      } else if (caja.id === "demo-destacada") {
        const t = await textoAlFallo("https://commons.wikimedia.org/w/api.php?action=query&generator=categorymembers&cmtitle=Category:Featured_pictures&cmtype=file&cmlimit=10&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=340&format=json&origin=*", 15000);
        const j = t ? JSON.parse(t) : null;
        const fs = Object.values(j?.query?.pages || {}) as Any[];
        caja.innerHTML = `<div class="nexo-galeria">${fs.filter((x) => x.imageinfo?.[0]?.thumburl).slice(0, 8).map((x) => `<figure class="nexo-foto"><img src="${esc(x.imageinfo[0].thumburl)}" alt="destacada" loading="lazy"><figcaption><a href="${esc(x.imageinfo[0].descriptionurl)}" target="_blank" rel="noopener">${esc(String(x.title.replace("File:", "")).slice(0, 44))}</a></figcaption></figure>`).join("")}</div>` || `<span class="nexo-chico">sin respuesta</span>`;
      } else {
        caja.innerHTML = `<span class="nexo-chico">¿qué demo es esta?</span>`;
      }
    } catch { caja.innerHTML = `<span class="nexo-chico">esa fuente no respondió ahora mismo</span>`; }
  }));
}

/* ══════════════ v452.5 · helpers de las fuentes nuevas + NEXO CARD ══════════════ */
/** Overpass API (OpenStreetMap): devuelve los elementos de una consulta */
async function overpass(q: string): Promise<Any[]> {
  const t = await textoAlFallo(`https://overpass-api.de/api/interpreter?data=${encodeURIComponent(q)}`, 22000);
  if (!t) return [];
  try { return JSON.parse(t).elements || []; } catch { return []; }
}
/** búsqueda en Wikimedia Commons → [{img, page, desc}] */
async function commonsBusca(termino: string, n = 8): Promise<Any[]> {
  const t = await textoAlFallo(`https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent("filetype:bitmap " + termino)}&gsrlimit=${n}&gsrnamespace=6&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=340&format=json&origin=*`, 14000);
  if (!t) return [];
  try {
    const fs = Object.values(JSON.parse(t).query?.pages || {}) as Any[];
    return fs.filter((x) => x.imageinfo?.[0]?.thumburl).map((x) => {
      const md = x.imageinfo[0].extmetadata || {};
      return { img: x.imageinfo[0].thumburl, page: x.imageinfo[0].descriptionurl, desc: String(md.ImageDescription?.value || x.title || "").replace(/<[^>]*>/g, "") };
    });
  } catch { return []; }
}
/** #100 · la tarjeta-síntesis del país, copiable */
async function nexocard(p: Pais) {
  document.getElementById("nx-card-ov")?.remove();
  const ci = p.cifras || {}, ind = p.indices || {}, ex = p.extra || {};
  const linea = (t: string, v: string) => v ? `<div class="nc-f"><span>${t}</span><b>${v}</b></div>` : "";
  const ov = document.createElement("div");
  ov.id = "nx-card-ov";
  ov.innerHTML = `<div class="nc-card">
    <div class="nc-cab"><img src="https://flagcdn.com/w80/${p.iso2.toLowerCase()}.png" width="64" alt="bandera"><div><b>${esc(p.nombre)}</b><small>${esc(p.sub || p.region)} · VANGUARD · EL NEXO</small></div></div>
    ${linea("Capital", esc(p.capital !== "—" ? p.capital : "sin capital oficial"))}
    ${linea("Población", `${num(ci.poblacion)} (${ci.anios?.poblacion ?? "—"}, Banco Mundial)`)}
    ${linea("PIB", ci.pib != null ? "$" + num(ci.pib) + " (" + (ci.anios?.pib ?? "") + ")" : "")}
    ${linea("PIB per cápita", ci.pibPC != null ? "$" + num(ci.pibPC) : "")}
    ${linea("Superficie", num(p.km2) + " km²")}
    ${linea("Esperanza de vida", ci.esperanzaVida != null ? ci.esperanzaVida + " años" : "")}
    ${linea("Moneda", esc(p.moneda))}
    ${linea("Idiomas", (ex.idiomas || []).join(", "))}
    ${linea("Gentilicio", ex.gent ? esc(ex.gent) : "")}
    ${linea("Teléfono / TLD", (ex.prefijo || "") + " " + (ex.tld || []).join(" "))}
    ${linea("Fronteras", p.fronteras?.length ? p.fronteras.map((f) => esc(porIso(f)?.nombre || f)).join(", ") : "ninguna terrestre")}
    ${linea("Índices de juego (0–100)", ind.economia != null ? `economía ${ind.economia} · población ${ind.poblacion} · militar ${ind.militar} · vida ${ind.vida}` : "")}
    <small class="nc-pie">Datos reales con su año; los índices son mecánica de juego. Censo: Banco Mundial (captura del repo) · datos básicos: mledoze/countries. ${new Date().toLocaleString("es")} — navega con el resto de EL NEXO para el clima, noticias, feriados y más.</small>
    <div class="nexo-fila" style="margin-top:10px"><button class="nexo-boton chico" id="nc-copiar">📋 Copiar</button><button class="nexo-boton chico" id="nc-cerrar">✕ Cerrar</button></div>
  </div>`;
  document.body.appendChild(ov);
  ov.addEventListener("click", (e) => { if (e.target === ov) ov.remove(); });
  $("#nc-cerrar")!.addEventListener("click", () => ov.remove());
  $("#nc-copiar")!.addEventListener("click", async () => {
    const txt = ov.innerText.replace(/\n{2,}/g, "\n");
    try { await navigator.clipboard.writeText(txt); } catch {
      const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    const b = document.getElementById("nc-copiar")!; b.textContent = "✅ copiada"; setTimeout(() => (b.textContent = "📋 Copiar"), 1800);
  });
}
