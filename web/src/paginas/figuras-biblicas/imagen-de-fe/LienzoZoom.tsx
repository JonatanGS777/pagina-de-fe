import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Minus, Plus, RotateCcw } from 'lucide-react'

const MIN = 1
const MAX = 4
const limitar = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n))

interface Props {
  src: string
  alt: string
  /** Deslizar a un lado sin zoom cambia de escena: -1 anterior, 1 siguiente. */
  alDeslizar: (paso: number) => void
}

/**
 * Imagen con zoom: rueda, doble clic, pellizco con dos dedos o botones; con zoom se arrastra
 * para mirar los detalles. Sin zoom, deslizar a los lados pasa de escena.
 */
export function LienzoZoom({ src, alt, alDeslizar }: Props) {
  const [escala, setEscala] = useState(1)
  const [x, setX] = useState(0)
  const [y, setY] = useState(0)
  const marco = useRef<HTMLDivElement>(null)
  const punteros = useRef(new Map<number, { x: number; y: number }>())
  const inicio = useRef({ x: 0, y: 0, px: 0, py: 0, distancia: 0, escala: 1, t: 0 })

  // Cada escena nueva empieza sin zoom.
  useEffect(() => {
    setEscala(1)
    setX(0)
    setY(0)
  }, [src])

  const aplicar = (nueva: number, cx = 0, cy = 0) => {
    const e = limitar(nueva, MIN, MAX)
    // Acerca hacia el punto señalado, no hacia el centro.
    const f = e / escala
    setX((vx) => (e === 1 ? 0 : cx - (cx - vx) * f))
    setY((vy) => (e === 1 ? 0 : cy - (cy - vy) * f))
    setEscala(e)
  }

  const centroRelativo = (clientX: number, clientY: number) => {
    const r = marco.current!.getBoundingClientRect()
    return { cx: clientX - r.left - r.width / 2, cy: clientY - r.top - r.height / 2 }
  }

  // La rueda se escucha a mano: React la registra como pasiva y no deja frenar el desplazamiento.
  const aplicarRef = useRef(aplicar)
  aplicarRef.current = aplicar
  const escalaRef = useRef(escala)
  escalaRef.current = escala
  useEffect(() => {
    const el = marco.current
    if (!el) return
    const alRueda = (e: globalThis.WheelEvent) => {
      e.preventDefault()
      const r = el.getBoundingClientRect()
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15
      aplicarRef.current(escalaRef.current * factor, e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2)
    }
    el.addEventListener('wheel', alRueda, { passive: false })
    return () => el.removeEventListener('wheel', alRueda)
  }, [])

  const alBajar = (e: PointerEvent) => {
    marco.current?.setPointerCapture(e.pointerId)
    punteros.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const p = [...punteros.current.values()]
    inicio.current = {
      x,
      y,
      px: e.clientX,
      py: e.clientY,
      distancia: p.length === 2 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0,
      escala,
      t: Date.now(),
    }
  }

  const alMover = (e: PointerEvent) => {
    if (!punteros.current.has(e.pointerId)) return
    punteros.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const p = [...punteros.current.values()]
    if (p.length === 2 && inicio.current.distancia) {
      const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y)
      setEscala(limitar((inicio.current.escala * d) / inicio.current.distancia, MIN, MAX))
    } else if (p.length === 1 && escala > 1) {
      setX(inicio.current.x + e.clientX - inicio.current.px)
      setY(inicio.current.y + e.clientY - inicio.current.py)
    }
  }

  const alSubir = (e: PointerEvent) => {
    const dx = e.clientX - inicio.current.px
    const dy = e.clientY - inicio.current.py
    const rapido = Date.now() - inicio.current.t < 500
    if (punteros.current.size === 1 && escala === 1 && rapido && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
      alDeslizar(dx < 0 ? 1 : -1)
    }
    punteros.current.delete(e.pointerId)
    if (escala <= 1.01) {
      setEscala(1)
      setX(0)
      setY(0)
    }
  }

  return (
    <div className="lienzo">
      <div
        ref={marco}
        className={`lienzo-marco${escala > 1 ? ' con-zoom' : ''}`}
        onPointerDown={alBajar}
        onPointerMove={alMover}
        onPointerUp={alSubir}
        onPointerCancel={alSubir}
        onDoubleClick={(e) => {
          const { cx, cy } = centroRelativo(e.clientX, e.clientY)
          aplicar(escala > 1 ? 1 : 2.5, cx, cy)
        }}
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          style={{ transform: `translate(${x}px, ${y}px) scale(${escala})` }}
        />
      </div>
      <div className="lienzo-mandos" role="group" aria-label="Zoom">
        <button type="button" onClick={() => aplicar(escala / 1.5)} disabled={escala <= MIN} aria-label="Alejar">
          <Minus aria-hidden />
        </button>
        <span aria-live="polite">{Math.round(escala * 100)} %</span>
        <button type="button" onClick={() => aplicar(escala * 1.5)} disabled={escala >= MAX} aria-label="Acercar">
          <Plus aria-hidden />
        </button>
        <button type="button" onClick={() => aplicar(1)} disabled={escala === 1} aria-label="Ver completa">
          <RotateCcw aria-hidden />
        </button>
      </div>
    </div>
  )
}
