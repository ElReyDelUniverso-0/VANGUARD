// ═══════════════════════════════════════════════════════════════════
// v459.2 · MÓDULO GOBIERNO — la información del Estado que no es fácil de
// encontrar, y las herramientas para usarla.
//
// MANDATO DEL DUEÑO: Vanguard debe ser lo que prometió — TOODO lo del
// gobierno (herramientas, información, las cosas que necesitamos, la
// información que NO es fácil de encontrar) — y aprovechar al máximo las
// mecánicas que ya tiene.
//
// LO QUE ESTE FICHERO ES:
//   · DATOS CURADOS, propios y verificables: el directorio de instituciones
//     con qué hacen y qué se les puede pedir, el glosario de las siglas que
//     nadie explica, los tipos de normas para leer documentos oficiales y
//     la guía práctica del acceso a la información pública (Ley 200-04).
//   · HELPERS PUROS: las herramientas se CALCULANAN en el navegador
//     (fechas, edad, salario por horas, validación de formato de cédula y
//     RNC). Cero red, cero BD, cero dependencias.
//
// REGLAS:
//   · Nada de enlaces ni números inventados: se nombran instituciones y
//     leyes reales, y la verificación de formato explícitamente NO es
//     sustitución de la institución.
//   · La casa no emite asesoría legal: todo es orientativo y dice la
//     convención o el plazo de la norma, para consultar a la institución.
// ═══════════════════════════════════════════════════════════════════

/* ── Directorio de instituciones ─────────────────────────────────── */

export type Institucion = {
  /** nombre de la institución, tal como se conoce */
  nombre: string;
  /** qué hace, en una línea, sin prometer nada que no haga */
  queHace: string;
  /** la información que se puede PEDIR, en concreto */
  pedir: string;
};

export const INSTITUCIONES: Institucion[] = [
  {
    nombre: "Oficina de Acceso a la Información (OAI)",
    queHace: "Recibe y tramita las solicitudes de información pública de cada organismo, por la Ley 200-04.",
    pedir: "Cualquier información pública del organismo que la tenga; tramita la solicitud si no sabes a qué dependencia escribir.",
  },
  {
    nombre: "Ministerio de la Presidencia",
    queHace: "Coordina la administración pública y los asuntos de la presidencia.",
    pedir: "Actas administrativas, circulares, ordenes de trabajo y información sobre decisiones y actos públicos.",
  },
  {
    nombre: "Ministerio de Hacienda y Economía",
    queHace: "La política fiscal, el presupuesto y las finanzas públicas.",
    pedir: "El presupuesto asignado, informes de recaudación, licitaciones de contratación y normativa fiscal.",
  },
  {
    nombre: "Ministerio de Relaciones Exteriores",
    queHace: "Las relaciones con otros países y los asuntos consulares.",
    pedir: "Información sobre servicios consulares, notas diplomáticas y normativa de tráfico internacional.",
  },
  {
    nombre: "Ministerio de Educación",
    queHace: "La política educativa y el sistema de enseñanza.",
    pedir: "Estadísticas escolares, normativa educativa, planes y programas aprobados.",
  },
  {
    nombre: "Ministerio de Salud",
    queHace: "La salud pública y la regulación sanitaria.",
    pedir: "Normativa sanitaria, campañas, regulaciones sobre medicamentos y información de salud pública.",
  },
  {
    nombre: "Ministerio de Trabajo",
    queHace: "Las relaciones laborales y la protección al trabajador.",
    pedir: "Normativa laboral, informes de inspecciones, leyes y reglamentos del trabajo.",
  },
  {
    nombre: "Ministerio de Agricultura",
    queHace: "El desarrollo del campo y la seguridad alimentaria.",
    pedir: "Normativa agraria, estadísticas de producción, programas de apoyo y licitaciones del sector.",
  },
  {
    nombre: "Ministerio de Turismo",
    queHace: "La política turística del país.",
    pedir: "Estadísticas de turismo, normativa de la sectorial y planes de desarrollo turístico.",
  },
  {
    nombre: "Ministerio de Energía y Minas",
    queHace: "La energía y la minería, y su regulación.",
    pedir: "Contratos de exploración y producción, normativa energética y informes de recursos.",
  },
  {
    nombre: "Ministerio de Medio Ambiente",
    queHace: "La conservación de los recursos naturales y la calidad ambiental.",
    pedir: "Concedencias ambientales, evaluaciones de impacto, normativa de protección y datos de calidad.",
  },
  {
    nombre: "Ministerio de Transporte",
    queHace: "La movilidad y las obras de transporte.",
    pedir: "Contratos de obras, normativa de transporte, permisos y planificación de infraestructura.",
  },
  {
    nombre: "Junta Central Electoral (JCE)",
    queHace: "La organización de las elecciones y el registro civil.",
    pedir: "Cédulas y registros civiles (con la institución), actas y resultados electorales, normativa electoral.",
  },
  {
    nombre: "Dirección General de Impuestos Internos (DGII)",
    queHace: "La recaudación de los impuestos internos y el registro de contribuyentes.",
    pedir: "Normativa fiscal, RNC registrada, informes públicos de recaudación y procedimientos tributarios.",
  },
  {
    nombre: "Banco Central de la República Dominicana (BN)",
    queHace: "La política monetaria, el tipo de cambio y la estabilidad financiera.",
    pedir: "Estadísticas económicas y financieras, política cambiaria, informes anuales y normas bancarias.",
  },
  {
    nombre: "Tribunal Supremo de Justicia (TSJ)",
    queHace: "La cabeza del poder judicial y la jurisprudencia.",
    pedir: "Sentencias, jurisprudencia, actas y normativa judicial publicada.",
  },
  {
    nombre: "Instituto Dominicano de las Telecomunicaciones (INDOTEL)",
    queHace: "La regulación de las telecomunicaciones.",
    pedir: "Normativa de telecomunicaciones, adjudicaciones de licencias y estadísticas del sector.",
  },
  {
    nombre: "Instituto Nacional de Agua Potable y Alcantarillado (INAPA)",
    queHace: "El agua potable y el saneamiento.",
    pedir: "Normativa del sector, contratos de acueductos y planificación de obras de agua.",
  },
];

