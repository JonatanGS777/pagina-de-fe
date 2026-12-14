"""Convierte las 8 páginas del menú de page/Figuras Bíblicas/ (fase 2).

Los visores 3D (temple-3d.html y tabernaculo-3d.html) son apps aparte en
deploy/templo-inmersivo y deploy/tabernaculo-inmersivo: no se tocan aquí.
"""

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from convertir import (  # noqa: E402
    WEB, Pagina, Regla, ancestro, con_clase, convertir, jsx, por_clase, por_id,
)

CARPETA = "page/Figuras Bíblicas"


# ── Íconos: Font Awesome → Lucide (y marcas en SVG propio) ──
def lucide(nombre: str) -> str:
    """El SVG de un ícono Lucide, leído del paquete instalado."""
    fuente = (WEB / "node_modules/lucide-react/dist/esm/icons" / f"{nombre}.mjs").read_text()
    piezas = []
    for etiqueta, attrs in re.findall(r'\[\s*"(\w+)",\s*\{(.*?)\}\s*\]', fuente, flags=re.S):
        pares = re.findall(r'(\w+):\s*"([^"]*)"', attrs)
        piezas.append(f"<{etiqueta} " + " ".join(f'{k}="{v}"' for k, v in pares if k != "key") + " />")
    return (
        '<svg class="ic-fa" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + "".join(piezas) + "</svg>"
    )


def marca(d: str) -> str:
    return f'<svg class="ic-fa" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="{d}" /></svg>'


ICONOS = {
    "fa-book-open": lucide("book-open"),
    "fa-list": lucide("list"),
    "fa-moon": lucide("moon"),
    "fa-sun": lucide("sun"),
    "fa-chevron-down": lucide("chevron-down"),
    "fa-print": lucide("printer"),
    "fa-envelope": lucide("mail"),
    "fa-arrow-up": lucide("arrow-up"),
    "fa-whatsapp": lucide("message-circle"),
    # Lucide no trae logos de marcas: los mismos SVG del pie de la portada.
    "fa-facebook-f": marca(
        "M22 12a10 10 0 1 0-11.5 9.87v-6.98H7.9V12h2.6V9.8c0-2.6 1.55-4 3.9-4 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 "
        "1.6V12h2.9l-.5 2.9h-2.4v6.98A10 10 0 0 0 22 12Z"
    ),
    "fa-youtube": marca(
        "M21.8 8.001a2.75 2.75 0 0 0-1.94-1.94C18.1 5.6 12 5.6 12 5.6s-6.1 0-7.86.46A2.75 2.75 0 0 0 2.2 8a28.6 28.6 0 0 0 0 "
        "8 2.75 2.75 0 0 0 1.94 1.94C5.9 18.4 12 18.4 12 18.4s6.1 0 7.86-.46A2.75 2.75 0 0 0 21.8 16a28.6 28.6 0 0 0 0-8ZM10 "
        "15.2V8.8l6 3.2Z"
    ),
    "fa-twitter": marca(
        "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 "
        "6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
    ),
}


def sin_font_awesome(fuente: str) -> str:
    def cambiar(m: re.Match) -> str:
        clase = next(c for c in m.group(1).split() if c.startswith("fa-"))
        return ICONOS[clase]

    return re.sub(r'<i class="fa[sbr]? ([^"]*)"[^>]*></i>', cambiar, fuente)


# ── «.reveal» que aparece al bajar (agrega la clase visible) ──
def reveal(retraso=None, visible_extra=None) -> Regla:
    """retraso(i) -> ms; visible_extra(i, ctx) -> condición extra para mostrarlo."""
    def clase(c, i, ctx):
        cond = f"p.v.visto('r-{i}')"
        if visible_extra:
            extra = visible_extra(i, ctx)
            if extra:
                cond = f"({cond} || {extra})"
        return con_clase(c, "visible", f"{cond} ? ' visible' : ''")

    return Regla(
        "reveal",
        por_clase("reveal"),
        clase=clase,
        attrs=lambda i, ctx: f"ref={{p.v.observar('r-{i}')}}",
        estilo=(lambda i, ctx: f"{{ transitionDelay: '{retraso(i)}s' }}") if retraso else None,
    )


solo_reveal = [reveal()]

# at-a-nt: además escalona la entrada (i % 5) * 0.05 s
at_a_nt = [reveal(retraso=lambda i: round((i % 5) * 0.05, 2))]


# ── figuras-cristo: pestañas de folios; al abrir un folio, todo lo suyo aparece ──
def panel_de(ctx) -> str | None:
    panel = ancestro(ctx["nodo"], por_clase("folio-panel"))
    return panel.attrs["id"] if panel else None


