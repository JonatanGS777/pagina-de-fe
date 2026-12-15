import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Flame, HandHeart, UserRound } from 'lucide-react'
import { SACRIFICIOS, type Cantidad, type Porcion } from './sacrificios'

const NIVEL: Record<Cantidad, number> = { todo: 1, mucho: 0.72, parte: 0.34, nada: 0 }

/** Una vasija que se llena según la porción que recibía cada uno. */
function Vasija({
  quien,
  porcion,
  Icono,
  tono,
}: {
  quien: string
  porcion: Porcion
  Icono: typeof Flame
  tono: string
}) {
  return (
    <div className="vasija" style={{ '--nivel': NIVEL[porcion.cantidad], '--tono': tono } as CSSProperties}>
      <div className="vasija-cuerpo" aria-hidden="true">
        <div className="vasija-contenido" />
        <Icono className="vasija-icono" />
      </div>
      <h4>{quien}</h4>
      <p>{porcion.texto}</p>
      <p className="vasija-ref">{porcion.referencia}</p>
    </div>
  )
}

/** «Sistema sacrificial»: el altar con los cinco sacrificios y a quién le tocaba cada parte. */
export function Altar() {
  const [actual, setActual] = useState(0)
  const s = SACRIFICIOS[actual]

  const alTeclear = (e: KeyboardEvent) => {
    const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!paso) return
    e.preventDefault()
    const i = (actual + paso + SACRIFICIOS.length) % SACRIFICIOS.length
    setActual(i)
    document.getElementById(`piedra-${SACRIFICIOS[i].id}`)?.focus()
  }

  return (
    <div className={`altar clase-${s.clase}`}>
      <div className="piedras" role="tablist" aria-label="Los cinco sacrificios" onKeyDown={alTeclear}>
        {SACRIFICIOS.map((x, i) => (
          <button
            key={x.id}
            id={`piedra-${x.id}`}
            type="button"
            role="tab"
            aria-selected={i === actual}
            aria-controls="altar-panel"
            tabIndex={i === actual ? 0 : -1}
            className={`piedra clase-${x.clase}`}
            onClick={() => setActual(i)}
          >
            <span className="piedra-icono">{x.icono}</span>
            <span className="piedra-nombre">{x.titulo}</span>
          </button>
        ))}
      </div>
      <p className="altar-leyenda">
        <span className="marca-voluntaria" /> Voluntarias, de olor grato (Levítico 1 a 3)
        <span className="marca-obligatoria" /> Obligatorias, por el pecado y la culpa (Levítico 4 a 6)
      </p>

      <div id="altar-panel" role="tabpanel" aria-labelledby={`piedra-${s.id}`} className="altar-panel" key={s.id}>
        <div className="altar-texto">
          <h3>{s.titulo}</h3>
          <p className="altar-clase">{s.clase === 'voluntaria' ? 'Ofrenda voluntaria' : 'Ofrenda obligatoria'}</p>
          <p>{s.naturaleza}</p>
          <p className="altar-material">
            <strong>Qué se ofrecía:</strong> {s.material} <span>({s.materialRef})</span>
          </p>
          <blockquote className="offering-highlight">«{s.versiculo}»</blockquote>
          <p>{s.cumplimiento}</p>
          <p className="offering-ref">{s.referencia}</p>
        </div>

        <div className="reparto">
          <h4 className="reparto-titulo">¿A quién le tocaba cada parte?</h4>
          <div className="vasijas">
            <Vasija quien="El fuego del altar" porcion={s.fuego} Icono={Flame} tono="var(--ember)" />
            <Vasija quien="El sacerdote" porcion={s.sacerdote} Icono={HandHeart} tono="var(--bronze)" />
            <Vasija quien="El oferente" porcion={s.oferente} Icono={UserRound} tono="var(--oxblood)" />
          </div>
        </div>
      </div>
    </div>
  )
}
