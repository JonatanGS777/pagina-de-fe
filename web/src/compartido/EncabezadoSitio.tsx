import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useClicFuera } from "./useClicFuera";
import { MENU_SITIO } from "./menuSitio";
import "./encabezado.css";

const ANCHO_MOVIL = 768;

/** Las páginas de Época de Jesús con el nombre de su rediseño, para la franja de la sección. */
const EPOCA_DE_JESUS = [
  {
    nombre: "El linaje de Cristo",
    href: "/page/Época de Jesús/estudio-contemporaneo.html",
  },
  {
    nombre: "Atlas romano",
    href: "/page/Época de Jesús/contexto-historico.html",
  },
  {
    nombre: "Expediente del Sanedrín",
    href: "/page/Época de Jesús/grupos-religiosos.html",
  },
  {
    nombre: "Mercado de Cafarnaúm",
    href: "/page/Época de Jesús/recursos-academicos.html",
  },
  { nombre: "El ágora", href: "/page/Época de Jesús/apologia-cristiana.html" },
];

interface Props {
  /** Ruta de la página actual, para marcarla en el menú. */
  actual: string;
}

/**
 * Encabezado de las páginas de contenido: logo y menú del sitio.
 * Es el mismo HTML que tenían las páginas viejas (header, .logo, .nav-toggle,
 * .nav-backdrop, nav con .sub-menu), así cada página lo pinta con su propio CSS.
 * En Época de Jesús añade debajo una franja con las cinco páginas de la sección;
 * cada página da sus colores con --franja y --franja-acento.
 */
export function EncabezadoSitio({ actual }: Props) {
  const [abierto, setAbierto] = useState(false);
  const [grupoAbierto, setGrupoAbierto] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  const cerrar = () => setAbierto(false);
  useClicFuera([nav, boton], abierto, cerrar);

  // En el celular, tocar un grupo abre su lista en vez de seguir el enlace.
  const alClicGrupo = (evento: MouseEvent, titulo: string) => {
    evento.preventDefault();
    if (window.innerWidth > ANCHO_MOVIL) return;
    setGrupoAbierto((g) => (g === titulo ? null : titulo));
  };

  const enEpoca = EPOCA_DE_JESUS.some((p) => p.href === actual);
  const franja = useRef<HTMLUListElement>(null);

  // En el celular la franja se desliza: deja a la vista la página actual.
  useEffect(() => {
    const lista = franja.current;
    const activo = lista?.querySelector<HTMLElement>('[aria-current="page"]');
    if (lista && activo)
      lista.scrollLeft =
        activo.offsetLeft - (lista.clientWidth - activo.offsetWidth) / 2;
  }, []);

  return (
    <>
      <header>
        <div className="container header-content">
          <a href="/" className="logo">
            <img src="/images/EMD.png?v=2" alt="Logo EMD" />
            <div className="logo-text">
              Ministerio <span>"La Gloria es del Señor"</span>
            </div>
          </a>
          <button
            ref={boton}
            className="nav-toggle"
            aria-label="Menú"
            aria-expanded={abierto}
            onClick={() => setAbierto((a) => !a)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{ width: "1.3rem", height: "1.3rem" }}
            >
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </button>
          <div
            className={`nav-backdrop${abierto ? " active" : ""}`}
            onClick={cerrar}
          />

          <nav ref={nav} className={abierto ? "active" : undefined}>
            <ul>
              <li>
                <a href="/">Inicio</a>
              </li>
              {MENU_SITIO.map((grupo) => (
                <li
                  key={grupo.titulo}
                  className={`menu-item-has-children${grupoAbierto === grupo.titulo ? " active" : ""}${grupo.enlaces.some((e) => e.href === actual) ? " grupo-actual" : ""}`}
                >
                  <a href="#" onClick={(e) => alClicGrupo(e, grupo.titulo)}>
                    {grupo.titulo}
                  </a>
                  <ul className="sub-menu">
                    {grupo.enlaces.map((enlace) => (
                      <li key={enlace.href}>
                        <a
                          href={enlace.href}
                          className={
                            enlace.href === actual ? "active" : undefined
                          }
                          aria-current={
                            enlace.href === actual ? "page" : undefined
                          }
                          onClick={cerrar}
                        >
                          {enlace.texto}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      {enEpoca && (
        <div
          className="franja-seccion"
          role="navigation"
          aria-label="Páginas de Época de Jesús"
        >
          <div className="container franja-contenido">
            <span className="franja-titulo">Época de Jesús</span>
            <ul ref={franja}>
              {EPOCA_DE_JESUS.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    aria-current={p.href === actual ? "page" : undefined}
                  >
                    {p.nombre}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
