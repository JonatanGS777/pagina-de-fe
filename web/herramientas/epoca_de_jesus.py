"""Convierte las 5 páginas de page/Época de Jesús/ (fase 2 de la migración)."""

import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from convertir import SITIO, Pagina, Regla, convertir, por_clase, por_id  # noqa: E402

CARPETA = "page/Época de Jesús"


def con_clase(clases: str, quitar: str, extra: str) -> str:
    """className fijo (sin `quitar`) más una parte que depende del estado."""
    base = " ".join(c for c in clases.split() if c != quitar)
    return f"`{base}${{{extra}}}`"


def aparecer(prefijo: str, desplazamiento: int, segundos: float, retraso: str = "0") -> dict:
    return dict(
        attrs=lambda i, ctx: f"ref={{p.v.observar('{prefijo}-{i}')}}",
        estilo=lambda i, ctx: f"p.v.aparecer('{prefijo}-{i}', {desplazamiento}, {segundos}, {retraso.replace('$i', str(i))})",
    )


def pestanas(nombre_boton: str, clase_boton: str, atributo_boton: str,
             nombre_panel: str, clase_panel: str, atributo_panel: str, estado: str) -> list[Regla]:
    """Botones de pestaña y sus paneles: el activo lo decide p.<estado>; p.elegir cambia."""
    def activo(ctx, atributo):
        return f"p.{estado} === '{ctx['nodo'].attrs[atributo]}'"

    return [
        Regla(
            nombre_boton,
            por_clase(clase_boton),
            clase=lambda c, i, ctx: con_clase(c, "active", f"{activo(ctx, atributo_boton)} ? ' active' : ''"),
            attrs=lambda i, ctx: f"onClick={{() => p.elegir('{ctx['nodo'].attrs[atributo_boton]}')}} "
            f"aria-pressed={{{activo(ctx, atributo_boton)}}}",
        ),
        Regla(
            nombre_panel,
            por_clase(clase_panel),
            clase=lambda c, i, ctx: con_clase(c, "active", f"{activo(ctx, atributo_panel)} ? ' active' : ''"),
        ),
    ]


def hijo_de(clase_padre: str, etiqueta: str):
    return lambda n: n.etiqueta == etiqueta and n.padre is not None and clase_padre in n.padre.clases()


# ── apologia-cristiana: preguntas en acordeón y bloques que aparecen ──
apologia = [
    Regla(
        "pregunta",
        por_clase("question-card"),
        clase=lambda c, i, ctx: con_clase(c, "active", f"p.abierta === {i} ? ' active' : ''"),
        **aparecer("pregunta", 20, 0.6),
    ),
    Regla(
        "cabecera",
        por_clase("question-header"),
        attrs=lambda i, ctx: f"onClick={{() => p.alternar({ctx['pregunta']})}} role=\"button\" tabIndex={{0}} "
        f"onKeyDown={{(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.alternar({ctx['pregunta']}))}} "
        f"aria-expanded={{p.abierta === {ctx['pregunta']}}}",
    ),
    Regla("cuerpo", por_clase("question-body"), estilo=lambda i, ctx: f"{{ maxHeight: p.alto({ctx['pregunta']}) }}"),
    Regla("interior", por_clase("question-body-inner"), attrs=lambda i, ctx: f"ref={{p.refInterior({ctx['pregunta']})}}"),
    Regla("bloque", por_clase("fade-in-up"), **aparecer("bloque", 20, 0.6)),
]

# ── contexto-historico: la cita revela una reflexión al hacer clic ──
REFLEXION_CONTEXTO = (
    "El contexto histórico no es meramente un telón de fondo, sino el escenario mismo donde Dios decidió "
    "manifestarse en carne. Cada detalle político, religioso y social del siglo I palestino fue providencialmente "
    "preparado para la revelación del Verbo encarnado."
)
contexto = [
    Regla(
        "cita",
        por_clase("ancient-quote"),
        attrs=lambda i, ctx: "onClick={p.revelar}",
        estilo=lambda i, ctx: "p.revelada ? { background: 'rgba(163,73,46,0.1)' } : {}",
    ),
    Regla("texto", por_clase("quote-text"),
          hijos=lambda o, i, ctx: f"{{p.revelada ? {json.dumps(REFLEXION_CONTEXTO, ensure_ascii=False)} : <>\n{o}\n</>}}"),
    Regla("autor", por_clase("quote-author"),
          hijos=lambda o, i, ctx: f"{{p.revelada ? 'Reflexión teológica' : <>\n{o}\n</>}}"),
]