/* ── Glosario de siglas y conceptos ───────────────────────────────── */

export type Glosario = { sigla: string; queEs: string };

export const GLOSARIO: Glosario[] = [
  { sigla: "OAI", queEs: "Oficina de Acceso a la Información: la dependencia que recibe y tramitará tu solicitud de información pública." },
  { sigla: "SAIP", queEs: "Sistema de Solicitudes de Acceso a la Información Pública: la plataforma para pedir información pública de forma digital." },
  { sigla: "RNC", queEs: "Registro Nacional de Contribuyentes: la identificación fiscal de personas y empresas ante Hacienda." },
  { sigla: "Cédula", queEs: "La identificación personal; también la identidad jurídica de las personas frente a las instituciones." },
  { sigla: "Expediente", queEs: "El conjunto de actas, documentos y resoluciones de un procedimiento administrativo." },
  { sigla: "Acta", queEs: "El documento que registra lo ocurrido en una reunión o procedimiento; es información pública salvo excepciones." },
  { sigla: "Licitación", queEs: "El procedimiento público para adjudicar contratos de obras, bienes o servicios." },
  { sigla: "Presupuesto", queEs: "La estimación de lo que el Estado planea recaudar y gastar en un período." },
  { sigla: "Transparencia", queEs: "La disponibilidad de la información pública para que todos puedan ver lo que hace el Estado." },
  { sigla: "Normativa", queEs: "El conjunto de leyes, decretos y reglamentos que regulan una actividad." },
  { sigla: "DGII", queEs: "Dirección General de Impuestos Internos: el organismo recaudador de los impuestos internos." },
  { sigla: "BN", queEs: "Banco Central de la República Dominicana: el banco de los bancos y emisor de la política monetaria." },
  { sigla: "SENASA", queEs: "El seguro de salud público de la Republica Dominicana." },
  { sigla: "JCE", queEs: "Junta Central Electoral: el organismo que organiza las elecciones y el registro civil." },
  { sigla: "TSJ", queEs: "Tribunal Supremo de Justicia: la máxima corte del poder judicial." },
  { sigla: "Plazo", queEs: "El tiempo que tiene un organismo para cumplir un acto; en información pública, el plazo es de 15 días hábiles." },
];

/* ── Tipos de normas: para leer documentos oficiales ──────────────── */

export type Norma = { nombre: string; queEs: string };

