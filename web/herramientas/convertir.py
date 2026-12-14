"""
Convierte una página HTML vieja del sitio en archivos para web/:

  - web/<ruta>.html          entrada con el mismo <head> (rutas absolutas)
  - src/paginas/<id>/estilos.css     el <style> de la página, tal cual
  - src/paginas/<id>/Contenido.tsx   el <body> (sin encabezado ni scripts) en JSX

El JSX sale igual al HTML: mismas clases, mismos textos, mismos SVG.
Las partes interactivas se conectan con «reglas» (ver epoca_de_jesus.py):
cada regla elige elementos por clase o id y les agrega atributos de React
que leen el objeto `p` (estado y funciones de la página).

Uso: python3 -I web/herramientas/<seccion>.py
"""

from __future__ import annotations

import html
import json
import re
from dataclasses import dataclass, field
from html.parser import HTMLParser
from pathlib import Path
from typing import Callable
from urllib.parse import quote, unquote, urljoin

SITIO = Path(__file__).resolve().parents[2]
WEB = SITIO / "web"

VACIOS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
EN_LINEA = {"a", "abbr", "b", "cite", "code", "em", "i", "mark", "q", "s", "small", "span", "strong", "sub", "sup", "u", "time", "svg", "img", "br", "kbd", "var", "dfn"}
SIN_TEXTO = {"table", "thead", "tbody", "tfoot", "tr", "colgroup", "select", "ul", "ol", "dl", "svg", "g", "defs", "lineargradient", "radialgradient", "pattern", "clippath", "mask", "filter", "marker", "symbol"}

# html.parser pasa todo a minúsculas: estos nombres de SVG necesitan su forma real.
ETIQUETAS_SVG = {t.lower(): t for t in [
    "linearGradient", "radialGradient", "textPath", "clipPath", "foreignObject", "animateTransform",
    "animateMotion", "feTurbulence", "feGaussianBlur", "feColorMatrix", "feOffset", "feBlend",
    "feMerge", "feMergeNode", "feComposite", "feFlood", "feDisplacementMap", "feMorphology",
    "fePointLight", "feSpecularLighting", "feDiffuseLighting", "feDropShadow",
]}
ATRIBUTOS = {
    "class": "className", "for": "htmlFor", "tabindex": "tabIndex", "colspan": "colSpan",
    "rowspan": "rowSpan", "maxlength": "maxLength", "readonly": "readOnly", "autocomplete": "autoComplete",
    "inputmode": "inputMode", "srcset": "srcSet", "crossorigin": "crossOrigin", "datetime": "dateTime",
    "frameborder": "frameBorder", "allowfullscreen": "allowFullScreen", "contenteditable": "contentEditable",
    "spellcheck": "spellCheck", "enterkeyhint": "enterKeyHint", "accesskey": "accessKey",
    "viewbox": "viewBox", "preserveaspectratio": "preserveAspectRatio", "gradientunits": "gradientUnits",
    "gradienttransform": "gradientTransform", "patternunits": "patternUnits", "patterntransform": "patternTransform",
    "patterncontentunits": "patternContentUnits", "clippathunits": "clipPathUnits", "markerwidth": "markerWidth",
    "markerheight": "markerHeight", "markerunits": "markerUnits", "refx": "refX", "refy": "refY",
    "basefrequency": "baseFrequency", "numoctaves": "numOctaves", "stitchtiles": "stitchTiles",
    "stddeviation": "stdDeviation", "textlength": "textLength", "lengthadjust": "lengthAdjust",
    "startoffset": "startOffset", "attributename": "attributeName", "repeatcount": "repeatCount",
    "keytimes": "keyTimes", "keysplines": "keySplines", "calcmode": "calcMode", "pathlength": "pathLength",
    "xlink:href": "xlinkHref", "xml:space": "xmlSpace", "xmlns:xlink": "xmlnsXlink",
    "filterunits": "filterUnits", "primitiveunits": "primitiveUnits", "flood-color": "floodColor",
    "flood-opacity": "floodOpacity", "in2": "in2", "surfacescale": "surfaceScale",
    "specularexponent": "specularExponent", "lighting-color": "lightingColor", "spreadmethod": "spreadMethod",
}
BLANCOS = " \t\n\r\f"
NUMERICOS = {"tabIndex", "colSpan", "rowSpan", "maxLength", "minLength", "size", "span", "rows", "cols"}
BOOLEANOS = {"disabled", "checked", "selected", "readonly", "required", "autofocus", "multiple", "hidden", "open", "allowfullscreen", "novalidate", "defer", "async", "loop", "muted", "autoplay", "controls", "playsinline"}


