import type { ReactNode } from 'react'

// Las 27 figuras de Cristo de la página, con el texto de cada folio.

export type Categoria = 'personajes' | 'animales' | 'plantas' | 'universo'

export const CATEGORIAS: { id: Categoria; nombre: string; epigrafe: string }[] = [
  {
    id: 'personajes',
    nombre: 'Personajes bíblicos',
    epigrafe:
      '"Y comenzando desde Moisés, y siguiendo por todos los profetas, les declaraba en todas las Escrituras lo que de él decían." Lucas 24:27',
  },
  {
    id: 'animales',
    nombre: 'Animales',
    epigrafe:
      '"Al día siguiente vio Juan a Jesús que venía a él, y dijo: He aquí el Cordero de Dios, que quita el pecado del mundo." Juan 1:29',
  },
  {
    id: 'plantas',
    nombre: 'Plantas y vegetación',
    epigrafe:
      '"Yo soy la vid verdadera, y mi Padre es el labrador. Todo pámpano que en mí no lleva fruto, lo quitará; y todo aquel que lleva fruto, lo limpiará, para que lleve más fruto." Juan 15:1–2',
  },
  {
    id: 'universo',
    nombre: 'Universo y tierra',
    epigrafe:
      '"Yo soy el alfa y la omega, principio y fin, dice el Señor, el que es y que era y que ha de venir, el Todopoderoso." Apocalipsis 1:8',
  },
]

export interface Figura {
  id: string
  categoria: Categoria
  nombre: string
  /** Solo los personajes traen un subtítulo. */
  rol: string
  descripcion: string
  versiculo: string
  referencia: string
  icono: ReactNode
}