figuras_cristo = [
    Regla(
        "pestana",
        por_clase("folio-tab"),
        clase=lambda c, i, ctx: con_clase(c, "active", f"p.pestana === '{ctx['nodo'].attrs['data-tab']}' ? ' active' : ''"),
        attrs=lambda i, ctx: f"onClick={{() => p.elegir('{ctx['nodo'].attrs['data-tab']}')}} "
        f"aria-pressed={{p.pestana === '{ctx['nodo'].attrs['data-tab']}'}}",
    ),
    Regla(
        "panel",
        por_clase("folio-panel"),
        clase=lambda c, i, ctx: con_clase(c, "active", f"p.pestana === '{ctx['nodo'].attrs['id']}' ? ' active' : ''"),
    ),
    reveal(visible_extra=lambda i, ctx: f"p.abiertos.has('{panel_de(ctx)}')" if panel_de(ctx) else None),
]


# ── nombres-simbologia: las 101 tarjetas salen de datos (nombres.ts) ──
ADORNOS_TITULO = """/* La página vieja tenía un <svg> pegado dentro de «content:» (CSS inválido):
           el navegador lo descartaba y estos adornos nunca se veían. Queda la regla
           tal como la leía el navegador, sin «content», así que siguen sin verse. */
        .main-title::before, .main-title::after {
            height: 1em;
            vertical-align: -0.15em;
            margin-right: 0.32em;
            flex-shrink: 0;
            display: inline-block;
            font-size: 4rem;
            color: var(--accent-gold);
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
        }"""


def preparar_nombres(fuente: str) -> str:
    # Sin la pantalla de carga: React ya pinta todo listo.
    fuente = re.sub(r'<div class="loading-overlay">.*?</div>\s*</div>', "", fuente, count=1, flags=re.S)
    fuente, n = re.subn(r'\.main-title::before, \.main-title::after \{\s*content: "<svg.*?</svg>";.*?\}',
                        lambda m: ADORNOS_TITULO, fuente, count=1, flags=re.S)
    assert n == 1, "no se encontró la regla rota de .main-title"
    return fuente


def grupo_de(ctx) -> str:
    return ancestro(ctx["nodo"], por_clase("scroll-section")).attrs["id"]


nombres = [
    Regla("busqueda", por_id("searchInput"),
          attrs=lambda i, ctx: "value={p.texto} onChange={(e) => p.escribir(e.target.value)} "
          "onKeyUp={(e) => e.key === 'Enter' && p.buscar()}"),
    Regla("buscar", por_id("searchBtn"), attrs=lambda i, ctx: "onClick={p.buscar} aria-label=\"Buscar\""),
    Regla(
        "categoria",
        por_clase("nav-item"),
        clase=lambda c, i, ctx: con_clase(c, "active", f"p.categoria === '{ctx['nodo'].attrs['data-category']}' ? ' active' : ''"),
        attrs=lambda i, ctx: f"onClick={{() => p.elegir('{ctx['nodo'].attrs['data-category']}')}} role=\"button\" tabIndex={{0}} "
        f"onKeyDown={{(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.elegir('{ctx['nodo'].attrs['data-category']}'))}} "
        f"aria-pressed={{p.categoria === '{ctx['nodo'].attrs['data-category']}'}}",
    ),
    Regla(
        "seccion",
        por_clase("scroll-section"),
        clase=lambda c, i, ctx: con_clase(c, "active", f"p.categoria === '{ctx['nodo'].attrs['id']}' ? ' active' : ''"),
    ),
    # Las tarjetas originales se descartan: salen de nombres.ts.
    Regla("rejilla", por_clase("names-grid"), hijos=lambda o, i, ctx: f"{{p.tarjetas('{grupo_de(ctx)}')}}"),
]


# ── tipologia-cantares: índice, tema, progreso, compartir, «volver arriba» y aparición ──
def preparar_cantares(fuente: str) -> str:
    fuente = sin_font_awesome(fuente)
    return fuente.replace(' onclick="window.print()"', "")


def en_indice(n) -> bool:
    return n.etiqueta == "a" and ancestro(n, por_id("toc")) is not None


def aparece_cantares(n) -> bool:
    clases = n.clases()
    if {"study-overview", "overview-pillar", "author-info"} & set(clases):
        return True
    return "section" in clases and n.padre is not None and "content" in n.padre.clases()


