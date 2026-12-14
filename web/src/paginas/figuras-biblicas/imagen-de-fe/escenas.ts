// Las 125 escenas de la Galería bíblica (antes javascript/imagen-de-fe-data.js).

export interface Escena {
  id: number
  title: string
  testament: 'AT' | 'NT'
  category: string
  reference: string
  description: string
  /** Búsqueda que se usó para documentar la escena (no se muestra). */
  query: string
  size: 'wide' | 'tall' | 'standard'
}

export const ESCENAS: Escena[] = [
    {
        id: 1,
        title: "La creación de la luz",
        testament: "AT",
        category: "Orígenes",
        reference: "Génesis 1:1 al 5",
        description: "Dios irrumpe en las tinieblas con su palabra creadora y separa la luz de la oscuridad. La escena abre el relato bíblico con orden, propósito y vida.",
        query: "Creation of light Genesis painting",
        size: "wide"
    },
    {
        id: 2,
        title: "La creación de Adán",
        testament: "AT",
        category: "Orígenes",
        reference: "Génesis 2:7",
        description: "Dios forma al ser humano del polvo de la tierra y sopla en él aliento de vida, afirmando su dignidad como criatura hecha a imagen divina.",
        query: "Creation of Adam biblical painting",
        size: "tall"
    },
    {
        id: 3,
        title: "El jardín del Edén",
        testament: "AT",
        category: "Orígenes",
        reference: "Génesis 2:8 al 25",
        description: "Adán y Eva habitan el huerto en armonía con Dios, entre árboles, ríos y criaturas. Es la imagen bíblica de la comunión original.",
        query: "Garden of Eden Adam Eve painting",
        size: "standard"
    },
    {
        id: 4,
        title: "La caída",
        testament: "AT",
        category: "Orígenes",
        reference: "Génesis 3:1 al 13",
        description: "La serpiente engaña y la humanidad desobedece. La escena retrata la entrada del pecado, la vergüenza y la ruptura de la confianza.",
        query: "Fall of Man Adam Eve painting",
        size: "standard"
    },
    {
        id: 5,
        title: "La expulsión del Edén",
        testament: "AT",
        category: "Orígenes",
        reference: "Génesis 3:22 al 24",
        description: "Adán y Eva dejan el jardín bajo la consecuencia de su decisión. Aun en el juicio, el relato conserva la promesa de redención futura.",
        query: "Expulsion from Garden of Eden painting",
        size: "tall"
    },
    {
        id: 6,
        title: "Caín y Abel",
        testament: "AT",
        category: "Orígenes",
        reference: "Génesis 4:1 al 16",
        description: "Dos hermanos presentan ofrendas, pero los celos de Caín desembocan en la primera violencia fratricida registrada en las Escrituras.",
        query: "Cain and Abel offerings painting",
        size: "standard"
    },
    {
        id: 7,
        title: "Noé construye el arca",
        testament: "AT",
        category: "Orígenes",
        reference: "Génesis 6:9 al 22",
        description: "Noé responde con obediencia a una advertencia que nadie más podía ver. El arca se convierte en refugio en medio del juicio.",
        query: "Noah building the ark painting",
        size: "wide"
    },
    {
        id: 8,
        title: "El diluvio",
        testament: "AT",
        category: "Orígenes",
        reference: "Génesis 7:11 al 24",
        description: "Las aguas cubren la tierra mientras el arca preserva a la familia de Noé y a los animales, una escena de juicio y misericordia.",
        query: "Great Flood Noah ark painting",
        size: "standard"
    },
    {
        id: 9,
        title: "El pacto del arcoíris",
        testament: "AT",
        category: "Orígenes",
        reference: "Génesis 9:8 al 17",
        description: "Después de la tormenta, Dios coloca el arco en las nubes como señal visible de su pacto con Noé y con toda criatura viviente.",
        query: "Noah rainbow covenant painting",
        size: "wide"
    },
    {
        id: 10,
        title: "La torre de Babel",
        testament: "AT",
        category: "Orígenes",
        reference: "Génesis 11:1 al 9",
        description: "La humanidad levanta una ciudad y una torre para hacerse un nombre. Dios confunde sus lenguas y dispersa a los pueblos.",
        query: "Tower of Babel Bruegel painting",
        size: "tall"
    },
    {
        id: 11,
        title: "El llamado de Abraham",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 12:1 al 9",
        description: "Abram deja su tierra confiando en una promesa: Dios hará de él una gran nación y bendecirá por medio suyo a todas las familias.",
        query: "Calling of Abraham biblical painting",
        size: "standard"
    },
    {
        id: 12,
        title: "La promesa bajo las estrellas",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 15:1 al 6",
        description: "Dios lleva a Abraham fuera de su tienda y le muestra un cielo incontable. La multitud de estrellas ilustra la descendencia prometida.",
        query: "Abraham counting stars biblical art",
        size: "wide"
    },
    {
        id: 13,
        title: "Agar e Ismael en el desierto",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 21:14 al 21",
        description: "Sin agua y sin fuerzas, Agar clama en el desierto. Dios escucha al muchacho, abre sus ojos a un pozo y sostiene su futuro.",
        query: "Hagar and Ishmael in desert painting",
        size: "tall"
    },
    {
        id: 14,
        title: "Abraham e Isaac en Moriah",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 22:1 al 19",
        description: "Abraham sube al monte con Isaac y confía en la provisión de Dios. Un carnero aparece como sustituto en el momento decisivo.",
        query: "Sacrifice of Isaac Rembrandt painting",
        size: "standard"
    },
    {
        id: 15,
        title: "Rebeca junto al pozo",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 24:10 al 27",
        description: "La hospitalidad de Rebeca confirma la respuesta a la oración del siervo de Abraham y prepara su encuentro con Isaac.",
        query: "Rebecca at the well biblical painting",
        size: "standard"
    },
    {
        id: 16,
        title: "La escalera de Jacob",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 28:10 al 22",
        description: "Jacob duerme a la intemperie y sueña con una escalera que une cielo y tierra. Allí recibe la promesa de la presencia de Dios.",
        query: "Jacob's Ladder biblical painting",
        size: "tall"
    },
    {
        id: 17,
        title: "Jacob lucha con el ángel",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 32:22 al 32",
        description: "A solas junto al Jaboc, Jacob lucha hasta el amanecer y sale herido, bendecido y con un nuevo nombre: Israel.",
        query: "Jacob wrestling with angel painting",
        size: "wide"
    },
    {
        id: 18,
        title: "José y la túnica de colores",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 37:1 al 11",
        description: "La túnica especial y los sueños de José despiertan el resentimiento de sus hermanos, iniciando una historia de dolor y providencia.",
        query: "Joseph coat of many colors painting",
        size: "standard"
    },
    {
        id: 19,
        title: "José vendido por sus hermanos",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 37:23 al 36",
        description: "Los hermanos de José lo entregan a mercaderes camino a Egipto. Lo que parece abandono se convertirá en instrumento de preservación.",
        query: "Joseph sold by his brothers painting",
        size: "wide"
    },
    {
        id: 20,
        title: "José interpreta los sueños de Faraón",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 41:14 al 40",
        description: "Llamado desde la prisión, José explica los años de abundancia y hambre, y propone una respuesta sabia para toda la nación.",
        query: "Joseph interpreting Pharaoh dreams painting",
        size: "tall"
    },
    {
        id: 21,
        title: "José se revela a sus hermanos",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 45:1 al 15",
        description: "José deja de ocultar su identidad y abraza a quienes lo vendieron. El perdón transforma la historia familiar y reconoce la providencia divina.",
        query: "Joseph reveals himself to brothers painting",
        size: "standard"
    },
    {
        id: 22,
        title: "Moisés rescatado del Nilo",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Éxodo 2:1 al 10",
        description: "Una cesta entre los juncos protege al niño hebreo. La hija de Faraón lo encuentra y, sin saberlo, preserva al futuro libertador de Israel.",
        query: "Finding of Moses river painting",
        size: "wide"
    },
    {
        id: 23,
        title: "La zarza ardiente",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Éxodo 3:1 al 15",
        description: "En Horeb, Moisés contempla una zarza que arde sin consumirse. Dios revela su nombre y lo envía a liberar a su pueblo.",
        query: "Moses burning bush painting",
        size: "tall"
    },
    {
        id: 24,
        title: "La primera Pascua",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Éxodo 12:1 al 32",
        description: "Las familias de Israel comen el cordero preparadas para partir. La sangre en los dinteles marca una noche de liberación y memoria.",
        query: "First Passover Exodus painting",
        size: "standard"
    },
    {
        id: 25,
        title: "El cruce del mar Rojo",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Éxodo 14:13 al 31",
        description: "El mar se abre ante Israel y ofrece un camino donde no lo había. La liberación de Egipto alcanza su imagen más memorable.",
        query: "Crossing of the Red Sea Moses painting",
        size: "wide"
    },
    {
        id: 26,
        title: "El maná en el desierto",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Éxodo 16:1 al 36",
        description: "Cada mañana aparece alimento sobre el campamento. Israel aprende a recibir la provisión diaria sin acumular para el día siguiente.",
        query: "Gathering manna in desert painting",
        size: "standard"
    },
    {
        id: 27,
        title: "Agua de la roca",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Éxodo 17:1 al 7",
        description: "En medio de la sed y la queja, brota agua de la roca. Dios sostiene a su pueblo aun cuando su confianza vacila.",
        query: "Moses strikes rock water painting",
        size: "standard"
    },
    {
        id: 28,
        title: "Los diez mandamientos",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Éxodo 19:16 al 20:21",
        description: "La montaña humea mientras Moisés recibe las palabras del pacto. La ley ordena la relación de Israel con Dios y con el prójimo.",
        query: "Moses Ten Commandments Mount Sinai painting",
        size: "tall"
    },
    {
        id: 29,
        title: "El becerro de oro",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Éxodo 32:1 al 35",
        description: "Mientras Moisés permanece en el monte, el pueblo fabrica un ídolo. La escena contrasta la fidelidad del pacto con la impaciencia humana.",
        query: "Adoration of the Golden Calf painting",
        size: "wide"
    },
    {
        id: 30,
        title: "El tabernáculo en el desierto",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Éxodo 40:17 al 38",
        description: "La nube cubre la tienda de reunión y la gloria de Dios llena el santuario móvil, señal de su presencia en medio del campamento.",
        query: "Tabernacle in wilderness biblical illustration",
        size: "wide"
    },
    {
        id: 31,
        title: "La serpiente de bronce",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Números 21:4 al 9",
        description: "Moisés levanta una serpiente de bronce y quienes la miran viven. Jesús retomará esta imagen para explicar su propia exaltación.",
        query: "Brazen Serpent Moses painting",
        size: "tall"
    },
    {
        id: 32,
        title: "Balaam y su asna",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Números 22:21 al 35",
        description: "El animal percibe al mensajero que el profeta no ve. La escena invierte las expectativas y confronta la ceguera espiritual de Balaam.",
        query: "Balaam and the Ass Rembrandt painting",
        size: "standard"
    },
    {
        id: 33,
        title: "Israel cruza el Jordán",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "Josué 3:7 al 17",
        description: "Los sacerdotes avanzan con el arca y las aguas se detienen. Una nueva generación entra en la tierra prometida por camino seco.",
        query: "Israelites crossing Jordan Ark painting",
        size: "wide"
    },
    {
        id: 34,
        title: "La caída de Jericó",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "Josué 6:1 al 27",
        description: "Tras siete días de marcha, suenan las trompetas y el pueblo grita. Las murallas ceden ante una estrategia basada en obediencia.",
        query: "Fall of Jericho biblical painting",
        size: "wide"
    },
    {
        id: 35,
        title: "Gedeón y el vellón",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "Jueces 6:36 al 40",
        description: "Gedeón pide una señal antes de enfrentar a Madián. El vellón mojado y luego seco acompaña su frágil proceso de confianza.",
        query: "Gideon fleece biblical painting",
        size: "standard"
    },
    {
        id: 36,
        title: "Rut espiga en el campo de Booz",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "Rut 2:1 al 23",
        description: "La viuda extranjera recoge lo que dejan los segadores. Su lealtad y la generosidad de Booz abren una historia de redención familiar.",
        query: "Ruth gleaning field Boaz painting",
        size: "tall"
    },
    {
        id: 37,
        title: "El llamado del joven Samuel",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "1 Samuel 3:1 al 21",
        description: "En la quietud del santuario, Samuel escucha su nombre y aprende a responder: «Habla, que tu siervo oye».",
        query: "Samuel called by God Eli painting",
        size: "standard"
    },
    {
        id: 38,
        title: "David y Goliat",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "1 Samuel 17:32 al 51",
        description: "Un pastor joven enfrenta al guerrero filisteo con una honda y una confianza radical en Dios. La victoria redefine la fuerza.",
        query: "David and Goliath painting biblical",
        size: "tall"
    },
    {
        id: 39,
        title: "La sabiduría de Salomón",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "1 Reyes 3:16 al 28",
        description: "Dos mujeres reclaman al mismo niño. La decisión de Salomón revela la verdad y hace visible una sabiduría orientada a la justicia.",
        query: "Judgment of Solomon painting",
        size: "wide"
    },
    {
        id: 40,
        title: "Elías en el monte Carmelo",
        testament: "AT",
        category: "Profetas y Exilio",
        reference: "1 Reyes 18:20 al 39",
        description: "Ante el pueblo reunido, fuego desciende sobre el altar empapado. La confrontación llama a Israel a abandonar una lealtad dividida.",
        query: "Elijah Mount Carmel fire painting",
        size: "wide"
    },
    {
        id: 41,
        title: "Ester ante el rey",
        testament: "AT",
        category: "Profetas y Exilio",
        reference: "Ester 5:1 al 8",
        description: "Ester entra sin ser llamada, arriesgando su vida para interceder por su pueblo. El cetro extendido abre paso a la liberación.",
        query: "Esther before Ahasuerus painting",
        size: "tall"
    },
    {
        id: 42,
        title: "Daniel en el foso de los leones",
        testament: "AT",
        category: "Profetas y Exilio",
        reference: "Daniel 6:10 al 23",
        description: "Daniel mantiene su oración a pesar del decreto real. En el foso, Dios cierra la boca de los leones y preserva a su siervo.",
        query: "Daniel in lions den painting",
        size: "wide"
    },
    {
        id: 43,
        title: "Jonás y el gran pez",
        testament: "AT",
        category: "Profetas y Exilio",
        reference: "Jonás 1:17 al 2:10",
        description: "Desde las profundidades, Jonás ora y reconoce que la salvación pertenece a Dios. El gran pez lo devuelve a su misión.",
        query: "Jonah and the whale biblical painting",
        size: "standard"
    },
    {
        id: 44,
        title: "La anunciación",
        testament: "NT",
        category: "Nacimiento e infancia",
        reference: "Lucas 1:26 al 38",
        description: "Gabriel anuncia a María que dará a luz al Hijo del Altísimo. Su respuesta humilde recibe una misión que cambiará la historia.",
        query: "Annunciation Gabriel Mary painting",
        size: "tall"
    },
    {
        id: 45,
        title: "El nacimiento de Jesús",
        testament: "NT",
        category: "Nacimiento e infancia",
        reference: "Lucas 2:1 al 20",
        description: "En Belén, Jesús nace en humildad y es acostado en un pesebre. Los pastores llegan después de escuchar el anuncio angelical.",
        query: "Nativity shepherds painting",
        size: "wide"
    },
    {
        id: 46,
        title: "La adoración de los magos",
        testament: "NT",
        category: "Nacimiento e infancia",
        reference: "Mateo 2:1 al 12",
        description: "Visitantes de Oriente siguen la estrella hasta el niño y ofrecen oro, incienso y mirra, reconociendo una realeza inesperada.",
        query: "Adoration of the Magi painting",
        size: "standard"
    },
    {
        id: 47,
        title: "La huida a Egipto",
        testament: "NT",
        category: "Nacimiento e infancia",
        reference: "Mateo 2:13 al 15",
        description: "José protege a María y al niño ante la amenaza de Herodes. La familia se convierte en refugiada y encuentra resguardo en Egipto.",
        query: "Flight into Egypt painting holy family",
        size: "wide"
    },
    {
        id: 48,
        title: "Jesús entre los maestros",
        testament: "NT",
        category: "Nacimiento e infancia",
        reference: "Lucas 2:41 al 52",
        description: "A los doce años, Jesús escucha y pregunta en el templo. Quienes lo oyen se sorprenden de su comprensión y sus respuestas.",
        query: "Christ among Doctors temple painting",
        size: "standard"
    },
    {
        id: 49,
        title: "El bautismo de Jesús",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Mateo 3:13 al 17",
        description: "Jesús entra en el Jordán, el Espíritu desciende como paloma y la voz del Padre declara su identidad como Hijo amado.",
        query: "Baptism of Christ Jordan painting",
        size: "tall"
    },
    {
        id: 50,
        title: "La tentación en el desierto",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Mateo 4:1 al 11",
        description: "Después de cuarenta días de ayuno, Jesús enfrenta tres tentaciones y responde a cada una afirmándose en la palabra de Dios.",
        query: "Temptation of Christ wilderness painting",
        size: "wide"
    },
    {
        id: 51,
        title: "El llamado de los pescadores",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Mateo 4:18 al 22",
        description: "A la orilla del mar de Galilea, Jesús invita a Pedro, Andrés, Jacobo y Juan a dejar sus redes y seguirlo.",
        query: "Calling of Peter and Andrew painting",
        size: "standard"
    },
    {
        id: 52,
        title: "Las bodas de Caná",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Juan 2:1 al 11",
        description: "Cuando falta el vino en una boda, Jesús transforma el agua de seis tinajas y manifiesta por primera vez su gloria a los discípulos.",
        query: "Wedding at Cana painting",
        size: "wide"
    },
    {
        id: 53,
        title: "El sermón del monte",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Mateo 5 al 7",
        description: "Jesús enseña a la multitud sobre el reino, la justicia, la oración y el amor a los enemigos desde la ladera de una montaña.",
        query: "Sermon on the Mount painting",
        size: "wide"
    },
    {
        id: 54,
        title: "Jesús calma la tormenta",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Marcos 4:35 al 41",
        description: "Mientras la barca se llena de agua, Jesús ordena al viento y al mar que callen. El temor de los discípulos se vuelve asombro.",
        query: "Christ in storm on Sea of Galilee painting",
        size: "standard"
    },
    {
        id: 55,
        title: "La multiplicación de los panes",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Juan 6:1 al 15",
        description: "Cinco panes y dos peces pasan por las manos de Jesús y alimentan a una multitud. La abundancia nace de una ofrenda pequeña.",
        query: "Miracle loaves fishes painting",
        size: "wide"
    },
    {
        id: 56,
        title: "La mujer junto al pozo",
        testament: "NT",
        category: "Parábolas y encuentros",
        reference: "Juan 4:1 al 42",
        description: "Jesús conversa con una mujer samaritana y atraviesa barreras sociales y religiosas. La promesa del agua viva transforma su testimonio.",
        query: "Christ Samaritan woman at well painting",
        size: "tall"
    },
    {
        id: 57,
        title: "El paralítico bajado por el techo",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Marcos 2:1 al 12",
        description: "Cuatro amigos abren el techo para acercar al enfermo a Jesús. La escena une fe perseverante, perdón y restauración física.",
        query: "Healing paralytic lowered through roof painting",
        size: "standard"
    },
    {
        id: 58,
        title: "La hija de Jairo",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Marcos 5:21 al 43",
        description: "Jesús entra en una casa marcada por el duelo, toma de la mano a la niña y la llama a levantarse ante el asombro de su familia.",
        query: "Raising daughter of Jairus painting",
        size: "tall"
    },
    {
        id: 59,
        title: "El buen samaritano",
        testament: "NT",
        category: "Parábolas y encuentros",
        reference: "Lucas 10:25 al 37",
        description: "Un extranjero se detiene ante el herido que otros evitaron. La parábola redefine al prójimo mediante una misericordia concreta.",
        query: "Good Samaritan painting biblical",
        size: "standard"
    },
    {
        id: 60,
        title: "El regreso del hijo pródigo",
        testament: "NT",
        category: "Parábolas y encuentros",
        reference: "Lucas 15:11 al 32",
        description: "El padre corre a recibir al hijo que vuelve sin méritos. El abrazo y la fiesta convierten la parábola en una imagen inolvidable de gracia.",
        query: "Return of the Prodigal Son Rembrandt painting",
        size: "wide"
    },
    {
        id: 61,
        title: "Zaqueo en el sicómoro",
        testament: "NT",
        category: "Parábolas y encuentros",
        reference: "Lucas 19:1 al 10",
        description: "Un recaudador sube a un árbol para ver a Jesús entre la multitud. Jesús lo llama por nombre y visita su casa.",
        query: "Zacchaeus sycamore tree painting",
        size: "tall"
    },
    {
        id: 62,
        title: "La transfiguración",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Mateo 17:1 al 8",
        description: "En lo alto del monte, el rostro de Jesús resplandece y aparecen Moisés y Elías. Los discípulos contemplan por un instante su gloria.",
        query: "Transfiguration of Jesus painting",
        size: "wide"
    },
    {
        id: 63,
        title: "La resurrección de Lázaro",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Juan 11:1 al 44",
        description: "Frente a la tumba y al dolor de la familia, Jesús llama a Lázaro por su nombre. El muerto sale aún envuelto en vendas.",
        query: "Raising of Lazarus painting",
        size: "wide"
    },
    {
        id: 64,
        title: "La entrada en Jerusalén",
        testament: "NT",
        category: "Pasión y resurrección",
        reference: "Mateo 21:1 al 11",
        description: "Jesús entra montado en un asno mientras la multitud extiende mantos y ramas. La celebración anuncia al rey humilde.",
        query: "Triumphal Entry into Jerusalem painting",
        size: "standard"
    },
    {
        id: 65,
        title: "Jesús lava los pies",
        testament: "NT",
        category: "Pasión y resurrección",
        reference: "Juan 13:1 al 17",
        description: "El Maestro toma la tarea del siervo y lava los pies de sus discípulos. El gesto convierte el amor en modelo de liderazgo.",
        query: "Christ washing disciples feet painting",
        size: "standard"
    },
    {
        id: 66,
        title: "La última cena",
        testament: "NT",
        category: "Pasión y resurrección",
        reference: "Lucas 22:14 al 23",
        description: "Jesús comparte el pan y la copa con los doce, interpreta su muerte cercana y entrega a la comunidad una memoria viva.",
        query: "Last Supper painting",
        size: "wide"
    },
    {
        id: 67,
        title: "La oración en Getsemaní",
        testament: "NT",
        category: "Pasión y resurrección",
        reference: "Mateo 26:36 al 46",
        description: "En la noche del huerto, Jesús ora con angustia mientras los discípulos duermen. Su obediencia permanece en medio del sufrimiento.",
        query: "Agony in the Garden Gethsemane painting",
        size: "tall"
    },
    {
        id: 68,
        title: "Jesús ante Pilato",
        testament: "NT",
        category: "Pasión y resurrección",
        reference: "Juan 18:28 al 19:16",
        description: "El prisionero y el gobernador hablan de reino, verdad y autoridad. La presión de la multitud conduce a la sentencia.",
        query: "Christ before Pilate Ecce Homo painting",
        size: "standard"
    },
    {
        id: 69,
        title: "La crucifixión",
        testament: "NT",
        category: "Pasión y resurrección",
        reference: "Juan 19:17 al 30",
        description: "En el Gólgota, Jesús entrega su vida. La escena central de la pasión reúne sufrimiento, perdón y consumación de su misión.",
        query: "Crucifixion of Jesus painting",
        size: "tall"
    },
    {
        id: 70,
        title: "El entierro de Jesús",
        testament: "NT",
        category: "Pasión y resurrección",
        reference: "Juan 19:38 al 42",
        description: "José de Arimatea y Nicodemo preparan el cuerpo y lo colocan en una tumba nueva antes del inicio del sábado.",
        query: "Entombment of Christ painting",
        size: "wide"
    },
    {
        id: 71,
        title: "La tumba vacía",
        testament: "NT",
        category: "Pasión y resurrección",
        reference: "Lucas 24:1 al 12",
        description: "Al amanecer, las mujeres encuentran la piedra removida y reciben el anuncio: Jesús no está entre los muertos; ha resucitado.",
        query: "Women at empty tomb resurrection painting",
        size: "wide"
    },
    {
        id: 72,
        title: "La ascensión",
        testament: "NT",
        category: "Iglesia primitiva",
        reference: "Hechos 1:6 al 11",
        description: "Jesús bendice a sus discípulos y es elevado ante sus ojos. Ellos quedan enviados como testigos hasta los confines de la tierra.",
        query: "Ascension of Christ painting",
        size: "tall"
    },
    {
        id: 73,
        title: "Pentecostés",
        testament: "NT",
        category: "Iglesia primitiva",
        reference: "Hechos 2:1 al 13",
        description: "El Espíritu Santo llena la casa, aparecen lenguas como de fuego y los discípulos anuncian las maravillas de Dios en muchos idiomas.",
        query: "Pentecost descent Holy Spirit painting",
        size: "wide"
    },
    {
        id: 74,
        title: "La conversión de Saulo",
        testament: "NT",
        category: "Iglesia primitiva",
        reference: "Hechos 9:1 al 19",
        description: "Una luz detiene al perseguidor camino a Damasco. El encuentro con Jesús cambia su dirección y lo convierte en testigo del evangelio.",
        query: "Conversion of Saint Paul road Damascus painting",
        size: "standard"
    },
    {
        id: 75,
        title: "La nueva Jerusalén",
        testament: "NT",
        category: "Apocalipsis",
        reference: "Apocalipsis 21:1 al 27",
        description: "La visión final presenta cielo y tierra renovados, la ciudad iluminada por la gloria de Dios y la promesa de que el dolor terminará.",
        query: "New Jerusalem Revelation biblical art",
        size: "wide"
    },
    {
        id: 76,
        title: "Abraham rescata a Lot",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 14:14 al 16",
        description: "Abraham reúne a los hombres preparados de su casa, persigue a los reyes invasores y libera a Lot junto con los cautivos y sus bienes.",
        query: "Abraham rescues Lot Genesis 14 biblical painting",
        size: "wide"
    },
    {
        id: 77,
        title: "La batalla de Refidim",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Éxodo 17:8 al 13",
        description: "Josué combate contra Amalec mientras Moisés intercede desde la colina. Aarón y Hur sostienen sus manos hasta la victoria de Israel.",
        query: "Moses Aaron Hur battle Rephidim painting",
        size: "wide"
    },
    {
        id: 78,
        title: "La victoria sobre Sehón",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Números 21:21 al 25",
        description: "Después de que Sehón niega el paso, Israel enfrenta al ejército amorreo en Jahaza y ocupa sus ciudades al este del Jordán.",
        query: "Israel defeats Sihon Amorites biblical painting",
        size: "standard"
    },
    {
        id: 79,
        title: "La emboscada de Hai",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "Josué 8:18 al 23",
        description: "Josué extiende su jabalina hacia Hai y da la señal para que las tropas ocultas entren en la ciudad y completen la estrategia.",
        query: "Joshua ambush Ai javelin biblical painting",
        size: "wide"
    },
    {
        id: 80,
        title: "El sol se detiene en Gabaón",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "Josué 10:6 al 14",
        description: "Josué clama delante de Israel y la luz del día se prolonga mientras el pueblo defiende a Gabaón frente a la coalición amorrea.",
        query: "Joshua sun stands still Gibeon painting",
        size: "wide"
    },
    {
        id: 81,
        title: "La batalla junto a Merom",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "Josué 11:1 al 9",
        description: "Josué sorprende a la gran coalición del norte junto a las aguas de Merom y vence a un ejército equipado con numerosos carros.",
        query: "Joshua battle waters of Merom painting",
        size: "standard"
    },
    {
        id: 82,
        title: "Débora y Barac",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "Jueces 4:6 al 16",
        description: "Débora anima a Barac a descender del monte Tabor. La tormenta convierte los carros de Sísara en una desventaja y abre paso a la liberación.",
        query: "Deborah Barak Sisera battle painting",
        size: "wide"
    },
    {
        id: 83,
        title: "Los trescientos de Gedeón",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "Jueces 7:16 al 22",
        description: "Gedeón rodea el campamento de Madián con solo trescientos hombres. Las trompetas, las vasijas rotas y las antorchas desatan la confusión.",
        query: "Gideon three hundred torches trumpets painting",
        size: "wide"
    },
    {
        id: 84,
        title: "Jefté vence a los amonitas",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "Jueces 11:29 al 33",
        description: "El Espíritu del Señor viene sobre Jefté, quien cruza Galaad y derrota a los amonitas que oprimían a Israel.",
        query: "Jephthah defeats Ammonites biblical painting",
        size: "standard"
    },
    {
        id: 85,
        title: "Sansón en Lehi",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "Jueces 15:14 al 17",
        description: "Sansón rompe las cuerdas que lo ataban y enfrenta a los filisteos con una quijada, convirtiendo un objeto humilde en instrumento de liberación.",
        query: "Samson jawbone Lehi biblical painting",
        size: "standard"
    },
    {
        id: 86,
        title: "Jonatán sube al peñasco",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "1 Samuel 14:6 al 15",
        description: "Jonatán y su escudero escalan hacia el puesto filisteo confiando en que Dios puede salvar con muchos o con pocos.",
        query: "Jonathan armor bearer Philistine outpost painting",
        size: "standard"
    },
    {
        id: 87,
        title: "David conquista Jerusalén",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "2 Samuel 5:6 al 10",
        description: "David toma la fortaleza de Sion y establece allí la ciudad que será el centro del reino y de la adoración de Israel.",
        query: "David captures Jerusalem Zion painting",
        size: "wide"
    },
    {
        id: 88,
        title: "La batalla del bosque de Efraín",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "2 Samuel 18:6 al 8",
        description: "Las fuerzas leales a David enfrentan la rebelión de Absalón en un terreno tan peligroso que el bosque mismo dispersa a los combatientes.",
        query: "battle forest Ephraim Absalom biblical painting",
        size: "standard"
    },
    {
        id: 89,
        title: "La victoria de Josafat",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "2 Crónicas 20:20 al 24",
        description: "Judá marcha con cantores delante del ejército. Mientras alaban a Dios, la coalición enemiga se deshace sin que el pueblo tenga que pelear.",
        query: "Jehoshaphat singers victory biblical painting",
        size: "wide"
    },
    {
        id: 90,
        title: "Jerusalén librada de Asiria",
        testament: "AT",
        category: "Profetas y Exilio",
        reference: "2 Reyes 19:32 al 36",
        description: "Cuando el enorme campamento asirio rodea Jerusalén, Dios responde a la oración de Ezequías y libra la ciudad durante la noche.",
        query: "Hezekiah Assyrian siege Jerusalem angel painting",
        size: "wide"
    },
    {
        id: 91,
        title: "Enoc camina con Dios",
        testament: "AT",
        category: "Orígenes",
        reference: "Génesis 5:21 al 24",
        description: "Enoc vive en comunión con Dios en medio de su generación. Su historia breve deja un testimonio de intimidad, fidelidad y esperanza.",
        query: "Enoch walks with God biblical painting",
        size: "tall"
    },
    {
        id: 92,
        title: "Melquisedec bendice a Abraham",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 14:18 al 20",
        description: "El rey y sacerdote de Salem recibe a Abraham con pan y vino, bendice al patriarca y reconoce al Dios Altísimo como autor de la victoria.",
        query: "Melchizedek blesses Abraham bread wine painting",
        size: "standard"
    },
    {
        id: 93,
        title: "Sara escucha la promesa",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 18:9 al 15",
        description: "Desde la entrada de la tienda, Sara oye que tendrá un hijo. La promesa confronta los límites humanos con la fidelidad de Dios.",
        query: "Sarah hears promise visitors Mamre painting",
        size: "standard"
    },
    {
        id: 94,
        title: "Jacob se reconcilia con Esaú",
        testament: "AT",
        category: "Patriarcas",
        reference: "Génesis 33:1 al 11",
        description: "Después de años de temor y distancia, los hermanos se abrazan. El encuentro transforma una amenaza esperada en una escena de reconciliación.",
        query: "Jacob Esau reconciliation biblical painting",
        size: "wide"
    },
    {
        id: 95,
        title: "El consejo de Jetro",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Éxodo 18:13 al 24",
        description: "Jetro observa el agotamiento de Moisés y le aconseja compartir la responsabilidad con hombres capaces que atiendan las causas del pueblo.",
        query: "Jethro counsels Moses judges painting",
        size: "standard"
    },
    {
        id: 96,
        title: "Los espías regresan de Canaán",
        testament: "AT",
        category: "Éxodo y Ley",
        reference: "Números 13:21 al 27",
        description: "Los exploradores vuelven cargando uvas, granadas e higos. La abundancia confirma la bondad de la tierra que Dios había prometido.",
        query: "spies return Canaan giant grapes painting",
        size: "wide"
    },
    {
        id: 97,
        title: "El pacto en Siquem",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "Josué 24:14 al 28",
        description: "Al final de su vida, Josué reúne a las tribus en Siquem y las llama a escoger con claridad a quién servirán.",
        query: "Joshua covenant Shechem memorial stone painting",
        size: "wide"
    },
    {
        id: 98,
        title: "La oración de Ana",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "1 Samuel 1:9 al 18",
        description: "Ana derrama silenciosamente su angustia delante de Dios en Silo. Elí comprende su dolor y ella sale del santuario con esperanza renovada.",
        query: "Hannah prays Shiloh Eli painting",
        size: "tall"
    },
    {
        id: 99,
        title: "David danza delante del arca",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "2 Samuel 6:12 al 15",
        description: "El arca entra en Jerusalén llevada por los levitas. David celebra con todas sus fuerzas mientras la ciudad se une en adoración y alegría.",
        query: "David dances before ark Jerusalem painting",
        size: "wide"
    },
    {
        id: 100,
        title: "La dedicación del templo",
        testament: "AT",
        category: "Conquista y Reino",
        reference: "1 Reyes 8:10 al 14",
        description: "Salomón ora delante del altar y una nube llena el templo. La gloria de Dios manifiesta que ha escogido habitar en medio de su pueblo.",
        query: "Solomon dedicates temple glory cloud painting",
        size: "wide"
    },
    {
        id: 101,
        title: "Elías llevado en el torbellino",
        testament: "AT",
        category: "Profetas y Exilio",
        reference: "2 Reyes 2:9 al 14",
        description: "Un carro de fuego separa a los dos profetas y Elías asciende en el torbellino. Su manto cae hacia Eliseo como señal de continuidad.",
        query: "Elijah fiery chariot whirlwind Elisha painting",
        size: "tall"
    },
    {
        id: 102,
        title: "Los carros de fuego en Dotán",
        testament: "AT",
        category: "Profetas y Exilio",
        reference: "2 Reyes 6:15 al 17",
        description: "Eliseo pide que los ojos de su criado sean abiertos. Entonces el joven contempla la montaña llena de caballos y carros de fuego.",
        query: "Elisha chariots of fire Dothan painting",
        size: "wide"
    },
    {
        id: 103,
        title: "Dios responde a Job",
        testament: "AT",
        category: "Poesía y sabiduría",
        reference: "Job 38:1 al 7",
        description: "Desde el torbellino, Dios conduce a Job a contemplar la amplitud y el misterio de la creación. La respuesta transforma su perspectiva.",
        query: "God answers Job whirlwind painting",
        size: "wide"
    },
    {
        id: 104,
        title: "La visión de Isaías",
        testament: "AT",
        category: "Profetas y Exilio",
        reference: "Isaías 6:1 al 8",
        description: "Isaías contempla el trono, los serafines y el templo lleno de humo. Purificado por el carbón encendido, responde al llamado de Dios.",
        query: "Isaiah temple vision seraphim coal painting",
        size: "tall"
    },
    {
        id: 105,
        title: "El valle de los huesos secos",
        testament: "AT",
        category: "Profetas y Exilio",
        reference: "Ezequiel 37:1 al 14",
        description: "Ezequiel profetiza sobre un valle sin vida. Los huesos se unen, reciben aliento y se levantan como imagen de la restauración de Israel.",
        query: "Ezekiel valley dry bones restoration painting",
        size: "wide"
    },
    {
        id: 106,
        title: "Juan predica junto al Jordán",
        testament: "NT",
        category: "Nacimiento e infancia",
        reference: "Mateo 3:1 al 12",
        description: "Juan el Bautista llama al arrepentimiento en el desierto y prepara al pueblo para la llegada de aquel que bautizará con el Espíritu Santo.",
        query: "John Baptist preaches Jordan wilderness painting",
        size: "tall"
    },
    {
        id: 107,
        title: "Jesús camina sobre el mar",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Mateo 14:22 al 33",
        description: "En medio del viento y las olas, Jesús se acerca caminando sobre el agua y extiende su mano a Pedro cuando el temor vence su confianza.",
        query: "Jesus walks water Peter storm painting",
        size: "wide"
    },
    {
        id: 108,
        title: "El ciego de nacimiento",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Juan 9:1 al 11",
        description: "Jesús unge los ojos del hombre y lo envía a lavarse en Siloé. Quien nunca había visto regresa con la vista restaurada.",
        query: "Jesus heals man born blind Siloam painting",
        size: "standard"
    },
    {
        id: 109,
        title: "Jesús bendice a los niños",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Marcos 10:13 al 16",
        description: "Jesús recibe a los niños que otros intentaban apartar, los abraza y presenta su confianza como ejemplo del reino de Dios.",
        query: "Jesus blesses children biblical painting",
        size: "wide"
    },
    {
        id: 110,
        title: "Jesús purifica el templo",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Juan 2:13 al 17",
        description: "Jesús vuelca las mesas de los cambistas y expulsa el comercio del recinto, defendiendo la santidad de la casa de su Padre.",
        query: "Jesus cleanses temple money changers painting",
        size: "wide"
    },
    {
        id: 111,
        title: "El buen pastor",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Juan 10:11 al 16",
        description: "Jesús se presenta como el pastor que conoce a sus ovejas, las protege y entrega su vida por ellas para reunirlas en un solo rebaño.",
        query: "Jesus good shepherd biblical painting",
        size: "tall"
    },
    {
        id: 112,
        title: "El camino a Emaús",
        testament: "NT",
        category: "Ministerio de Jesús",
        reference: "Lucas 24:28 al 35",
        description: "Los dos viajeros reconocen al Señor resucitado cuando parte el pan. Entonces comprenden por qué sus corazones ardían en el camino.",
        query: "Jesus Emmaus breaking bread painting",
        size: "standard"
    },
    {
        id: 113,
        title: "El testimonio de Esteban",
        testament: "NT",
        category: "Iglesia primitiva",
        reference: "Hechos 7:54 al 60",
        description: "Esteban contempla el cielo abierto, da testimonio de Jesús y pide perdón por quienes lo atacan. Saulo observa la escena.",
        query: "Stephen sees heaven opened Acts painting",
        size: "wide"
    },
    {
        id: 114,
        title: "Pedro es liberado de la cárcel",
        testament: "NT",
        category: "Iglesia primitiva",
        reference: "Hechos 12:6 al 11",
        description: "Una luz llena la celda, las cadenas caen y un ángel conduce a Pedro más allá de los guardias y de la puerta de hierro.",
        query: "angel frees Peter prison painting",
        size: "tall"
    },
    {
        id: 115,
        title: "Pablo y Silas cantan en prisión",
        testament: "NT",
        category: "Iglesia primitiva",
        reference: "Hechos 16:25 al 34",
        description: "A medianoche, Pablo y Silas oran y cantan. Un terremoto abre las puertas, suelta las cadenas y prepara la conversión del carcelero.",
        query: "Paul Silas prison earthquake painting",
        size: "wide"
    },
    {
        id: 116,
        title: "Cristo entre los candeleros",
        testament: "NT",
        category: "Apocalipsis",
        reference: "Apocalipsis 1:9 al 18",
        description: "Juan contempla al Cristo glorificado en medio de siete candeleros de oro. Su presencia resplandeciente comunica autoridad y consuelo a las iglesias.",
        query: "Christ seven lampstands Revelation painting",
        size: "tall"
    },
    {
        id: 117,
        title: "El trono y los veinticuatro ancianos",
        testament: "NT",
        category: "Apocalipsis",
        reference: "Apocalipsis 4:1 al 11",
        description: "La puerta abierta en el cielo revela el trono rodeado por el arcoíris, el mar de cristal, los seres vivientes y veinticuatro ancianos en adoración.",
        query: "Revelation throne room twenty four elders painting",
        size: "wide"
    },
    {
        id: 118,
        title: "El Cordero y el rollo sellado",
        testament: "NT",
        category: "Apocalipsis",
        reference: "Apocalipsis 5:1 al 14",
        description: "El Cordero recibe el rollo de siete sellos y todo el cielo reconoce que solo él es digno de abrirlo por haber realizado la redención.",
        query: "Lamb seven sealed scroll Revelation painting",
        size: "wide"
    },
    {
        id: 119,
        title: "Los cuatro jinetes",
        testament: "NT",
        category: "Apocalipsis",
        reference: "Apocalipsis 6:1 al 8",
        description: "La apertura de los primeros cuatro sellos pone en marcha a los jinetes sobre caballos blanco, rojo, negro y pálido como signos de juicio.",
        query: "four horsemen Revelation painting",
        size: "wide"
    },
    {
        id: 120,
        title: "La gran multitud",
        testament: "NT",
        category: "Apocalipsis",
        reference: "Apocalipsis 7:9 al 17",
        description: "Una multitud incontable de toda nación adora delante del trono y del Cordero. Sus ropas blancas y palmas anuncian consuelo y victoria.",
        query: "great multitude white robes Revelation painting",
        size: "wide"
    },
    {
        id: 121,
        title: "La mujer y el dragón",
        testament: "NT",
        category: "Apocalipsis",
        reference: "Apocalipsis 12:1 al 6",
        description: "Una mujer vestida del sol aparece con la luna bajo sus pies y una corona de doce estrellas, mientras el gran dragón intenta oponerse al propósito de Dios.",
        query: "woman clothed sun dragon Revelation painting",
        size: "tall"
    },
    {
        id: 122,
        title: "La guerra en el cielo",
        testament: "NT",
        category: "Apocalipsis",
        reference: "Apocalipsis 12:7 al 12",
        description: "Miguel y sus ángeles combaten contra el dragón, que es expulsado del cielo. La escena proclama la victoria del Cordero y del testimonio fiel.",
        query: "Michael war in heaven dragon Revelation painting",
        size: "wide"
    },
    {
        id: 123,
        title: "Los siete ángeles con trompetas",
        testament: "NT",
        category: "Apocalipsis",
        reference: "Apocalipsis 8:1 al 6",
        description: "Tras el silencio celestial, siete ángeles reciben trompetas mientras el incienso de las oraciones asciende desde el altar delante del trono.",
        query: "seven angels trumpets Revelation painting",
        size: "wide"
    },
    {
        id: 124,
        title: "El Jinete fiel y verdadero",
        testament: "NT",
        category: "Apocalipsis",
        reference: "Apocalipsis 19:11 al 16",
        description: "El cielo se abre y Cristo aparece sobre un caballo blanco, seguido por los ejércitos celestiales. Su venida revela justicia, autoridad y victoria definitiva.",
        query: "faithful true rider white horse Revelation painting",
        size: "wide"
    },
    {
        id: 125,
        title: "El río y el árbol de la vida",
        testament: "NT",
        category: "Apocalipsis",
        reference: "Apocalipsis 22:1 al 5",
        description: "El río de agua de vida fluye desde el trono y el árbol da fruto para sanidad. La historia concluye con luz, servicio y comunión eterna.",
        query: "river tree of life Revelation painting",
        size: "wide"
    }
];
