import { useEffect, useRef, useState } from 'react'
import { ListTree, X } from 'lucide-react'

interface Parte {
  id: string
  titulo: string
}

/**
 * Índice flotante de una página larga: busca los títulos de sección, marca en cuál estás
 * y muestra cuánto llevas leído.
 */
export function Indice() {
  const [partes, setPartes] = useState<Parte[]>([])
  const [actual, setActual] = useState(0)
  const [abierto, setAbierto] = useState(false)
  const [avance, setAvance] = useState(0)
  const panel = useRef<HTMLDivElement>(null)

  // Los títulos de sección reciben un id para poder saltar a ellos.
  useEffect(() => {
    const titulos = [...document.querySelectorAll<HTMLElement>('.section-title')]
    const lista = titulos.map((t, i) => {
      const seccion = (t.closest('section') ?? t) as HTMLElement
      if (!seccion.id) seccion.id = `parte-${i + 1}`
      seccion.style.scrollMarginTop = '84px'
      return { id: seccion.id, titulo: t.textContent?.trim() ?? '' }
    })
    setPartes(lista)

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setActual(lista.findIndex((p) => p.id === (e.target as HTMLElement).id))
        }
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    lista.forEach((p) => {
      const el = document.getElementById(p.id)
      if (el) observador.observe(el)
    })

    let cuadro = 0
    const medir = () => {
      cuadro = 0
      const total = document.documentElement.scrollHeight - innerHeight
      setAvance(total > 0 ? scrollY / total : 0)
    }
    const alBajar = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir)
    }
    addEventListener('scroll', alBajar, { passive: true })
    medir()
    return () => {
      observador.disconnect()
      removeEventListener('scroll', alBajar)
      cancelAnimationFrame(cuadro)
    }
  }, [])

  useEffect(() => {
    if (!abierto) return
    const alTeclear = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false)
    const alTocar = (e: MouseEvent) => !panel.current?.contains(e.target as Node) && setAbierto(false)
    addEventListener('keydown', alTeclear)
    addEventListener('mousedown', alTocar)
    return () => {
      removeEventListener('keydown', alTeclear)
      removeEventListener('mousedown', alTocar)
    }
  }, [abierto])

  if (!partes.length) return null
  const r = 15
  const largo = 2 * Math.PI * r

  return (
    <div ref={panel} className={`indice-flotante${abierto ? ' abierto' : ''}`}>
      {abierto && (
        <nav className="indice-lista" aria-label="Índice de la página">
          <ol>
            {partes.map((p, i) => (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  aria-current={i === actual ? 'location' : undefined}
                  onClick={() => setAbierto(false)}
                >
                  {p.titulo}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <button
        type="button"
        className="indice-boton"
        aria-expanded={abierto}
        onClick={() => setAbierto((a) => !a)}
        aria-label={`Índice, sección ${actual + 1} de ${partes.length}`}
      >
        <svg viewBox="0 0 36 36" className="indice-anillo" aria-hidden="true">
          <circle cx="18" cy="18" r={r} className="anillo-fondo" />
          <circle
            cx="18"
            cy="18"
            r={r}
            className="anillo-avance"
            strokeDasharray={largo}
            strokeDashoffset={largo * (1 - avance)}
          />
        </svg>
        {abierto ? <X aria-hidden /> : <ListTree aria-hidden />}
        <span>
          {actual + 1} de {partes.length}
        </span>
      </button>
    </div>
  )
}
