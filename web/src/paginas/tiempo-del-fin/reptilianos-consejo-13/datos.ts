/*
 * Lo que la página nueva añade a la vieja, aprobado por el usuario el 18 de diciembre de 2026: las rayas pasan a comas
 * o paréntesis (regla del sitio) y las 11 imágenes se guardan en el sitio en WebP (antes se cargaban desde Biblioteca
 * Pléyades). Los textos alternativos viejos no describían la imagen (por ejemplo, «Simbolismo del vino» para una foto
 * del papa); estos describen lo que se ve, sin opinar.
 */

export const CAMBIOS: { antes: string; ahora: string }[] = [
  { antes: 'Rothschild (Bauer o Bower) — Pindar', ahora: 'Rothschild (Bauer o Bower), Pindar' },
  { antes: 'Biblioteca Pléyades — Los reptilianos', ahora: 'Biblioteca Pléyades, Los reptilianos' },
  {
    antes: 'Stewart Swerdlow — Extractos de “Blue Blood, True Blood: Conflict & Creation”',
    ahora: 'Stewart Swerdlow (extractos de “Blue Blood, True Blood: Conflict & Creation”)',
  },
]

export const corregir = (texto: string) => CAMBIOS.reduce((t, c) => t.replace(c.antes, c.ahora), texto)

export const CARPETA_IMAGENES = '/page/Tiempo%20del%20Fin/images/reptilianos/'

/** Cada imagen: archivo, tamaño real y texto alternativo. */
export const IMAGENES: Record<number, { archivo: string; ancho: number; alto: number; alt: string }> = {
  1: {
    archivo: 'reptiles-01.webp',
    ancho: 853,
    alto: 455,
    alt: 'Montaje con la reina Isabel II con media cara de reptil, el sello «The Council of Thirteen» y una pirámide de niveles de control',
  },
  2: {
    archivo: 'reptiles-02.webp',
    ancho: 400,
    alto: 318,
    alt: 'Fotografía retocada de Benedicto XVI con los ojos oscurecidos',
  },
  3: {
    archivo: 'reptiles-03.webp',
    ancho: 279,
    alto: 400,
    alt: 'Retrato retocado de la reina Isabel II con media cara de reptil',
  },
  4: {
    archivo: 'reptiles-04.webp',
    ancho: 400,
    alto: 376,
    alt: 'Diagrama «The Round Table» que une el Council on Foreign Relations, las Naciones Unidas, el Grupo Bilderberg, el Club de Roma, el Royal Institute of International Affairs y la Comisión Trilateral',
  },
  5: {
    archivo: 'reptiles-05.webp',
    ancho: 360,
    alto: 400,
    alt: 'Fotografía retocada de Benedicto XVI sonriendo con los ojos oscurecidos',
  },
  6: {
    archivo: 'reptiles-06.webp',
    ancho: 750,
    alto: 567,
    alt: 'Mapa antiguo de las líneas de colonización desde Mu hacia América, Europa, Asia y África',
  },
  7: { archivo: 'reptiles-07.webp', ancho: 400, alto: 374, alt: 'El faro de Montauk y la casa del farero' },
  8: {
    archivo: 'reptiles-08.webp',
    ancho: 400,
    alto: 387,
    alt: 'Esferas de colores, como planetas, dentro de un anillo de luz azul',
  },
  9: {
    archivo: 'reptiles-09.webp',
    ancho: 400,
    alto: 400,
    alt: 'Figura humana desnuda con un triángulo con un ojo sobre la cabeza',
  },
  10: {
    archivo: 'reptiles-10.webp',
    ancho: 368,
    alto: 400,
    alt: 'Un ojo dentro de un triángulo sobre una pila de calaveras',
  },
  11: { archivo: 'reptiles-11.webp', ancho: 317, alto: 400, alt: 'Figura de rostro reptiliano con armadura' },
}
