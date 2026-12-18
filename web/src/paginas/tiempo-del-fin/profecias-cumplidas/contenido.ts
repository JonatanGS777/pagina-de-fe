/*
 * Texto de la página vieja (page/Tiempo del Fin/profecias-cumplidas.html), copiado sin cambios por un extractor:
 * la portada del HTML y las 50 profecías del arreglo que la página vieja tenía en su script. Los dos arreglos
 * aprobados por el usuario están en datos.ts y se aplican al mostrar.
 */

export type Categoria = 'antiguo' | 'mesianicas' | 'naciones' | 'israel' | 'fin'

export const PORTADA = {
  titulo: 'Profecías bíblicas cumplidas',
  subtitulo: 'Un recorrido por las predicciones divinas más asombrosas registradas en las Escrituras',
  texto:
    'A lo largo de las Escrituras, numerosas profecías fueron registradas por diversos autores inspirados por Dios, prediciendo acontecimientos futuros que, sorprendentemente, llegaron a materializarse. Este documento recopila 50 de las profecías bíblicas más impactantes y sus ciclos de cumplimiento, demostrando la fascinante conexión entre la palabra profética y la realidad histórica.',
}

export const CATEGORIAS = [
  {
    id: 'antiguo',
    filtro: 'Antiguo Testamento',
    nombre: 'Antiguo Testamento',
  },
  {
    id: 'mesianicas',
    filtro: 'Mesiánicas',
    nombre: 'Mesiánica',
  },
  {
    id: 'naciones',
    filtro: 'Naciones',
    nombre: 'Naciones',
  },
  {
    id: 'israel',
    filtro: 'Israel',
    nombre: 'Israel',
  },
  {
    id: 'fin',
    filtro: 'Tiempos finales',
    nombre: 'Tiempo Final',
  },
] as const