export const NORMAS: Norma[] = [
  { nombre: "Ley", queEs: "La norma que aprueba el Poder Legislativo. Es la más jerárquica después de la Constitución." },
  { nombre: "Constitución", queEs: "La norma suprema; ninguna otra puede contradecirla." },
  { nombre: "Decreto", queEs: "La norma que aprueba el Poder Ejecutivo, normalmente para desarrollar o ejecutar una ley." },
  { nombre: "Decreto-ley", queEs: "Un decreto con fuerza de ley, normalmente para situaciones de urgencia o de orden público." },
  { nombre: "Reglamento", queEs: "La norma que desarrolla los detalles de una ley o de una actividad administrativa." },
  { nombre: "Resolución", queEs: "La decisión de un organismo o de una autoridad sobre un asunto concreto." },
  { nombre: "Circular", queEs: "La instrucción que un organismo emite para aclarar o ordenar un procedimiento." },
  { nombre: "Acuerdo", queEs: "El pacto entre autoridades o entre organismos para regular un tema concreto." },
];

/* ── Acceso a la información pública: la guía práctica ───────────── */

/** Pasos para hacer una solicitud, según la Ley 200-04. */
export const PASOS_SOLICITUD: string[] = [
  "Decide qué información necesitas y qué organismo la tiene (el directorio de arriba ayuda).",
  "Escribe la solicitud por escrito: quién la hace, qué se pide con precisión, a qué autoridad va, por qué se necesita y dónde se quiere recibir la respuesta.",
  "Envía la solicitud a la Oficina de Acceso a la Información (OAI) del organismo, o a la plataforma SAIP si la tiene.",
  "Guarda el acuse de recibo: la OAI debe entregarlo, y es tu prueba de que la solicitud entró.",
  "Espera el plazo de 15 días hábiles; si hay prórroga excepcional, te la comunican por escrito antes de que venza.",
  "Si te la rechazan, pide las razones por escrito y, si no te convencen, recurre ante la autoridad superior del organismo.",
];

/** Requisitos formales de la solicitud (artículo 7 de la Ley 200-04). */
export const REQUISITOS_SOLICITUD: string[] = [
  "Nombre completo y calidades de la persona que la hace.",
  "Identificación clara y precisa de los datos e informaciones que se requieren.",
  "Identificación de la autoridad pública que posee la información.",
  "Motivación de las razones por las que se necesitan los datos.",
  "Lugar o medio para recibir las notificaciones.",
];

/** Plazos y reglas clave de la Ley 200-04, para no confundirlos. */
export const PLAZOS: { plazo: string; detalle: string }[] = [
  { plazo: "15 días hábiles", detalle: "Plazo máximo para entregar la información solicitada (artículo 8)." },
  { plazo: "+10 días hábiles", detalle: "Prórroga excepcional, comunicada por escrito antes de que venza el plazo original." },
  { plazo: "5 días laborables", detalle: "Plazo para comunicar, por escrito, el rechazo de una solicitud." },
  { plazo: "10 días hábiles", detalle: "Plazo para interponer el recurso ante la autoridad superior del organismo." },
  { plazo: "Gratuito", detalle: "El acceso es gratuito; solo se cobra el costo de reproducción, con tarifas razonables (artículo 14)." },
];

/* ── Helpers puros para las herramientas (cero red) ──────────────── */

function parseFecha(v: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return null;
  const [y, m, d] = v.split("-").map(Number);
  const fecha = new Date(Date.UTC(y, m - 1, d));
  if (
    fecha.getUTCFullYear() !== y ||
    fecha.getUTCMonth() !== m - 1 ||
    fecha.getUTCDate() !== d
  ) {
    return null; // fecha inválida como 2025-02-31
  }
  return fecha;
}

/** Días enteros entre dos fechas (pueden ser negativos si b < a). */
export function diasEntre(a: string, b: string): number | null {
  const fa = parseFecha(a);
  const fb = parseFecha(b);
  if (!fa || !fb) return null;
  return Math.round((fb.getTime() - fa.getTime()) / 86400000);
}

/** La fecha que cae N días después de otra (días calendario). */
export function fechaMasDias(fecha: string, dias: number): string | null {
  const f = parseFecha(fecha);
  if (!f) return null;
  const resultante = new Date(f.getTime() + dias * 86400000);
  const y = resultante.getUTCFullYear();
  const m = String(resultante.getUTCMonth() + 1).padStart(2, "0");
  const d = String(resultante.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Edad en años, meses y días desde una fecha de nacimiento. */
export function edadPartes(
  nacimiento: string
): { anos: number; meses: number; dias: number; totalDias: number } | null {
  const fn = parseFecha(nacimiento);
  if (!fn) return null;
  const hoy = new Date();
  const hoyUtc = Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  if (fn.getTime() > hoyUtc) return null;
  let anos = hoy.getUTCFullYear() - fn.getUTCFullYear();
  let meses = hoy.getUTCMonth() - fn.getUTCMonth();
  let dias = hoy.getUTCDate() - fn.getUTCDate();
  if (dias < 0) {
    meses -= 1;
    const prevMes = new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth(), 0));
    dias += prevMes.getUTCDate();
  }
  if (meses < 0) {
    anos -= 1;
    meses += 12;
  }
  return { anos, meses, dias, totalDias: Math.round((hoyUtc - fn.getTime()) / 86400000) };
}

