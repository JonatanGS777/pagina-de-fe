#!/usr/bin/env python3
"""
Actualiza las cifras de «Mapa de mártires» (page/Tiempo del Fin/analisisescatologico/persecusion.html) con la Lista
Mundial de la Persecución más reciente de Open Doors.

Open Doors no tiene una API. Sus páginas públicas traen los datos dentro del HTML: la página de países incluye los
puntajes de cada año y las cifras de violencia, y la página de tendencias trae los desplazados. Este script las lee,
comprueba que tengan sentido y escribe web/src/paginas/tiempo-del-fin/persecucion/cifras.json, que es lo único que
la página usa para esas cifras.

Solo usa la biblioteca estándar de Python. No publica nada: después de correrlo hay que revisar el cambio con git diff,
correr las pruebas (en web/: node node_modules/vitest/vitest.mjs run) y subirlo como cualquier otro cambio.

Uso, desde la raíz del repositorio:
    python3 scripts/cifras-persecucion.py            # escribe cifras.json
    python3 scripts/cifras-persecucion.py --revisar  # solo muestra lo que encontró, sin escribir

Si Open Doors cambia sus páginas, el script se detiene con un mensaje y no escribe nada.
"""

import argparse
import datetime
import html
import json
import re
import sys
import urllib.request
from pathlib import Path

PAGINA_PAISES = 'https://www.opendoors.org/persecution/countries'
PAGINA_TENDENCIAS = 'https://www.opendoors.org/persecution/persecution-trends/'
SALIDA = Path(__file__).resolve().parent.parent / 'web/src/paginas/tiempo-del-fin/persecucion/cifras.json'

# Los 10 países de la gráfica de la página, con su nombre en inglés tal como lo escribe Open Doors.
PAISES = {
    'Corea del Norte': 'North Korea',
    'Arabia Saudita': 'Saudi Arabia',
    'Eritrea': 'Eritrea',
    'Irán': 'Iran',
    'China': 'China',
    'Pakistán': 'Pakistan',
    'Nigeria': 'Nigeria',
    'India': 'India',
    'Cuba': 'Cuba',
    'Nicaragua': 'Nicaragua',
}


class FaltaDato(Exception):
    pass


def descargar(url):
    pedido = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(pedido, timeout=60) as r:
        return r.read().decode('utf-8', errors='replace')


def texto_visible(pagina):
    sin_codigo = re.sub(r'(?s)<script.*?</script>|<style.*?</style>', ' ', pagina)
    return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', sin_codigo)))


def entero(texto):
    return int(texto.replace(',', ''))


def buscar(patron, texto, que):
    m = re.search(patron, texto)
    if not m:
        raise FaltaDato(f'No encontré {que}. Puede que Open Doors haya cambiado su página.')
    return m


def puntajes_del_ultimo_anio(pagina):
    """Los datos del mapa vienen como JSON por año ("2025":{...}, "2026":{...}); se toma el año más reciente."""
    datos = pagina.replace('\\"', '"')
    anios = [(m.start(), int(m.group(1))) for m in re.finditer(r'"(20\d\d)"\s*:\s*\{', datos)]
    if not anios:
        raise FaltaDato('No encontré los datos por año del mapa de países.')
    inicio, anio = max(anios, key=lambda x: x[1])
    fin = min([p for p, _ in anios if p > inicio] or [len(datos)])
    bloque = datos[inicio:fin]
    paises = {}
    for m in re.finditer(r'"[A-Z]{2}":\{([^{}]*)\}', bloque):
        d = m.group(1)
        nombre = re.search(r'"[Nn]ame":"([^"]+)"', d)
        puntaje = re.search(r'"Score":(\d+)', d)
        puesto = re.search(r'"Ranking":(\d+)', d)
        if nombre and puntaje and puesto:
            paises[nombre.group(1)] = {'puesto': int(puesto.group(1)), 'puntaje': int(puntaje.group(1))}
    return anio, paises


def leer():
    paises_html = descargar(PAGINA_PAISES)
    tendencias_html = descargar(PAGINA_TENDENCIAS)
    visible = texto_visible(paises_html)
    tendencias = texto_visible(tendencias_html)

    anio, puntajes = puntajes_del_ultimo_anio(paises_html)
    perseguidos = buscar(r'More than (\d+)m Christians', visible, 'el total de cristianos perseguidos')
    asesinados = buscar(r'([\d,]+) Christians murdered', visible, 'los cristianos asesinados')
    detenidos = buscar(r'([\d,]+) Christians detained', visible, 'los cristianos detenidos')
    iglesias = buscar(r'([\d,]+) Churches and Christian properties attacked', visible, 'las iglesias atacadas')
    desplazados = buscar(r'([\d,]+) forced from home', tendencias, 'los desplazados')
    nigeria = buscar(r'Nigerian Christians make up ([\d,]+) of this total', tendencias, 'los asesinados en Nigeria')

    faltan = [es for es, en in PAISES.items() if en not in puntajes]
    if faltan:
        raise FaltaDato(f'No encontré el puntaje de {", ".join(faltan)} en la lista {anio}.')

    # Comprobación: los 10 primeros que la página muestra en texto deben coincidir con los datos del mapa.
    primeros = re.findall(r'(\d\d) ([A-Z][A-Za-z ]+?) WWL Score: \S+(?: \S+)? 0 (\d+) 100', visible)
    if len(primeros) != 10:
        raise FaltaDato(f'Esperaba los 10 primeros de la lista y encontré {len(primeros)}.')
    for puesto, nombre, puntaje in primeros:
        dato = puntajes.get(nombre.strip())
        if not dato or dato['puesto'] != int(puesto) or dato['puntaje'] != int(puntaje):
            raise FaltaDato(f'Los datos del mapa no coinciden con la lista visible para {nombre}.')

    return {
        'lista': anio,
        'consultado': datetime.date.today().isoformat(),
        'fuentes': [PAGINA_PAISES, PAGINA_TENDENCIAS],
        'perseguidosMillones': int(perseguidos.group(1)),
        'asesinados': entero(asesinados.group(1)),
        'detenidos': entero(detenidos.group(1)),
        'iglesiasAtacadas': entero(iglesias.group(1)),
        'desplazados': entero(desplazados.group(1)),
        'asesinadosNigeria': entero(nigeria.group(1)),
        'puntajes': {es: puntajes[en] for es, en in PAISES.items()},
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--revisar', action='store_true', help='mostrar las cifras sin escribir cifras.json')
    args = parser.parse_args()
    try:
        cifras = leer()
    except (FaltaDato, OSError) as error:
        print(f'No se actualizó nada: {error}', file=sys.stderr)
        return 1
    texto = json.dumps(cifras, ensure_ascii=False, indent=2) + '\n'
    print(texto)
    if not args.revisar:
        SALIDA.write_text(texto, encoding='utf-8')
        print(f'Escrito {SALIDA.relative_to(SALIDA.parents[5])}. Revisa con git diff y corre las pruebas.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