# ── estudio-contemporaneo: línea del tiempo, «leer más» y pestañas de profecías ──
fuente_estudio = (SITIO / CARPETA / "estudio-contemporaneo.html").read_text(encoding="utf-8")
TOTAL_PROFECIAS = len(re.findall(r'class="prophecy-card\b', fuente_estudio))
CHEVRON = (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" '
    'strokeLinejoin="round" aria-hidden="true" className="chev"><path d="{}" /></svg>'
)
estudio = [
    Regla(
        "linea",
        por_clase("timeline-item"),
        clase=lambda c, i, ctx: f"`{c}${{p.v.visto('linea-{i}') ? ' visible' : ''}}${{p.expandido({i}) ? ' expanded' : ''}}`",
        attrs=lambda i, ctx: f"ref={{p.v.observar('linea-{i}')}}",
    ),
    Regla(
        "leer",
        por_clase("expand-btn"),
        attrs=lambda i, ctx: f"onClick={{() => p.alternarExpandido({ctx['linea']})}} aria-expanded={{p.expandido({ctx['linea']})}}",
        hijos=lambda o, i, ctx: (
            f"{{p.expandido({ctx['linea']}) ? <>Leer menos {CHEVRON.format('m18 15-6-6-6 6')}</> "
            f": <>Leer más {CHEVRON.format('m6 9 6 6 6-6')}</>}}"
        ),
    ),
    Regla("indicador", por_clase("scroll-indicator"), attrs=lambda i, ctx: "onClick={p.irALinea}"),
    *pestanas("pestana", "tab-btn", "data-category", "grupo", "prophecy-grid", "data-category", "categoria"),
    Regla("intro", hijo_de("prophecies-intro", "p"),
          hijos=lambda o, i, ctx: f"Exactamente {TOTAL_PROFECIAS} profecías específicas del Antiguo Testamento que encuentran su cumplimiento perfecto en Jesucristo."),
    Regla("profecia", por_clase("prophecy-card"), **aparecer("profecia", 24, 0.6, "($i % 4) * 60")),
]

# ── grupos-religiosos: pestañas de colecciones, códices que aparecen y cita ──
REFLEXION_GRUPOS = (
    "La diversidad de grupos religiosos en tiempos de Jesús no era una anomalía, sino una respuesta natural a las "
    "presiones históricas. Cada grupo desarrolló estrategias específicas de supervivencia cultural, desde la "
    "acomodación hasta la resistencia. Esta pluralidad providencial creó el contexto perfecto para un mensaje que "
    "trascendiera todas las divisiones sectarias."
)
grupos = [
    *pestanas("pestana", "tab-button", "data-tab", "coleccion", "manuscript-collection", "id", "pestana"),
    Regla("codice", por_clase("group-codex"), **aparecer("codice", 24, 0.6)),
    Regla(
        "cita",
        por_clase("scholarly-citation"),
        attrs=lambda i, ctx: "onClick={p.revelar}",
        estilo=lambda i, ctx: "p.revelada ? { background: 'var(--paper-deep)' } : {}",
    ),
    Regla("texto", por_clase("citation-text"),
          hijos=lambda o, i, ctx: f"{{p.revelada ? {json.dumps(REFLEXION_GRUPOS, ensure_ascii=False)} : <>\n{o}\n</>}}"),
    Regla("autor", por_clase("citation-author"),
          hijos=lambda o, i, ctx: f"{{p.revelada ? 'Reflexión hermenéutica contemporánea' : <>\n{o}\n</>}}"),
]

# ── recursos-academicos: pestañas, conversores y tarjetas que aparecen ──
CONVERSORES = {"codos": (0.475, 2), "estadios": (185, 0), "millas": (1480, 0)}
recursos = [
    *pestanas("pestana", "nav-tab", "data-tab", "seccion", "content-section", "id", "pestana"),
    *[
        Regla(
            f"entrada-{nombre}",
            por_id(f"{nombre}Input"),
            attrs=lambda i, ctx, n=nombre: f"value={{p.valores.{n}}} onChange={{(e) => p.cambiar('{n}', e.target.value)}}",
        )
        for nombre in CONVERSORES
    ],
    *[
        Regla(
            f"resultado-{nombre}",
            por_id(f"{nombre}Result"),
            hijos=lambda o, i, ctx, n=nombre: f"{{p.resultado('{n}') ?? <>\n{o}\n</>}}",
        )
        for nombre in CONVERSORES
    ],
    Regla("tarjeta", lambda n: bool({"measure-card", "cultural-card", "timeline-card"} & set(n.clases())),
          **aparecer("tarjeta", 20, 0.5)),
]


PAGINAS = [
    Pagina(f"{CARPETA}/apologia-cristiana.html", "epoca-de-jesus/apologia-cristiana", apologia, tipo_props="EstadoApologia"),
    Pagina(f"{CARPETA}/contexto-historico.html", "epoca-de-jesus/contexto-historico", contexto, tipo_props="EstadoContexto"),
    Pagina(f"{CARPETA}/estudio-contemporaneo.html", "epoca-de-jesus/estudio-contemporaneo", estudio, tipo_props="EstadoEstudio"),
    Pagina(f"{CARPETA}/grupos-religiosos.html", "epoca-de-jesus/grupos-religiosos", grupos, tipo_props="EstadoGrupos"),
    Pagina(f"{CARPETA}/recursos-academicos.html", "epoca-de-jesus/recursos-academicos", recursos, tipo_props="EstadoRecursos"),
]

if __name__ == "__main__":
    for pagina in PAGINAS:
        convertir(pagina)
