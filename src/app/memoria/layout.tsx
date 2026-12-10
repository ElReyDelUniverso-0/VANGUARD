// v458.6 · LA PIEL DE LA MEMORIA, SOLO EN LA MEMORIA
// memoria.css (13,8 KB) se importaba en el layout raíz: las 202 páginas de la
// casa descargaban la piel de /memoria aunque no la usaran. Aquí se queda
// donde se usa: /memoria y todas sus subrutas.
import "../memoria/memoria.css";

export default function MemoriaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
