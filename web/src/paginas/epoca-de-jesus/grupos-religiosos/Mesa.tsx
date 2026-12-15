import { useId, useState } from 'react'
import { ArrowLeftRight } from 'lucide-react'
import { ASPECTOS, GRUPOS, grupo, type IdGrupo } from './datos'

/** Una carpeta abierta sobre la mesa: el nombre y los cuatro datos del cuadro. */
function Carpeta({ id, lado }: { id: IdGrupo; lado: 'izq' | 'der' }) {
  const g = grupo(id)
  return (
    <div className={`carpeta carpeta-${lado}`}>
      <p className="carpeta-hebreo" lang="he">
        {g.hebreo}
      </p>
      <h3>{g.nombre}</h3>
      <p className="carpeta-significado">{g.significado}</p>
    </div>
  )
}

/** «La mesa del archivista»: compara dos grupos y los ubica frente a Roma. */
export function Mesa() {
  const [izq, setIzq] = useState<IdGrupo>('fariseos')
  const [der, setDer] = useState<IdGrupo>('saduceos')
  const id = useId()

  // En el mapa, tocar un grupo lo pone en la carpeta izquierda (o en la derecha si ya está a la izquierda).
  const elegirDelMapa = (g: IdGrupo) => {
    if (g === izq) return
    if (g === der) setDer(izq)
    setIzq(g)
  }

  const selector = (lado: 'izq' | 'der', valor: IdGrupo, otro: IdGrupo, cambiar: (g: IdGrupo) => void) => (
    <>
      <label htmlFor={`${id}-${lado}`} className="solo-lector">
        {lado === 'izq' ? 'Primer grupo' : 'Segundo grupo'}
      </label>
      <select id={`${id}-${lado}`} value={valor} onChange={(e) => cambiar(e.target.value as IdGrupo)}>
        {GRUPOS.map((g) => (
          <option key={g.id} value={g.id} disabled={g.id === otro}>
            {g.corto}
          </option>
        ))}
      </select>
    </>
  )

  return (
    <section className="mesa" aria-labelledby="titulo-mesa">
      <header className="mesa-cabecera">
        <h2 id="titulo-mesa">La mesa del archivista</h2>
        <p>Pon dos expedientes lado a lado y compáralos punto por punto.</p>
      </header>

      <div className="careo">
        <div className="careo-mandos">
          {selector('izq', izq, der, setIzq)}
          <button
            type="button"
            className="intercambiar"
            onClick={() => {
              setIzq(der)
              setDer(izq)
            }}
            aria-label="Intercambiar los grupos"
          >
            <ArrowLeftRight aria-hidden />
          </button>
          {selector('der', der, izq, setDer)}
        </div>

        <div className="careo-carpetas">
          <Carpeta id={izq} lado="izq" />
          <Carpeta id={der} lado="der" />
        </div>

        <dl className="careo-filas">
          {ASPECTOS.map((a) => {
            const [i1, i2] = grupo(izq)[a.clave]
            const [d1, d2] = grupo(der)[a.clave]
            return (
              <div key={a.clave} className="careo-fila">
                <dt>{a.nombre}</dt>
                <dd className="lado-izq">
                  <strong>{i1}</strong>
                  <span>{i2}</span>
                </dd>
                <dd className="lado-der">
                  <strong>{d1}</strong>
                  <span>{d2}</span>
                </dd>
              </div>
            )
          })}
        </dl>
      </div>

      <figure className="eje-roma">
        <figcaption>
          <h3>Frente a Roma</h3>
          <p>Dónde quedaba cada grupo, según su relación con Roma en el cuadro comparativo. Toca uno para ponerlo sobre la mesa.</p>
        </figcaption>
        <div className="eje-linea" role="group" aria-label="Grupos ordenados de colaborar con Roma a resistir a Roma">
          <span className="eje-extremo eje-colabora">Colaborar</span>
          <span className="eje-extremo eje-resiste">Resistir</span>
          {[...GRUPOS]
            .sort((a, b) => a.eje - b.eje)
            .map((g) => (
              <button
                key={g.id}
                type="button"
                className={`ficha fila-${g.fila}${g.id === izq || g.id === der ? ' en-mesa' : ''}`}
                style={{ left: `${g.eje * 100}%` }}
                onClick={() => elegirDelMapa(g.id)}
                aria-pressed={g.id === izq || g.id === der}
              >
                <span className="ficha-nombre">{g.corto}</span>
                <span className="ficha-roma">{g.roma[0]}</span>
              </button>
            ))}
        </div>
      </figure>
    </section>
  )
}