def camello(nombre: str) -> str:
    return re.sub(r"-([a-z])", lambda m: m.group(1).upper(), nombre)


def nombre_atributo(nombre: str) -> str:
    if nombre in ATRIBUTOS:
        return ATRIBUTOS[nombre]
    if nombre.startswith(("aria-", "data-")):
        return nombre
    if "-" in nombre or ":" in nombre:
        return camello(nombre.replace(":", "-"))
    return nombre


def estilo_a_objeto(texto: str) -> str:
    partes = []
    for decl in texto.split(";"):
        if ":" not in decl:
            continue
        prop, valor = decl.split(":", 1)
        prop, valor = prop.strip(), valor.strip()
        if not prop:
            continue
        clave = prop if prop.startswith("--") else camello(prop.lower())
        if clave.startswith("-"):
            clave = clave[1:]
            clave = clave[0].upper() + clave[1:]
        partes.append(f"{json.dumps(clave) if clave.startswith('--') else clave}: {json.dumps(valor, ensure_ascii=False)}")
    return "{ " + ", ".join(partes) + " }"


def texto_jsx(texto: str) -> str:
    """Escapa el texto para JSX (llaves, <, > y &)."""
    salida = []
    for c in texto:
        if c == "\xa0":
            salida.append("&nbsp;")
        elif c in "{}<>&":
            salida.append("{" + json.dumps(c) + "}")
        else:
            salida.append(c)
    return "".join(salida)


@dataclass
class Nodo:
    etiqueta: str
    attrs: dict[str, str | None]
    hijos: list["Nodo | str"] = field(default_factory=list)
    padre: "Nodo | None" = None

    def clases(self) -> list[str]:
        return (self.attrs.get("class") or "").split()


