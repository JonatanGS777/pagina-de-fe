/*
 * Lo que la página nueva añade a la vieja, aprobado por el usuario el 18 de diciembre de 2026: enlaces directos a los
 * dos sitios en inglés (antes pasaban por el traductor de Google), medios agrupados por tipo, fechas para la línea de
 * tiempo y los versículos que nombran los resúmenes, en Reina-Valera 1960 (Bible Gateway).
 */
import type { Pasaje } from '../rvr1960'

/** Enlaces directos en lugar de translate.goog; su descripción dice «(en inglés)» en vez de «(versión traducida)». */
export const EN_INGLES: Record<string, string> = {
  'Relevant Magazine': 'https://relevantmagazine.com',
  'Persecution.org': 'https://www.persecution.org',
}

export function medioAlDia<T extends { nombre: string; descripcion: string; url: string }>(m: T): T {
  const directo = EN_INGLES[m.nombre]
  if (!directo) return m
  return { ...m, url: directo, descripcion: m.descripcion.replace('(versión traducida)', '(en inglés)') }
}

/** Los medios por tipo, en el orden de la página vieja dentro de cada grupo. */
export const GRUPOS_MEDIOS: { nombre: string; medios: string[] }[] = [
  {
    nombre: 'Noticias de la iglesia y del mundo',
    medios: [
      'CBN Mundo Cristiano',
      'Noticia Cristiana',
      'Christian Post en Español',
      'Protestante Digital',
      'Gaceta Cristiana',
      'Relevant Magazine',
      'BibliaTodo Noticias',
    ],
  },
  { nombre: 'Iglesia perseguida', medios: ['Puertas Abiertas', 'Persecution.org'] },
]

export const TEMAS = ['Israel', 'Persecución', 'Profecía', 'Iglesia']

const MESES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
]

/** «15 de mayo de 2025» a días desde el 1 de enero de 1970 (en UTC, sin horas). */
export function diaDe(fecha: string) {
  const m = fecha.match(/^(\d{1,2}) de (\w+) de (\d{4})$/)
  if (!m || !MESES.includes(m[2])) throw new Error(`Fecha sin leer: ${fecha}`)
  return Date.UTC(Number(m[3]), MESES.indexOf(m[2]), Number(m[1])) / 86_400_000
}

