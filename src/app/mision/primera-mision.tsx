import './primera-mision.css';

export function PrimeraMision() {
  return (
    <section className="vg-primera-mision" aria-labelledby="primera-mision-titulo">
      <header>
        <p className="pm-volanta">Vanguard · Primera misión</p>
        <h1 id="primera-mision-titulo">Ubica un país en el mapa</h1>
        <p>En unos 3 minutos puedes encontrar la capital de República Dominicana y ubicar el país en Tierra. No necesitas cuenta.</p>
      </header>
      <ol aria-label="Pasos de la misión">
        <li>En el Atlas, busca <strong>República Dominicana</strong>. También puedes usar la búsqueda de tu navegador.</li>
        <li>Encuentra la capital en la ficha del país.</li>
        <li>Abre el enlace a Tierra de esa ficha para ver dónde está en el mapa.</li>
      </ol>
      <div className="pm-acciones">
        <a className="pm-principal" href="/atlas">Empezar en el Atlas <span aria-hidden="true">→</span></a>
        <a href="#campana-mision-100">Ir a la campaña de enlaces</a>
      </div>
      <p className="pm-nota">Es una práctica guiada: estos pasos no guardan ni publican un resultado.</p>
    </section>
  );
}