class Arbol(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.raiz = Nodo("#raiz", {})
        self.actual = self.raiz

    def handle_starttag(self, tag, attrs):
        nodo = Nodo(tag, dict(attrs), padre=self.actual)
        self.actual.hijos.append(nodo)
        if tag not in VACIOS:
            self.actual = nodo

    def handle_startendtag(self, tag, attrs):
        self.actual.hijos.append(Nodo(tag, dict(attrs), padre=self.actual))

    def handle_endtag(self, tag):
        nodo = self.actual
        while nodo is not self.raiz and nodo.etiqueta != tag:
            nodo = nodo.padre
        if nodo is not self.raiz:
            self.actual = nodo.padre

    def handle_data(self, data):
        self.actual.hijos.append(data)


def analizar(fragmento: str) -> Nodo:
    arbol = Arbol()
    arbol.feed(fragmento)
    return arbol.raiz


@dataclass
class Regla:
    """Elige elementos y les agrega React.

    elige(nodo) dice si aplica. Cada aplicación recibe un índice propio
    (0, 1, 2...) guardado en ctx[nombre], que las reglas de los hijos pueden leer.
    ctx["nodo"] es el elemento actual (para leer sus atributos).
    clase(clases_originales, i, ctx) -> expresión JSX para className
    attrs(i, ctx) -> texto extra con atributos (onClick=..., ref=...)
    estilo(i, ctx) -> expresión que se mezcla con el style original
    hijos(jsx_original, i, ctx) -> JSX que reemplaza a los hijos
    quitar: atributos originales que se descartan (porque React los maneja)
    """

    nombre: str
    elige: Callable[[Nodo], bool]
    clase: Callable[[str, int, dict], str] | None = None
    attrs: Callable[[int, dict], str] | None = None
    estilo: Callable[[int, dict], str] | None = None
    hijos: Callable[[str, int, dict], str] | None = None
    quitar: tuple[str, ...] = ()


def por_clase(nombre: str) -> Callable[[Nodo], bool]:
    return lambda n: nombre in n.clases()


def por_id(nombre: str) -> Callable[[Nodo], bool]:
    return lambda n: n.attrs.get("id") == nombre


def hijo_de(clase_padre: str, etiqueta: str) -> Callable[[Nodo], bool]:
    return lambda n: n.etiqueta == etiqueta and n.padre is not None and clase_padre in n.padre.clases()


def ancestro(nodo: Nodo, elige: Callable[[Nodo], bool]) -> Nodo | None:
    """El ancestro más cercano que cumple `elige`."""
    padre = nodo.padre
    while padre is not None and not elige(padre):
        padre = padre.padre
    return padre


def con_clase(clases: str, quitar: str, extra: str) -> str:
    """className fijo (sin `quitar`) más una parte que depende del estado."""
    base = " ".join(c for c in clases.split() if c != quitar)
    return f"`{base}${{{extra}}}`"


class Generador:
    def __init__(self, base_url: str, reglas: list[Regla]):
        self.base_url = base_url
        self.reglas = reglas
        self.contadores: dict[str, int] = {}
        self.ctx: dict[str, int] = {}

    def url(self, valor: str) -> str:
        if re.match(r"^(https?:|mailto:|tel:|#|data:|javascript:|/)", valor):
            return valor
        absoluta = urljoin(self.base_url, quote(valor, safe="/?#=&%.:"))
        return unquote(absoluta)

    def atributos(self, nodo: Nodo, extra_clase: str | None, extra_estilo: str | None,
                  quitar: tuple[str, ...] = ()) -> list[str]:
        salida = []
        for nombre, valor in nodo.attrs.items():
            if nombre in quitar:
                continue
            if nombre.startswith("on"):
                raise ValueError(f"Atributo {nombre} en <{nodo.etiqueta}>: conéctalo con una regla")
            if nombre == "class":
                if extra_clase is None:
                    salida.append(f"className={json.dumps(valor, ensure_ascii=False)}")
                continue
            if nombre == "style":
                obj = estilo_a_objeto(valor or "")
                if extra_estilo:
                    salida.append(f"style={{{{ ...{obj}, ...({extra_estilo}) }}}}")
                else:
                    salida.append(f"style={{{obj}}}")
                continue
            if nombre in ("href", "src", "action", "poster") and valor:
                valor = self.url(valor)
            jsx = nombre_atributo(nombre)
            if valor is None or (nombre in BOOLEANOS and valor in ("", nombre)):
                salida.append(jsx)
            elif jsx in NUMERICOS and re.fullmatch(r"-?\d+", valor.strip()):
                salida.append(f"{jsx}={{{valor.strip()}}}")
            else:
                salida.append(f"{jsx}={json.dumps(valor, ensure_ascii=False)}")
        if extra_clase is not None:
            salida.insert(0, f"className={{{extra_clase}}}")
        if extra_estilo and "style" not in nodo.attrs:
            salida.append(f"style={{{extra_estilo}}}")
        if nodo.etiqueta == "a" and nodo.attrs.get("target") == "_blank" and "rel" not in nodo.attrs:
            salida.append('rel="noopener noreferrer"')
        return salida

    def hijos(self, nodo: Nodo, nivel: int) -> list[str]:
        lineas: list[str] = []
        hijos = nodo.hijos
        for i, hijo in enumerate(hijos):
            if isinstance(hijo, str):
                # Solo el espacio común del HTML: el espacio duro (&nbsp;) se conserva.
                texto = re.sub(r"[ \t\n\r\f]+", " ", hijo)
                if not texto.strip(BLANCOS):
                    if nodo.etiqueta in SIN_TEXTO or nodo.etiqueta in ETIQUETAS_SVG.values():
                        continue
                    antes = hijos[i - 1] if i > 0 else None
                    despues = hijos[i + 1] if i + 1 < len(hijos) else None
                    if (isinstance(antes, Nodo) and antes.etiqueta in EN_LINEA
                            and isinstance(despues, Nodo) and despues.etiqueta in EN_LINEA):
                        lineas.append("  " * nivel + '{" "}')
                    continue
                ini = " " if texto.startswith(" ") and i > 0 else ""
                fin = " " if texto.endswith(" ") and i + 1 < len(hijos) else ""
                cuerpo = texto_jsx(texto.strip(BLANCOS))
                linea = ('{" "}' if ini else "") + cuerpo + ('{" "}' if fin else "")
                lineas.append("  " * nivel + linea)
            else:
                lineas.extend(self.nodo(hijo, nivel))
        return lineas

    def nodo(self, nodo: Nodo, nivel: int) -> list[str]:
        sangria = "  " * nivel
        etiqueta = ETIQUETAS_SVG.get(nodo.etiqueta, nodo.etiqueta)
        regla = next((r for r in self.reglas if r.elige(nodo)), None)
        extra_clase = extra_estilo = extra_attrs = None
        quitar: tuple[str, ...] = ()
        i = -1
        if regla:
            i = self.contadores.get(regla.nombre, 0)
            self.contadores[regla.nombre] = i + 1
            self.ctx[regla.nombre] = i
            self.ctx["nodo"] = nodo
            clases = nodo.attrs.get("class") or ""
            if regla.clase:
                extra_clase = regla.clase(clases, i, self.ctx)
            if regla.estilo:
                extra_estilo = regla.estilo(i, self.ctx)
            if regla.attrs:
                extra_attrs = regla.attrs(i, self.ctx)
            quitar = regla.quitar
        partes = self.atributos(nodo, extra_clase, extra_estilo, quitar)
        if extra_attrs:
            partes.append(extra_attrs)
        apertura = f"<{etiqueta}" + ("" if not partes else " " + " ".join(partes))
        if etiqueta in VACIOS or (not nodo.hijos and not (regla and regla.hijos) and nodo.etiqueta not in ("textarea",)):
            return [sangria + apertura + " />"]
        if regla and regla.hijos:
            original = "\n".join(self.hijos(nodo, nivel + 2))
            return [sangria + apertura + ">", regla.hijos(original, i, self.ctx), sangria + f"</{etiqueta}>"]
        return [sangria + apertura + ">", *self.hijos(nodo, nivel + 1), sangria + f"</{etiqueta}>"]


def jsx(fragmento_html: str) -> str:
    """Un pedazo de HTML como JSX (p. ej. un ícono para usar dentro de una regla)."""
    return " ".join(l.strip() for l in Generador("/", []).hijos(analizar(fragmento_html), 0))


def fragmento_body(fuente: str) -> str:
    """El <body> sin el primer <header> del sitio ni los <script>."""
    cuerpo = fuente.split("<body", 1)[1].split(">", 1)[1].rsplit("</body>", 1)[0]
    cuerpo = re.sub(r"<script\b.*?</script>", "", cuerpo, flags=re.S)
    cuerpo = re.sub(r"<!--.*?-->", "", cuerpo, flags=re.S)
    inicio = cuerpo.find("<header>")
    fin = cuerpo.find("</header>", inicio)
    if inicio != -1:
        cuerpo = cuerpo[:inicio] + cuerpo[fin + len("</header>"):]
    return cuerpo


def cabeza(fuente: str, base_url: str, quitar_css: list[str] = ()) -> str:
    """El <head> sin <style>, con rutas absolutas y en un orden ordenado.

    Se quitan las hojas que pasan a importarse desde main.tsx (quitar_css)
    y Font Awesome (el sitio usa íconos Lucide).
    """
    head = fuente.split("<head>", 1)[1].split("</head>", 1)[0]
    head = re.sub(r"<style\b.*?</style>", "", head, flags=re.S)
    head = re.sub(r"<script\b.*?</script>", "", head, flags=re.S)
    head = re.sub(r"<link[^>]*font-awesome[^>]*>", "", head)
    for css in quitar_css:
        head = re.sub(r'<link[^>]*href="' + re.escape(css) + r'(\?[^"]*)?"[^>]*>', "", head)
    lineas = [l.strip() for l in head.splitlines() if l.strip()]
    gen = Generador(base_url, [])

    def absoluta(m: re.Match) -> str:
        return f'{m.group(1)}="{gen.url(html.unescape(m.group(2)))}"'

    lineas = [re.sub(r'\b(href|src|content)="((?:\.\./|[\w-]+\.(?:png|jpg|webp|html))[^"]*)"', absoluta, l) for l in lineas]
    primero = [l for l in lineas if l.startswith(("<meta charset", '<meta name="viewport"'))]
    resto = [l for l in lineas if l not in primero]
    return "\n".join("    " + l for l in primero + resto)


def urls_absolutas(css: str, base_url: str) -> str:
    """url(relativa) → url(/ruta/del/sitio): el CSS se muda a src/ y las imágenes se quedan."""
    gen = Generador(base_url, [])

    def cambiar(m: re.Match) -> str:
        comilla, valor = m.group(1), m.group(2)
        if re.match(r"^(data:|https?:|/|#)", valor):
            return m.group(0)
        return f"url({comilla}{gen.url(valor)}{comilla})"

    return re.sub(r"url\((['\"]?)([^'\")]+)\1\)", cambiar, css)


def estilos(fuente: str, base_url: str = "/") -> str:
    bloques = re.findall(r"<style\b[^>]*>(.*?)</style>", fuente, flags=re.S)
    return adaptar_css("\n".join(b.strip("\n") for b in bloques), base_url)


def adaptar_css(css: str, base_url: str) -> str:
    """CSS viejo listo para src/: url() absolutas y «body > x» → «:where(#root) > x».

    En React la página vive dentro de <div id="root">; :where() no sube la especificidad.
    """
    css = re.sub(r"\bbody\s*>\s*", ":where(#root) > ", css)
    return urls_absolutas(css, base_url)


@dataclass
class Pagina:
    archivo: str                 # ruta relativa al sitio, p. ej. page/Época de Jesús/x.html
    carpeta: str                 # carpeta en src/paginas, p. ej. epoca-de-jesus/x
    reglas: list[Regla] = field(default_factory=list)
    props: str = "p"             # nombre del objeto de estado en Contenido
    tipo_props: str = "Record<string, never>"
    preparar: Callable[[str], str] | None = None   # retoca el HTML antes de convertirlo
    css_externos: list[str] = field(default_factory=list)  # hojas locales (relativas a la página)


def convertir(pagina: Pagina) -> None:
    fuente = (SITIO / pagina.archivo).read_text(encoding="utf-8")
    if pagina.preparar:
        fuente = pagina.preparar(fuente)
    base_url = "/" + pagina.archivo.rsplit("/", 1)[0] + "/"
    destino = WEB / "src" / "paginas" / pagina.carpeta
    destino.mkdir(parents=True, exist_ok=True)

    (destino / "estilos.css").write_text(
        f"/* Estilos de {pagina.archivo}, los mismos de la página vieja. */\n\n" + estilos(fuente, base_url) + "\n",
        encoding="utf-8",
    )
    for css in pagina.css_externos:
        origen = SITIO / pagina.archivo.rsplit("/", 1)[0] / css
        url_css = base_url + css.rsplit("/", 1)[0] + "/" if "/" in css else base_url
        (destino / Path(css).name).write_text(
            f"/* Copia de {origen.relative_to(SITIO)}, adaptada (ver adaptar_css). */\n\n"
            + adaptar_css(origen.read_text(encoding="utf-8"), url_css),
            encoding="utf-8",
        )

    gen = Generador(base_url, pagina.reglas)
    raiz = analizar(fragmento_body(fuente))
    cuerpo = "\n".join(gen.hijos(raiz, 3))
    usa_props = bool(pagina.reglas)
    firma = f"{{ {pagina.props} }}: {{ {pagina.props}: {pagina.tipo_props} }}" if usa_props else ""
    importa = f"import type {{ {pagina.tipo_props} }} from './estado'\n\n" if usa_props else ""
    (destino / "Contenido.tsx").write_text(
        f"// Convertido de {pagina.archivo} con web/herramientas/convertir.py.\n"
        "// Desde aquí se edita a mano: ya no se vuelve a generar.\n"
        f"{importa}"
        f"export function Contenido({firma}) {{\n  return (\n    <>\n{cuerpo}\n    </>\n  )\n}}\n",
        encoding="utf-8",
    )

    entrada = WEB / pagina.archivo
    entrada.parent.mkdir(parents=True, exist_ok=True)
    entrada.write_text(
        "<!doctype html>\n<html lang=\"es\">\n<head>\n"
        f"{cabeza(fuente, base_url, pagina.css_externos)}\n</head>\n<body>\n    <div id=\"root\"></div>\n"
        f"    <script type=\"module\" src=\"/src/paginas/{pagina.carpeta}/main.tsx\"></script>\n</body>\n</html>\n",
        encoding="utf-8",
    )
    print(f"✓ {pagina.archivo} → src/paginas/{pagina.carpeta}")
