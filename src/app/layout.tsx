import { IdentidadViva } from '@/components/identidad/proveedor';
import '@/components/identidad/identidad.css';
import { SinInterrupciones } from '@/components/rebirth/sin-interrupciones';
import type { Metadata, Viewport } from "next";
// v194.0 LA CASA PESO PLUMA — UNA sola familia de Google baja con la casa:
// Orbitron (la marca). Geist/Geist_Mono/Rajdhani/JetBrains_Mono se jubilan:
// eran 12 archivos woff2 (166KB) peleándose con el JS crítico en señal lenta.
// El texto nace en system-ui (cero bytes de red) y el mono en ui-monospace.
import { Orbitron } from "next/font/google";

// v34 SEO GLOBAL: la URL canónica DEBE apuntar a un dominio real. vanguard.world
// aún no tiene DNS (NXDOMAIN): si el canonical apuntara ahí, Google no podría
// indexar y las vistas previas de WhatsApp/X saldrían sin imagen. Orden:
// 1) NEXT_PUBLIC_SITE_URL si está definida  2) URL de producción actual.
// NOTA: cuando se conecte vanguard.world, añadir la env en Vercel y prioriza esa.
import { SITE_URL } from "@/lib/site"; // v403.6: una sola puerta
const SITE_NAME = "VANGUARD — Conflictos Mundiales en Tiempo Real";
const SITE_DESC =
  "La plataforma de conflictos mundiales #1: noticias de guerra en vivo, mapa OSINT 3D con 15 capas de inteligencia, guerra global multijugador, duelos 1v1 con ranking ELO, simulador de guerras, detective por país, apuestas y economía de gemas. Gratis, en español.";
import "./globals.css";
// v401.0 LA FUSIÓN — el sistema visual de la casa y su piel, para todas las salas
import "./portada.css";
import "./piel.css";
// v416.0 EL SISTEMA DE ANIMACIONES — tres niveles (completas/reducidas/desactivadas).
// Primero la hoja escrita a mano y después la generada por el auditor, que es
// la que apaga una a una las animaciones infinitas en el nivel «reducidas».
import "./animaciones.css";
import "./animaciones-generadas.css";
// v418.2 · EL SUELO DEL TELÉFONO (departamento 10): tamaño mínimo de lectura,
// 24×24 de tacto, campos a 16 px y ventanas que quepan. Va la ÚLTIMA a
// propósito: a igual especificidad gana el orden, y así no hace falta un solo
// !important. Ver src/app/movil.css para las medidas que lo justifican.
// v420.1 ARCHIVO DE LA MEMORIA — la hoja vx-mem-* entra una sola vez, aquí,
// como el resto de hojas de la casa (nunca por página: una ruta profunda
// rompía la resolución del módulo).
import "./movil.css";
// v432.0 UN SOLO MUNDO: el Cuartel bajo la misma carcasa y piel (ver el archivo)
import "./un-solo-mundo.css";
// v421.9 VIDA — capa de identidad (color, letra, luz y movimiento). Va la última
// a propósito: a igual especificidad, gana; no usa !important contra nadie.
import "./vida.css";
// v431.2 OPERACIÓN — la última palabra estética: tokens de la casa, retícula de
// sector, sellos de clasificación y terminal de mando. Va después de todo.
import "./operacion.css";
// v435.0 DOS MAQUETAS — la versión de pantalla pequeña manda la última palabra.
import "./pantallas.css";
// v437.2 EL SELLO DE SALIDA — la puerta del módulo y sus ocho destrucciones.
import "./salida.css";
// v442.0 LA OSCURIDAD PROFUNDA — la piel nueva: viñeta, sombras tras las imágenes,
// clima de fondo y módulos que salen de la oscuridad. La última hoja: gana por orden.
import { OscuridadVanguard } from "@/components/oscuridad/oscuridad-vanguard";
import { AplicarAnimacion } from "@/components/anim/aplicar-animacion";
import { inter } from "@/components/portada/fuente";
import { Carcasa } from "@/components/portada/carcasa";
// v475.0 · la piel de la navegación universal se carga UNA vez para toda la
// casa (también para la portada, que no monta la carcasa).
import "@/components/navegador/navegador.css";
// v442.0 · LOS SÍMBOLOS VIVOS — la vida de los signos de toda la casa
import { VidaGlobal } from "@/components/vanguard/simbolos-vivos";
import { SalidaModulo } from "@/components/vanguard/salida-modulo";
import { RescateNavegacion } from "@/components/vanguard/rescate-navegacion";
// v439.4 LA PORTADA DE CADA SALA — el atlas de portadas y su piel
import "./portada-ruta.css";
import { PortadaRuta } from "@/components/portada/portada-ruta";
// v405.10 · LA BARRA ADAPTATIVA: las herramientas del espacio en el que estás.
// Se monta una sola vez aquí y aparece en todas las salas que no son inmersivas.
import { BarraAdaptativa } from "@/components/vanguard/navegacion/barra-adaptativa";
// v406.0 LA TRAVESÍA — el rastro: cada página deja un paso (solo en el aparato)
// v458.6 · LO QUE NO SE VE EN EL PRIMER TRAZO, LLEGA DESPUÉS.
// Registrador devuelve null (solo apunta la ruta) y Descubrimiento es un
// cartel que aparece cuando toca: ninguno de los dos hace falta para pintar
// la casa. Su código (y su CSS) salen del paquete inicial y bajan aparte.
// v459.5 FIX: `next/dynamic` con `ssr: false` NUNCA puede vivir aquí — Next
// 16 lo rechaza en Server Components. Vive en el Client Component
// CapasDiferidas, que hace la misma carga diferida.
import { CapasDiferidas } from "@/components/vanguard/capas-diferidas";
// v431.0 · LA MENTE, EN TODAS PARTES — el panel global del cerebro de la casa.
// Si el gateway de lenguaje está caído, la propia mente lo dice y pasa a modo
// casa: no hay simulación de inteligencia en ningún punto.
// v434.2: se eliminan las dos voces (radio + orbe/mente); quedan sin importar.
// v431.4 UNA CASA, UNA VOZ: las dos caras (Hoy ↔ Salas) en el mismo
// interruptor. La emisora y la mente se quitaron del layout por mandato.
import { Caras } from "@/components/vanguard/caras";
import { PuertaMundos } from "@/components/mundos/puerta-mundos";
// v435.2 · VANGUARD DISCOVERY SYSTEM — la guía acompaña en toda la casa