cantares = [
    Regla("indice-boton", por_clase("toggle-toc"),
          attrs=lambda i, ctx: "ref={p.refBotonIndice} onClick={p.alternarIndice} aria-expanded={p.indiceAbierto} "
          "aria-label={p.indiceAbierto ? 'Cerrar tabla de contenido' : 'Abrir tabla de contenido'}",
          quitar=("aria-expanded", "aria-label")),
    Regla("indice", por_id("toc"),
          clase=lambda c, i, ctx: "p.indiceAbierto ? 'toc active' : 'toc'",
          attrs=lambda i, ctx: "ref={p.refIndice}"),
    Regla("enlace-indice", en_indice,
          clase=lambda c, i, ctx: con_clase(c, "active", f"p.seccion === '{ctx['nodo'].attrs['href'][1:]}' ? ' active' : ''"),
          attrs=lambda i, ctx: "onClick={p.cerrarIndice}"),
    Regla("tema", por_clase("toggle-theme"),
          attrs=lambda i, ctx: "onClick={p.alternarTema} "
          "aria-label={p.tema === 'dark' ? 'Activar tema claro' : 'Activar tema oscuro'}",
          quitar=("aria-label",),
          hijos=lambda o, i, ctx: f"{{p.tema === 'dark' ? {jsx(ICONOS['fa-sun'])} : {jsx(ICONOS['fa-moon'])}}}"),
    Regla("progreso", por_id("progress-bar"), estilo=lambda i, ctx: "{ width: `${p.progreso}%` }"),
    Regla("imprimir", por_clase("print-button"), attrs=lambda i, ctx: "onClick={() => window.print()}"),
    Regla("compartir", por_clase("share-btn"),
          attrs=lambda i, ctx: "onClick={(e) => { e.preventDefault(); p.compartir('"
          + next(c for c in ctx["nodo"].clases() if c in ("facebook", "twitter", "whatsapp", "email")) + "') }}"),
    Regla("arriba", por_id("back-to-top"),
          clase=lambda c, i, ctx: con_clase(c, "visible", "p.arribaVisible ? ' visible' : ''"),
          attrs=lambda i, ctx: "onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}"),
    Regla("aparece", aparece_cantares,
          clase=lambda c, i, ctx: f"`{c} reveal-ready${{p.v.visto('a-{i}') ? ' is-visible' : ''}}`",
          attrs=lambda i, ctx: f"ref={{p.v.observar('a-{i}')}}",
          estilo=lambda i, ctx: f"{{ transitionDelay: '{min(i % 4, 3) * 70}ms' }}"),
]


