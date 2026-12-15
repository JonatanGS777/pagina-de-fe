// Convertido de page/Figuras Bíblicas/nombres-simbologia.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
// Rediseño: diccionario del escriba (Diccionario) y nombres nuevos (Cambios).
import { Cambios } from './Cambios'
import { Diccionario } from './Diccionario'

export function Contenido() {
  return (
    <>
      <header className="site-header">
        <a href="/index.html" className="header-logo">
          <img src="/images/EMD.png?v=2" alt="Logo EMD" />
          <div className="header-logo-text">
            Ministerio{" "}
            <span>
              "La Gloria es del Señor"
            </span>
          </div>
        </a>
        <div className="header-badge">
          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
            <path d="M15 5.764v15" />
            <path d="M9 3.236v15" />
          </svg>
          {" "}Figuras bíblicas
        </div>
      </header>
      <div className="scroll-container">
        <div className="scroll-header">
          <h1 className="main-title">
            Los nombres y su simbología
          </h1>
          <h2 className="subtitle">
            Un viaje por el significado de los nombres en las Sagradas Escrituras
          </h2>
          <div className="scroll-intro">
            <p>
              En la tradición hebrea, los nombres no eran simples etiquetas, sino que transportaban significados profundos que revelaban el carácter, el destino o las circunstancias del nacimiento de una persona. Cada nombre era una declaración profética, una bendición o un recordatorio de la intervención divina. En este pergamino antiguo, exploraremos los significados y simbolismos de nombres bíblicos que han trascendido generaciones, revelando la sabiduría oculta en cada designación.
            </p>
            <p>
              Los nombres registrados en las Escrituras revelan no solo la identidad de las personas, sino también aspectos del plan divino y su propósito en la historia de la redención. Desde Adán hasta los apóstoles, cada nombre nos cuenta una historia y nos acerca a la comprensión de la inmensa riqueza cultural y espiritual que la Biblia contiene.
            </p>
          </div>
        </div>
        <Diccionario />
        <Cambios />
        <blockquote className="scripture">
          "Por lo cual Dios también le exaltó hasta lo sumo, y le dio un nombre que es sobre todo nombre, para que en el nombre de Jesús se doble toda rodilla de los que están en los cielos, y en la tierra, y debajo de la tierra; y toda lengua confiese que Jesucristo es el Señor, para gloria de Dios Padre."{" "}
          <cite className="scripture-ref">
            Filipenses 2:9–11
          </cite>
        </blockquote>
      </div>
    </>
  )
}