export const PROFECIAS = [
  {
    id: 1,
    titulo: 'La caída de Babilonia',
    fuente: 'Isaías 13:17-22, Jeremías 51:11-12 (siglo VIII a. C.)',
    profecia:
      'Isaías y Jeremías profetizaron que los medos conquistarían Babilonia, que sus murallas serían derribadas y que la ciudad quedaría desolada para siempre.',
    cumplimiento:
      'En el 539 a. C., el rey Ciro de Persia, aliado con los medos, conquistó Babilonia desviando el río Éufrates y entrando por el lecho seco. La ciudad nunca recuperó su gloria anterior.',
    ciclo: 'Aproximadamente 150-200 años después de la profecía.',
    categoria: 'naciones',
  },
  {
    id: 2,
    titulo: 'La destrucción de Tiro',
    fuente: 'Ezequiel 26:3-14 (siglo VI a. C.)',
    profecia:
      'Ezequiel predijo que muchas naciones vendrían contra Tiro, que sus muros serían destruidos, sus piedras arrojadas al mar, y el lugar se convertiría en roca desnuda.',
    cumplimiento:
      'Nabucodonosor sitió Tiro durante 13 años. Más tarde, en el 332 a. C., Alejandro Magno utilizó los escombros de la ciudad continental para construir un camino hacia la isla fortaleza, arrojando literalmente sus piedras al mar. Hoy, pescadores secan sus redes en el lugar, tal como se predijo.',
    ciclo: 'Comenzó 15 años después y se completó unos 250 años después de la profecía.',
    categoria: 'naciones',
  },
  {
    id: 3,
    titulo: 'El imperio de Alejandro Magno',
    fuente: 'Daniel 8:5-8, 21-22 (siglo VI a. C.)',
    profecia:
      'Daniel predijo el surgimiento de un poderoso rey griego cuyo imperio se dividiría en cuatro partes después de su muerte.',
    cumplimiento:
      'Alejandro Magno conquistó un vasto imperio que, tras su muerte en el 323 a. C., fue dividido entre sus cuatro generales: Casandro, Lisímaco, Seleuco y Ptolomeo.',
    ciclo: 'Aproximadamente 200-250 años después de la profecía.',
    categoria: 'naciones',
  },
  {
    id: 4,
    titulo: 'La reconstrucción de Jerusalén',
    fuente: 'Isaías 44:28 (siglo VIII a. C.)',
    profecia:
      'Isaías mencionó a Ciro por nombre y predijo que él ordenaría la reconstrucción de Jerusalén y del templo, más de 150 años antes del nacimiento de Ciro.',
    cumplimiento:
      'En el 538 a. C., Ciro el Grande emitió un decreto permitiendo a los judíos regresar a Jerusalén y reconstruir su templo (Esdras 1:1-4).',
    ciclo: 'Aproximadamente 150 años después de la profecía.',
    categoria: 'israel',
  },
  {
    id: 5,
    titulo: 'La destrucción de Nínive',
    fuente: 'Nahúm 1-3 (siglo VII a. C.)',
    profecia: 'Nahúm profetizó que Nínive, capital del poderoso Imperio Asirio, sería destruida por agua y fuego.',
    cumplimiento:
      'En el 612 a. C., una coalición de babilonios, medos y escitas conquistó Nínive. Las inundaciones del río Tigris derribaron parte de los muros de la ciudad, permitiendo la entrada de los invasores, quienes después incendiaron la ciudad.',
    ciclo: 'Aproximadamente 20-30 años después de la profecía.',
    categoria: 'naciones',
  },
  {
    id: 6,
    titulo: 'La desolación de Edom',
    fuente: 'Jeremías 49:17-18, Ezequiel 35:1-15 (siglo VI a. C.)',
    profecia:
      'Varios profetas predijeron que la tierra de Edom (región al sur del Mar Muerto) quedaría desolada y deshabitada permanentemente.',
    cumplimiento:
      'Tras ser conquistada por nabateos y romanos, Edom quedó completamente abandonada en el siglo VII d. C. Hoy es una región árida y deshabitada en el sur de Jordania.',
    ciclo: 'Proceso gradual a lo largo de 700 años, completado totalmente hacia el siglo VII d. C.',
    categoria: 'naciones',
  },
  {
    id: 7,
    titulo: 'La devastación de Samaria',
    fuente: 'Oseas 13:16, Miqueas 1:6-7 (siglo VIII a. C.)',
    profecia:
      'Oseas y Miqueas profetizaron que Samaria sería destruida, sus ídolos destrozados y sus piedras arrojadas al valle.',
    cumplimiento:
      'En el 722 a. C., Samaria fue conquistada por Asiria tras un sitio de tres años. La ciudad fue completamente destruida y sus habitantes deportados.',
    ciclo: 'Aproximadamente 10-20 años después de la profecía.',
    categoria: 'israel',
  },
  {
    id: 8,
    titulo: 'El imperio romano',
    fuente: 'Daniel 2:40-43, 7:7 (siglo VI a. C.)',
    profecia:
      'Daniel describió un cuarto imperio (después de Babilonia, Medo-Persia y Grecia) que sería fuerte como el hierro y destrozaría todo a su paso.',
    cumplimiento:
      "El Imperio romano emergió como la cuarta potencia mundial, conocido por su fuerza militar, tecnología avanzada y su capacidad para 'aplastar' a sus enemigos.",
    ciclo: 'Aproximadamente 500 años después de la profecía, cuando Roma conquistó el mundo mediterráneo.',
    categoria: 'naciones',
  },
  {
    id: 9,
    titulo: 'La destrucción de Jerusalén y el Templo',
    fuente: 'Mateo 24:1-2, Lucas 21:6 (33 d. C.)',
    profecia:
      'Jesús predijo que el templo de Jerusalén sería destruido completamente, sin que quedara piedra sobre piedra.',
    cumplimiento:
      'En el año 70 d. C., las legiones romanas bajo el mando de Tito destruyeron Jerusalén y arrasaron el templo. Según el historiador Josefo, el templo fue incendiado y posteriormente desmantelado piedra por piedra para recuperar el oro derretido entre las grietas.',
    ciclo: '37 años después de la profecía.',
    categoria: 'israel',
  },
  {
    id: 10,
    titulo: 'La dispersión de los judíos',
    fuente: 'Deuteronomio 28:64-66, Lucas 21:24 (siglo XV a. C. y 33 d. C.)',
    profecia: 'Moisés y Jesús predijeron que los judíos serían esparcidos por todas las naciones del mundo.',
    cumplimiento:
      'Tras la destrucción de Jerusalén en el 70 d. C. y la revuelta de Bar Kojba en el 135 d. C., los judíos fueron dispersados por todo el mundo, iniciando la diáspora que duró casi 2000 años.',
    ciclo: 'Comenzó 37-100 años después de la profecía de Jesús y continuó durante casi dos milenios.',
    categoria: 'israel',
  },
  {
    id: 11,
    titulo: 'Las profecías mesiánicas',
    fuente: 'Miqueas 5:2, Isaías 7:14, 53:1-12 (siglos VIII-VII a. C.)',
    profecia:
      'Numerosas profecías del Antiguo Testamento predijeron detalles específicos sobre el Mesías: nacimiento en Belén, nacimiento virginal, rechazo, crucifixión, resurrección.',
    cumplimiento:
      'Según los evangelios del Nuevo Testamento, Jesús cumplió más de 300 profecías mesiánicas específicas en su vida, muerte y resurrección.',
    ciclo: 'Entre 700-400 años después de las profecías originales.',
    categoria: 'mesianicas',
  },
  {
    id: 12,
    titulo: 'La permanencia de Israel',
    fuente: 'Jeremías 31:35-37 (siglo VII a. C.)',
    profecia:
      'Jeremías profetizó que el pueblo de Israel continuaría existiendo como nación mientras el sol, la luna y las estrellas continuaran brillando.',
    cumplimiento:
      'A pesar de 2000 años de persecución, genocidios y exilio, el pueblo judío ha mantenido su identidad y cultura, culminando con el restablecimiento del Estado de Israel en 1948.',
    ciclo: 'Continuo a lo largo de 2600 años, con hitos significativos en 1948 y después.',
    categoria: 'israel',
  },
  {
    id: 13,
    titulo: 'La restauración de Israel',
    fuente: 'Ezequiel 37:21-22, Isaías 11:11-12 (siglos VIII-VI a. C.)',
    profecia:
      'Varios profetas predijeron que los judíos regresarían a su tierra natal desde los cuatro ángulos de la tierra después de una larga dispersión.',
    cumplimiento:
      'Tras casi 2000 años de diáspora, el Estado de Israel fue restablecido en 1948, y millones de judíos han regresado a su patria ancestral desde más de 100 países.',
    ciclo: 'Aproximadamente 2500 años después de la profecía original, con inmigración continua desde 1948.',
    categoria: 'israel',
  },
  {
    id: 14,
    titulo: 'El resurgimiento del hebreo',
    fuente: 'Sofonías 3:9, Jeremías 31:23 (siglos VII-VI a. C.)',
    profecia:
      'Los profetas sugirieron que el idioma puro (hebreo) volvería a ser hablado en la tierra de Israel tras el regreso del exilio.',
    cumplimiento:
      'El hebreo, que había dejado de ser un idioma hablado cotidianamente alrededor del año 200 d. C., fue revivido a finales del siglo XIX y principios del XX por Eliezer Ben-Yehuda y otros. Hoy es el idioma oficial de Israel y lo hablan millones de personas.',
    ciclo: 'Aproximadamente 2500 años después de la profecía, con el renacimiento del hebreo moderno.',
    categoria: 'israel',
  },
  {
    id: 15,
    titulo: 'La evangelización mundial',
    fuente: 'Mateo 24:14, Marcos 13:10 (33 d. C.)',
    profecia: 'Jesús predijo que el evangelio sería predicado en todo el mundo, a todas las naciones, antes del fin.',
    cumplimiento:
      'El cristianismo se ha extendido por todo el planeta, con presencia en prácticamente todas las naciones. Las traducciones bíblicas existen en más de 2.000 idiomas, cubriendo más del 95 % de la población mundial.',
    ciclo: 'Proceso continuo durante 2000 años, con avances significativos en los siglos XIX-XXI.',
    categoria: 'fin',
  },
  {
    id: 16,
    titulo: 'La revolución científica',
    fuente: 'Daniel 12:4 (siglo VI a. C.)',
    profecia:
      "Daniel profetizó que en el 'tiempo del fin' muchos correrían de un lado a otro y el conocimiento se aumentaría.",
    cumplimiento:
      'Los últimos siglos han visto un aumento exponencial en el conocimiento científico y la movilidad humana, con más avances tecnológicos en los últimos 100 años que en toda la historia previa de la humanidad.',
    ciclo: 'Aceleración dramática desde el siglo XIX hasta la actualidad.',
    categoria: 'fin',
  },
  {
    id: 17,
    titulo: 'El reverdecimiento de Israel',
    fuente: 'Isaías 35:1-2, Ezequiel 36:34-36 (siglos VIII-VI a. C.)',
    profecia:
      'Los profetas predijeron que la tierra de Israel, después de siglos de desolación, volvería a florecer como un jardín cuando los judíos regresaran.',
    cumplimiento:
      'Desde 1948, Israel ha transformado terrenos desérticos en tierras fértiles, plantando más de 250 millones de árboles y desarrollando innovadoras tecnologías agrícolas. La nación es ahora un exportador mundial de productos agrícolas.',
    ciclo: '2500-2700 años después de las profecías originales.',
    categoria: 'israel',
  },
  {
    id: 18,
    titulo: 'El surgimiento de falsos profetas',
    fuente: 'Mateo 24:11, 1 Timoteo 4:1 (siglo I d. C.)',
    profecia: 'Jesús y Pablo predijeron que surgirían muchos falsos profetas y maestros que engañarían a multitudes.',
    cumplimiento:
      'A lo largo de los siglos, innumerables líderes religiosos han surgido reclamando revelaciones divinas exclusivas, a menudo con consecuencias trágicas para sus seguidores.',
    ciclo: 'Continuo a lo largo de 2000 años, con eventos significativos en cada siglo.',
    categoria: 'fin',
  },
  {
    id: 19,
    titulo: 'Desastres naturales en aumento',
    fuente: 'Lucas 21:11, Mateo 24:7 (33 d. C.)',
    profecia:
      'Jesús predijo que los últimos tiempos estarían marcados por un aumento en terremotos, hambrunas y pestilencias en diversos lugares.',
    cumplimiento:
      'El siglo XX registró un aumento notable en desastres naturales documentados. Las pandemias globales, los terremotos devastadores y las crisis alimentarias han afectado a millones en épocas recientes.',
    ciclo: 'Intensificación gradual, con aceleración notoria en los siglos XX y XXI.',
    categoria: 'fin',
  },
  {
    id: 20,
    titulo: 'La gran apostasía',
    fuente: '2 Tesalonicenses 2:3, 2 Timoteo 4:3-4 (siglo I d. C.)',
    profecia:
      'Pablo predijo que antes del fin vendría una gran apostasía o abandono de la fe verdadera, con personas siguiendo maestros que les dijeran lo que querían oír.',
    cumplimiento:
      'En tiempos modernos se ha visto un alejamiento significativo de las enseñanzas bíblicas tradicionales en muchas iglesias y un aumento en doctrinas que priorizan el bienestar personal sobre la verdad doctrinal.',
    ciclo: 'Intensificación gradual desde el siglo XIX, con aceleración en los siglos XX y XXI.',
    categoria: 'fin',
  },
  {
    id: 21,
    titulo: 'El surgimiento de Israel como potencia militar',
    fuente: 'Zacarías 12:6-9 (siglo VI a. C.)',
    profecia:
      "Zacarías predijo que Jerusalén sería 'una copa que hará temblar' y que Israel sería como 'fuego en un haz de leña' entre las naciones circundantes.",
    cumplimiento:
      'A pesar de su pequeño tamaño, Israel ha desarrollado una de las fuerzas militares más poderosas del mundo, ganando guerras contra coaliciones de países mucho más grandes en 1948, 1967 y 1973.',
    ciclo: '2500 años después de la profecía, especialmente visible desde 1948.',
    categoria: 'israel',
  },
  {
    id: 22,
    titulo: 'La persecución de los cristianos',
    fuente: 'Juan 15:20, 2 Timoteo 3:12 (siglo I d. C.)',
    profecia: 'Jesús y Pablo predijeron que los seguidores de Cristo serían perseguidos.',
    cumplimiento:
      'A lo largo de los siglos, millones de cristianos han sufrido persecución por su fe. El siglo XX vio más mártires cristianos que todos los siglos anteriores combinados, y esta tendencia continúa hoy en muchas regiones del mundo.',
    ciclo: 'Continuo durante 2000 años, con intensificación en el siglo XX.',
    categoria: 'fin',
  },
  {
    id: 23,
    titulo: 'Capacidad de destrucción global',
    fuente: 'Mateo 24:22, Apocalipsis 11:18 (siglo I d. C.)',
    profecia:
      'Las Escrituras profetizaron un tiempo cuando la humanidad tendría la capacidad de destruir toda vida en la Tierra.',
    cumplimiento:
      'Con el desarrollo de armas nucleares, químicas y biológicas desde la década de 1940, la humanidad adquirió por primera vez la capacidad técnica de destruir toda vida en el planeta.',
    ciclo: 'Casi 2000 años después de la profecía, con la era nuclear a partir de 1945.',
    categoria: 'fin',
  },
  {
    id: 24,
    titulo: 'La globalización',
    fuente: 'Daniel 12:4, Apocalipsis 13:7 (siglos VI a. C. y I d. C.)',
    profecia:
      'Las Escrituras profetizaron un tiempo de interconexión global en los últimos días, permitiendo un control unificado sobre las naciones.',
    cumplimiento:
      'La revolución digital ha interconectado al mundo como nunca antes, creando un sistema económico global interdependiente y permitiendo sistemas de vigilancia y control sin precedentes.',
    ciclo: 'Aceleración dramática desde la década de 1990 con internet y la revolución digital.',
    categoria: 'fin',
  },
  {
    id: 25,
    titulo: 'La contaminación global',
    fuente: 'Apocalipsis 11:18, Isaías 24:5-6 (siglos VIII a. C. y I d. C.)',
    profecia: "Las Escrituras profetizaron que los humanos 'destruirían la tierra' y que 'la tierra se contaminaría'.",
    cumplimiento:
      'La contaminación industrial, la deforestación, la extinción masiva de especies y el cambio climático representan amenazas sin precedentes para los ecosistemas planetarios.',
    ciclo: 'Aceleración dramática desde la Revolución Industrial, con punto crítico en los siglos XX y XXI.',
    categoria: 'fin',
  },
  {
    id: 26,
    titulo: 'El nacimiento virginal del Mesías',
    fuente: 'Isaías 7:14 (siglo VIII a. C.)',
    profecia:
      "Isaías profetizó: 'Por tanto, el Señor mismo os dará señal: He aquí que la virgen concebirá, y dará a luz un hijo, y llamará su nombre Emanuel'.",
    cumplimiento:
      'Según el Nuevo Testamento (Mateo 1:22-23, Lucas 1:26-35), Jesús nació de María, una virgen, cumpliendo exactamente esta profecía mesiánica.',
    ciclo: 'Aproximadamente 700 años después de la profecía.',
    categoria: 'mesianicas',
  },
  {
    id: 27,
    titulo: 'El lugar de nacimiento del Mesías',
    fuente: 'Miqueas 5:2 (siglo VIII a. C.)',
    profecia:
      "Miqueas profetizó: 'Pero tú, Belén Efrata, pequeña para estar entre las familias de Judá, de ti me saldrá el que será Señor en Israel; y sus salidas son desde el principio, desde los días de la eternidad'.",
    cumplimiento:
      'Jesús nació en Belén, tal como registran Mateo 2:1-6 y Lucas 2:1-7, cumpliendo exactamente la profecía sobre el lugar de nacimiento del Mesías.',
    ciclo: 'Aproximadamente 700 años después de la profecía.',
    categoria: 'mesianicas',
  },
  {
    id: 28,
    titulo: 'La traición al Mesías por 30 piezas de plata',
    fuente: 'Zacarías 11:12-13 (siglo VI a. C.)',
    profecia:
      'Zacarías profetizó que el Mesías sería valorado en 30 piezas de plata, y que este dinero sería arrojado en la casa del Señor para el alfarero.',
    cumplimiento:
      'Judas traicionó a Jesús por exactamente 30 piezas de plata (Mateo 26:15). Después, arrepentido, arrojó el dinero en el templo y los sacerdotes lo usaron para comprar el campo del alfarero (Mateo 27:3-10).',
    ciclo: 'Aproximadamente 500 años después de la profecía.',
    categoria: 'mesianicas',
  },
  {
    id: 29,
    titulo: 'La crucifixión del Mesías',
    fuente: 'Salmo 22:16-18, Isaías 53:5-12 (siglos X y VIII a. C.)',
    profecia:
      'El salmista y el profeta Isaías describieron con asombrosa precisión detalles de la crucifixión: manos y pies traspasados, huesos dislocados, extrema sed, y soldados que se repartirían las vestiduras y echarían suertes sobre ellas.',
    cumplimiento:
      'Todos estos detalles se cumplieron durante la crucifixión de Jesús, como registran los evangelios (Mateo 27, Marcos 15, Lucas 23, Juan 19), con lo que se cumplieron profecías pronunciadas siglos antes de que la crucifixión romana se convirtiera en un método de ejecución.',
    ciclo: 'Entre 700-1000 años después de las profecías.',
    categoria: 'mesianicas',
  },
  {
    id: 30,
    titulo: 'La ausencia de huesos rotos del Mesías',
    fuente: 'Salmo 34:20, Éxodo 12:46 (siglos XV-X a. C.)',
    profecia:
      'Las Escrituras profetizaron que ningún hueso del Mesías sería quebrado, similar al cordero pascual cuya preparación exigía que no se rompiera ninguno de sus huesos.',
    cumplimiento:
      'Durante la crucifixión, los soldados quebraron las piernas de los dos ladrones para acelerar su muerte, pero no las de Jesús porque ya había fallecido, cumpliendo así esta profecía (Juan 19:32-36).',
    ciclo: 'Entre 1000-1500 años después de las profecías.',
    categoria: 'mesianicas',
  },
  {
    id: 31,
    titulo: 'La resurrección del Mesías',
    fuente: 'Salmo 16:10, Isaías 53:10-12 (siglos X y VIII a. C.)',
    profecia:
      'David profetizó que Dios no dejaría el alma del Santo en el Seol (lugar de los muertos), ni permitiría que su cuerpo viera corrupción. Isaías predijo que después de su muerte, el Siervo de Dios vería la luz y sería exaltado.',
    cumplimiento:
      'Jesús resucitó al tercer día después de su crucifixión, según registran todos los evangelios y se confirma en múltiples escritos del Nuevo Testamento (1 Corintios 15:3-8).',
    ciclo: 'Entre 700-1000 años después de las profecías.',
    categoria: 'mesianicas',
  },
  {
    id: 32,
    titulo: 'La ascensión del Mesías',
    fuente: 'Salmo 68:18, 110:1 (siglo X a. C.)',
    profecia:
      'David profetizó sobre la ascensión a lo alto y el sentarse a la diestra de Dios, posición de supremo honor y autoridad.',
    cumplimiento:
      'Cuarenta días después de su resurrección, Jesús ascendió al cielo visiblemente ante sus discípulos (Hechos 1:9-11). El Nuevo Testamento confirma repetidamente que está sentado a la diestra de Dios (Marcos 16:19, Hebreos 1:3).',
    ciclo: 'Aproximadamente 1000 años después de la profecía.',
    categoria: 'mesianicas',
  },
  {
    id: 33,
    titulo: 'El derramamiento del Espíritu Santo',
    fuente: 'Joel 2:28-29 (siglo IX a. C.)',
    profecia:
      'Joel profetizó que Dios derramaría su Espíritu sobre toda carne, y que jóvenes y ancianos, hombres y mujeres, profetizarían y tendrían visiones.',
    cumplimiento:
      'En Pentecostés, diez días después de la ascensión de Jesús, el Espíritu Santo descendió sobre los discípulos, permitiéndoles hablar en diversas lenguas y profetizar. Pedro citó explícitamente esta profecía de Joel como cumplida en ese momento (Hechos 2:1-21).',
    ciclo: 'Aproximadamente 900 años después de la profecía.',
    categoria: 'antiguo',
  },
  {
    id: 34,
    titulo: 'La profecía de las 70 semanas',
    fuente: 'Daniel 9:24-27 (siglo VI a. C.)',
    profecia:
      "Daniel recibió una compleja profecía sobre 70 'semanas' (períodos de siete años) que determinarían eventos clave en la historia de Israel, incluyendo la aparición y muerte del Mesías.",
    cumplimiento:
      "Calculando desde el decreto de Artajerjes para reconstruir Jerusalén (458 o 445 a. C.), las 69 semanas (483 años) conducen precisamente al tiempo del ministerio público de Jesús y su crucifixión, tal como predijo Daniel ('se quitará la vida al Mesías').",
    ciclo: 'Aproximadamente 500 años después de la profecía.',
    categoria: 'mesianicas',
  },
  {
    id: 35,
    titulo: 'La caída de Egipto como potencia mundial',
    fuente: 'Ezequiel 29:14-15, 30:12-13 (siglo VI a. C.)',
    profecia:
      "Ezequiel profetizó que Egipto, entonces una de las potencias dominantes del mundo, nunca más se alzaría a gobernar sobre las naciones y se convertiría en 'el más bajo de los reinos'.",
    cumplimiento:
      'Desde la conquista por Babilonia, seguida por la persa, griega y romana, Egipto nunca recuperó su estatus de potencia mundial. Durante siglos ha estado bajo el dominio de potencias extranjeras (romanos, árabes, mamelucos, otomanos, británicos) hasta su independencia en el siglo XX.',
    ciclo: 'Continuo a lo largo de 2500 años hasta el presente.',
    categoria: 'naciones',
  },
  {
    id: 36,
    titulo: 'La destrucción de Sodoma y Gomorra',
    fuente: 'Génesis 18-19 (siglo XV a. C.)',
    profecia:
      'Dios reveló a Abraham que destruiría Sodoma y Gomorra debido a su extrema perversidad, devastándolas con fuego y azufre del cielo.',
    cumplimiento:
      'Sodoma y Gomorra fueron completamente destruidas tal como se predijo. Evidencias arqueológicas en el área del Mar Muerto indican una catástrofe repentina en el período apropiado, con altos niveles de azufre y indicios de un intenso calor.',
    ciclo: 'Cumplida casi inmediatamente después de la profecía.',
    categoria: 'antiguo',
  },
  {
    id: 37,
    titulo: 'El diluvio universal',
    fuente: 'Génesis 6:13-17 (época antediluviana)',
    profecia:
      'Dios reveló a Noé que destruiría la tierra corrompida mediante un diluvio global, instruyéndole construir un arca para preservar a su familia y a los animales.',
    cumplimiento:
      'Según el relato bíblico, el diluvio ocurrió exactamente como fue predicho, cubriendo toda la tierra habitada. Cabe señalar que más de 270 culturas diferentes alrededor del mundo tienen leyendas sobre un gran diluvio, sugiriendo un evento histórico real.',
    ciclo: 'Aproximadamente 100 años después de la advertencia a Noé, según la cronología bíblica.',
    categoria: 'antiguo',
  },
  {
    id: 38,
    titulo: 'Las diez plagas de Egipto',
    fuente: 'Éxodo 7-12 (siglo XV a. C.)',
    profecia:
      'Dios, a través de Moisés, profetizó una secuencia de diez plagas específicas que afectarían a Egipto para liberar a Israel, incluyendo la conversión del agua en sangre, ranas, piojos, moscas, mortandad del ganado, úlceras, granizo, langostas, tinieblas y muerte de los primogénitos.',
    cumplimiento:
      'Cada plaga ocurrió exactamente como fue predicha, culminando con la liberación de Israel de la esclavitud egipcia. Algunas evidencias arqueológicas, como el Papiro de Ipuwer, contienen descripciones de calamidades similares a las plagas bíblicas.',
    ciclo: 'Cada plaga fue anunciada y cumplida en breve tiempo, en una sucesión de aproximadamente un año.',
    categoria: 'antiguo',
  },
  {
    id: 39,
    titulo: 'El exilio babilónico de 70 años',
    fuente: 'Jeremías 25:11-12, 29:10 (siglo VII a. C.)',
    profecia:
      'Jeremías profetizó que los judíos serían llevados cautivos a Babilonia por exactamente 70 años, después de los cuales regresarían a su tierra.',
    cumplimiento:
      'El exilio comenzó con la primera deportación en el 605 a. C. y terminó con el decreto de Ciro en el 536/535 a. C., completando precisamente los 70 años predichos por Jeremías.',
    ciclo: 'Comenzó poco después de la profecía y se completó exactamente 70 años después, tal como fue predicho.',
    categoria: 'israel',
  },
  {
    id: 40,
    titulo: 'La conquista de Jericó',
    fuente: 'Josué 6:1-5 (siglo XV a. C.)',
    profecia:
      'Dios profetizó a Josué que los muros de Jericó caerían después de que los israelitas marcharan alrededor de la ciudad durante siete días, con un grito final y el sonido de trompetas.',
    cumplimiento:
      'Los muros cayeron exactamente como fue predicho, permitiendo la conquista de la ciudad. Excavaciones arqueológicas en Tell es-Sultan (sitio de la antigua Jericó) revelan evidencia de muros caídos hacia afuera (no hacia adentro como sería normal en un asedio) y una destrucción repentina por fuego, consistente con el relato bíblico.',
    ciclo: 'Una semana después de la profecía.',
    categoria: 'antiguo',
  },
  {
    id: 41,
    titulo: 'La hambruna en Egipto',
    fuente: 'Génesis 41:25-32 (siglo XVIII a. C.)',
    profecia:
      'A través de la interpretación de los sueños del faraón, José profetizó siete años de abundancia seguidos por siete años de hambruna severa que afectaría a Egipto y regiones circundantes.',
    cumplimiento:
      'La hambruna ocurrió exactamente como fue predicha, afectando no solo a Egipto sino a Canaán y otras regiones vecinas. José, habiendo sido elevado a una posición de autoridad, administró los recursos para salvar a Egipto y a las naciones vecinas, incluyendo a su propia familia.',
    ciclo: 'Comenzó después de siete años de abundancia, tal como fue predicho, y duró los siete años pronosticados.',
    categoria: 'antiguo',
  },
  {
    id: 42,
    titulo: 'La desolación de Damasco',
    fuente: 'Isaías 17:1-3 (siglo VIII a. C.)',
    profecia: 'Isaías profetizó que Damasco dejaría de ser ciudad y se convertiría en un montón de ruinas.',
    cumplimiento:
      'En el 732 a. C., el rey asirio Tiglat-Pileser III conquistó Damasco, deportó a sus habitantes y destruyó la ciudad, cumpliendo la profecía. Aunque Damasco fue reconstruida posteriormente (es actualmente una de las ciudades continuamente habitadas más antiguas del mundo), el reino arameo de Damasco nunca recuperó su independencia o poder.',
    ciclo: 'Aproximadamente 20 años después de la profecía.',
    categoria: 'naciones',
  },
  {
    id: 43,
    titulo: 'La liberación de los judíos por Ciro',
    fuente: 'Isaías 44:28-45:13 (siglo VIII a. C.)',
    profecia:
      'Isaías profetizó por nombre que un rey llamado Ciro liberaría a los judíos de su cautiverio y ordenaría la reconstrucción de Jerusalén y del templo.',
    cumplimiento:
      'Aproximadamente 150 años después, Ciro el Grande conquistó Babilonia en el 539 a. C. y al año siguiente emitió un decreto permitiendo a los judíos regresar a Jerusalén y reconstruir su templo, tal como fue registrado en Esdras 1:1-4 y confirmado por el Cilindro de Ciro.',
    ciclo: 'Aproximadamente 150 años después de la profecía, cuando Ciro emitió su famoso decreto.',
    categoria: 'israel',
  },
  {
    id: 44,
    titulo: 'La destrucción de la armada de Senaquerib',
    fuente: '2 Reyes 19:32-35, Isaías 37:33-37 (siglo VIII a. C.)',
    profecia:
      'Isaías profetizó que el rey asirio Senaquerib no entraría en Jerusalén, no dispararía una flecha contra ella, ni la atacaría con escudos, ni levantaría terraplenes contra ella. En cambio, Dios defendería la ciudad.',
    cumplimiento:
      'Esa misma noche, según el registro bíblico, 185.000 soldados asirios murieron misteriosamente. Registros asirios (el prisma de Senaquerib) confirman que, aunque Senaquerib sitió muchas ciudades de Judá, nunca conquistó Jerusalén y regresó a Asiria sin conseguir su objetivo.',
    ciclo: 'Cumplida en cuestión de horas después de la profecía.',
    categoria: 'israel',
  },
  {
    id: 45,
    titulo: 'El endurecimiento del corazón del faraón',
    fuente: 'Éxodo 4:21, 7:3-4 (siglo XV a. C.)',
    profecia:
      'Dios predijo que endurecería el corazón del faraón, quien no dejaría salir a los israelitas a pesar de las señales y plagas milagrosas, hasta que finalmente Egipto fuera duramente castigado.',
    cumplimiento:
      'A pesar de las terribles plagas, El faraón se negó repetidamente a liberar a los israelitas, tal como se había predicho, hasta que la muerte de los primogénitos lo obligó a ceder temporalmente, para luego perseguirlos y sufrir la destrucción de su ejército en el Mar Rojo.',
    ciclo: 'Cumplida durante el período de las diez plagas, aproximadamente un año.',
    categoria: 'antiguo',
  },
  {
    id: 46,
    titulo: 'El sufrimiento de Job',
    fuente: 'Job 1:8-12, 2:3-6 (época patriarcal)',
    profecia:
      'Dios predijo que Job mantendría su integridad y no maldeciría a Dios a pesar de perder sus posesiones, sus hijos y su salud, contrario a lo que Satanás esperaba.',
    cumplimiento:
      'A pesar de sufrir pérdidas catastróficas y una terrible enfermedad, Job nunca maldijo a Dios, manteniendo su integridad tal como Dios había predicho, aunque sí cuestionó el propósito de su sufrimiento.',
    ciclo: 'Cumplida durante el período de sufrimiento de Job, posiblemente varios meses.',
    categoria: 'antiguo',
  },
  {
    id: 47,
    titulo: 'La corrupción del sacerdocio levítico',
    fuente: '1 Samuel 2:27-36 (siglo XI a. C.)',
    profecia:
      'Un profeta anónimo predijo que los dos hijos de Elí (Ofni y Finees) morirían el mismo día, que el linaje sacerdotal de Elí perdería su posición privilegiada, y que Dios levantaría un sacerdote fiel que andaría delante de su ungido.',
    cumplimiento:
      'Ofni y Finees efectivamente murieron el mismo día en batalla contra los filisteos (1 Samuel 4:11). Más tarde, Salomón destituyó a Abiatar (descendiente de Elí) del sacerdocio (1 Reyes 2:27), y estableció a Sadoc como sumo sacerdote, cumpliendo la profecía completamente.',
    ciclo:
      'Comenzó pocos años después de la profecía con la muerte de los hijos de Elí, y se completó décadas después durante el reinado de Salomón.',
    categoria: 'antiguo',
  },
  {
    id: 48,
    titulo: 'La victoria de Gedeón sobre Madián',
    fuente: 'Jueces 7:7, 14-15 (siglo XII a. C.)',
    profecia:
      'Dios profetizó a Gedeón que con solo 300 hombres derrotaría a un ejército madianita de más de 135.000 guerreros, confirmándolo a través de un sueño que Gedeón escuchó en el campamento enemigo.',
    cumplimiento:
      'Con una estrategia inusual de trompetas, cántaros y antorchas, los 300 hombres de Gedeón provocaron confusión en el ejército madianita, haciendo que se mataran entre sí y huyeran, lo que resultó en una victoria completa para Israel tal como se había predicho.',
    ciclo: 'Cumplida en cuestión de horas o días después de la profecía.',
    categoria: 'antiguo',
  },
  {
    id: 49,
    titulo: 'La conversión de los gentiles',
    fuente: 'Isaías 42:6, 49:6, 60:3 (siglo VIII a. C.)',
    profecia:
      "Isaías profetizó que el Mesías sería 'luz para las naciones' (gentiles) y que los gentiles vendrían a su luz y los reyes al resplandor de su nacimiento.",
    cumplimiento:
      'El cristianismo, iniciado en el judaísmo, se extendió rápidamente entre los gentiles como predijeron los profetas. Para el siglo IV, el Imperio romano se había convertido oficialmente al cristianismo, y hoy la mayoría de los seguidores de Cristo son de origen gentil, no judío.',
    ciclo:
      'Comenzó en el siglo I con la evangelización de los primeros apóstoles a los gentiles y ha continuado durante los últimos 2000 años.',
    categoria: 'mesianicas',
  },
  {
    id: 50,
    titulo: 'El juicio sobre Edom',
    fuente: 'Abdías 1:1-21 (siglo VI a. C.)',
    profecia:
      'Abdías profetizó que Edom (descendientes de Esaú) sería completamente destruido por su orgullo y por su hostilidad contra Judá, desapareciendo como nación y sin que quedara remanente de la casa de Esaú.',
    cumplimiento:
      'Los edomitas fueron conquistados por los babilonios y posteriormente por los nabateos. Para el 100 a. C., habían sido totalmente absorbidos, perdiendo su identidad nacional. Durante la revuelta de Bar Kojba (132-135 d. C.), sus últimos vestigios (idumeos) fueron eliminados, cumpliendo la profecía de su completa extinción.',
    ciclo: 'Proceso gradual a lo largo de 500 años, culminando en el siglo II d. C.',
    categoria: 'naciones',
  },
]
