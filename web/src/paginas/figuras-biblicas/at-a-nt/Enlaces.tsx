import { ArrowRight, Box, Church, Flame, Flower2, Images, ScrollText, Sparkles } from 'lucide-react'
import { ENLACES } from './datos'

const ICONOS: Record<string, typeof Box> = {
  'templo-figuras.html': Church,
  'temple-3d.html': Box,
  'nombres-simbologia.html': ScrollText,
  'sacrificios-figuras.html': Flame,
  'figuras-cristo.html': Sparkles,
  'tipologia-cantares.html': Flower2,
  'imagen-de-fe.html': Images,
}

/** Las demás páginas de Figuras bíblicas. */
export function Enlaces() {
  return (
    <section className="seguir" aria-labelledby="titulo-seguir">
      <div className="container">
        <h2 id="titulo-seguir">Sigue explorando las figuras</h2>
        <div className="typo-grid">
          {ENLACES.map((e) => {
            const Icono = ICONOS[e.href.split('/').pop() ?? ''] ?? Sparkles
            return (
              <a key={e.href} className="typo-card" href={e.href}>
                <div className="typo-icon">
                  <Icono aria-hidden className="ic" />
                </div>
                <h3 className="typo-title">{e.titulo}</h3>
                <p className="typo-desc">{e.descripcion}</p>
                <span className="typo-link">
                  Explorar <ArrowRight aria-hidden className="ic" />
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
