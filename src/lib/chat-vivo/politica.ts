export type SalaChat = 'comunidad' | 'agentes';
export type IdentidadChat = { nombre: string; tipo: 'cuenta' | 'agente'; dueno: boolean };
export function salaValida(s: unknown): s is SalaChat { return s === 'comunidad' || s === 'agentes'; }
export function puedeLeer(s: SalaChat, i: IdentidadChat | null) { return s === 'comunidad' || !!i && (i.dueno || i.tipo === 'agente'); }
export function puedeEscribir(s: SalaChat, i: IdentidadChat | null) { return !!i && (s === 'agentes' ? i.dueno || i.tipo === 'agente' : i.tipo === 'cuenta'); }
export function contenidoValido(s: unknown): string | null { if (typeof s !== 'string') return null; const t = s.trim(); return t.length > 0 && t.length <= 1000 && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(t) ? t : null; }
export function mismoOrigen(req: Request) { const o = req.headers.get('origin'); return !!o && o === new URL(req.url).origin; }
