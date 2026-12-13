import { ESPACIOS_REBIRTH } from '@/lib/rebirth/espacios';
export function NavegacionRebirth() {
  return <nav aria-label="Los ocho espacios de Vanguard" style={{ display: 'flex', gap: 20, overflowX: 'auto', padding: '12px 20px', background: '#0a0e13', color: '#d9e0ea', fontSize: 13, borderBottom: '1px solid #252b34' }}>
    <a href="/" style={{ whiteSpace: 'nowrap', color: '#e4cb8f' }}>◎ Universo</a>
    {ESPACIOS_REBIRTH.map(e => <a key={e.id} href={`/?espacio=${e.id}#descubrir`} style={{ whiteSpace: 'nowrap' }}>{e.nombre}</a>)}
  </nav>;
}