/**
 * Salarios por hora: conversión orientativa.
 * Convención declarada: hora normal = sueldo mensual / (días del mes × horas del día).
 * Extra = 1.35×, dominical = 1.75× (factores legales indicados, no asesoría).
 */
export function salarioPartes(
  sueldoMensual: number,
  diasAlMes: number,
  horasAlDia: number
): { normal: number; extra: number; dominical: number; nota: string } | null {
  if (!sueldoMensual || sueldoMensual <= 0) return null;
  if (!diasAlMes || diasAlMes <= 0 || !horasAlDia || horasAlDia <= 0) return null;
  const normal = sueldoMensual / (diasAlMes * horasAlDia);
  return {
    normal,
    extra: normal * 1.35,
    dominical: normal * 1.75,
    nota:
      "Conversión orientativa: la hora normal sale de dividir el sueldo mensual entre los días y horas trabajadas. " +
      "Los factores de hora extra (1.35) y dominical (1.75) son los indicados por la normativa laboral; " +
      "consulta a tu patrón o al Ministerio de Trabajo: esto no es asesoría legal.",
  };
}

/** Validación de FORMATO de cédula (XXX-XXXXXXX-X, 11 dígitos). */
export function validarCedula(v: string): { ok: boolean; msg: string } {
  const limpio = v.replace(/[^\d]/g, "");
  if (limpio.length === 11 && /^\d{3}-\d{7}-\d$/.test(`${limpio.slice(0, 3)}-${limpio.slice(3, 10)}-${limpio.slice(10)}`)) {
    return { ok: true, msg: "Formato correcto (XXX-XXXXXXX-X, 11 dígitos)." };
  }
  if (limpio.length !== 11) {
    return { ok: false, msg: "La cédula tiene 11 dígitos (XXX-XXXXXXX-X)." };
  }
  return { ok: false, msg: "Formato inválido: debe ser XXX-XXXXXXX-X." };
}

/** Validación de FORMATO de RNC (XXX-XXXX-XX, 9 dígitos). */
export function validarRnc(v: string): { ok: boolean; msg: string } {
  const limpio = v.replace(/[^\d]/g, "");
  if (limpio.length === 9 && /^\d{3}-\d{4}-\d{2}$/.test(`${limpio.slice(0, 3)}-${limpio.slice(3, 7)}-${limpio.slice(7)}`)) {
    return { ok: true, msg: "Formato correcto (XXX-XXXX-XX, 9 dígitos)." };
  }
  if (limpio.length !== 9) {
    return { ok: false, msg: "El RNC tiene 9 dígitos (XXX-XXXX-XX)." };
  }
  return { ok: false, msg: "Formato inválido: debe ser XXX-XXXX-XX." };
}

/* ── Trámites comunes (lo "aburrido" que sí se necesita) ───────── */

export type Tramite = {
  nombre: string;
  /** qué se necesita, en concreto, sin inventar documentos */
  queNecesitas: string;
  /** dónde se hace, por el tipo de dependencia (no se citan enlaces) */
  donde: string;
};

