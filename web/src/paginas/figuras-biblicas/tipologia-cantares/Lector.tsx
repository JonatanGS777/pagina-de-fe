import { useEffect, useRef, useState } from 'react'
import { Headphones, Pause, Play, Square } from 'lucide-react'

type Estado = 'quieto' | 'leyendo' | 'pausa'

/** Sección que se ve en pantalla: la primera cuyo borde de arriba ya pasó el tercio superior. */
function seccionVisible(): HTMLElement | null {
  const secciones = [...document.querySelectorAll<HTMLElement>('.section')]
  let elegida: HTMLElement | null = secciones[0] ?? null
  for (const s of secciones) if (s.getBoundingClientRect().top < window.innerHeight / 3) elegida = s
  return elegida
}

/** Voz en español, si el navegador tiene alguna. */
function vozEspanol() {
  const voces = speechSynthesis.getVoices()
  return voces.find((v) => v.lang === 'es-US') ?? voces.find((v) => v.lang.startsWith('es')) ?? null
}

/**
 * «Escuchar el estudio»: lee en voz alta la sección que está en pantalla, párrafo por párrafo,
 * resaltando el que se lee. Usa la voz del propio navegador; si no la hay, no aparece.
 */
export function Lector() {
  const [disponible, setDisponible] = useState(false)
  const [estado, setEstado] = useState<Estado>('quieto')
  const [titulo, setTitulo] = useState('')
  const cola = useRef<HTMLElement[]>([])
  const marcado = useRef<HTMLElement | null>(null)

  useEffect(() => {
    setDisponible('speechSynthesis' in window)
    return () => {
      if ('speechSynthesis' in window) speechSynthesis.cancel()
      marcado.current?.classList.remove('leyendo-ahora')
    }
  }, [])

  const marcar = (el: HTMLElement | null) => {
    marcado.current?.classList.remove('leyendo-ahora')
    marcado.current = el
    el?.classList.add('leyendo-ahora')
  }

  const siguiente = () => {
    const el = cola.current.shift()
    if (!el) {
      marcar(null)
      setEstado('quieto')
      return
    }
    marcar(el)
    el.scrollIntoView({ block: 'center', behavior: 'smooth' })
    const frase = new SpeechSynthesisUtterance(el.innerText)
    const voz = vozEspanol()
    if (voz) frase.voice = voz
    frase.lang = voz?.lang ?? 'es-ES'
    frase.rate = 0.95
    frase.onend = siguiente
    speechSynthesis.speak(frase)
  }

  const empezar = () => {
    const s = seccionVisible()
    if (!s) return
    speechSynthesis.cancel()
    setTitulo(s.querySelector('h2')?.textContent?.trim() ?? '')
    cola.current = [...s.querySelectorAll<HTMLElement>('h2, h3, h4, p, li, blockquote')].filter(
      (el) => el.innerText.trim() && !el.closest('nav, table, .lentes, .linea-interpretes'),
    )
    setEstado('leyendo')
    siguiente()
  }

  const pausar = () => {
    speechSynthesis.pause()
    setEstado('pausa')
  }
  const seguir = () => {
    speechSynthesis.resume()
    setEstado('leyendo')
  }
  const detener = () => {
    cola.current = []
    speechSynthesis.cancel()
    marcar(null)
    setEstado('quieto')
  }

  if (!disponible) return null

  return (
    <div className={`lector-voz${estado !== 'quieto' ? ' activo' : ''}`} role="region" aria-label="Escuchar el estudio">
      {estado === 'quieto' ? (
        <button type="button" className="lector-boton" onClick={empezar}>
          <Headphones aria-hidden /> Escuchar esta sección
        </button>
      ) : (
        <>
          <p className="lector-titulo" aria-live="polite">
            {estado === 'pausa' ? 'En pausa' : 'Leyendo'}: {titulo}
          </p>
          {estado === 'leyendo' ? (
            <button type="button" className="lector-icono" onClick={pausar} aria-label="Pausar">
              <Pause aria-hidden />
            </button>
          ) : (
            <button type="button" className="lector-icono" onClick={seguir} aria-label="Seguir leyendo">
              <Play aria-hidden />
            </button>
          )}
          <button type="button" className="lector-icono" onClick={detener} aria-label="Detener">
            <Square aria-hidden />
          </button>
        </>
      )}
    </div>
  )
}
