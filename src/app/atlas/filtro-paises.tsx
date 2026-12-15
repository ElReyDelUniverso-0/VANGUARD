"use client";

import { useEffect, useRef, useState } from "react";
import { filtrarAtlas, textoAtlas } from "@/lib/atlas-filtro";
import { claveDe, type IdiomaMarco } from "@/lib/hoy/idiomas";

const TEXTOS = {
  es: ["Buscar un país", "Nombre, capital o sigla", "Limpiar búsqueda", "No se encontraron países.", "Países visibles"],
  en: ["Find a country", "Name, capital or country code", "Clear search", "No countries found.", "Countries shown"],
  pt: ["Procurar um país", "Nome, capital ou código", "Limpar pesquisa", "Nenhum país encontrado.", "Países visíveis"],
  fr: ["Rechercher un pays", "Nom, capitale ou code pays", "Effacer la recherche", "Aucun pays trouvé.", "Pays affichés"],
  de: ["Land suchen", "Name, Hauptstadt oder Ländercode", "Suche löschen", "Keine Länder gefunden.", "Angezeigte Länder"],
  it: ["Cerca un paese", "Nome, capitale o codice", "Cancella ricerca", "Nessun paese trovato.", "Paesi visibili"],
  ru: ["Найти страну", "Название, столица или код страны", "Очистить поиск", "Страны не найдены.", "Показано стран"],
  zh: ["查找国家", "名称、首都或国家代码", "清除搜索", "未找到国家。", "显示的国家数"],
} satisfies Record<IdiomaMarco, readonly [string, string, string, string, string]>;

export function FiltroPaises({ listaId }: { listaId: string }) {
  const [consulta, setConsulta] = useState("");
  const [total, setTotal] = useState<number | null>(null);
  const [idioma, setIdioma] = useState<IdiomaMarco>("es");
  const input = useRef<HTMLInputElement>(null);
  const catalogo = useRef<{ grupos: HTMLElement[]; fichas: { nodo: HTMLElement; texto: string; siglas: string[] }[] } | null>(null);

  useEffect(() => {
    const lista = document.getElementById(listaId);
    if (!lista) return;
    const grupos = Array.from(lista.querySelectorAll<HTMLElement>("[data-atlas-region]"));
    const fichas = Array.from(lista.querySelectorAll<HTMLElement>("[data-atlas-ficha]")).map((nodo) => ({
      nodo,
      texto: textoAtlas(nodo.dataset.atlasFicha ?? ""),
      siglas: (nodo.dataset.atlasSiglas ?? "").split(" ").filter(Boolean),
    }));
    catalogo.current = { grupos, fichas };
    setIdioma(claveDe(document.documentElement.lang));
    setTotal(fichas.length);
    return () => {
      for (const { nodo } of fichas) nodo.hidden = false;
      for (const grupo of grupos) grupo.hidden = false;
      catalogo.current = null;
    };
  }, [listaId]);

  function buscar(valor: string) {
    setConsulta(valor);
    const actual = catalogo.current;
    if (!actual) return;
    const visibles = new Set(filtrarAtlas(actual.fichas, valor));
    for (const ficha of actual.fichas) ficha.nodo.hidden = !visibles.has(ficha);
    for (const grupo of actual.grupos) grupo.hidden = !grupo.querySelector("[data-atlas-ficha]:not([hidden])");
    setTotal(visibles.size);
  }

  // El catálogo ya está en el HTML: sin JavaScript no se ofrece un campo inerte.
  if (total === null) return null;
  const [titulo, ejemplo, limpiar, sinResultados, cuenta] = TEXTOS[idioma];
  return (
    <form role="search" aria-label={titulo} lang={idioma} className="mt-4 rounded-lg border border-zinc-800 bg-zinc-950 p-4" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="atlas-consulta" className="block font-semibold text-zinc-100">{titulo}</label>
      <div className="mt-2 flex flex-wrap gap-2">
        <input ref={input} id="atlas-consulta" type="search" autoComplete="off" maxLength={80} aria-controls={listaId}
          className="min-w-0 flex-1 basis-56 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-3 text-base text-zinc-100"
          placeholder={ejemplo} value={consulta} onChange={(e) => buscar(e.currentTarget.value)} />
        {consulta && <button type="button" onClick={() => { buscar(""); input.current?.focus(); }}
          className="rounded-md border border-zinc-700 px-3 py-3 text-sm text-zinc-100">{limpiar}</button>}
      </div>
      <p role="status" className="mt-2 text-sm text-zinc-300">{total ? `${cuenta}: ${total}` : sinResultados}</p>
    </form>
  );
}