// v436.2 · LA CASA VIVA — color, movimiento y el despertar del sonido
import { Vivo } from "@/components/interfaz/vivo";
import "./vivo.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
// v186.0 EL SALVAVIDAS: la versión viaja dentro del script inline (placa de
// cortina) — cada captura del Dueño diagnostica sola (¿pestaña vieja o build nuevo?)
import { APP_VERSION } from "@/lib/version";
import { jsonLdSeguro } from "@/lib/jsonld-seguro";
// v194.0: las 5 capas globales de ambiente (agentes, nexus, retención,
// pulso, regreso) viajan ahora en CAPAS GLOBALES EN DIFERIDO — chunks
// aparte que bajan tras __vgvivo cuando el hilo queda idle.
import { CapasGlobales } from "@/components/vanguard/capas-globales";
// v151.0 VANGUARD-2: guardia de ruta — /vanguard2 es un universo 3D puro,
// ninguna capa DOM de la Casa monta encima (mandato: cero 2D en el nuevo Vanguard)
import { SoloCasa } from "@/components/vanguard2/solo-casa";
import { FueraDePortada } from "@/components/portada/fuera-de-portada";
import { Rehidratador } from "@/components/vanguard/rehidratador";
import { MenuVanguardMount } from "@/components/vanguard/menu-vanguard-mount";
// v422.3 VIDA — aurora con paralaje, cortina, órbita y pulso de lectura
import { Barrido } from "@/components/vida/barrido";
// v422.3 VIDA — aurora con paralaje, cortina, órbita y pulso de lectura
import { Progreso } from "@/components/vida/progreso";
// v421.9 VIDA — aurora, cortina de arranque y órbita (menú vivo)
import { Aurora } from "@/components/vida/aurora";
// v438.0 LA ENTRADA: la Cortina v422.3 se jubila — la entrada del logo la sustituye
import { IntroVanguard } from "@/components/intro/intro-vanguard";
import { CineVanguard } from "@/components/cine/cine-vanguard";
import "@/components/intro/intro-vanguard.css";
import "./oscuridad.css"; // v442.0 — la última hoja de la casa
import { Orbita } from "@/components/vida/orbita";
import { Clasificacion } from "@/components/operacion/clasificacion";
import { PanelAjustes } from "@/components/config/panel-ajustes";
// v133.0 EL ACABADO REAL: el cuerpo de agentes late en TODAS las salas