export const TRAMITES: Tramite[] = [
  { nombre: "Cédula de identidad", queNecesitas: "Documento de identidad anterior o partida de nacimiento, y comprobación de datos.", donde: "En las oficinas electorales y de registro civil habilitadas." },
  { nombre: "Pasaporte", queNecesitas: "Cédula válida, partida de nacimiento y, según el caso, constancia de naturalización o rectificación.", donde: "En las dependencias de migración y registro civil competentes." },
  { nombre: "RNC (registro de contribuyentes)", queNecesitas: "Cédula y, para personas jurídicas, los estatutos y la ficha de la empresa.", donde: "En la Dirección General de Impuestos Internos (DGII)." },
  { nombre: "Licencia de conducir", queNecesitas: "Cédula, constancia de apto psicofísico y, según la categoría, examen teórico y práctico.", donde: "En la dependencia de tránsito correspondiente." },
  { nombre: "Certificado de antecedentes penales", queNecesitas: "Cédula y, según la dependencia, una solicitud y el pago del derecho correspondiente.", donde: "En la dependencia de justicia o policial competente." },
  { nombre: "Certificación de nacimiento o rectificación de nombre", queNecesitas: "Partida original y, para rectificaciones, sentencia o requerimiento del registro.", donde: "En las oficinas de registro civil que tengan la partida." },
  { nombre: "Inscripción en el Registro Civil de comerciantes", queNecesitas: "Ficha del comercio, RNC y documentación de la condición de comerciante.", donde: "En el registro civil de comerciantes y, para impuestos, en la DGII." },
  { nombre: "Solicitud de información pública", queNecesitas: "Los cinco requisitos de la Ley 200-04 (ver la guía de arriba).", donde: "En la Oficina de Acceso a la Información (OAI) del organismo o en SAIP." },
];

/* ── Tipos de documentos oficiales ──────────────────────────────── */

export type Documento = { nombre: string; queEs: string };

export const DOCUMENTOS: Documento[] = [
  { nombre: "Certificado", queEs: "El documento que atestigua un hecho o un estado (nacimiento, defunción, antecedentes, estatus fiscal)." },
  { nombre: "Licencia o permiso", queEs: "La autorización para realizar una actividad (conducir, vender, construir, operar)." },
  { nombre: "Acta", queEs: "El documento que registra lo ocurrido en una sesión o un procedimiento." },
  { nombre: "Resolución", queEs: "La decisión concreta de un organismo sobre un asunto determinado." },
  { nombre: "Informe o dictamen", queEs: "El documento que resume un análisis o una evaluación técnica." },
  { nombre: "Expediente", queEs: "El conjunto ordenado de actas, informes y resoluciones de un procedimiento." },
  { nombre: "Circular", queEs: "La instrucción que aclaria o ordena un procedimiento a quienes lo aplican." },
  { nombre: "Convenio", queEs: "El pacto entre dos o más autoridades o instituciones para regular un tema." },
];

/* ── Helpers de impuestos (tasas verificadas) ────────────────────── */

/**
 * ITBIS (impuesto al valor agregado, Código Tributario art. 345).
 * Tasa general 18%, tasa reducida 16% (alimentos incluidos en la ley),
 * exportaciones 0%. DesdeBase: importe = base gravada. DesdePrecioFinal:
 * importe = precio que ya incluye el ITBIS (se divide entre 1 + tasa).
 */
export type IvaModo = "base" | "final";

export function ivaPartes(
  importe: number,
  tasa: number,
  modo: IvaModo
): { base: number; iva: number; total: number; nota: string } | null {
  if (!importe || importe <= 0) return null;
  if (tasa < 0 || tasa > 100) return null;
  const f = 1 + tasa / 100;
  let base: number;
  let iva: number;
  if (modo === "base") {
    base = importe;
    iva = base * (tasa / 100);
  } else {
    base = importe / f;
    iva = importe - base;
  }
  return {
    base,
    iva,
    total: base + iva,
    nota:
      "Tasas del Código Tributario (art. 345): 18% general, 16% reducida, 0% exportaciones. " +
      "Las exenciones y la clase del bien pueden cambiar el resultado: consulta a la DGII.",
  };
}

/** ITB (Impuesto sobre Transferencias de Bienes): tasa básica 3% sobre bienes raíces. */
export function itbPartes(valor: number): { impuesto: number; total: number; nota: string } | null {
  if (!valor || valor <= 0) return null;
  const impuesto = valor * 0.03;
  return {
    impuesto,
    total: valor + impuesto,
    nota:
      "Tasa básica del 3% sobre la transferencia de bienes raíces (consulta a la DGII o a un notario: " +
      "la casa no emite asesoría legal ni tributaria).",
  };
}

/* ── Leyes que todo el mundo menciona ─────────────────────────── */

export type Ley = { nombre: string; numero: string; queEs: string };

