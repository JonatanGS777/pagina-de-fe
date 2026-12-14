import { useState } from 'react'
import { Contenido } from './Contenido'
import { coincide, resaltar } from './buscar'
import { CATEGORIAS, NOMBRES, type Nombre } from './nombres'

function Tarjeta({ n, consulta }: { n: Nombre; consulta: string }) {
  const partes = resaltar(n.nombre, consulta)
  return (
    <div className={`name-card ${n.categoria}`} data-category={n.categoria}>
      <div className="name-header">
        <h3 className="name">
          {partes ? (
            <>
              {partes[0]}
              <span style={{ background: 'rgba(214,169,41,.3)', fontWeight: 'bold' }}>{partes[1]}</span>
              {partes[2]}
            </>
          ) : (
            n.nombre
          )}
        </h3>
        <div className="original">{n.original}</div>
      </div>
      <div className="name-content">
        <p className="meaning">{n.significado}</p>
        <p className="biblical-ref">{n.referencia}</p>
      </div>
      <div className="name-footer">
        <span>{n.nota}</span> <span className={`category-tag ${n.categoria}`}>{CATEGORIAS[n.categoria]}</span>
      </div>
    </div>
  )
}

export function Pagina() {
  const [categoria, setCategoria] = useState('todos')
  const [texto, setTexto] = useState('')
  const [consulta, setConsulta] = useState('')

  const elegir = (id: string) => {
    setCategoria(id)
    // Como antes: baja hasta la sección, debajo de la barra de categorías.
    requestAnimationFrame(() => {
      const seccion = document.getElementById(id)
      const barra = document.querySelector<HTMLElement>('.nav-container')
      if (seccion) window.scrollTo({ top: seccion.offsetTop - (barra?.offsetHeight ?? 0) - 10, behavior: 'smooth' })
    })
  }

  const escribir = (valor: string) => {
    setTexto(valor)
    if (!valor.trim()) setConsulta('')
  }

  const buscar = () => {
    const q = texto.trim().toLowerCase()
    if (q.length < 2) return
    elegir('todos')
    setConsulta(q)
  }

  const tarjetas = (grupo: string) => {
    if (grupo !== 'todos') {
      return NOMBRES.filter((n) => n.categoria === grupo).map((n) => <Tarjeta key={NOMBRES.indexOf(n)} n={n} consulta="" />)
    }
    const visibles = NOMBRES.filter((n) => coincide(n, consulta))
    if (!visibles.length) {
      return (
        <div id="no-results" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem' }}>
          <p>
            No se encontraron resultados para "<strong>{consulta}</strong>"
          </p>
        </div>
      )
    }
    return visibles.map((n) => <Tarjeta key={NOMBRES.indexOf(n)} n={n} consulta={consulta} />)
  }

  return <Contenido p={{ categoria, elegir, texto, escribir, buscar, tarjetas }} />
}
