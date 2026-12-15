import { useId, useMemo, useState } from 'react'
import { CalendarDays, Coins, Ruler, Scale } from 'lucide-react'
import {
  EJEMPLOS,
  MONEDAS,
  UNIDADES,
  aModerno,
  diasHasta,
  dolares,
  fechaCivil,
  gramos,
  hoyHebreo,
  inclinacion,
  jornales,
  proximaFiesta,
  type IdFiesta,
  type Magnitud,
} from './mercado'

const aNumero = (texto: string) => {
  const n = parseFloat(texto.replace(',', '.'))
  return Number.isFinite(n) && n >= 0 ? n : 0
}

/** Convierte cualquier medida antigua a la de hoy. */
function Convertidor() {
  const [magnitud, setMagnitud] = useState<Magnitud>('longitud')
  const [unidadId, setUnidadId] = useState('codo')
  const [cantidad, setCantidad] = useState('1')
  const id = useId()

  const cambiarMagnitud = (m: Magnitud) => {
    setMagnitud(m)
    setUnidadId(UNIDADES[m].unidades[2].id)
  }

  return (
    <article className="herramienta">
      <h3>
        <Ruler aria-hidden /> Convertidor de medidas
      </h3>
      <div className="segmentos" role="group" aria-label="Qué medir">
        {(['longitud', 'peso', 'capacidad'] as Magnitud[]).map((m) => (
          <button key={m} type="button" aria-pressed={magnitud === m} onClick={() => cambiarMagnitud(m)}>
            {m === 'longitud' ? 'Longitud' : m === 'peso' ? 'Peso' : 'Capacidad'}
          </button>
        ))}
      </div>
      <div className="fila-entrada">
        <label htmlFor={`${id}-cantidad`} className="solo-lector">
          Cantidad
        </label>
        <input
          id={`${id}-cantidad`}
          type="number"
          min="0"
          inputMode="decimal"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
        />
        <label htmlFor={`${id}-unidad`} className="solo-lector">
          Unidad
        </label>
        <select id={`${id}-unidad`} value={unidadId} onChange={(e) => setUnidadId(e.target.value)}>
          {UNIDADES[magnitud].unidades.map((u) => (
            <option key={u.id} value={u.id}>
              {u.nombre}
            </option>
          ))}
        </select>
      </div>
      <p className="resultado-grande" aria-live="polite">
        = {aModerno(magnitud, unidadId, aNumero(cantidad))}
      </p>
      <p className="nota">Cuando la equivalencia antigua no es exacta, se da el rango.</p>
    </article>
  )
}

/** Balanza de dos platillos con pesas antiguas. */
function Balanza() {
  const pesas = UNIDADES.peso.unidades
  const [izq, setIzq] = useState({ id: 'siclo', cantidad: '50' })
  const [der, setDer] = useState({ id: 'mina', cantidad: '1' })
  const id = useId()
  const gIzq = gramos(izq.id, aNumero(izq.cantidad))
  const gDer = gramos(der.id, aNumero(der.cantidad))
  const lado = inclinacion(gIzq, gDer)
  const angulo = lado * 9

  const platillo = (
    lado: 'izq' | 'der',
    valor: { id: string; cantidad: string },
    cambiar: (v: { id: string; cantidad: string }) => void,
  ) => (
    <div className="platillo-mando">
      <label htmlFor={`${id}-${lado}-n`} className="solo-lector">
        Cantidad del platillo {lado === 'izq' ? 'izquierdo' : 'derecho'}
      </label>
      <input
        id={`${id}-${lado}-n`}
        type="number"
        min="0"
        inputMode="decimal"
        value={valor.cantidad}
        onChange={(e) => cambiar({ ...valor, cantidad: e.target.value })}
      />
      <label htmlFor={`${id}-${lado}-u`} className="solo-lector">
        Pesa del platillo {lado === 'izq' ? 'izquierdo' : 'derecho'}
      </label>
      <select id={`${id}-${lado}-u`} value={valor.id} onChange={(e) => cambiar({ ...valor, id: e.target.value })}>
        {pesas.map((p) => (
          <option key={p.id} value={p.id}>
            {p.nombre}
          </option>
        ))}
      </select>
    </div>
  )

  return (
    <article className="herramienta">
      <h3>
        <Scale aria-hidden /> Balanza de pesas
      </h3>
      <svg viewBox="0 0 240 130" className="balanza" aria-hidden="true">
        <line x1="120" y1="20" x2="120" y2="118" className="poste" />
        <rect x="90" y="116" width="60" height="8" rx="2" className="base" />
        <g className="brazo" style={{ transform: `rotate(${angulo}deg)` }}>
          <line x1="30" y1="24" x2="210" y2="24" className="viga" />
          <g className="cuelga" style={{ transform: `rotate(${-angulo}deg)`, transformOrigin: '30px 24px' }}>
            <path d="M30,24 L12,70 M30,24 L48,70" className="cuerda" />
            <path d="M6,70 Q30,86 54,70 Z" className="plato" />
          </g>
          <g className="cuelga" style={{ transform: `rotate(${-angulo}deg)`, transformOrigin: '210px 24px' }}>
            <path d="M210,24 L192,70 M210,24 L228,70" className="cuerda" />
            <path d="M186,70 Q210,86 234,70 Z" className="plato" />
          </g>
        </g>
        <circle cx="120" cy="24" r="4" className="eje" />
      </svg>
      <div className="platillos">
        {platillo('izq', izq, setIzq)}
        {platillo('der', der, setDer)}
      </div>
      <p className="resultado-grande" aria-live="polite">
        {lado === 0 ? 'En equilibrio' : `Pesa más el platillo ${lado < 0 ? 'izquierdo' : 'derecho'}`}
      </p>
      <p className="nota">
        {Math.round(gIzq).toLocaleString('es')} g contra {Math.round(gDer).toLocaleString('es')} g. «Pesa exacta y justa
        tendrás» (Deuteronomio 25:15).
      </p>
    </article>
  )
}

