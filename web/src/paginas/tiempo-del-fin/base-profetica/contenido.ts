/*
 * Texto de la página vieja (page/Tiempo del Fin/fundamentos/base-profetica.html), copiado sin cambios por un
 * extractor. Las negritas van entre ** **. Donde el texto viejo separaba el nombre de un libro con una raya larga,
 * el nombre y la descripción quedan en campos distintos.
 */
import type { Seccion } from './tipos'

export const PORTADA = {
  titulo: 'Base profética',
  texto:
    'Una misma corriente que nace en Génesis 3:15 y se ensancha, revelación tras revelación, hasta desembocar en Apocalipsis.',
}

export const CITA_INICIAL = {
  texto:
    'Lo que hemos visto y oído, eso os anunciamos, para que también vosotros tengáis comunión con nosotros; y nuestra comunión verdaderamente es con el Padre, y con su Hijo Jesucristo.',
  cita: '1 Juan 1:3',
}

export const SECCIONES: Seccion[] = [
  {
    id: 'introduccion',
    titulo: 'Introducción a la base profética',
    indice: 'Introducción a la base profética',
    bloques: [
      {
        tipo: 'tarjeta',
        bloques: [
          {
            tipo: 'parrafo',
            texto:
              'La profecía escatológica constituye aproximadamente un tercio de toda la Escritura, lo que revela la importancia que Dios mismo otorga a este tema. Lejos de ser un aspecto periférico de la revelación divina, la profecía del tiempo del fin es parte integral del mensaje bíblico, comenzando desde Génesis hasta Apocalipsis.',
          },
          {
            tipo: 'parrafo',
            texto:
              'La base profética no es simplemente una colección de predicciones futuras, sino un marco teológico cohesivo que revela el plan de Dios para la redención final de su creación. A través de la profecía, Dios invita a sus hijos a comprender no solo lo que sucederá, sino el porqué de los eventos venideros y su propósito más amplio en la historia de la salvación.',
          },
        ],
      },
      {
        tipo: 'versiculo',
        texto:
          'Las cosas secretas pertenecen a Jehová nuestro Dios; mas las reveladas son para nosotros y para nuestros hijos para siempre, para que cumplamos todas las palabras de esta ley.',
        cita: 'Deuteronomio 29:29',
      },
      {
        tipo: 'parrafo',
        texto:
          'Es crucial entender que Dios ha revelado aspectos específicos del futuro no para satisfacer nuestra curiosidad, sino para prepararnos, equiparnos y motivarnos a vivir fielmente en el presente. La profecía bíblica siempre tiene un propósito práctico y espiritual, llamándonos a una mayor santidad, vigilancia y esperanza.',
      },
    ],
  },
  {
    id: 'naturaleza',
    titulo: 'La naturaleza de la profecía bíblica',
    indice: 'La naturaleza de la profecía bíblica',
    bloques: [
      {
        tipo: 'parrafo',
        texto:
          'A diferencia de las predicciones humanas o los presagios paganos, la profecía bíblica tiene características distintivas que confirman su origen divino:',
      },
      {
        tipo: 'caja',
        titulo: 'Características de la profecía bíblica',
        items: [
          '**Precisión histórica:** las profecías bíblicas cumplidas demuestran una exactitud sobrenatural que excede cualquier posibilidad de conjetura humana.',
          '**Consistencia interna:** a pesar de abarcar más de 1.500 años y docenas de autores humanos, las profecías bíblicas mantienen una coherencia teológica notable.',
          '**Propósito redentor:** las profecías siempre apuntan hacia el plan redentor de Dios, no simplemente predicen eventos futuros como fin en sí mismos.',
          '**Naturaleza progresiva:** la revelación profética es progresiva, con detalles que se despliegan y se clarifican a lo largo del tiempo.',
          '**Enfoque cristocéntrico:** todas las profecías escatológicas, directa o indirectamente, apuntan hacia Cristo y su obra de redención.',
        ],
      },
      {
        tipo: 'parrafo',
        texto: 'La Escritura misma enfatiza el origen divino de la profecía y advierte contra las falsas profecías:',
      },
      {
        tipo: 'versiculo',
        texto:
          'Pero ante todo, entended que ninguna profecía de la Escritura es de interpretación privada, porque nunca la profecía fue traída por voluntad humana, sino que los santos hombres de Dios hablaron siendo inspirados por el Espíritu Santo.',
        cita: '2 Pedro 1:20-21',
      },
    ],
  },
  {
    id: 'progresiva',
    titulo: 'La revelación profética progresiva',
    indice: 'La revelación profética progresiva',
    bloques: [
      {
        tipo: 'parrafo',
        texto:
          'Dios ha revelado su plan escatológico de manera progresiva a lo largo de la historia bíblica. Cada revelación posterior amplía, clarifica y profundiza las revelaciones anteriores, nunca contradiciendo lo que fue revelado antes, sino expandiendo nuestra comprensión del plan divino.',
      },
      {
        tipo: 'parrafo',
        texto: 'Esta progresión puede verse en varios temas clave:',
      },
      {
        tipo: 'subtitulo',
        texto: '1. La promesa mesiánica',
      },
      {
        tipo: 'parrafo',
        texto:
          'La primera profecía escatológica aparece en Génesis 3:15, donde Dios promete que la simiente de la mujer heriría la cabeza de la serpiente. Esta profecía protoevangélica, aunque vaga en su forma inicial, establece el conflicto cósmico que define toda la historia humana. A lo largo del Antiguo Testamento, esta promesa se desarrolla:',
      },
      {
        tipo: 'promesa',
        pasos: [
          {
            texto: 'El Mesías vendría de la línea de Abraham',
            cita: 'Génesis 12:3',
          },
          {
            texto: 'Vendría de la tribu de Judá',
            cita: 'Génesis 49:10',
          },
          {
            texto: 'Sería un descendiente de David',
            cita: '2 Samuel 7:12-16',
          },
          {
            texto: 'Nacería en Belén',
            cita: 'Miqueas 5:2',
          },
          {
            texto: 'Sufriría vicariamente',
            cita: 'Isaías 53',
          },
          {
            texto: 'Sería resucitado',
            cita: 'Salmo 16:10',
          },
          {
            texto: 'Establecería un reino eterno',
            cita: 'Daniel 7:13-14',
          },
        ],
      },
      {
        tipo: 'subtitulo',
        texto: '2. Los días postreros',
      },
      {
        tipo: 'parrafo',
        texto: 'La concepción de los "días postreros" o "últimos días" también sigue un desarrollo progresivo:',
      },
      {
        tipo: 'lista',
        items: [
          'En las profecías iniciales, está vinculado principalmente a la venida del Mesías y la restauración de Israel',
          'Los profetas posteriores expanden este concepto para incluir juicio sobre las naciones y la renovación cósmica',
          'Daniel introduce la estructura temporal específica relacionada con imperios mundiales sucesivos',
          'El Nuevo Testamento revela que los "últimos días" comenzaron con la primera venida de Cristo y culminarán con su regreso glorioso',
        ],
      },
      {
        tipo: 'versiculo',
        texto:
          'Dios, habiendo hablado muchas veces y de muchas maneras en otro tiempo a los padres por los profetas, en estos postreros días nos ha hablado por el Hijo, a quien constituyó heredero de todo, y por quien asimismo hizo el universo.',
        cita: 'Hebreos 1:1-2',
      },
      {
        tipo: 'parrafo',
        texto:
          'Esta revelación progresiva nos enseña que debemos interpretar las profecías anteriores a la luz de las revelaciones posteriores, especialmente aquellas dadas en el Nuevo Testamento.',
      },
    ],
  },
  {
    id: 'libros',
    titulo: 'Principales libros proféticos escatológicos',
    indice: 'Principales libros proféticos escatológicos',
    bloques: [
      {
        tipo: 'grupo',
        texto: 'En el Antiguo Testamento',
      },
      {
        tipo: 'libro',
        nombre: 'Daniel',
        referencia: '',
        texto:
          'El libro de Daniel ocupa un lugar preeminente en la escatología bíblica, proporcionando un marco cronológico para los eventos del fin de los tiempos:',
        items: [
          'La visión de la estatua (Daniel 2) revela cuatro imperios mundiales sucesivos',
          'Las cuatro bestias (Daniel 7) corresponden a estos imperios y añaden detalles sobre el "cuerno pequeño"',
          'La profecía de las setenta semanas (Daniel 9) proporciona un cronograma desde la reconstrucción de Jerusalén hasta la venida del Mesías',
          'Las visiones de los capítulos 10-12 detallan eventos que precederán y acompañarán al "tiempo del fin"',
        ],
      },
      {
        tipo: 'libro',
        nombre: 'Ezequiel',
        referencia: '',
        texto: 'contiene profecías cruciales sobre:',
        items: [
          'La restauración futura de Israel (capítulos 36-37)',
          'La invasión de Gog y Magog (capítulos 38-39)',
          'El templo milenial y la distribución de la tierra en el reino mesiánico (capítulos 40-48)',
        ],
      },
      {
        tipo: 'libro',
        nombre: 'Isaías, Jeremías, Zacarías',
        referencia: '',
        texto: 'estos profetas proporcionan detalles adicionales sobre:',
        items: [
          'El reino mesiánico (Isaías 2, 11, 65-66)',
          'El nuevo pacto (Jeremías 31)',
          'La segunda venida (Zacarías 14)',
        ],
      },
      {
        tipo: 'grupo',
        texto: 'En el Nuevo Testamento',
      },
      {
        tipo: 'libro',
        nombre: 'Apocalipsis',
        referencia: '',
        texto: 'la revelación culminante de la escatología bíblica:',
        items: [
          'Integra y expande las profecías anteriores',
          'Revela la secuencia detallada de eventos durante la tribulación (capítulos 6-19)',
          'Describe la segunda venida de Cristo (capítulo 19)',
          'Proporciona información sobre el milenio (capítulo 20)',
          'Culmina con la descripción del estado eterno (capítulos 21-22)',
        ],
      },
      {
        tipo: 'libro',
        nombre: 'Discurso del Monte de los Olivos',
        referencia: 'Mateo 24-25, Marcos 13, Lucas 21',
        texto: 'las enseñanzas escatológicas más extensas de Jesús:',
        items: [
          'Señales del fin de los tiempos',
          'La gran tribulación',
          'La segunda venida',
          'Parábolas sobre la vigilancia y preparación',
        ],
      },
      {
        tipo: 'libro',
        nombre: 'Epístolas paulinas',
        referencia: '1 y 2 Tesalonicenses, 1 Corintios 15',
        texto: 'aportan detalles sobre:',
        items: ['El rapto de la Iglesia', 'El Anticristo y la apostasía', 'La resurrección de los muertos'],
      },
      {
        tipo: 'versiculo',
        texto:
          'Y ahora, hijitos, permaneced en él, para que cuando se manifieste, tengamos confianza, y no seamos avergonzados delante de él en su venida.',
        cita: '1 Juan 2:28',
      },
    ],
  },
  {
    id: 'interpretacion',
    titulo: 'Principios de interpretación profética',
    indice: 'Principios de interpretación profética',
    bloques: [
      {
        tipo: 'parrafo',
        texto:
          'La interpretación correcta de la profecía escatológica requiere adherirse a principios hermenéuticos sólidos:',
      },
      {
        tipo: 'subtitulo',
        texto: '1. Interpretación literal-gramatical-histórica',
      },
      {
        tipo: 'parrafo',
        texto:
          'Las profecías deben interpretarse según el sentido normal de las palabras, considerando el contexto gramatical e histórico. Aunque la profecía utiliza símbolos, estos tienen significados definidos que deben discernirse a partir del uso bíblico, no de especulaciones arbitrarias.',
      },
      {
        tipo: 'dicho',
        texto:
          'Cuando el sentido llano del texto tiene sentido, no busques otro sentido. Cuando una interpretación literal es posible, nunca tomes la profecía alegóricamente.',
        autor: 'Dr. David L. Cooper',
      },
      {
        tipo: 'subtitulo',
        texto: '2. Interpretación comparativa',
      },
      {
        tipo: 'parrafo',
        texto:
          'Las profecías nunca existen aisladamente; deben interpretarse a la luz de otras Escrituras. La Biblia interpreta a la Biblia, y las oscuridades se aclaran mediante pasajes más explícitos.',
      },
      {
        tipo: 'caja',
        titulo: 'Ejemplos de interpretación comparativa',
        items: [
          'Las "bestias" de Daniel 7 se explican parcialmente en el mismo capítulo (7:17-27)',
          'Apocalipsis 17:7-18 interpreta los símbolos de la mujer y la bestia',
          'La "abominación desoladora" de Daniel es interpretada por Jesús en Mateo 24:15',
          'Las setenta semanas de Daniel (9:24-27) iluminan la cronología de Apocalipsis',
        ],
      },
      {
        tipo: 'subtitulo',
        texto: '3. Interpretación cristocéntrica',
      },
      {
        tipo: 'parrafo',
        texto:
          'Toda profecía escatológica debe entenderse en relación con Cristo y su obra redentora. Jesús mismo afirmó que las Escrituras dan testimonio de él (Juan 5:39), y la revelación de Apocalipsis es específicamente "la revelación de Jesucristo" (Apocalipsis 1:1).',
      },
      {
        tipo: 'subtitulo',
        texto: '4. Equilibrio entre continuidad y discontinuidad',
      },
      {
        tipo: 'parrafo',
        texto: 'Las profecías del Antiguo Testamento deben interpretarse reconociendo tanto:',
      },
      {
        tipo: 'lista',
        items: [
          'La **continuidad** con la revelación del Nuevo Testamento (Dios tiene un solo plan redentor)',
          'La **discontinuidad** introducida por la cruz y la era de la Iglesia (algunos aspectos se cumplen de maneras no previstas por los profetas del AT)',
        ],
      },
    ],
  },
  {
    id: 'proposito',
    titulo: 'El propósito de la profecía escatológica',
    indice: 'El propósito de la profecía escatológica',
    bloques: [
      {
        tipo: 'parrafo',
        texto:
          'Dios no ha revelado el futuro simplemente para satisfacer nuestra curiosidad, sino para lograr propósitos específicos en la vida de los creyentes:',
      },
      {
        tipo: 'subtitulo',
        texto: '1. Fortalecer la fe',
      },
      {
        tipo: 'parrafo',
        texto:
          'El cumplimiento de profecías previas confirma la veracidad de la Palabra de Dios y fortalece nuestra confianza en las profecías aún no cumplidas.',
      },
      {
        tipo: 'versiculo',
        texto: 'Y ahora os lo he dicho antes que suceda, para que cuando suceda, creáis.',
        cita: 'Juan 14:29',
      },
      {
        tipo: 'subtitulo',
        texto: '2. Motivar la santidad',
      },
      {
        tipo: 'parrafo',
        texto:
          'La perspectiva del regreso inminente de Cristo y el juicio venidero nos motiva a vivir vidas santas y diligentes.',
      },
      {
        tipo: 'versiculo',
        texto:
          'Puesto que todas estas cosas han de ser deshechas, ¡cómo no debéis vosotros andar en santa y piadosa manera de vivir, esperando y apresurándoos para la venida del día de Dios...!',
        cita: '2 Pedro 3:11-12',
      },
      {
        tipo: 'subtitulo',
        texto: '3. Proporcionar esperanza',
      },
      {
        tipo: 'parrafo',
        texto:
          'En tiempos de sufrimiento y persecución, la certeza del triunfo final de Cristo y la recompensa eterna proporciona consuelo y esperanza.',
      },
      {
        tipo: 'versiculo',
        texto: 'Por tanto, consolaos unos a otros con estas palabras.',
        cita: '1 Tesalonicenses 4:18',
      },
      {
        tipo: 'subtitulo',
        texto: '4. Promover la evangelización',
      },
      {
        tipo: 'parrafo',
        texto:
          'La realidad del juicio venidero y la brevedad del tiempo actual nos impulsa a proclamar el evangelio con urgencia.',
      },
      {
        tipo: 'versiculo',
        texto:
          'Así que, somos embajadores en nombre de Cristo, como si Dios rogase por medio de nosotros; os rogamos en nombre de Cristo: Reconciliaos con Dios.',
        cita: '2 Corintios 5:20',
      },
      {
        tipo: 'subtitulo',
        texto: '5. Preparar a la Iglesia',
      },
      {
        tipo: 'parrafo',
        texto:
          'La profecía escatológica prepara a la Iglesia para las pruebas venideras y para su papel en el plan divino.',
      },
      {
        tipo: 'versiculo',
        texto:
          'Bienaventurado el que lee, y los que oyen las palabras de esta profecía, y guardan las cosas en ella escritas; porque el tiempo está cerca.',
        cita: 'Apocalipsis 1:3',
      },
    ],
  },
  {
    id: 'conclusion',
    titulo: 'Conclusión: la relevancia actual de la base profética',
    indice: 'Conclusión: la relevancia actual',
    bloques: [
      {
        tipo: 'tarjeta',
        bloques: [
          {
            tipo: 'parrafo',
            texto:
              'La base profética de la escatología bíblica no es un ejercicio académico estéril, sino una revelación viva y relevante para la Iglesia de hoy. A medida que observamos los eventos mundiales contemporáneos, podemos discernir que el escenario global está siendo preparado para el cumplimiento de las profecías finales.',
          },
          {
            tipo: 'parrafo',
            texto: 'Sin embargo, debemos equilibrar:',
          },
          {
            tipo: 'lista',
            items: [
              'Un estudio diligente de la profecía, reconociendo su importancia en el consejo divino',
              'Una humildad adecuada, reconociendo que "vemos por espejo, oscuramente" (1 Corintios 13:12)',
              'Un énfasis en las aplicaciones prácticas y espirituales de la profecía, no solo en sus aspectos predictivos',
            ],
          },
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'El apóstol Pedro nos proporciona quizás el resumen más conciso de la respuesta apropiada a la revelación profética:',
      },
      {
        tipo: 'versiculo',
        texto:
          'Por lo cual, oh amados, estando en espera de estas cosas, procurad con diligencia ser hallados por él sin mancha e irreprensibles, en paz.',
        cita: '2 Pedro 3:14',
      },
      {
        tipo: 'parrafo',
        texto:
          'La base profética de la escatología bíblica, correctamente entendida, no nos lleva a la especulación ociosa o al miedo paralizante, sino a una fe vibrante, una esperanza inquebrantable y un amor activo mientras esperamos el glorioso regreso de nuestro Señor Jesucristo.',
      },
    ],
  },
]
