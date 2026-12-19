#!/usr/bin/env python3
"""
Genera las nubes de puntos del escáner holográfico de «La marca de la bestia»
(page/Tiempo del Fin/analisisescatologico/tecnologia.html).

- La cabeza (sin los hombros del busto) sale del escaneo 3D «Infinite» de Lee Perry-Smith (Creative Commons Atribución 3.0, basado en
  www.triplegangers.com), tal como lo publica Three.js en sus ejemplos. El script lo descarga, reparte puntos por su
  superficie según el área de cada triángulo y los normaliza.
- La mano derecha se arma aquí mismo con figuras simples (palma y falanges como cápsulas), sin otro modelo.

La página solo lee el resultado: dos archivos pequeños de enteros de 16 bits (x, y, z por punto) y un JSON con las
señales (frente, ojo, oído y palma). Usa solo la biblioteca estándar de Python; el azar tiene semilla fija, así que
correrlo de nuevo da los mismos archivos.

Uso, desde la raíz del repositorio:
    python3 scripts/nube-de-puntos.py
"""

import json
import math
import random
import struct
import sys
import urllib.request
from pathlib import Path

MODELO = 'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/LeePerrySmith/LeePerrySmith.glb'
SALIDA = Path(__file__).resolve().parent.parent / 'web/src/paginas/tiempo-del-fin/marca-bestia/nube'
PUNTOS_CABEZA = 9000
PUNTOS_MANO = 3200

TIPOS = {5120: 'b', 5121: 'B', 5122: 'h', 5123: 'H', 5125: 'I', 5126: 'f'}
COMPONENTES = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}


def leer_glb(datos):
    magia, _, _ = struct.unpack_from('<4sII', datos, 0)
    if magia != b'glTF':
        raise ValueError('El archivo no es un modelo glTF binario.')
    largo_json, _ = struct.unpack_from('<II', datos, 12)
    gltf = json.loads(datos[20:20 + largo_json])
    inicio_bin = 20 + largo_json
    largo_bin, _ = struct.unpack_from('<II', datos, inicio_bin)
    binario = datos[inicio_bin + 8:inicio_bin + 8 + largo_bin]

    def accesor(i):
        a = gltf['accessors'][i]
        vista = gltf['bufferViews'][a['bufferView']]
        n, comp = a['count'], COMPONENTES[a['type']]
        fmt = TIPOS[a['componentType']]
        tam = struct.calcsize(fmt)
        paso = vista.get('byteStride', tam * comp)
        base = vista.get('byteOffset', 0) + a.get('byteOffset', 0)
        return [struct.unpack_from('<' + fmt * comp, binario, base + k * paso) for k in range(n)]

    primitiva = gltf['meshes'][0]['primitives'][0]
    posiciones = accesor(primitiva['attributes']['POSITION'])
    indices = [i[0] for i in accesor(primitiva['indices'])]
    return posiciones, [tuple(indices[k:k + 3]) for k in range(0, len(indices), 3)]


def muestrear(vertices, triangulos, cantidad, azar):
    """Puntos al azar sobre la superficie, más densos donde los triángulos son más grandes."""
    areas = []
    for a, b, c in triangulos:
        A, B, C = vertices[a], vertices[b], vertices[c]
        u = [B[i] - A[i] for i in range(3)]
        v = [C[i] - A[i] for i in range(3)]
        cruz = (u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
        areas.append(math.sqrt(sum(x * x for x in cruz)) / 2)
    elegidos = azar.choices(triangulos, weights=areas, k=cantidad)
    puntos = []
    for a, b, c in elegidos:
        r1, r2 = azar.random(), azar.random()
        if r1 + r2 > 1:
            r1, r2 = 1 - r1, 1 - r2
        A, B, C = vertices[a], vertices[b], vertices[c]
        puntos.append(tuple(A[i] + r1 * (B[i] - A[i]) + r2 * (C[i] - A[i]) for i in range(3)))
    return puntos


def normalizar(puntos):
    """Centra la nube y la escala para que el lado más largo mida 2 (de -1 a 1)."""
    minimos = [min(p[i] for p in puntos) for i in range(3)]
    maximos = [max(p[i] for p in puntos) for i in range(3)]
    centro = [(minimos[i] + maximos[i]) / 2 for i in range(3)]
    escala = 2 / max(maximos[i] - minimos[i] for i in range(3))
    return [tuple((p[i] - centro[i]) * escala for i in range(3)) for p in puntos]


def cercano(puntos, condicion, clave):
    candidatos = [p for p in puntos if condicion(p)]
    return max(candidatos, key=clave)


def senales_de_la_cabeza(puntos):
    """Busca la frente, el ojo derecho y el oído derecho en la nube ya normalizada (la cara mira hacia +z)."""
    nariz = max(puntos, key=lambda p: p[2])
    alto = max(p[1] for p in puntos)
    frente = cercano(puntos, lambda p: abs(p[0]) < 0.08 and nariz[1] + 0.34 < p[1] < alto - 0.12, lambda p: p[2])
    ojo = cercano(puntos, lambda p: -0.32 < p[0] < -0.14 and nariz[1] + 0.08 < p[1] < nariz[1] + 0.2, lambda p: p[2] * 0.6 - abs(p[0] + 0.2))
    oido = cercano(puntos, lambda p: abs(p[1] - (nariz[1] + 0.05)) < 0.08 and abs(p[2] - (nariz[2] - 0.75)) < 0.15, lambda p: -p[0])
    return {'neural': frente, 'ocular': ojo, 'auditory': oido}


def capsula(a, b, radio, cantidad, azar):
    """Puntos sobre la superficie de una cápsula entre a y b."""
    puntos = []
    eje = [b[i] - a[i] for i in range(3)]
    largo = math.sqrt(sum(x * x for x in eje)) or 1e-9
    d = [x / largo for x in eje]
    ayuda = (0, 0, 1) if abs(d[2]) < 0.9 else (1, 0, 0)
    u = (d[1] * ayuda[2] - d[2] * ayuda[1], d[2] * ayuda[0] - d[0] * ayuda[2], d[0] * ayuda[1] - d[1] * ayuda[0])
    nu = math.sqrt(sum(x * x for x in u))
    u = tuple(x / nu for x in u)
    v = (d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0])
    for _ in range(cantidad):
        t = azar.uniform(-radio, largo + radio)
        ang = azar.uniform(0, 2 * math.pi)
        r = radio
        if t < 0:
            r = math.sqrt(max(radio * radio - t * t, 0))
        elif t > largo:
            r = math.sqrt(max(radio * radio - (t - largo) ** 2, 0))
        c = [a[i] + d[i] * t for i in range(3)]
        puntos.append(tuple(c[i] + r * (math.cos(ang) * u[i] + math.sin(ang) * v[i]) for i in range(3)))
    return puntos