/** Ancla de cada análisis, tomada del nombre de su archivo (eze34, persecusion…). */
export const ancla = (enlace: string) => enlace.replace(/^.*\//, '').replace(/\.html$/, '')

/**
 * Versículos que nombran los resúmenes. «18» es el de «Apocalipsis 13 y 18»; solo aparece suelto en ese resumen.
 */
export const VERSICULOS: Record<string, Pasaje> = {
  'Zacarías 12': {
    cita: 'Zacarías 12',
    versos: [
      {
        n: 1,
        texto:
          'Profecía de la palabra de Jehová acerca de Israel. Jehová, que extiende los cielos y funda la tierra, y forma el espíritu del hombre dentro de él, ha dicho:',
      },
      {
        n: 2,
        texto:
          'He aquí yo pongo a Jerusalén por copa que hará temblar a todos los pueblos de alrededor contra Judá, en el sitio contra Jerusalén.',
      },
      {
        n: 3,
        texto:
          'Y en aquel día yo pondré a Jerusalén por piedra pesada a todos los pueblos; todos los que se la cargaren serán despedazados, bien que todas las naciones de la tierra se juntarán contra ella.',
      },
      {
        n: 4,
        texto:
          'En aquel día, dice Jehová, heriré con pánico a todo caballo, y con locura al jinete; mas sobre la casa de Judá abriré mis ojos, y a todo caballo de los pueblos heriré con ceguera.',
      },
      {
        n: 5,
        texto:
          'Y los capitanes de Judá dirán en su corazón: Tienen fuerza los habitantes de Jerusalén en Jehová de los ejércitos, su Dios.',
      },
      {
        n: 6,
        texto:
          'En aquel día pondré a los capitanes de Judá como brasero de fuego entre leña, y como antorcha ardiendo entre gavillas; y consumirán a diestra y a siniestra a todos los pueblos alrededor; y Jerusalén será otra vez habitada en su lugar, en Jerusalén.',
      },
      {
        n: 7,
        texto:
          'Y librará Jehová las tiendas de Judá primero, para que la gloria de la casa de David y del habitante de Jerusalén no se engrandezca sobre Judá.',
      },
      {
        n: 8,
        texto:
          'En aquel día Jehová defenderá al morador de Jerusalén; el que entre ellos fuere débil, en aquel tiempo será como David; y la casa de David como Dios, como el ángel de Jehová delante de ellos.',
      },
      {
        n: 9,
        texto: 'Y en aquel día yo procuraré destruir a todas las naciones que vinieren contra Jerusalén.',
      },
      {
        n: 10,
        texto:
          'Y derramaré sobre la casa de David, y sobre los moradores de Jerusalén, espíritu de gracia y de oración; y mirarán a mí, a quien traspasaron, y llorarán como se llora por hijo unigénito, afligiéndose por él como quien se aflige por el primogénito.',
      },
      {
        n: 11,
        texto: 'En aquel día habrá gran llanto en Jerusalén, como el llanto de Hadadrimón en el valle de Meguido.',
      },
      {
        n: 12,
        texto:
          'Y la tierra lamentará, cada linaje aparte; los descendientes de la casa de David por sí, y sus mujeres por sí; los descendientes de la casa de Natán por sí, y sus mujeres por sí;',
      },
      {
        n: 13,
        texto:
          'los descendientes de la casa de Leví por sí, y sus mujeres por sí; los descendientes de Simei por sí, y sus mujeres por sí;',
      },
      {
        n: 14,
        texto: 'todos los otros linajes, cada uno por sí, y sus mujeres por sí.',
      },
    ],
  },
  'Mateo 24': {
    cita: 'Mateo 24',
    versos: [
      {
        n: 1,
        texto:
          'Cuando Jesús salió del templo y se iba, se acercaron sus discípulos para mostrarle los edificios del templo.',
      },
      {
        n: 2,
        texto:
          'Respondiendo él, les dijo: ¿Veis todo esto? De cierto os digo, que no quedará aquí piedra sobre piedra, que no sea derribada.',
      },
      {
        n: 3,
        texto:
          'Y estando él sentado en el monte de los Olivos, los discípulos se le acercaron aparte, diciendo: Dinos, ¿cuándo serán estas cosas, y qué señal habrá de tu venida, y del fin del siglo?',
      },
      {
        n: 4,
        texto: 'Respondiendo Jesús, les dijo: Mirad que nadie os engañe.',
      },
      {
        n: 5,
        texto: 'Porque vendrán muchos en mi nombre, diciendo: Yo soy el Cristo; y a muchos engañarán.',
      },
      {
        n: 6,
        texto:
          'Y oiréis de guerras y rumores de guerras; mirad que no os turbéis, porque es necesario que todo esto acontezca; pero aún no es el fin.',
      },
      {
        n: 7,
        texto:
          'Porque se levantará nación contra nación, y reino contra reino; y habrá pestes, y hambres, y terremotos en diferentes lugares.',
      },
      {
        n: 8,
        texto: 'Y todo esto será principio de dolores.',
      },
      {
        n: 9,
        texto:
          'Entonces os entregarán a tribulación, y os matarán, y seréis aborrecidos de todas las gentes por causa de mi nombre.',
      },
      {
        n: 10,
        texto: 'Muchos tropezarán entonces, y se entregarán unos a otros, y unos a otros se aborrecerán.',
      },
      {
        n: 11,
        texto: 'Y muchos falsos profetas se levantarán, y engañarán a muchos;',
      },
      {
        n: 12,
        texto: 'y por haberse multiplicado la maldad, el amor de muchos se enfriará.',
      },
      {
        n: 13,
        texto: 'Mas el que persevere hasta el fin, este será salvo.',
      },
      {
        n: 14,
        texto:
          'Y será predicado este evangelio del reino en todo el mundo, para testimonio a todas las naciones; y entonces vendrá el fin.',
      },
      {
        n: 15,
        texto:
          'Por tanto, cuando veáis en el lugar santo la abominación desoladora de que habló el profeta Daniel (el que lee, entienda),',
      },
      {
        n: 16,
        texto: 'entonces los que estén en Judea, huyan a los montes.',
      },
      {
        n: 17,
        texto: 'El que esté en la azotea, no descienda para tomar algo de su casa;',
      },
      {
        n: 18,
        texto: 'y el que esté en el campo, no vuelva atrás para tomar su capa.',
      },
      {
        n: 19,
        texto: 'Mas ¡ay de las que estén encintas, y de las que críen en aquellos días!',
      },
      {
        n: 20,
        texto: 'Orad, pues, que vuestra huida no sea en invierno ni en día de reposo;',
      },
      {
        n: 21,
        texto:
          'porque habrá entonces gran tribulación, cual no la ha habido desde el principio del mundo hasta ahora, ni la habrá.',
      },
      {
        n: 22,
        texto:
          'Y si aquellos días no fuesen acortados, nadie sería salvo; mas por causa de los escogidos, aquellos días serán acortados.',
      },
      {
        n: 23,
        texto: 'Entonces, si alguno os dijere: Mirad, aquí está el Cristo, o mirad, allí está, no lo creáis.',
      },
      {
        n: 24,
        texto:
          'Porque se levantarán falsos Cristos, y falsos profetas, y harán grandes señales y prodigios, de tal manera que engañarán, si fuere posible, aun a los escogidos.',
      },
      {
        n: 25,
        texto: 'Ya os lo he dicho antes.',
      },
      {
        n: 26,
        texto:
          'Así que, si os dijeren: Mirad, está en el desierto, no salgáis; o mirad, está en los aposentos, no lo creáis.',
      },
      {
        n: 27,
        texto:
          'Porque como el relámpago que sale del oriente y se muestra hasta el occidente, así será también la venida del Hijo del Hombre.',
      },
      {
        n: 28,
        texto: 'Porque dondequiera que estuviere el cuerpo muerto, allí se juntarán las águilas.',
      },
      {
        n: 29,
        texto:
          'E inmediatamente después de la tribulación de aquellos días, el sol se oscurecerá, y la luna no dará su resplandor, y las estrellas caerán del cielo, y las potencias de los cielos serán conmovidas.',
      },
      {
        n: 30,
        texto:
          'Entonces aparecerá la señal del Hijo del Hombre en el cielo; y entonces lamentarán todas las tribus de la tierra, y verán al Hijo del Hombre viniendo sobre las nubes del cielo, con poder y gran gloria.',
      },
      {
        n: 31,
        texto:
          'Y enviará sus ángeles con gran voz de trompeta, y juntarán a sus escogidos, de los cuatro vientos, desde un extremo del cielo hasta el otro.',
      },
      {
        n: 32,
        texto:
          'De la higuera aprended la parábola: Cuando ya su rama está tierna, y brotan las hojas, sabéis que el verano está cerca.',
      },
      {
        n: 33,
        texto: 'Así también vosotros, cuando veáis todas estas cosas, conoced que está cerca, a las puertas.',
      },
      {
        n: 34,
        texto: 'De cierto os digo, que no pasará esta generación hasta que todo esto acontezca.',
      },
      {
        n: 35,
        texto: 'El cielo y la tierra pasarán, pero mis palabras no pasarán.',
      },
      {
        n: 36,
        texto: 'Pero del día y la hora nadie sabe, ni aun los ángeles de los cielos, sino solo mi Padre.',
      },
      {
        n: 37,
        texto: 'Mas como en los días de Noé, así será la venida del Hijo del Hombre.',
      },
      {
        n: 38,
        texto:
          'Porque como en los días antes del diluvio estaban comiendo y bebiendo, casándose y dando en casamiento, hasta el día en que Noé entró en el arca,',
      },
      {
        n: 39,
        texto:
          'y no entendieron hasta que vino el diluvio y se los llevó a todos, así será también la venida del Hijo del Hombre.',
      },
      {
        n: 40,
        texto: 'Entonces estarán dos en el campo; el uno será tomado, y el otro será dejado.',
      },
      {
        n: 41,
        texto: 'Dos mujeres estarán moliendo en un molino; la una será tomada, y la otra será dejada.',
      },
      {
        n: 42,
        texto: 'Velad, pues, porque no sabéis a qué hora ha de venir vuestro Señor.',
      },
      {
        n: 43,
        texto:
          'Pero sabed esto, que si el padre de familia supiese a qué hora el ladrón habría de venir, velaría, y no dejaría minar su casa.',
      },
      {
        n: 44,
        texto:
          'Por tanto, también vosotros estad preparados; porque el Hijo del Hombre vendrá a la hora que no pensáis.',
      },
      {
        n: 45,
        texto:
          '¿Quién es, pues, el siervo fiel y prudente, al cual puso su señor sobre su casa para que les dé el alimento a tiempo?',
      },
      {
        n: 46,
        texto: 'Bienaventurado aquel siervo al cual, cuando su señor venga, le halle haciendo así.',
      },
      {
        n: 47,
        texto: 'De cierto os digo que sobre todos sus bienes le pondrá.',
      },
      {
        n: 48,
        texto: 'Pero si aquel siervo malo dijere en su corazón: Mi señor tarda en venir;',
      },
      {
        n: 49,
        texto: 'y comenzare a golpear a sus consiervos, y aun a comer y a beber con los borrachos,',
      },
      {
        n: 50,
        texto: 'vendrá el señor de aquel siervo en día que este no espera, y a la hora que no sabe,',
      },
      {
        n: 51,
        texto:
          'y lo castigará duramente, y pondrá su parte con los hipócritas; allí será el lloro y el crujir de dientes.',
      },
    ],
  },
  'Apocalipsis 13': {
    cita: 'Apocalipsis 13',
    versos: [
      {
        n: 1,
        texto:
          'Me paré sobre la arena del mar, y vi subir del mar una bestia que tenía siete cabezas y diez cuernos; y en sus cuernos diez diademas; y sobre sus cabezas, un nombre blasfemo.',
      },
      {
        n: 2,
        texto:
          'Y la bestia que vi era semejante a un leopardo, y sus pies como de oso, y su boca como boca de león. Y el dragón le dio su poder y su trono, y grande autoridad.',
      },
      {
        n: 3,
        texto:
          'Vi una de sus cabezas como herida de muerte, pero su herida mortal fue sanada; y se maravilló toda la tierra en pos de la bestia,',
      },
      {
        n: 4,
        texto:
          'y adoraron al dragón que había dado autoridad a la bestia, y adoraron a la bestia, diciendo: ¿Quién como la bestia, y quién podrá luchar contra ella?',
      },
      {
        n: 5,
        texto:
          'También se le dio boca que hablaba grandes cosas y blasfemias; y se le dio autoridad para actuar cuarenta y dos meses.',
      },
      {
        n: 6,
        texto:
          'Y abrió su boca en blasfemias contra Dios, para blasfemar de su nombre, de su tabernáculo, y de los que moran en el cielo.',
      },
      {
        n: 7,
        texto:
          'Y se le permitió hacer guerra contra los santos, y vencerlos. También se le dio autoridad sobre toda tribu, pueblo, lengua y nación.',
      },
      {
        n: 8,
        texto:
          'Y la adoraron todos los moradores de la tierra cuyos nombres no estaban escritos en el libro de la vida del Cordero que fue inmolado desde el principio del mundo.',
      },
      {
        n: 9,
        texto: 'Si alguno tiene oído, oiga.',
      },
      {
        n: 10,
        texto:
          'Si alguno lleva en cautividad, va en cautividad; si alguno mata a espada, a espada debe ser muerto. Aquí está la paciencia y la fe de los santos.',
      },
      {
        n: 11,
        texto:
          'Después vi otra bestia que subía de la tierra; y tenía dos cuernos semejantes a los de un cordero, pero hablaba como dragón.',
      },
      {
        n: 12,
        texto:
          'Y ejerce toda la autoridad de la primera bestia en presencia de ella, y hace que la tierra y los moradores de ella adoren a la primera bestia, cuya herida mortal fue sanada.',
      },
      {
        n: 13,
        texto:
          'También hace grandes señales, de tal manera que aun hace descender fuego del cielo a la tierra delante de los hombres.',
      },
      {
        n: 14,
        texto:
          'Y engaña a los moradores de la tierra con las señales que se le ha permitido hacer en presencia de la bestia, mandando a los moradores de la tierra que le hagan imagen a la bestia que tiene la herida de espada, y vivió.',
      },
      {
        n: 15,
        texto:
          'Y se le permitió infundir aliento a la imagen de la bestia, para que la imagen hablase e hiciese matar a todo el que no la adorase.',
      },
      {
        n: 16,
        texto:
          'Y hacía que a todos, pequeños y grandes, ricos y pobres, libres y esclavos, se les pusiese una marca en la mano derecha, o en la frente;',
      },
      {
        n: 17,
        texto:
          'y que ninguno pudiese comprar ni vender, sino el que tuviese la marca o el nombre de la bestia, o el número de su nombre.',
      },
      {
        n: 18,
        texto:
          'Aquí hay sabiduría. El que tiene entendimiento, cuente el número de la bestia, pues es número de hombre. Y su número es seiscientos sesenta y seis.',
      },
    ],
  },
  'Joel 2:28-32': {
    cita: 'Joel 2:28-32',
    versos: [
      {
        n: 28,
        texto:
          'Y después de esto derramaré mi Espíritu sobre toda carne, y profetizarán vuestros hijos y vuestras hijas; vuestros ancianos soñarán sueños, y vuestros jóvenes verán visiones.',
      },
      {
        n: 29,
        texto: 'Y también sobre los siervos y sobre las siervas derramaré mi Espíritu en aquellos días.',
      },
      {
        n: 30,
        texto: 'Y daré prodigios en el cielo y en la tierra, sangre, y fuego, y columnas de humo.',
      },
      {
        n: 31,
        texto:
          'El sol se convertirá en tinieblas, y la luna en sangre, antes que venga el día grande y espantoso de Jehová.',
      },
      {
        n: 32,
        texto:
          'Y todo aquel que invocare el nombre de Jehová será salvo; porque en el monte de Sion y en Jerusalén habrá salvación, como ha dicho Jehová, y entre el remanente al cual él habrá llamado.',
      },
    ],
  },
  '18': {
    cita: 'Apocalipsis 18',
    versos: [
      {
        n: 1,
        texto:
          'Después de esto vi a otro ángel descender del cielo con gran poder; y la tierra fue alumbrada con su gloria.',
      },
      {
        n: 2,
        texto:
          'Y clamó con voz potente, diciendo: Ha caído, ha caído la gran Babilonia, y se ha hecho habitación de demonios y guarida de todo espíritu inmundo, y albergue de toda ave inmunda y aborrecible.',
      },
      {
        n: 3,
        texto:
          'Porque todas las naciones han bebido del vino del furor de su fornicación; y los reyes de la tierra han fornicado con ella, y los mercaderes de la tierra se han enriquecido de la potencia de sus deleites.',
      },
      {
        n: 4,
        texto:
          'Y oí otra voz del cielo, que decía: Salid de ella, pueblo mío, para que no seáis partícipes de sus pecados, ni recibáis parte de sus plagas;',
      },
      {
        n: 5,
        texto: 'porque sus pecados han llegado hasta el cielo, y Dios se ha acordado de sus maldades.',
      },
      {
        n: 6,
        texto:
          'Dadle a ella como ella os ha dado, y pagadle doble según sus obras; en el cáliz en que ella preparó bebida, preparadle a ella el doble.',
      },
      {
        n: 7,
        texto:
          'Cuanto ella se ha glorificado y ha vivido en deleites, tanto dadle de tormento y llanto; porque dice en su corazón: Yo estoy sentada como reina, y no soy viuda, y no veré llanto;',
      },
      {
        n: 8,
        texto:
          'por lo cual en un solo día vendrán sus plagas; muerte, llanto y hambre, y será quemada con fuego; porque poderoso es Dios el Señor, que la juzga.',
      },
      {
        n: 9,
        texto:
          'Y los reyes de la tierra que han fornicado con ella, y con ella han vivido en deleites, llorarán y harán lamentación sobre ella, cuando vean el humo de su incendio,',
      },
      {
        n: 10,
        texto:
          'parándose lejos por el temor de su tormento, diciendo: ¡Ay, ay, de la gran ciudad de Babilonia, la ciudad fuerte; porque en una hora vino tu juicio!',
      },
      {
        n: 11,
        texto:
          'Y los mercaderes de la tierra lloran y hacen lamentación sobre ella, porque ninguno compra más sus mercaderías;',
      },
      {
        n: 12,
        texto:
          'mercadería de oro, de plata, de piedras preciosas, de perlas, de lino fino, de púrpura, de seda, de escarlata, de toda madera olorosa, de todo objeto de marfil, de todo objeto de madera preciosa, de cobre, de hierro y de mármol;',
      },
      {
        n: 13,
        texto:
          'y canela, especias aromáticas, incienso, mirra, olíbano, vino, aceite, flor de harina, trigo, bestias, ovejas, caballos y carros, y esclavos, almas de hombres.',
      },
      {
        n: 14,
        texto:
          'Los frutos codiciados por tu alma se apartaron de ti, y todas las cosas exquisitas y espléndidas te han faltado, y nunca más las hallarás.',
      },
      {
        n: 15,
        texto:
          'Los mercaderes de estas cosas, que se han enriquecido a costa de ella, se pararán lejos por el temor de su tormento, llorando y lamentando,',
      },
      {
        n: 16,
        texto:
          'y diciendo: ¡Ay, ay, de la gran ciudad, que estaba vestida de lino fino, de púrpura y de escarlata, y estaba adornada de oro, de piedras preciosas y de perlas!',
      },
      {
        n: 17,
        texto:
          'Porque en una hora han sido consumidas tantas riquezas. Y todo piloto, y todos los que viajan en naves, y marineros, y todos los que trabajan en el mar, se pararon lejos;',
      },
      {
        n: 18,
        texto: 'y viendo el humo de su incendio, dieron voces, diciendo: ¿Qué ciudad era semejante a esta gran ciudad?',
      },
      {
        n: 19,
        texto:
          'Y echaron polvo sobre sus cabezas, y dieron voces, llorando y lamentando, diciendo: ¡Ay, ay de la gran ciudad, en la cual todos los que tenían naves en el mar se habían enriquecido de sus riquezas; pues en una hora ha sido desolada!',
      },
      {
        n: 20,
        texto:
          'Alégrate sobre ella, cielo, y vosotros, santos, apóstoles y profetas; porque Dios os ha hecho justicia en ella.',
      },
      {
        n: 21,
        texto:
          'Y un ángel poderoso tomó una piedra, como una gran piedra de molino, y la arrojó en el mar, diciendo: Con el mismo ímpetu será derribada Babilonia, la gran ciudad, y nunca más será hallada.',
      },
      {
        n: 22,
        texto:
          'Y voz de arpistas, de músicos, de flautistas y de trompeteros no se oirá más en ti; y ningún artífice de oficio alguno se hallará más en ti, ni ruido de molino se oirá más en ti.',
      },
      {
        n: 23,
        texto:
          'Luz de lámpara no alumbrará más en ti, ni voz de esposo y de esposa se oirá más en ti; porque tus mercaderes eran los grandes de la tierra; pues por tus hechicerías fueron engañadas todas las naciones.',
      },
      {
        n: 24,
        texto:
          'Y en ella se halló la sangre de los profetas y de los santos, y de todos los que han sido muertos en la tierra.',
      },
    ],
  },
}

/** Daniel 12:8-10 al final de la página, puesto en Reina-Valera 1960 con permiso del usuario (18 de diciembre de 2026). */
export const PALABRA_RVR1960 = {
  antes: '"Oí, pero no entendí.',
  ahora: '"Y yo oí, mas no entendí.',
}
export const palabraRvr1960 = (texto: string) => texto.replace(PALABRA_RVR1960.antes, PALABRA_RVR1960.ahora)

/**
 * Análisis que no se muestran por ahora. «Los planos del Tercer Templo» se ocultó el 19 de diciembre de 2026 a pedido
 * del usuario, mientras se le busca lugar en el sitio; su archivo sigue en analisisescatologico/tercertemplo.html.
 */
export const OCULTOS = ['analisisescatologico/tercertemplo.html']