/** Cuánto trabajo costaba una suma de dinero. */
function Jornales() {
  const [moneda, setMoneda] = useState('denario')
  const [cantidad, setCantidad] = useState('300')
  const id = useId()
  const r = jornales(moneda, aNumero(cantidad))

  return (
    <article className="herramienta">
      <h3>
        <Coins aria-hidden /> ¿Cuántos jornales es?
      </h3>
      <div className="fila-entrada">
        <label htmlFor={`${id}-n`} className="solo-lector">
          Cantidad
        </label>
        <input id={`${id}-n`} type="number" min="0" inputMode="decimal" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
        <label htmlFor={`${id}-m`} className="solo-lector">
          Moneda
        </label>
        <select id={`${id}-m`} value={moneda} onChange={(e) => setMoneda(e.target.value)}>
          {MONEDAS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nombre}
            </option>
          ))}
        </select>
      </div>
      <p className="resultado-grande" aria-live="polite">
        {r.texto}
      </p>
      <p className="nota">
        Hoy serían entre {dolares(r.dolares[0])} y {dolares(r.dolares[1])}. Un denario era el jornal de un día (Mateo
        20:2).
      </p>
      <div className="ejemplos" role="group" aria-label="Ejemplos de los Evangelios">
        {EJEMPLOS.map((e) => (
          <button
            key={e.cita}
            type="button"
            onClick={() => {
              setMoneda(e.moneda)
              setCantidad(String(e.cantidad))
            }}
          >
            {e.texto} <small>{e.cita}</small>
          </button>
        ))}
      </div>
    </article>
  )
}

const FIESTAS: { id: IdFiesta; nombre: string }[] = [
  { id: 'pesaj', nombre: 'Pascua (Pesaj)' },
  { id: 'shavuot', nombre: 'Pentecostés (Shavuot)' },
  { id: 'rosh', nombre: 'Año Nuevo (Rosh Hashaná)' },
  { id: 'kipur', nombre: 'Día de la Expiación (Yom Kippur)' },
  { id: 'sukot', nombre: 'Tabernáculos (Sukkot)' },
  { id: 'januca', nombre: 'Dedicación (Hanukkah)' },
]

/** Las próximas fiestas, calculadas con el calendario hebreo. */
function Calendario() {
  const proximas = useMemo(
    () =>
      FIESTAS.map((f) => ({ ...f, fecha: proximaFiesta(f.id) }))
        .filter((f): f is typeof f & { fecha: Date } => f.fecha !== null)
        .sort((a, b) => a.fecha.getTime() - b.fecha.getTime()),
    [],
  )

  return (
    <article className="herramienta herramienta-ancha">
      <h3>
        <CalendarDays aria-hidden /> Las próximas fiestas
      </h3>
      <p className="hoy-hebreo">
        Hoy es <strong>{hoyHebreo()}</strong> en el calendario hebreo.
      </p>
      <ol className="proximas">
        {proximas.map((f) => {
          const faltan = diasHasta(f.fecha)
          return (
            <li key={f.id}>
              <span className="proxima-nombre">{f.nombre}</span>
              <span className="proxima-fecha">{fechaCivil(f.fecha)}</span>
              <span className="proxima-falta">{faltan === 0 ? 'hoy' : faltan === 1 ? 'mañana' : `en ${faltan} días`}</span>
            </li>
          )
        })}
      </ol>
      <p className="nota">Cada fiesta comienza al atardecer del día anterior, porque el día hebreo empieza con la puesta del sol.</p>
    </article>
  )
}

/** Fecha de este año bajo cada fiesta de la sección «Tiempo y fiestas judías». */
export function ProximaFecha({ fiesta }: { fiesta: IdFiesta }) {
  const fecha = useMemo(() => proximaFiesta(fiesta), [fiesta])
  if (!fecha) return null
  return (
    <p className="proxima-en-tarjeta">
      <CalendarDays aria-hidden /> Próxima: {fechaCivil(fecha)}
    </p>
  )
}

/** «El puesto del mercado»: las herramientas, antes de las tarjetas de referencia. */
export function Puesto() {
  return (
    <section className="puesto" aria-labelledby="titulo-puesto">
      <div className="container">
        <div className="puesto-cabecera">
          <h2 id="titulo-puesto">El puesto del mercado</h2>
          <p>Pesa, mide y cuenta como en Cafarnaúm. Todo se calcula con los valores de esta página.</p>
        </div>
        <div className="herramientas">
          <Convertidor />
          <Balanza />
          <Jornales />
          <Calendario />
        </div>
      </div>
    </section>
  )
}
