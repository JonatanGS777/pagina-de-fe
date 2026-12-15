import type { ReactNode } from 'react'

// Los cinco sacrificios. Descripción, versículo y referencias: el texto de la página.
// Material, clase y porciones (Levítico 1 a 7) se añadieron en el rediseño.

export type IdSacrificio = 'holocausto' | 'vegetal' | 'paz' | 'pecado' | 'culpa'
export type Cantidad = 'todo' | 'mucho' | 'parte' | 'nada'

export interface Porcion {
  cantidad: Cantidad
  texto: string
  referencia: string
}

export interface Sacrificio {
  id: IdSacrificio
  titulo: string
  naturaleza: ReactNode
  cumplimiento: string
  versiculo: string
  referencia: string
  icono: ReactNode
  /** Voluntaria y de olor grato (Levítico 1 a 3) u obligatoria por el pecado (Levítico 4 a 6). */
  clase: 'voluntaria' | 'obligatoria'
  material: string
  materialRef: string
  fuego: Porcion
  sacerdote: Porcion
  oferente: Porcion
}

export const SACRIFICIOS: Sacrificio[] = [
  {
    id: 'holocausto',
    titulo: 'El holocausto',
    naturaleza: (
      <>
        El holocausto (heb. <em>olah</em>, "lo que asciende") era una ofrenda totalmente consumida por el fuego,
        simbolizando la entrega total y la propiciación perfecta.
      </>
    ),
    cumplimiento:
      'Prefigura a Cristo en su entrega absoluta al Padre y su carácter de sacrificio propiciatorio aceptable. La completa consunción simbolizaba dedicación total a Dios.',
    versiculo: 'Cristo nos amó y se entregó a sí mismo por nosotros, ofrenda y sacrificio a Dios en olor fragante.',
    referencia: 'Levítico 1:3–4, 9; Efesios 5:2',
    icono: (
      <svg
        className="ic"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        
      >
        <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
      </svg>
    ),
    clase: 'voluntaria',
    material: 'Macho sin defecto: becerro, cordero o cabrito; aves si era pobre',
    materialRef: 'Levítico 1:3, 10, 14',
    fuego: { cantidad: 'todo', texto: 'Todo se quemaba sobre el altar', referencia: 'Levítico 1:9' },
    sacerdote: { cantidad: 'parte', texto: 'Solo la piel', referencia: 'Levítico 7:8' },
    oferente: { cantidad: 'nada', texto: 'Nada', referencia: 'Levítico 1:9' },
  },
  {
    id: 'vegetal',
    titulo: 'La ofrenda vegetal',
    naturaleza: (
      <>
        Compuesta de harina fina, aceite e incienso, sin levadura ni miel. Representaba la vida perfecta sin corrupción,
        ofrecida como tributo de gratitud.
      </>
    ),
    cumplimiento:
      'Prefigura a Cristo en su humanidad perfecta y su ofrecimiento como pan de vida. La ausencia de levadura apunta a la vida sin pecado de Cristo.',
    versiculo: 'Yo soy el pan de vida; el que a mí viene nunca tendrá hambre.',
    referencia: 'Levítico 2:1–3; Juan 6:35',
    icono: (
      <svg
        className="ic"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        
      >
        <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
        <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
        <path d="M5 21h14" />
      </svg>
    ),
    clase: 'voluntaria',
    material: 'Flor de harina con aceite, incienso y sal; sin levadura ni miel',
    materialRef: 'Levítico 2:1, 11, 13',
    fuego: { cantidad: 'parte', texto: 'Un puñado como memorial, con todo el incienso', referencia: 'Levítico 2:2' },
    sacerdote: {
      cantidad: 'mucho',
      texto: 'El resto, comido sin levadura en lugar santo',
      referencia: 'Levítico 6:16',
    },
    oferente: { cantidad: 'nada', texto: 'Nada', referencia: 'Levítico 2:3' },
  },
  {
    id: 'paz',
    titulo: 'El sacrificio de paz',
    naturaleza: (
      <>
        Una comida sagrada compartida entre Dios, el sacerdote y el oferente, simbolizando la paz y comunión restaurada.
      </>
    ),
    cumplimiento:
      'Tipifica a Cristo como nuestro pacificador y mediador de comunión, quien nos reconcilió con el Padre mediante su sangre.',
    versiculo: 'Justificados por la fe, tenemos paz para con Dios por medio de nuestro Señor Jesucristo.',
    referencia: 'Levítico 3:1–5; Romanos 5:1',
    icono: (
      <svg
        className="ic"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        
      >
        <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
      </svg>
    ),
    clase: 'voluntaria',
    material: 'Macho o hembra sin defecto, del ganado o del rebaño',
    materialRef: 'Levítico 3:1, 6, 12',
    fuego: { cantidad: 'parte', texto: 'La grosura, los riñones y el hígado', referencia: 'Levítico 3:3-5' },
    sacerdote: { cantidad: 'parte', texto: 'El pecho mecido y la espaldilla derecha', referencia: 'Levítico 7:31-34' },
    oferente: { cantidad: 'mucho', texto: 'El resto, comido como banquete', referencia: 'Levítico 7:15-16' },
  },
  {
    id: 'pecado',
    titulo: 'Sacrificio por el pecado',
    naturaleza: (
      <>
        Ofrenda expiatoria para pecados involuntarios, donde el inocente cargaba con la culpa de otros mediante la
        imposición de manos.
      </>
    ),
    cumplimiento:
      'El tipo más claro de la muerte expiatoria de Cristo como nuestro sustituto penal, llevando nuestros pecados en su cuerpo.',
    versiculo: 'Jehová cargó en él el pecado de todos nosotros.',
    referencia: 'Levítico 4:3–7; Isaías 53:6',
    icono: (
      <svg
        className="ic"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        
      >
        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
      </svg>
    ),
    clase: 'obligatoria',
    material: 'Según quién pecaba: becerro, macho cabrío o hembra; aves o harina si era pobre',
    materialRef: 'Levítico 4:3, 23, 28; 5:7, 11',
    fuego: { cantidad: 'parte', texto: 'La grosura', referencia: 'Levítico 4:8-10' },
    sacerdote: {
      cantidad: 'mucho',
      texto: 'La carne, comida en lugar santo; si la sangre entraba al santuario, se quemaba fuera del campamento',
      referencia: 'Levítico 6:26, 30',
    },
    oferente: { cantidad: 'nada', texto: 'Nada', referencia: 'Levítico 6:29' },
  },
  {
    id: 'culpa',
    titulo: 'Ofrenda por la culpa',
    naturaleza: (
      <>
        Sacrificio de restitución que requería no solo la ofrenda, sino también la reparación del daño más un 20 %
        adicional.
      </>
    ),
    cumplimiento:
      'Prefigura a Cristo como quien satisface completamente las deudas del pecado y restaura lo que fue quebrantado.',
    versiculo: 'Vino a dar su vida en rescate por muchos.',
    referencia: 'Levítico 5:14–6:7; Marcos 10:45',
    icono: (
      <svg
        className="ic"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    clase: 'obligatoria',
    material: 'Un carnero sin defecto, más la restitución con una quinta parte',
    materialRef: 'Levítico 5:15-16; 6:5',
    fuego: { cantidad: 'parte', texto: 'La grosura', referencia: 'Levítico 7:3-5' },
    sacerdote: { cantidad: 'mucho', texto: 'La carne, comida en lugar santo', referencia: 'Levítico 7:6' },
    oferente: { cantidad: 'nada', texto: 'Nada; además restituía lo dañado más un 20 %', referencia: 'Levítico 6:5' },
  },
]

/** Dos corderos cada día en el holocausto continuo (Números 28:3-4). */
export const CORDEROS_POR_DIA = 2

export const corderos = (anios: number) => Math.round(anios * 365 * CORDEROS_POR_DIA)
