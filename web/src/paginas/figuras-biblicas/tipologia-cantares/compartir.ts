import type { Red } from './estado'

/** Enlace para compartir la página en cada red, igual que la página vieja. */
export function enlaceCompartir(red: Red, direccion: string, titulo: string): string {
  const url = encodeURIComponent(direccion)
  const t = encodeURIComponent(titulo)
  switch (red) {
    case 'facebook':
      return `https://www.facebook.com/sharer/sharer.php?u=${url}`
    case 'twitter':
      return `https://twitter.com/intent/tweet?text=${t}&url=${url}`
    case 'whatsapp':
      return `https://api.whatsapp.com/send?text=${t} ${url}`
    case 'email':
      return `mailto:?subject=${t}&body=${url}`
  }
}