export const LEYES: Ley[] = [
  { nombre: "Constitución de la República", numero: "1844 (reformada)", queEs: "La norma suprema del país: establece los derechos, las instituciones y la organización del Estado. Ninguna otra ley puede contradecirla." },
  { nombre: "Ley 200-04", numero: "200-04", queEs: "Ley General de Libre Acceso a la Información Pública: el derecho de todo persona a solicitar y recibir información de los órganos del Estado, con plazos y garantías (la guía de arriba explica cómo se ejerce)." },
  { nombre: "Código de Trabajo", numero: "16-92", queEs: "La norma que regula el contrato de trabajo, las condiciones laborales, los salarios y las disputas entre trabajadores y empleadores." },
  { nombre: "Ley de Tránsito", numero: "241-91", queEs: "La norma que regula la circulación de personas y vehículos: licencias, normas viales y infracciones." },
  { nombre: "Ley de Protección al Consumidor", numero: "363-08", queEs: "La norma que protege al consumidor frente a prácticas abusivas y regula la información sobre productos y servicios." },
  { nombre: "Código Civil", numero: "Código Civil", queEs: "La norma que regula las relaciones privadas: personas, familia, bienes y contratos entre particulares." },
];

/* ── Helpers de tiempo y dinero (cero red, cálculo puro) ────────── */

/**
 * Horas trabajadas entre dos horarios, descontando un descanso.
 * `descansoMin` se resta del total. Si la salida es más temprana que la
 * entrada, se suman 24 horas (turno de madrugada).
 */
export function horasTrabajadas(
  entrada: string,
  salida: string,
  descansoMin: number
): { horas: number; nota: string } | null {
  const hm = (v: string): number | null => {
    const m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(v.trim());
    if (!m) return null;
    return Number(m[1]) * 60 + Number(m[2]);
  };
  const e = hm(entrada);
  const s = hm(salida);
  if (e === null || s === null) return null;
  let mins = s - e;
  if (mins <= 0) mins += 24 * 60; // madrugada
  const minsTrabajados = Math.max(0, mins - Math.max(0, Number(descansoMin) || 0));
  return {
    horas: minsTrabajados / 60,
    nota: "Cálculo de tiempo: si la salida es más temprana que la entrada, se suma 24 h (turno de madrugada). El descanso se resta del total.",
  };
}

/**
 * Interés simple: I = C · t · r / 100.
 * `dias` se convierte a años con 365 días. Orientativo: las entidades
 * aplican regímenes y compuebas distintos (compuesto, diarios, etc.).
 */
export function interesSimple(
  capital: number,
  tasaAnual: number,
  dias: number
): { interes: number; total: number; nota: string } | null {
  if (!capital || capital <= 0) return null;
  if (!tasaAnual || tasaAnual < 0) return null;
  if (!dias || dias <= 0) return null;
  const interes = capital * (dias / 365) * (tasaAnual / 100);
  return {
    interes,
    total: capital + interes,
    nota:
      "Interés simple orientativo: I = C · t · r/100, con t en años (365 días). " +
      "Los préstamos y depósitos aplican regímenes y compuebas distintos: consulta a la institución.",
  };
}

/* ── Derechos laborales del Código de Trabajo (16-92) ─────────── */

/**
 * Aguinaldo (sueldo de Navidad) — Código de Trabajo, arts. 219-222.
 * Por cada mes trabajado en el año se adeuda 1/12 del salario mensual.
 * Orientativo: el cálculo supone mes completo trabalhado; consulta tu
 * convenio o la institución para tu caso concreto.
 */
export function aguinaldoPartes(
  sueldoMensual: number,
  mesesTrabajados: number
): { aguinaldo: number; nota: string } | null {
  if (!sueldoMensual || sueldoMensual <= 0) return null;
  const meses = Number(mesesTrabajados);
  if (!meses || meses <= 0 || meses > 12) return null;
  return {
    aguinaldo: (sueldoMensual * meses) / 12,
    nota:
      "Código de Trabajo (Ley 16-92), arts. 219-222: por cada mes trabajado se adeuda 1/12 del sueldo. " +
      "Cálculo orientativo: no es asesoría legal ni laboral.",
  };
}

/**
 * Vacaciones anuales remuneradas — Código de Trabajo, arts. 225 y siguientes.
 * Mínimo legal: 15 días al año, tras el primer año de servicios. El
 * cálculo es proporcional a los años de servicios.
 */
export function vacacionesPartes(
  anosServicios: number
): { dias: number; nota: string } | null {
  const anos = Number(anosServicios);
  if (!anos || anos <= 0) return null;
  return {
    dias: 15 * anos,
    nota:
      "Código de Trabajo (Ley 16-92), arts. 225 y siguientes: 15 días de vacaciones por año de servicios, " +
      "tras el primer año. Orientativo: el convenio puede mejorar estas condiciones.",
  };
}
