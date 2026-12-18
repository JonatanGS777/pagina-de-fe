import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

/** La barra fina de arriba: cuánto del artículo llevas leído. */
export function BarraDeLectura() {
  const [avance, setAvance] = useState(0)
  const [arriba, setArriba] = useState(true)
  useEffect(() => {
    const medir = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setAvance(h > 0 ? Math.min(1, window.scrollY / h) : 0)
      setArriba(window.scrollY < 400)
    }
    medir()
    window.addEventListener('scroll', medir, { passive: true })
    window.addEventListener('resize', medir)
    return () => {
      window.removeEventListener('scroll', medir)
      window.removeEventListener('resize', medir)
    }
  }, [])
  return (
    <>
      <div
        className="lectura"
        role="progressbar"
        aria-label="Avance de la lectura"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(avance * 100)}
        style={{ transform: `scaleX(${avance})` }}
      />
      <button
        type="button"
        className={`a-arriba${arriba ? '' : ' visible'}`}
        aria-label="Volver arriba"
        tabIndex={arriba ? -1 : 0}
        onClick={() => window.scrollTo({ top: 0 })}
      >
        <ArrowUp aria-hidden="true" size={20} />
      </button>
    </>
  )
}
