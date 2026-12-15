import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useClicFuera } from '@/compartido/useClicFuera'
import { useVistos } from '@/compartido/useVistos'
import { Contenido } from './Contenido'
import { enlaceCompartir } from './compartir'
import type { Tema } from './estado'

const CLAVE_TEMA = 'cantares-theme'

function temaInicial(): Tema {
  const guardado = localStorage.getItem(CLAVE_TEMA)
  if (guardado === 'dark' || guardado === 'light') return guardado
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function Pagina() {
  // threshold 0: con 0.05, en el celular las secciones de más de 20 pantallas (como
  // «Interpretaciones históricas») nunca llegaban a verse y quedaban en blanco.
  const v = useVistos({ threshold: 0, rootMargin: '0px 0px -35px 0px' })
  const [indiceAbierto, setIndiceAbierto] = useState(false)
  const [tema, setTema] = useState<Tema>(temaInicial)
  const [progreso, setProgreso] = useState(0)
  const [seccion, setSeccion] = useState('')
  const [arribaVisible, setArribaVisible] = useState(false)
  const refIndice = useRef<HTMLDivElement>(null)
  const refBotonIndice = useRef<HTMLButtonElement>(null)

  const cerrarIndice = () => setIndiceAbierto(false)
  // Clic fuera del índice o Escape lo cierran.
  useClicFuera([refIndice, refBotonIndice], indiceAbierto, cerrarIndice)

  // El CSS lee el tema y el índice abierto desde <body>, como antes.
  useLayoutEffect(() => {
    document.body.setAttribute('data-theme', tema)
  }, [tema])
  useEffect(() => {
    document.body.classList.toggle('toc-open', indiceAbierto)
  }, [indiceAbierto])

  useEffect(() => {
    const alBajar = () => {
      const y = window.scrollY
      setArribaVisible(y > 300)
      const total = document.body.scrollHeight - window.innerHeight
      setProgreso(total > 0 ? (y / total) * 100 : 0)
      let actual = ''
      document.querySelectorAll<HTMLElement>('.section').forEach((s) => {
        if (y >= s.offsetTop - 100) actual = s.id
      })
      setSeccion(actual)
    }
    window.addEventListener('scroll', alBajar, { passive: true })
    return () => window.removeEventListener('scroll', alBajar)
  }, [])

  const alternarTema = () => {
    const siguiente: Tema = tema === 'dark' ? 'light' : 'dark'
    setTema(siguiente)
    localStorage.setItem(CLAVE_TEMA, siguiente)
  }

  return (
    <Contenido
      p={{
        v,
        indiceAbierto,
        alternarIndice: () => setIndiceAbierto((a) => !a),
        cerrarIndice,
        refIndice,
        refBotonIndice,
        tema,
        alternarTema,
        progreso,
        seccion,
        arribaVisible,
        compartir: (red) => window.open(enlaceCompartir(red, window.location.href, document.title), '_blank'),
      }}
    />
  )
}