def mano(azar):
    """Mano derecha abierta, vista por la palma, hecha con cápsulas: palma, cuatro dedos de tres falanges y pulgar."""
    puntos = []
    # La palma: una losa redondeada hecha con cápsulas horizontales apiladas.
    for k in range(9):
        y = -0.55 + k * 0.08
        ancho = 0.36 - abs(k - 5) * 0.015
        puntos += capsula((-ancho, y, 0), (ancho, y, 0), 0.07, 130, azar)
    dedos = [(-0.27, 0.62, 0.95), (-0.09, 0.72, 1.0), (0.09, 0.68, 0.97), (0.26, 0.55, 0.85)]
    for x, largo, _ in dedos:
        base = (x, 0.17, 0.0)
        tramos = [largo * 0.42, largo * 0.32, largo * 0.26]
        y = base[1]
        z = 0.0
        for i, tramo in enumerate(tramos):
            a = (x, y, z)
            y += tramo
            z += 0.02 * (i + 1)
            puntos += capsula(a, (x * 1.04, y, z), 0.065 - i * 0.008, 150, azar)
    pulgar = [(0.36, -0.35, 0.02), (0.55, -0.12, 0.06), (0.7, 0.08, 0.1), (0.8, 0.24, 0.12)]
    for a, b in zip(pulgar, pulgar[1:]):
        puntos += capsula(a, b, 0.075, 150, azar)
    # La muñeca.
    puntos += capsula((0, -0.62, 0), (0, -0.95, 0), 0.24, 260, azar)
    azar.shuffle(puntos)
    return puntos[:PUNTOS_MANO]


def a_enteros(puntos):
    return b''.join(struct.pack('<3h', *(max(-32767, min(32767, round(c * 32767))) for c in p)) for p in puntos)


def main():
    azar = random.Random(2050)
    print('Descargando el escaneo de la cabeza…')
    with urllib.request.urlopen(MODELO, timeout=120) as r:
        datos = r.read()
    vertices, triangulos = leer_glb(datos)
    # El escaneo trae el busto con los hombros; se deja la cabeza y el cuello para que la cara se vea grande.
    busto = normalizar(muestrear(vertices, triangulos, PUNTOS_CABEZA * 2, azar))
    cabeza = normalizar([p for p in busto if p[1] > -0.32][:PUNTOS_CABEZA])
    senales = senales_de_la_cabeza(cabeza)
    palma = mano(azar)
    palma = normalizar(palma)
    senales['muscular'] = min(palma, key=lambda p: (p[0] - 0) ** 2 + (p[1] + 0.25) ** 2 + (p[2] - 0.08) ** 2 * 4)

    SALIDA.mkdir(parents=True, exist_ok=True)
    (SALIDA / 'cabeza.bin').write_bytes(a_enteros(cabeza))
    (SALIDA / 'mano.bin').write_bytes(a_enteros(palma))
    (SALIDA / 'senales.json').write_text(
        json.dumps({k: [round(c, 4) for c in v] for k, v in senales.items()}, indent=2) + '\n', encoding='utf-8'
    )
    print(f'Listo: {len(cabeza)} puntos de la cabeza, {len(palma)} de la mano, en {SALIDA}.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