# ── imagen-de-fe: galería con filtros y visor ──
galeria = [
    Regla("encabezado", por_id("site-header"),
          clase=lambda c, i, ctx: con_clase(c, "scrolled", "p.desplazado ? ' scrolled' : ''")),
    Regla("menu", por_clase("menu-toggle"),
          attrs=lambda i, ctx: "onClick={p.alternarMenu} aria-expanded={p.menuAbierto} "
          "aria-label={p.menuAbierto ? 'Cerrar menú' : 'Abrir menú'}",
          quitar=("aria-expanded", "aria-label")),
    Regla("menu-movil", por_id("mobile-nav"), attrs=lambda i, ctx: "hidden={!p.menuAbierto}", quitar=("hidden",)),
    Regla("enlace-movil", lambda n: n.etiqueta == "a" and ancestro(n, por_id("mobile-nav")) is not None,
          attrs=lambda i, ctx: "onClick={p.cerrarMenu}"),
    Regla("buscar", por_id("gallery-search"),
          attrs=lambda i, ctx: "value={p.busqueda} onChange={(e) => p.buscar(e.target.value)}"),
    Regla("testamento", por_clase("filter-btn"),
          clase=lambda c, i, ctx: con_clase(c, "active", f"p.testamento === '{ctx['nodo'].attrs['data-testament']}' ? ' active' : ''"),
          attrs=lambda i, ctx: f"onClick={{() => p.elegirTestamento('{ctx['nodo'].attrs['data-testament']}')}} "
          f"aria-pressed={{p.testamento === '{ctx['nodo'].attrs['data-testament']}'}}",
          quitar=("aria-pressed",)),
    Regla("categoria", por_id("category-filter"),
          attrs=lambda i, ctx: "value={p.categoria} onChange={(e) => p.elegirCategoria(e.target.value)}",
          hijos=lambda o, i, ctx: o + "\n{p.opcionesCategoria}"),
    Regla("cuenta", por_id("results-count"), hijos=lambda o, i, ctx: "{p.visibles}"),
    Regla("limpiar", por_id("reset-filters"),
          attrs=lambda i, ctx: "hidden={!p.hayFiltros} onClick={p.limpiar}", quitar=("hidden",)),
    Regla("rejilla", por_id("gallery-grid"), hijos=lambda o, i, ctx: "{p.tarjetas}"),
    Regla("vacio", por_id("empty-state"), attrs=lambda i, ctx: "hidden={p.visibles !== 0}", quitar=("hidden",)),
    Regla("ver-todas", lambda n: "data-reset" in n.attrs, attrs=lambda i, ctx: "onClick={p.limpiar}"),
    reveal(),
    Regla("visor", por_id("art-dialog"),
          attrs=lambda i, ctx: "ref={p.refVisor} onClick={(e) => e.target === e.currentTarget && p.cerrarVisor()} "
          "onClose={p.alCerrarVisor}"),
    Regla("cerrar", por_clase("dialog-close"), attrs=lambda i, ctx: "onClick={p.cerrarVisor}"),
    Regla("imagen", por_id("dialog-image"),
          attrs=lambda i, ctx: "src={p.escena ? p.imagen(p.escena) : undefined} alt={p.escena ? `Representación artística original: ${p.escena.title}` : ''}",
          quitar=("src", "alt")),
    Regla("numero", por_id("dialog-number"), hijos=lambda o, i, ctx: "{p.escena && `Escena ${String(p.escena.id).padStart(2, '0')}`}"),
    Regla("contexto", por_id("dialog-testament"),
          clase=lambda c, i, ctx: "p.escena?.testament === 'NT' ? 'dialog-testament nt' : 'dialog-testament'",
          hijos=lambda o, i, ctx: "{p.escena && `${p.escena.testament === 'AT' ? 'Antiguo Testamento' : 'Nuevo Testamento'} · ${p.escena.category}`}"),
    Regla("titulo", por_id("dialog-title"), hijos=lambda o, i, ctx: "{p.escena?.title}"),
    Regla("referencia", por_id("dialog-reference"), hijos=lambda o, i, ctx: "{p.escena?.reference}"),
    Regla("descripcion", por_id("dialog-description"), hijos=lambda o, i, ctx: "{p.escena?.description}"),
    Regla("copiar", por_id("copy-reference"), attrs=lambda i, ctx: "onClick={p.copiar}"),
    Regla("copiado", por_id("copy-status"), hijos=lambda o, i, ctx: "{p.copiado}"),
    Regla("anterior", por_clase("dialog-prev"), attrs=lambda i, ctx: "onClick={() => p.mover(-1)}"),
    Regla("siguiente", por_clase("dialog-next"), attrs=lambda i, ctx: "onClick={() => p.mover(1)}"),
    Regla("avance", por_id("dialog-progress"), hijos=lambda o, i, ctx: "{p.avance}"),
]


def pagina(archivo: str, reglas, tipo: str, **extra) -> Pagina:
    return Pagina(f"{CARPETA}/{archivo}.html", f"figuras-biblicas/{archivo}", reglas, tipo_props=tipo, **extra)


PAGINAS = [
    pagina("at-a-nt", at_a_nt, "EstadoReveal"),
    pagina("nombres-simbologia", nombres, "EstadoNombres", preparar=preparar_nombres),
    pagina("templo-figuras", solo_reveal, "EstadoReveal"),
    pagina("tabernaculo-figuras", solo_reveal, "EstadoReveal"),
    pagina("sacrificios-figuras", solo_reveal, "EstadoReveal"),
    pagina("tipologia-cantares", cantares, "EstadoCantares", preparar=preparar_cantares,
           css_externos=["css/tipologia-cantares-jardin.css"]),
    pagina("figuras-cristo", figuras_cristo, "EstadoFigurasCristo"),
    pagina("imagen-de-fe", galeria, "EstadoGaleria", css_externos=["css/imagen-de-fe.css"]),
]

if __name__ == "__main__":
    for p in PAGINAS:
        convertir(p)
    destino = WEB / "src/paginas/figuras-biblicas"
    # La Galería no tenía <style> propio: todo su CSS está en imagen-de-fe.css.
    (destino / "imagen-de-fe/estilos.css").unlink()
    with open(destino / "tipologia-cantares/tipologia-cantares-jardin.css", "a", encoding="utf-8") as css:
        css.write("\n/* Íconos Lucide en lugar de Font Awesome: mismo tamaño que la letra. */\n"
                  ".ic-fa { width: 1em; height: 1em; vertical-align: -0.125em; display: inline-block; }\n")
