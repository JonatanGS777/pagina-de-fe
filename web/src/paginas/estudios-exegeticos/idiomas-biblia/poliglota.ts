import { LENGUAS, type Lengua } from './contenido'

/** Lengua que pide la dirección (#hebreo, #arameo o #griego, como en la página vieja), o null. */
export function lenguaDeAncla(hash: string): Lengua | null {
  const id = hash.replace(/^#/, '')
  return (LENGUAS as string[]).includes(id) ? (id as Lengua) : null
}

/** El hebreo y el arameo se leen de derecha a izquierda. */
export function direccion(l: Lengua): 'rtl' | 'ltr' {
  return l === 'griego' ? 'ltr' : 'rtl'
}

/** Video que se carga solo al tocarlo: youtube-nocookie no deja cookies hasta que se reproduce. */
export function urlVideo(lista: string): string {
  return `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(lista)}&autoplay=1`
}