export const FIGURAS: Figura[] = [
  {
    id: 'adan',
    categoria: 'personajes',
    nombre: 'Adán',
    rol: 'El primer hombre',
    descripcion:
      'Como primer hombre y cabeza de la humanidad, Adán prefigura a Cristo, el "último Adán" y cabeza de la nueva creación.',
    versiculo:
      'Por tanto, así como el pecado entró en el mundo por un hombre, y por el pecado la muerte, así la muerte pasó a todos los hombres, por cuanto todos pecaron.',
    referencia: 'Romanos 5:12',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
        <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
        <path d="M5 21h14" />
      </svg>
    ),
  },
  {
    id: 'abel',
    categoria: 'personajes',
    nombre: 'Abel',
    rol: 'El sacrificio aceptado',
    descripcion: 'Abel ofreció un sacrificio de sangre que Dios aceptó, prefigurando el sacrificio perfecto de Cristo.',
    versiculo:
      'Y Abel trajo también de los primogénitos de sus ovejas, de lo más gordo de ellas. Y miró Jehová con agrado a Abel y a su ofrenda.',
    referencia: 'Génesis 4:4',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
      </svg>
    ),
  },
  {
    id: 'melquisedec',
    categoria: 'personajes',
    nombre: 'Melquisedec',
    rol: 'Rey y sacerdote',
    descripcion:
      'El rey-sacerdote de Salem que bendijo a Abraham prefigura el doble oficio de Cristo como rey y sumo sacerdote eterno.',
    versiculo: 'Tú eres sacerdote para siempre, según el orden de Melquisedec.',
    referencia: 'Salmo 110:4',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
        <path d="M5 21h14" />
      </svg>
    ),
  },
  {
    id: 'jose',
    categoria: 'personajes',
    nombre: 'José',
    rol: 'El amado y rechazado',
    descripcion:
      'Amado por su padre, rechazado por sus hermanos y exaltado para ser salvador de su familia, José representa a Cristo en muchos aspectos.',
    versiculo:
      'Vosotros pensasteis mal contra mí, mas Dios lo encaminó a bien, para hacer lo que vemos hoy, para mantener en vida a mucho pueblo.',
    referencia: 'Génesis 50:20',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
      </svg>
    ),
  },
  {
    id: 'moises',
    categoria: 'personajes',
    nombre: 'Moisés',
    rol: 'El libertador y mediador',
    descripcion:
      'Moisés liberó a Israel de la esclavitud egipcia y medió entre Dios y el pueblo, como Cristo nos libera del pecado y es nuestro mediador.',
    versiculo: 'Profeta de en medio de ti, de tus hermanos, como yo, te levantará Jehová tu Dios; a él oiréis.',
    referencia: 'Deuteronomio 18:15',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
      </svg>
    ),
  },
  {
    id: 'david',
    categoria: 'personajes',
    nombre: 'David',
    rol: 'El rey según el corazón de Dios',
    descripcion:
      'El rey pastor que gobernó con justicia y venció a Goliat prefigura a Cristo, el buen pastor y descendiente davídico que reina eternamente.',
    versiculo: 'Afirmó Jehová mi reino sobre Israel para siempre, por David mi siervo, a quien yo elegí.',
    referencia: '1 Reyes 8:16',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
      </svg>
    ),
  },
  {
    id: 'el-cordero',
    categoria: 'animales',
    nombre: 'El cordero',
    rol: '',
    descripcion:
      'El cordero era el animal de sacrificio por excelencia en el Antiguo Testamento, especialmente en la Pascua, prefigurando a Cristo como "el Cordero de Dios que quita el pecado del mundo".',
    versiculo: 'Será sin defecto, macho de un año; lo tomaréis de las ovejas o de las cabras.',
    referencia: 'Éxodo 12:5',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" />
      </svg>
    ),
  },
  {
    id: 'el-leon',
    categoria: 'animales',
    nombre: 'El león',
    rol: '',
    descripcion:
      'Símbolo de poder y majestad real, el león prefigura a Cristo como "el León de la tribu de Judá" que reina victorioso sobre sus enemigos.',
    versiculo:
      'Cachorro de león, Judá; de la presa subiste, hijo mío. Se encorvó, se echó como león, así como león viejo: ¿quién lo despertará?',
    referencia: 'Génesis 49:9',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
        <path d="M5 21h14" />
      </svg>
    ),
  },
  {
    id: 'la-serpiente-de-bronce',
    categoria: 'animales',
    nombre: 'La serpiente de bronce',
    rol: '',
    descripcion:
      'La serpiente levantada por Moisés en el desierto para salvar al pueblo prefigura a Cristo levantado en la cruz para nuestra salvación.',
    versiculo:
      'Y como Moisés levantó la serpiente en el desierto, así es necesario que el Hijo del Hombre sea levantado, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.',
    referencia: 'Juan 3:14–15',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m5 12 7-7 7 7" />
        <path d="M12 19V5" />
      </svg>
    ),
  },
  {
    id: 'el-macho-cabrio',
    categoria: 'animales',
    nombre: 'El macho cabrío',
    rol: '',
    descripcion:
      'En el Día de la Expiación, el macho cabrío cargaba simbólicamente con los pecados del pueblo, como Cristo cargó con nuestros pecados.',
    versiculo:
      'Y pondrá Aarón sus dos manos sobre la cabeza del macho cabrío vivo, y confesará sobre él todas las iniquidades de los hijos de Israel.',
    referencia: 'Levítico 16:21',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'la-paloma',
    categoria: 'animales',
    nombre: 'La paloma',
    rol: '',
    descripcion:
      'Símbolo de pureza y paz, la paloma representa al Espíritu Santo que descendió sobre Jesús y que continúa obrando a través de él.',
    versiculo:
      'Y descendió el Espíritu Santo sobre él en forma corporal, como paloma, y vino una voz del cielo que decía: Tú eres mi Hijo amado; en ti tengo complacencia.',
    referencia: 'Lucas 3:22',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14.086 18.412A2 2 0 0112.67 19H5v-7.672a2 2 0 01.586-1.414L11.75 3.75a6 6 0 118.49 8.49z" />
        <path d="M16 8 2 22" />
        <path d="M17.488 15H9" />
      </svg>
    ),
  },
  {
    id: 'el-buey',
    categoria: 'animales',
    nombre: 'El buey',
    rol: '',
    descripcion:
      'Animal de sacrificio y de servicio, representa a Cristo como siervo sufriente que se ofreció a sí mismo por nosotros.',
    versiculo:
      'Porque ni aun el Hijo del Hombre vino para ser servido, sino para servir, y para dar su vida en rescate por muchos.',
    referencia: 'Marcos 10:45',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
      </svg>
    ),
  },
  {
    id: 'la-vid',
    categoria: 'plantas',
    nombre: 'La vid',
    rol: '',
    descripcion:
      'Israel era comparado con una vid, pero Cristo se proclamó a sí mismo como "la vid verdadera" que da vida y sustento a sus ramas.',
    versiculo:
      'Yo soy la vid, vosotros los pámpanos; el que permanece en mí, y yo en él, éste lleva mucho fruto; porque separados de mí nada podéis hacer.',
    referencia: 'Juan 15:5',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    id: 'el-arbol-de-la-vida',
    categoria: 'plantas',
    nombre: 'El árbol de la vida',
    rol: '',
    descripcion:
      'Presente en el Edén y en la nueva Jerusalén, el árbol de la vida representa a Cristo, fuente de vida eterna para todos los que creen en él.',
    versiculo:
      'En medio de la calle de la ciudad, y a uno y otro lado del río, estaba el árbol de la vida, que produce doce frutos, dando cada mes su fruto; y las hojas del árbol eran para la sanidad de las naciones.',
    referencia: 'Apocalipsis 22:2',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8" />
      </svg>
    ),
  },
  {
    id: 'el-grano-de-trigo',
    categoria: 'plantas',
    nombre: 'El grano de trigo',
    rol: '',
    descripcion:
      'El grano que muere para producir fruto representa a Jesús, quien murió para dar vida abundante a muchos.',
    versiculo:
      'De cierto, de cierto os digo, que si el grano de trigo no cae en la tierra y muere, queda solo; pero si muere, lleva mucho fruto.',
    referencia: 'Juan 12:24',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
        <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
        <path d="M5 21h14" />
      </svg>
    ),
  },
  {
    id: 'la-rosa-de-saron',
    categoria: 'plantas',
    nombre: 'La rosa de Sarón',
    rol: '',
    descripcion:
      'Esta flor mencionada en Cantares simboliza la belleza y fragancia de Cristo, que florece incluso en lugares áridos.',
    versiculo: 'Yo soy la rosa de Sarón, y el lirio de los valles.',
    referencia: 'Cantares 2:1',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
      </svg>
    ),
  },
  {
    id: 'el-lirio-de-los-valles',
    categoria: 'plantas',
    nombre: 'El lirio de los valles',
    rol: '',
    descripcion:
      'Símbolo de pureza y humildad, representa a Cristo que creció en humildad y sin pretensiones mundanas.',
    versiculo: 'Como el lirio entre los espinos, así es mi amiga entre las doncellas.',
    referencia: 'Cantares 2:2',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'la-raiz-de-isai',
    categoria: 'plantas',
    nombre: 'La raíz de Isaí',
    rol: '',
    descripcion:
      'Profetizado por Isaías, Cristo es el renuevo que brotaría de la familia de Isaí, padre de David, incluso cuando parecía que esta línea real había sido cortada.',
    versiculo: 'Saldrá una vara del tronco de Isaí, y un vástago retoñará de sus raíces.',
    referencia: 'Isaías 11:1',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
        <path d="M5 21h14" />
      </svg>
    ),
  },
  {
    id: 'el-sol',
    categoria: 'universo',
    nombre: 'El sol',
    rol: '',
    descripcion:
      'Como el sol ilumina y da vida al mundo, Cristo es "el Sol de justicia" que trae luz, verdad y vida al universo espiritual.',
    versiculo: '',
    referencia: 'Malaquías 4:2',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </svg>
    ),
  },
  {
    id: 'la-estrella-de-jacob',
    categoria: 'universo',
    nombre: 'La estrella de Jacob',
    rol: '',
    descripcion:
      'Profetizada por Balaam, esta estrella representa al Mesías que guiaría a su pueblo, como la estrella que guió a los magos a Belén.',
    versiculo: '',
    referencia: 'Números 24:17',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
      </svg>
    ),
  },
  {
    id: 'la-roca',
    categoria: 'universo',
    nombre: 'La roca',
    rol: '',
    descripcion:
      'La roca que dio agua a Israel en el desierto prefigura a Cristo, fuente de agua viva y fundamento inquebrantable de nuestra fe.',
    versiculo: '',
    referencia: '1 Corintios 10:4',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 9h4" />
        <path d="M12 7v5" />
        <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
        <path d="m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9" />
        <path d="M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14" />
      </svg>
    ),
  },
  {
    id: 'el-agua-viva',
    categoria: 'universo',
    nombre: 'El agua viva',
    rol: '',
    descripcion:
      'El agua que brotó de la roca y el agua de la purificación simbolizan a Cristo como fuente de vida espiritual y limpieza del pecado.',
    versiculo: '',
    referencia: 'Juan 4:14',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <path d="M8 16H3v5" />
      </svg>
    ),
  },
  {
    id: 'el-fuego',
    categoria: 'universo',
    nombre: 'El fuego',
    rol: '',
    descripcion:
      'El fuego de la zarza ardiente y la columna de fuego representan la presencia divina de Cristo que guía, purifica y no consume a su pueblo.',
    versiculo: '',
    referencia: 'Éxodo 3:2; 13:21',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
      </svg>
    ),
  },
  {
    id: 'la-nube',
    categoria: 'universo',
    nombre: 'La nube',
    rol: '',
    descripcion:
      'La nube de la presencia divina que guió a Israel simboliza a Cristo como presencia divina entre su pueblo y guía en nuestro peregrinar.',
    versiculo: '',
    referencia: 'Éxodo 13:21',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
      </svg>
    ),
  },
  {
    id: 'el-mana',
    categoria: 'universo',
    nombre: 'El maná',
    rol: '',
    descripcion:
      'El pan del cielo que alimentó a Israel en el desierto prefigura a Cristo como "el pan de vida" que satisface nuestra hambre espiritual.',
    versiculo: '',
    referencia: 'Juan 6:35',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
      </svg>
    ),
  },
  {
    id: 'la-puerta',
    categoria: 'universo',
    nombre: 'La puerta',
    rol: '',
    descripcion:
      'Como la puerta del tabernáculo era el único acceso a la presencia de Dios, Cristo es "la puerta" por la cual tenemos acceso al Padre.',
    versiculo: '',
    referencia: 'Juan 10:9',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    id: 'el-camino',
    categoria: 'universo',
    nombre: 'El camino',
    rol: '',
    descripcion:
      'El camino por el desierto y el camino al lugar santísimo simbolizan a Cristo como "el camino" único hacia la presencia de Dios.',
    versiculo: '',
    referencia: 'Juan 14:6',
    icono: (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" />
        <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" />
        <path d="M16 17h4" />
        <path d="M4 13h4" />
      </svg>
    ),
  },
]