// v134.0 EL ESTRENO: el tráiler de carga — una proyección por sesión
// v148: el import del tráiler se retira — el estreno es la ceremonia 3D del mundo
// v135.0 NEXUS-HYPNOS: el motor de tensión global — la Casa entera respira
// con el pulso del planeta (html[data-tension] + --vg-tension, cero re-render)

// v99.0 MENTE VIVA: el pulso autónomo global (el mundo se actualiza solo)

// v101.0 EL REGRESO — PILAR 1: banner global "el mundo cambió" en todas las páginas


// ====== v13 CENTRO DE MANDO: tipografia militar/tecnica ======
// v194.0: una sola variante 700 (antes eran 5 pesos = 5+ archivos);
// el navegador sintetiza el resto y la marca se ve igual de firme.
const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: "700",
  display: "swap",
});

// v193.0 la Inter se jubiló · v194.0 Rajdhani y JetBrains_Mono también: el
// --font-tech y el --font-mono viven ahora en system-ui/ui-monospace.

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Título SEO orientado a búsquedas principales (conflictos / guerra / mapa)
  title: {
    default: "VANGUARD · Conflictos Mundiales en Vivo, Mapa OSINT 3D y Guerra Global Multijugador",
    template: "%s · VANGUARD",
  },
  description: SITE_DESC,
  applicationName: "VANGUARD",
  keywords: [
    "conflictos mundiales",
    "guerras en vivo",
    "noticias de guerra",
    "mapa de conflictos",
    "mapa mundial 3D",
    "OSINT",
    "inteligencia geopolítica",
    "guerra global multijugador",
    "juego de guerra online",
    "simulador de guerras",
    "trivia de banderas",
    "ranking ELO",
    "tension mundial",
    "geopolítica juego",
    "detective mundial",
    "apuestas de guerra",
    "predicciones geopolíticas",
    "crisis mundial en vivo",
    "juego de países",
    "conquista del mundo",
  ],
  authors: [{ name: "Vanguard Command" }],
  creator: "Vanguard Command",
  publisher: "Vanguard Command",
  category: "news",
  // v421.1 LA CANÓNICA QUE NO SE HEREDA — defecto medido el 2026-11-19.
  //
  // Aquí vivía `canonical: "/"`. Next HEREDA la metadata del layout en toda
  // página hija que no declare la suya, así que cada página sin canónica
  // propia le decía a Google, en su propio HTML: «mi versión de verdad es la
  // portada». Medido en vivo: /academia y /academia/ejercicios respondían 200
  // con canónica a `https://…/` — dos páginas reales pidiendo ser excluidas.
  // (La portada NO pierde nada: src/app/page.tsx declara su canónica propia.)
  //
  // Se conserva solo el descubrimiento del feed (v210.0 EL REFUGIO): lectores
  // RSS y agregadores detectan /feed.xml solos al abrir la Casa.
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  // Robots: indexacion total con fragmentos grandes en resultados
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // v54.1 GOOGLE SEARCH CONSOLE: meta de verificación de propiedad.
  // Google exige encontrar esta etiqueta exacta en el <head> de la portada
  // para confirmar que somos dueños del sitio y poder pedir indexación,
  // enviar sitemap y ver búsquedas desde Search Console.
  verification: {
    google: "0ZwaEFYOrfzU-l1mpA9H5Ze-j8fgNUFhBjdkYBKvuZ4",
  },
  // v208.0 LA LUPA — icon: SVG moderno + PNG de respaldo; apple: PNG real
  // (iOS jamás aceptó SVG como apple-touch-icon: mostraba captura, no marca)
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png" }],
  },
  manifest: "/manifest.webmanifest",
  // Tarjeta grande al compartir por WhatsApp/X/Telegram: clave para viralidad
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "VANGUARD · Conflictos Mundiales en Vivo, Mapa OSINT 3D y Guerra Multijugador",
    description: SITE_DESC,
    images: [
      {
        // v35: OG DINÁMICA — imagen viva con agentes totales + noticias 24h.
        // Cada compartida en WhatsApp/X/Telegram muestra cifras actualizadas.
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "VANGUARD — La plataforma de conflictos mundiales en tiempo real",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VANGUARD · El Mundo en Tiempo Real",
    description: SITE_DESC,
    images: ["/api/og"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "VANGUARD",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#06080c",
  width: "device-width",
  initialScale: 1,
};

// v18: DATOS ESTRUCTURADOS JSON-LD — le dicen a Google exactamente qué es
// la página (sitio web + aplicación + organización), clave para aparecer
// destacado en resultados enriquecidos.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: "Vanguard",
      description: SITE_DESC,
      inLanguage: "es",
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#app`,
      name: "VANGUARD",
      url: SITE_URL,
      applicationCategory: "NewsApplication",
      operatingSystem: "Web",
      browserRequirements: "Requiere JavaScript",
      inLanguage: "es",
      description: SITE_DESC,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "Noticias de conflictos en vivo",
        "Mapa OSINT 3D con 15 capas de inteligencia",
        "Guerra global multijugador por rondas",
        "Duelos 1v1 con ranking ELO",
        "Simulador de guerras",
        "Modo detective por país",
        "Bolsa geopolítica y apuestas",
        "Enciclopedia y épocas históricas",
        "Biblioteca oscura con 43 entradas verificadas y documentos desclasificados",
      ],
      // v63.0 PRIMERA PÁGINA: el aggregateRating falso (4.8/1240) se QUITA —
      // Google lo marca como spam de datos estructurados (reseñas auto-servidas)
      // y puede penalizar los resultados enriquecidos de todo el sitio.
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "Vanguard Command",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icons/icon-512.png` },
    },
    // v405.7 EL ESCAPARATE: el FAQPage (v34) se muda a src/app/cuartel/layout.tsx.
    // Viajaba en TODAS las URLs (noticias, salas, constelaciones…) mientras las
    // preguntas solo se ven en /cuartel (SeoFaq): Google exige que el marcado
    // describa contenido visible en ESA página y trata lo contrario como
    // «marcado estructurado engañoso». Mismas preguntas y respuestas, sin tocar.
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-vg-ver={APP_VERSION} suppressHydrationWarning className="dark">
      {/* ════════════════════════════════════════════════════════════
          v458.9 · LAS MANOS TENDIDAS A LOS MEDIOS (móvil primero)
          La portada trae 37 fotos de 8 medios ajenos y el HTML no tendía
          ni una conexión: el teléfono gastaba DNS + TCP + TLS (tres viajes
          de ida y vuelta) antes de pedir el primer píxel. Con 150 ms de
          latencia —4G de pueblo, medido con Chromium emulando un Nokia
          1.4— eso son ~0,5 s perdidos justo en la imagen más grande.
          Las cuatro casas que más pesan abren conexión; las demás, solo DNS
          (barato, sin ocupar socket: en un teléfono los sockets son oro).
          React 19 eleva estos <link> al <head> por su cuenta. */}
      <link rel="preconnect" href="https://s.france24.com" />
      <link rel="preconnect" href="https://e00-elmundo.uecdn.es" />
      <link rel="preconnect" href="https://imagenes.elpais.com" />
      <link rel="preconnect" href="https://ichef.bbci.co.uk" />
      <link rel="dns-prefetch" href="https://s1.abcstatics.com" />
      <link rel="dns-prefetch" href="https://www.lavanguardia.com" />
      <link rel="dns-prefetch" href="https://imagenes.20minutos.es" />
      <link rel="dns-prefetch" href="https://img.europapress.es" />
      <body
        className={`${orbitron.variable} ${inter.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        {/* ════════════════════════════════════════════════════════════
            v416.0 · EL NIVEL DE ANIMACIÓN, ANTES DEL PRIMER PÍXEL.
            Sin este script, el visitante vería un parpadeo con todas las
            animaciones y luego el cambio. Lee la elección guardada; si no
            hay, pregunta al sistema operativo y a la memoria del aparato
            (una sola vez, sin sondas caras) y escribe `data-vg-anim`, que
            es lo único que lee el CSS. No envía nada a ningún servidor.
            ════════════════════════════════════════════════════════════ */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var K='vg-anim',V=['completas','reducidas','desactivadas'],n=null;
try{n=localStorage.getItem(K)}catch(e){}
if(V.indexOf(n)<0){n=(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)?'reducidas':((navigator.deviceMemory&&navigator.deviceMemory<=4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4))?'reducidas':'completas';}
document.documentElement.setAttribute('data-vg-anim',n);}catch(e){document.documentElement.setAttribute('data-vg-anim','completas');}})();`,
          }}
        />
        <AplicarAnimacion />
        {/* v438.0 LA ENTRADA — el logo de VANGUARD, sus símbolos, el ojo y la voz
            «¡VANGUARD!», ANTES de que cargue nada. HTML/CSS de servidor + un
            guion vanilla; una vez por sesión y nunca eterna (ver el archivo). */}
        <SinInterrupciones><IntroVanguard /></SinInterrupciones>
        {/* v440.3 VANGUARD CINEMATIC EXPERIENCE — cinco piezas (ojo, V, planeta,
            radar, portales) que aparecen cada una en SU momento mientras se
            explora, nunca durante la entrada. La escena se carga perezosa. */}
        <SinInterrupciones><CineVanguard /></SinInterrupciones>
        {/* ════════════════════════════════════════════════════════════
            v360.0 LA CASA QUE RESPIRA — el aire vive en TODA la casa.
            La aurora v16 solo existía en la portada SPA; las páginas
            server (noticias, EN VIVO, GUERRA HOY, MUNDO, ESPÍA, WORLD
            PULSE…) respiraban en negro plano. Esta capa es HTML/CSS
            puro de servidor: nace con cada página, no pide JS, no
            interfiere (pointer-events none), respeta reduced-motion y
            el modo cama, y se retira sola en la portada (body:has
            (#vg-casa)) donde manda la aurora del acento v170.
            ════════════════════════════════════════════════════════════ */}
        <div className="casa-aire" aria-hidden>
          <div className="casa-aire-orbe casa-aire-orbe-1" />
          <div className="casa-aire-orbe casa-aire-orbe-2" />
          <div className="casa-aire-orbe casa-aire-orbe-3" />
          <div className="casa-aire-horizonte" />
          <div className="casa-aire-polvo" />
        </div>
        {/* v442.0 LA OSCURIDAD PROFUNDA — la viñeta y el clima de fondo (lluvia,
            tormenta, sol, niebla, nieve, estrellas, aurora, brasas) que se
            turnan al azar, tenues, sin eventos de puntero; nunca durante la
            entrada. Y los módulos que salen de la oscuridad al tocarlos. */}
        <OscuridadVanguard />
        {/* ════════════════════════════════════════════════════════════
            v155.0 LA CORTINA DE ARRANQUE — la ley contra la pantalla muerta.
            El Dueño (móvil) pasó 3 días viendo NADA: el servidor dev moría
            de OOM y su teléfono se quedaba en negro sin decir nada. Esta
            cortina es HTML/CSS PURO: se pinta ANTES de que exista JavaScript,
            siempre. Si una página pesada tarda >12s en dar señal de vida
            (window.__vgvivo — desde v173.0 solo /vanguard2 lo exige: la casa
            plana se funde sola al cargar), ofrece el botón
            «TOCA PARA DESPERTARLO» (recarga con guardia anti-bucle). Si el
            fallo es de chunks viejos (despliegue nuevo), UNA recarga sola
            por minuto. En las páginas ligeras (portales) se retira sola al
            completar la carga: solo los universos 3D exigen señal de vida.

            v178.0 EL DESPERTADOR — la ley contra la cortina eterna. El Dueño
            volvió a quedarse horas en «Desplegando el universo» con el
            servidor sano: la causa era la ESPERA DEL EVENTO LOAD (un chunk
            de 1MB+ estancado en la red móvil deja readyState en interactive
            para siempre) y la falta de rescate fuera del universo pesado.
            Cura triple: ① la casa plana se funde de la cortina en cuanto el
            DOM existe (el HTML prerenderizado YA ES la casa entera — el load
            ya no manda); ② botón de rescate también en rutas ligeras (10s)
            y tope duro de 20s: la cortina JAMÁS es eterna; ③ en el universo
            pesado el ojo ya no muere a los 20s (si __vgvivo llega tarde, la
            cortina se funde igual) y recibe tope duro de 60s.

            v181.0 EL RESCATE TOTAL — «el otro vanguard se queda cargando y
            nunca termina»: los dos Huecos que v178 no cubría. ④ NAVEGADOR
            VIEJO: si el aparato no puede NI PARSEAR el bundle, NADA de React
            corre — ningún rescate interno existiría. Cheque de capacidades
            (Promise/Map/Set/fetch/addEventListener) en ES5 PURO, antes del
            bundle: mensaje honesto «demasiado antiguo» y fin (nada de
            recargas en bucle con esperanza falsa). ⑤ EL VIGÍA POST-CORTINA:
            la cortina se levanta con el DOM (v178) — si el bundle murió
            después, el piloto queda en una casa MUDA sin explicación. Un
            vigía externo a React vigila la señal __vgvivo: si no llega
            (20s ligeras / 68s pesadas), levanta una barra honesta con
            RECARGAR — y se retira sola si la casa respira tarde.

            v182.0 EL ÚLTIMO RESCATE — el Dueño lo vio OTRA VEZ: «no termina
            de cargar, se queda en iniciando universo» CON el server sano y
            la cortina v181 con tope duro de 20s/60s. El agujero que queda:
            TODO el rescate v178/v181 vive en timers de JavaScript — si el
            hilo principal del aparato MUERE o bloquea (pestaña congelada
            por el SO, un chunk que spinea el hilo en un móvil viejo), los
            timers nunca corren y NINGÚN rescate JS se ejecuta: cortina
            eterna de verdad. La cura es HTML PURO, sin ni un byte de JS:
            un <meta http-equiv=refresh> DENTRO de la cortina. Si la cortina
            sigue viva a los 70s (pasado el tope pesado de 60s), el NAVEGADOR
            mismo recarga — no depende del hilo, ni de timers, ni de React.
            Arranque sano: apagar() retira la cortina (y el meta dentro) en
            ≤20s/≤60s y el refresh jamás dispara. Guardia anti-bucle: si
            hace <90s ya hubo un rescate, el guión estira el meta a 300s
            (un reintento lento cada 5 min, nunca un bucle vertiginoso).

            v189.0 LA LEY SAGRADA — «entro carga bien y después vuelve a
            cargar y 30 segundos exactos recarga de nuevo: injugable». La
            autopsia del bucle encontró TRES gatillos de recarga peleándose
            con una señal lenta: el carril rápido v186 ponía el socorro a
            los 30s EXACTOS en sesiones ya atascadas; el bote/paciente
            recargaban al detectar estancamiento; el meta de rescate mataba
            a los 70s un HTML que aún bajaba. Cada recarga TIRABA la
            descarga (una respuesta sin terminar no se cachea) y el
            reintento empezaba de CERO: matemática de nunca terminar. LA
            CURA ES UNA LEY: NADA SE RECARGA SOLO. JAMÁS. ① el bote y el
            paciente ya no recargan: solo dicen la verdad de la descarga
            (KB reales) y esperan — una descarga que nadie tira SIEMPRE
            termina; ② el carril rápido de 30s muere; ③ el meta nace
            SIEMPRE a 300s (solo dispara si JavaScript jamás ejecutó);
            ④ los errores de módulo ya no recargan: la casa hidrata con lo
            que llegó; ⑤ __vgcasa por fin NACE (nadie la seteaba desde
            v185): cuando el último _next termina, la casa lo anuncia.
            ════════════════════════════════════════════════════════════ */}
        <SinInterrupciones><div id="vg-cortina" role="status" aria-label="Vanguard cargando" suppressHydrationWarning>
          {/* v182.0 EL ÚLTIMO RESCATE: el meta http-equiv=refresh NO vive aquí
              en el JSX — React 19 ELEVA los <meta> al <head> en la hidratación
              (QA lo cazó vivo: una recarga fantasma cada 70s en una casa
              sana). Lo crea el guión vanilla de abajo en document.head, fuera
              del árbol de React: nadie puede resucitarlo salvo el navegador
              con la cortina muerta. */}
          <style dangerouslySetInnerHTML={{ __html: `
            #vg-cortina{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:radial-gradient(120% 90% at 50% 110%,#14100a 0%,#070606 55%,#050404 100%);transition:opacity .65s ease;font-family:var(--font-orbitron),system-ui,sans-serif}
            #vg-cortina.vg-off{opacity:0;pointer-events:none}
            /* v213.1 LA CORTINA VIVA — mitad que faltaba del zombi v212.1: apagar()
               mutaba className y style.opacity/style.display, atributos que REACT
               SÍ renderiza en este div (el layout es su dueño desde v212.1) → en
               rutas de hidratación pesada (/en-vivo, /vertigo: 60 cables) el
               mismatch recreaba el div y la cortina renacía eterna (apagar() ya
               corrió sobre un nodo muerto, ni el tope de 20s la mataba: QA vivo
               lo cazó con cronómetro: VIVO@26s). Cura: el guión SOLO toca
               atributos que React no conoce — data-vg-off / data-vg-gone — y el
               CSS hace el resto. Un atributo extra jamás es mismatch: la
               hidratación reutiliza el nodo, el guión y React comparten casa. */
            #vg-cortina[data-vg-off="1"]{opacity:0;pointer-events:none}
            #vg-cortina[data-vg-gone="1"]{display:none}
            /* v184.0 LA CORTINA DE PIEDRA — la ley contra la cortina CONGELADA.
               El Dueño la vio de nuevo (captura real 2026-10-27: «se queda así
               y ya no termina», cortina viva SIN botón y SIN mensaje = los
               timers del ojo NUNCA corrieron: el aparato congeló/mató la
               pestaña a mitad de carga y Chrome pintó el último fotograma =
               la cortina, eterna). Ni el meta refresh ni los timers pueden
               salvar un renderer muerto… pero la OPACIDAD la anima el hilo
               DEL COMPOSITOR, que sigue vivo aunque el hilo principal esté
               muerto o congelado: a los 75s la cortina se funde SOLA, sin
               JS, sin timers, sin React — y deja ver la casa prerenderizada
               detrás. En un arranque sano esto jamás se ve: apagar() retira
               el nodo entero en ≤1s. pointer-events:none garantiza que una
               cortina invisible jamás tape un toque. */
            #vg-cortina{animation:vgCortinaPiedra 1.2s ease 75s forwards}
            @keyframes vgCortinaPiedra{to{opacity:0;visibility:hidden;pointer-events:none}}
            #vg-cortina .vg-faro{width:9px;height:9px;border-radius:50%;background:#e8c476;box-shadow:0 0 0 0 rgba(232,196,118,.55);animation:vgFaro 1.6s ease-out infinite}
            #vg-cortina .vg-marca{font-size:clamp(30px,9vw,60px);font-weight:800;letter-spacing:.4em;color:#e8c476;text-shadow:0 0 26px rgba(232,196,118,.28);margin-right:-.4em}
            #vg-cortina .vg-estado{font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.32em;color:rgba(232,196,118,.72);text-transform:uppercase;text-align:center;padding:0 18px}
            #vg-cortina .vg-estado::after{content:'';animation:vgPuntos 1.2s steps(4,end) infinite}
            #vg-cortina .vg-barra{width:170px;height:2px;overflow:hidden;border-radius:2px;background:rgba(232,196,118,.14)}
            #vg-cortina .vg-barra i{display:block;width:40%;height:100%;background:linear-gradient(90deg,transparent,#e8c476,transparent);animation:vgBrillo 1.15s linear infinite}
            #vg-cortina-btn{display:none;margin-top:6px;border:1px solid #e8c476;color:#e8c476;background:rgba(232,196,118,.07);padding:15px 24px;letter-spacing:.24em;font-size:12px;font-weight:600;border-radius:2px;text-transform:uppercase;font-family:inherit}
            #vg-cortina-btn[data-on="1"]{display:inline-block;animation:vgAparecer .5s ease-out}
            #vg-cortina .vg-nojs{color:rgba(232,196,118,.8);font-size:12px;letter-spacing:.2em;text-align:center;padding:0 24px}
            #vg-cortina .vg-ver{font-family:ui-monospace,monospace;font-size:9px;letter-spacing:.3em;color:rgba(232,196,118,.42);text-transform:uppercase}
            @keyframes vgFaro{0%{box-shadow:0 0 0 0 rgba(232,196,118,.5)}100%{box-shadow:0 0 0 18px rgba(232,196,118,0)}}
            @keyframes vgBrillo{0%{transform:translateX(-110%)}100%{transform:translateX(320%)}}
            @keyframes vgPuntos{0%{content:''}25%{content:'·'}50%{content:'··'}75%{content:'···'}}
            @keyframes vgAparecer{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
            @media (prefers-reduced-motion:reduce){#vg-cortina *{animation:none !important}}
          `}} />
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="60" height="60" rx="14" fill="#120E08" stroke="#e8c476" strokeWidth="1.5" strokeOpacity="0.8" />
            <ellipse cx="32" cy="34" rx="22.5" ry="9.2" transform="rotate(-24 32 34)" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx="50.4" cy="24.5" r="1.75" fill="#38BDF8" />
            <path d="M11.8 20.5 L20.6 20.5 L32 43.4 L32 54 Z" fill="#F7C948" />
            <path d="M52.2 20.5 L43.4 20.5 L32 43.4 L32 54 Z" fill="#D99B16" />
            <path d="M32 10.6 L33.7 16.1 L39.2 17.8 L33.7 19.5 L32 25 L30.3 19.5 L24.8 17.8 L30.3 16.1 Z" fill="#FFF3C4" />
            <circle cx="32" cy="17.8" r="1.25" fill="#FFFFFF" />
          </svg>
          <span className="vg-marca">VANGUARD</span>
          <span className="vg-barra"><i /></span>
          <span className="vg-estado" id="vg-cortina-estado">Desplegando el universo</span>
          <span className="vg-ver" id="vg-cortina-ver">despliegue {APP_VERSION}</span>
          <button id="vg-cortina-btn" type="button">El universo no responde · Toca para despertarlo</button>
          <noscript><span className="vg-nojs">VANGUARD necesita JavaScript activado para desplegar el universo 3D.</span></noscript>
        </div>
        <script src="/cortina.js" defer /></SinInterrupciones>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdSeguro(jsonLd) }}
        />
        {/* v401.0 LA FUSIÓN: la misma cabecera, teletipo y barra móvil en cada sala */}
        {/* v402.4 SALTO AL CONTENIDO — quien navega con teclado o lector de
            pantalla salta la cabecera y el teletipo de una vez (WCAG 2.4.1). */}
        <a href="#vg-contenido" className="vx-saltar">Saltar al contenido</a>
        <SinInterrupciones><Carcasa />
        {/* v441.1 · EL SELLO DE SALIDA vive aquí, colgado de <body>, y no de la
            barra de pestañas: la barra NO se pinta en todas las páginas
            (/mercado, por ejemplo, no la tenía) y por eso el Dueño entraba a un
            módulo y no encontraba la puerta. Flota, se ve y está en todo. */}
        <SalidaModulo />
        {/* v447.1 · EL RESCATE DE LA PUERTA — si el trozo RSC muere con 1102 y
            la casa se queda a medias, a los 2,5 s se pide la página entera.
            Las páginas enteras son archivos: no fallan. */}
        <RescateNavegacion />
        {/* v405.10: el muelle contextual — se adapta a la sala en la que estás */}
        <BarraAdaptativa />
        {/* v442.0 · LOS SÍMBOLOS VIVOS — el corazón de los signos de la casa:
            visita lo que pisas, late con el pulso determinista y enciende el
            módulo que tiene algo que decir. Monta, además, su hoja de vida. */}
        <VidaGlobal />
        {/* v431.4: el interruptor de cara, en todas partes */}
        <Caras />
        {/* v434.2: se eliminan las dos voces de la casa (radio + el orbe/mente en
            el centro), por mandato del Dueño. EmisoraGlobal y MenteGlobal no
            se montan; la interfaz queda sin botones de voz. */}
        {/* v403.1 LOS DOS MUNDOS: la Puerta (primera visita) y el Cruce entre mundos */}
        <PuertaMundos />
        {/* v435.2: el descubrimiento — un lanzador discreto con la ficha de cada
            sala, las guías y el progreso. No tapa: vive abajo a la izquierda. */}
        <CapasDiferidas />
        {/* v436.2: el pulso — despierta el audio en el primer gesto y escribe
            las perillas de sonido/movimiento en <html> para toda la casa. */}
        <Vivo /></SinInterrupciones>
        <span id="vg-contenido" tabIndex={-1} className="vx-ancla-contenido" aria-hidden />
        {/* v439.4: la portada propia de la sala, si aún no tenía una */}
        <SinInterrupciones><PortadaRuta /></SinInterrupciones>
        <IdentidadViva>{children}</IdentidadViva>
        {/* v151.0: en /vanguard2 NINGUNA capa DOM de la Casa monta encima del canvas 3D */}
        {/* v132.0 LA GRAN AUDITORÍA: el REHIDRATADOR — los valores guardados
            entran tras la hidratación de React; adiós al error #418 para siempre */}
        {/* v133.0→v194.0: agentes, nexus, retención, pulso y regreso
            viven en CapasGlobales — en diferido, jamás peleando con la
            hidratación. El Rehidratador QUEDA FUERA: los valores guardados
            entran temprano como siempre. */}
        <SoloCasa>
          <Rehidratador />
        </SoloCasa>
        <FueraDePortada>
          <SoloCasa>
            <CapasGlobales />
          </SoloCasa>
        </FueraDePortada>
        {/* v421.9 VIDA: el fondo respira, el arranque se siente, el menú orbita */}
        <SinInterrupciones><Clasificacion />
        {/* v435.0: el panel de ajustes, en todas las salas */}
        <PanelAjustes />
        <Progreso />
        <Aurora />
        <Orbita />
        <Barrido />
        <MenuVanguardMount /></SinInterrupciones>
        <Toaster />
        <Sonner />
      </body>
    </html>
  );
}
