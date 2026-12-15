// Las 10 preguntas del ágora, separadas en planteamiento, argumentos y cierre.
// El texto es el mismo de la página; solo se reparte para mostrarlo como diálogo.

import type { ReactNode } from 'react'

export interface Argumento {
  titulo: string
  cuerpo: ReactNode
  /** Versículo que acompaña al argumento, si lo hay. */
  escritura?: { texto: string; cita: string }
}

export interface Pregunta {
  titulo: string
  planteamiento: ReactNode
  argumentos: Argumento[]
  cierre?: ReactNode
}

export const PREGUNTAS: Pregunta[] = [
  {
    titulo: '¿Cómo puede existir un Dios bueno cuando hay tanto sufrimiento en el mundo?',
    planteamiento: (
      <>
        El problema del sufrimiento es quizás uno de los desafíos más profundos para la fe cristiana. C. S. Lewis, en su
        obra <em>El problema del dolor</em>, aborda esta cuestión reconociendo que «el dolor sería un problema insoluble
        si el cristianismo no fuera verdadero». La respuesta cristiana se desarrolla en varios niveles:
      </>
    ),
    argumentos: [
      {
        titulo: 'El libre albedrío humano',
        cuerpo: (
          <>
            Dios creó a los seres humanos con libertad genuina para elegir el bien o el mal. Gran parte del sufrimiento
            en el mundo proviene de las decisiones equivocadas de las personas. Sin libertad, no existiría el amor
            auténtico, pero la libertad implica la posibilidad del mal.
          </>
        ),
      },
      {
        titulo: 'El mundo caído',
        cuerpo: (
          <>
            La teología cristiana enseña que vivimos en un mundo que ha caído de su estado original perfecto. La
            naturaleza misma está "sujeta a vanidad", como explica Pablo en Romanos 8.
          </>
        ),
        escritura: {
          texto: 'Porque sabemos que toda la creación gime a una, y a una está con dolores de parto hasta ahora.',
          cita: 'Romanos 8:22',
        },
      },
      {
        titulo: 'El propósito redentor del sufrimiento',
        cuerpo: (
          <>
            El cristianismo no niega el sufrimiento, sino que afirma que Dios puede usarlo con propósitos redentores,
            desarrollando el carácter y la fe.
          </>
        ),
      },
      {
        titulo: 'La solidaridad divina en el sufrimiento',
        cuerpo: (
          <>
            En Cristo, Dios mismo entró en nuestro sufrimiento. Jesús experimentó el rechazo, la traición, la tortura y
            la muerte. Dios no es indiferente a nuestro dolor; lo ha experimentado.
          </>
        ),
      },
      {
        titulo: 'La promesa de redención final',
        cuerpo: (
          <>
            El cristianismo promete que el sufrimiento no tendrá la última palabra. Habrá una renovación cósmica donde
            "enjugará Dios toda lágrima de los ojos" (Apocalipsis 21:4).
          </>
        ),
      },
    ],
  },
  {
    titulo: '¿Es razonable creer en los milagros en una era científica?',
    planteamiento: (
      <>
        La tensión entre ciencia y milagros es más aparente que real. La ciencia estudia cómo funciona normalmente el
        mundo natural mediante procesos regulares y repetibles. Los milagros, por definición, son eventos
        extraordinarios que trascienden estas regularidades debido a la intervención divina.
      </>
    ),
    argumentos: [
      {
        titulo: 'Los milagros no contradicen la ciencia',
        cuerpo: (
          <>
            Un milagro no es una violación de las leyes naturales, sino la intervención de un agente con poder superior.
            C. S. Lewis lo ilustra así: si pongo un billete de $100 en una caja cerrada y luego la abro para encontrar
            dos billetes de $100, no se han violado las leyes de la aritmética; más bien, alguien ha intervenido.
          </>
        ),
      },
      {
        titulo: 'El prejuicio anti-sobrenatural',
        cuerpo: (
          <>
            La negación a priori de los milagros a menudo se basa en un prejuicio filosófico (naturalismo) más que en
            evidencia científica. Si Dios existe, los milagros son posibles.
          </>
        ),
        escritura: {
          texto: 'Entonces, ¿por qué os parece a vosotros cosa increíble que Dios resucite a los muertos?',
          cita: 'Hechos 26:8',
        },
      },
      {
        titulo: 'Evidencia histórica',
        cuerpo: (
          <>
            La evidencia histórica para ciertos milagros, particularmente la resurrección de Jesús, es sorprendentemente
            fuerte cuando se evalúa según los criterios históricos estándar. El cambio radical en los discípulos, que
            pasaron de estar escondidos por miedo a proclamar audazmente el evangelio, sugiere que experimentaron algo
            extraordinario.
          </>
        ),
      },
      {
        titulo: 'Testimonios contemporáneos',
        cuerpo: (
          <>
            Existen numerosos testimonios de eventos milagrosos en la actualidad, muchos con evidencia médica o
            testimonial significativa, que sugieren que la era de los milagros no ha terminado.
          </>
        ),
      },
      {
        titulo: 'La compatibilidad con la cosmovisión cristiana',
        cuerpo: (
          <>
            Los milagros son consistentes con la visión cristiana de un Dios personal que creó el universo y sigue
            interactuando con él. No son anomalías inexplicables, sino señales del Reino de Dios irrumpiendo en el mundo
            presente.
          </>
        ),
      },
    ],
  },
  {
    titulo: '¿Cómo sabemos que la Biblia es confiable y no simplemente un libro humano?',
    planteamiento: <>La confiabilidad de la Biblia se puede evaluar desde múltiples perspectivas:</>,
    argumentos: [
      {
        titulo: 'Evidencia manuscrita',
        cuerpo: (
          <>
            El Nuevo Testamento cuenta con más de 5800 manuscritos griegos, algunos de los cuales datan del siglo II.
            Esta abundancia de manuscritos permite a los eruditos reconstruir el texto original con extraordinaria
            precisión. Ningún otro documento de la Antigüedad se acerca a este nivel de atestación manuscrita.
          </>
        ),
      },
      {
        titulo: 'Confirmación arqueológica',
        cuerpo: (
          <>
            Las excavaciones arqueológicas han confirmado repetidamente la precisión histórica y geográfica de los
            relatos bíblicos. Lugares, personas y eventos mencionados en la Biblia continúan siendo verificados por
            hallazgos arqueológicos.
          </>
        ),
      },
      {
        titulo: 'Coherencia interna',
        cuerpo: (
          <>
            A pesar de haber sido escrita por aproximadamente 40 autores diferentes durante un período de 1500 años, la
            Biblia mantiene una asombrosa coherencia temática y teológica.
          </>
        ),
        escritura: {
          texto:
            'Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia.',
          cita: '2 Timoteo 3:16',
        },
      },
      {
        titulo: 'Cumplimiento profético',
        cuerpo: (
          <>
            Numerosas profecías bíblicas se han cumplido con precisión, entre ellas, predicciones detalladas sobre la
            venida del Mesías escritas siglos antes del nacimiento de Jesús.
          </>
        ),
      },
      {
        titulo: 'Impacto transformador',
        cuerpo: (
          <>
            A lo largo de los siglos, las enseñanzas bíblicas han demostrado un poder transformador en individuos y
            sociedades, sugiriendo que es más que simples palabras humanas.
          </>
        ),
      },
      {
        titulo: 'Testimonio del Espíritu Santo',
        cuerpo: (
          <>
            Para los creyentes, el testimonio interno del Espíritu Santo confirma la autoridad divina de las Escrituras,
            permitiéndoles reconocer la voz de Dios en sus páginas.
          </>
        ),
      },
    ],
    cierre: (
      <>
        Como señala Josh McDowell en <em>Evidencia que exige un veredicto</em>, la Biblia ha soportado siglos de
        escrutinio crítico y continúa resistiendo los intentos de desacreditarla, lo que sugiere que su origen
        trasciende lo meramente humano.
      </>
    ),
  },
  {
    titulo: '¿Jesús realmente existió o es un personaje mítico?',
    planteamiento: (
      <>
        La existencia histórica de Jesús es aceptada por prácticamente todos los historiadores serios,
        independientemente de su afiliación religiosa. La evidencia incluye:
      </>
    ),
    argumentos: [
      {
        titulo: 'Fuentes romanas',
        cuerpo: (
          <>
            Historiadores romanos como Tácito (<em>Anales</em>, 15.44) y Suetonio (<em>Vida de Claudio</em>, 25.4)
            mencionan a Jesús y a los primeros cristianos. Tácito, quien escribió alrededor del 116 d. C., se refiere a
            «Christus», ejecutado por Poncio Pilato durante el reinado de Tiberio.
          </>
        ),
      },
      {
        titulo: 'Fuentes judías',
        cuerpo: (
          <>
            El historiador judío Flavio Josefo menciona a Jesús dos veces en sus <em>Antigüedades judías</em> (18.3.3 y
            20.9.1), escritas alrededor del 93–94 d. C. La referencia en 20.9.1 a «Santiago, hermano de Jesús llamado
            Cristo» es ampliamente reconocida como auténtica incluso por eruditos escépticos.
          </>
        ),
      },
      {
        titulo: 'Fuentes sirias',
        cuerpo: (
          <>
            Mara bar Serapión, un estoico sirio, escribió una carta a su hijo (alrededor del 73 d. C.) en la que
            menciona al «sabio rey de los judíos» que fue ejecutado.
          </>
        ),
      },
      {
        titulo: 'Las epístolas de Pablo',
        cuerpo: (
          <>
            Escritas entre los años 48 y 64 d. C., apenas entre 15 y 30 años después de la crucifixión, son ampliamente
            reconocidas como auténticas incluso por eruditos críticos.
          </>
        ),
        escritura: {
          texto:
            'Porque primeramente os he enseñado lo que asimismo recibí: Que Cristo murió por nuestros pecados, conforme a las Escrituras; y que fue sepultado, y que resucitó al tercer día, conforme a las Escrituras.',
          cita: '1 Corintios 15:3-4',
        },
      },
      {
        titulo: 'Los Evangelios',
        cuerpo: (
          <>
            Aunque algunos cuestionan detalles específicos, la mayoría de los historiadores reconocen que los evangelios
            contienen un núcleo histórico sustancial.
          </>
        ),
      },
      {
        titulo: 'El criterio de dificultad',
        cuerpo: (
          <>
            Los evangelios contienen detalles embarazosos (como la traición de Judas o las negaciones de Pedro) que
            difícilmente habrían sido inventados.
          </>
        ),
      },
    ],
    cierre: (
      <>
        El historiador no cristiano Bart Ehrman afirma: «La opinión de que Jesús existió está sostenida por
        prácticamente cada experto en el planeta». La teoría del mito de Jesús carece de credibilidad académica seria.
      </>
    ),
  },
  {
    titulo: '¿No son todas las religiones esencialmente lo mismo?',
    planteamiento: (
      <>
        Aunque las tradiciones religiosas del mundo comparten algunos valores morales comunes, difieren fundamentalmente
        en sus afirmaciones centrales sobre la naturaleza de Dios, la humanidad y la salvación:
      </>
    ),
    argumentos: [
      {
        titulo: 'Concepciones diferentes de Dios',
        cuerpo: (
          <>
            El cristianismo afirma un Dios personal y trinitario; el islam enseña un monoteísmo estricto; el hinduismo
            abarca desde el monoteísmo hasta el politeísmo; el budismo tradicional es no teísta; el taoísmo ve lo divino
            como un principio impersonal.
          </>
        ),
      },
      {
        titulo: 'Visiones opuestas de Jesús',
        cuerpo: (
          <>
            Para los cristianos, Jesús es Dios encarnado y salvador; para los musulmanes, un profeta pero no divino;
            para hindúes, posiblemente un avatar entre muchos; para budistas, potencialmente un maestro iluminado.
          </>
        ),
        escritura: {
          texto: 'Yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí.',
          cita: 'Juan 14:6',
        },
      },
      {
        titulo: 'Caminos incompatibles hacia la salvación',
        cuerpo: (
          <>
            El cristianismo enseña la salvación por gracia mediante la fe en Cristo; el islam enfatiza la sumisión a Alá
            y las buenas obras; el hinduismo generalmente enfatiza el karma y la reencarnación; el budismo busca la
            liberación del sufrimiento a través del Noble Camino Óctuple.
          </>
        ),
      },
      {
        titulo: 'Diferentes visiones del problema humano',
        cuerpo: (
          <>
            El cristianismo identifica el pecado como la separación de Dios; el budismo ve la ignorancia y el deseo como
            la raíz del sufrimiento; el hinduismo identifica el apego y la ilusión como los problemas fundamentales.
          </>
        ),
      },
      {
        titulo: 'Afirmaciones exclusivas',
        cuerpo: (
          <>
            Muchas religiones hacen afirmaciones que, por lógica, no pueden ser simultáneamente verdaderas. Si Jesús es
            Dios encarnado como afirma el cristianismo, entonces las religiones que niegan su divinidad están
            equivocadas en ese punto central.
          </>
        ),
      },
    ],
    cierre: (
      <>
        Como observó G. K. Chesterton: «La verdad es que las grandes religiones del mundo no solo difieren en detalles
        pequeños, sino que son absolutamente distintas en la atmósfera y la actitud». El cristianismo no es simplemente
        una variación de un tema religioso universal, sino que hace afirmaciones únicas sobre la naturaleza de Dios, la
        condición humana y el camino hacia Dios.
      </>
    ),
  },
  {
    titulo: '¿Cómo reconciliar la ciencia y la fe cristiana?',
    planteamiento: (
      <>
        Lejos de ser enemigos naturales, la ciencia y la fe cristiana pueden coexistir armoniosamente. A lo largo de la
        historia, muchos grandes científicos han sido cristianos devotos, viendo en el orden natural un reflejo de la
        racionalidad divina.
      </>
    ),
    argumentos: [
      {
        titulo: 'Dominios complementarios',
        cuerpo: (
          <>
            La ciencia y la fe abordan diferentes tipos de preguntas. La ciencia se ocupa del «cómo» de los procesos
            naturales, mientras que la fe responde al «porqué» del propósito y del significado. Como señaló Stephen Jay
            Gould, representan «magisterios no superpuestos».
          </>
        ),
        escritura: {
          texto:
            'Los cielos cuentan la gloria de Dios, y el firmamento anuncia la obra de sus manos. Un día emite palabra a otro día, y una noche a otra noche declara sabiduría.',
          cita: 'Salmo 19:1-2',
        },
      },
      {
        titulo: 'Compatibilidad histórica',
        cuerpo: (
          <>
            Figuras clave en el desarrollo científico como Nicolás Copérnico, Johannes Kepler, Isaac Newton, Michael
            Faraday y James Clerk Maxwell eran cristianos que veían sus descubrimientos como reveladores de la mente de
            Dios.
          </>
        ),
      },
      {
        titulo: 'Variedad de interpretaciones',
        cuerpo: (
          <>
            Existen diversas perspectivas cristianas sobre cuestiones como la edad de la Tierra o la evolución. Algunos
            adoptan interpretaciones literales de Génesis, mientras otros ven los relatos de la creación como
            expresiones teológicas compatibles con descubrimientos científicos modernos.
          </>
        ),
      },
      {
        titulo: 'Fundamentos filosóficos',
        cuerpo: (
          <>
            La cosmovisión cristiana, con su énfasis en un Dios racional que creó un universo comprensible, proporcionó
            el marco filosófico para el desarrollo de la ciencia moderna. La expectativa de orden, regularidad y
            comprensibilidad en la naturaleza surge naturalmente de la creencia en un Creador racional.
          </>
        ),
      },
      {
        titulo: 'El paradigma de la humildad',
        cuerpo: (
          <>
            Tanto la ciencia como la fe cristiana auténtica valoran la humildad intelectual. La ciencia reconoce sus
            propias limitaciones y la naturaleza provisional de sus conclusiones, mientras que la fe reconoce los
            misterios divinos que trascienden la comprensión humana.
          </>
        ),
      },
    ],
    cierre: (
      <>
        Como observó Francis Collins, director del Proyecto Genoma Humano y cristiano comprometido: «La ciencia es la
        única forma de entender el mundo natural, y la fe cristiana es la única forma de entrar en una relación personal
        con Dios. Las dos son enteramente compatibles, dado que Dios se ha revelado tanto a través del libro de las
        Escrituras como del libro de la naturaleza».
      </>
    ),
  },
  {
    titulo: '¿Por qué hay tantas denominaciones cristianas si la verdad es una?',
    planteamiento: (
      <>
        La multiplicidad de denominaciones cristianas representa un desafío apologético frecuente. Sin embargo, un
        análisis más profundo revela varios factores que ayudan a contextualizar esta realidad:
      </>
    ),
    argumentos: [
      {
        titulo: 'Unidad en lo esencial',
        cuerpo: (
          <>
            A pesar de sus diferencias, las principales denominaciones cristianas históricas mantienen acuerdo en las
            doctrinas centrales expresadas en los credos ecuménicos: la Trinidad, la encarnación, la muerte y
            resurrección de Cristo, y la salvación por gracia mediante la fe.
          </>
        ),
        escritura: {
          texto:
            'Un cuerpo, y un Espíritu, como fuisteis también llamados en una misma esperanza de vuestra vocación; un Señor, una fe, un bautismo, un Dios y Padre de todos, el cual es sobre todos, y por todos, y en todos.',
          cita: 'Efesios 4:4-6',
        },
      },
      {
        titulo: 'Diversidad en lo no esencial',
        cuerpo: (
          <>
            Muchas divisiones denominacionales se relacionan con diferencias en gobierno eclesiástico, prácticas
            sacramentales, énfasis teológicos o interpretaciones de pasajes bíblicos ambiguos. Como observó Agustín: "En
            lo esencial, unidad; en lo no esencial, libertad; en todo, caridad."
          </>
        ),
      },
      {
        titulo: 'Factores históricos y culturales',
        cuerpo: (
          <>
            Muchas divisiones reflejan contextos históricos específicos, influencias culturales, o circunstancias
            políticas más que desacuerdos teológicos profundos. Las iglesias nacionales europeas, por ejemplo, a menudo
            surgieron de necesidades políticas tanto como de convicciones doctrinales.
          </>
        ),
      },
      {
        titulo: 'La condición humana',
        cuerpo: (
          <>
            Las divisiones también reflejan la realidad del pecado y las limitaciones humanas. Pablo mismo reconoció
            esta tendencia en la iglesia primitiva de Corinto, donde algunos seguían a Pablo, otros a Apolos, y otros a
            Cefas.
          </>
        ),
      },
      {
        titulo: 'Compensaciones positivas',
        cuerpo: (
          <>
            La diversidad denominacional, aunque imperfecta, ha permitido diferentes expresiones culturales de fe,
            diversos énfasis teológicos que enriquecen la comprensión global, y protección contra la corrupción
            universal que podría afectar a una estructura monolítica.
          </>
        ),
      },
    ],
    cierre: (
      <>
        Como señaló C. S. Lewis en <em>Mero cristianismo</em>, las denominaciones son como habitaciones en una casa
        grande. «La habitación donde entres primero es donde debes estar por ahora… Pero desde esa habitación tienes
        acceso a toda la casa. Si puedes, una vez entrado en tu habitación, ser amable con quienes escogieron puertas
        diferentes y reconocer que sus habitaciones son habitaciones, entonces comenzarás a descubrir si esa sala mayor,
        la sala de todos, es para ti».
      </>
    ),
  },
  {
    titulo: 'Si Dios es omnisciente y conoce el futuro, ¿tenemos realmente libre albedrío?',
    planteamiento: (
      <>
        La aparente tensión entre la omnisciencia divina y el libre albedrío humano representa uno de los desafíos
        filosóficos más profundos de la teología. Sin embargo, existen varios enfoques que sugieren que ambas realidades
        pueden coexistir:
      </>
    ),
    argumentos: [
      {
        titulo: 'Conocimiento no implica causación',
        cuerpo: (
          <>
            El conocimiento previo de Dios no necesariamente causa nuestras decisiones. Saber que algo sucederá no es lo
            mismo que hacer que suceda. Un observador en una colina que ve dos autos dirigiéndose hacia una intersección
            puede saber que chocarán, pero ese conocimiento no causa el accidente.
          </>
        ),
        escritura: {
          texto:
            'Elegid hoy a quién sirváis; si a los dioses a quienes sirvieron vuestros padres... o a los dioses de los amorreos... pero yo y mi casa serviremos a Jehová.',
          cita: 'Josué 24:15',
        },
      },
      {
        titulo: 'La perspectiva eterna de Dios',
        cuerpo: (
          <>
            Dios existe fuera del tiempo y ve toda la historia simultáneamente. Su conocimiento de nuestras decisiones
            futuras es comparable a alguien que ve toda una carretera desde una montaña, mientras el viajero en el
            camino solo ve el tramo inmediato. Esta perspectiva eterna permite que Dios conozca decisiones que para
            nosotros aún son libremente elegidas.
          </>
        ),
      },
      {
        titulo: 'La compatibilidad filosófica',
        cuerpo: (
          <>
            Filósofos como Alvin Plantinga han argumentado que la omnisciencia divina y el libre albedrío son
            lógicamente compatibles. La imposibilidad lógica sería que "Dios sabe que X ocurrirá y X no ocurre", pero no
            que "Dios sabe que X ocurrirá libremente y X ocurre libremente".
          </>
        ),
      },
      {
        titulo: 'Testimonio bíblico',
        cuerpo: (
          <>
            Las Escrituras constantemente presentan a los humanos como seres moralmente responsables de sus decisiones,
            al tiempo que afirman la soberanía y omnisciencia divinas. Esta tensión paradójica sugiere una
            compatibilidad más profunda que nuestras categorías lógicas pueden expresar plenamente.
          </>
        ),
      },
      {
        titulo: 'El misterio divino',
        cuerpo: (
          <>
            Algunas cuestiones trascienden nuestra capacidad de comprensión completa. Como expresó Agustín: "Si lo
            comprendes, no es Dios." La aparente paradoja puede reflejar las limitaciones de nuestro entendimiento más
            que una contradicción real.
          </>
        ),
      },
    ],
    cierre: (
      <>
        Como señaló Plantinga: «No hay razón para suponer que lo que Dios puede conocer está limitado por lo que puedo
        imaginar que él conoce». La fe cristiana mantiene tanto la soberanía y la omnisciencia divinas como la
        responsabilidad moral humana, reconociendo que el misterio de su interacción puede trascender nuestra
        comprensión completa, pero no implica una contradicción lógica.
      </>
    ),
  },
  {
    titulo: '¿Por qué la Biblia contiene pasajes violentos, especialmente en el Antiguo Testamento?',
    planteamiento: (
      <>
        Los pasajes violentos del Antiguo Testamento, particularmente los que describen el herem o "destrucción total"
        en las conquistas israelitas, representan un desafío significativo para muchos lectores. Sin embargo, varias
        consideraciones pueden ayudarnos a entender estos textos en su contexto apropiado:
      </>
    ),
    argumentos: [
      {
        titulo: 'Contextualización histórica',
        cuerpo: (
          <>
            El Antiguo Testamento refleja un período histórico brutal donde la supervivencia nacional frecuentemente
            dependía de la fuerza militar. Los mandatos divinos deben entenderse dentro del contexto de las brutales
            realidades geopolíticas del antiguo Cercano Oriente.
          </>
        ),
        escritura: {
          texto:
            'Porque mis pensamientos no son vuestros pensamientos, ni vuestros caminos mis caminos, dijo Jehová. Como son más altos los cielos que la tierra, así son mis caminos más altos que vuestros caminos, y mis pensamientos más que vuestros pensamientos.',
          cita: 'Isaías 55:8-9',
        },
      },
      {
        titulo: 'Revelación progresiva',
        cuerpo: (
          <>
            La Biblia presenta una revelación progresiva que culmina en Cristo. Jesús mismo reinterpreta aspectos de la
            ley mosaica ("Habéis oído... pero yo os digo") y enfatiza el amor incluso hacia los enemigos, proporcionando
            la lente definitiva para interpretar textos anteriores.
          </>
        ),
      },
      {
        titulo: 'Propósito moral y teológico',
        cuerpo: (
          <>
            Los mandatos de destrucción se dirigen específicamente contra culturas cananeas involucradas en prácticas
            como el sacrificio infantil. Representaban juicios divinos limitados contra una corrupción moral extrema, no
            una licencia general para la violencia.
          </>
        ),
      },
      {
        titulo: 'Lectura literaria apropiada',
        cuerpo: (
          <>
            Los estudiosos señalan que las narrativas de conquista emplean hipérbole literaria común en los relatos de
            guerra antiguos. La evidencia arqueológica y las narrativas posteriores sugieren que la destrucción no fue
            tan completa como sugiere el lenguaje retórico.
          </>
        ),
      },
      {
        titulo: 'La cruz como clave hermenéutica',
        cuerpo: (
          <>
            En la cruz, Dios mismo absorbe la violencia en lugar de infligirla. Cristo revela que el camino divino
            definitivo no es la conquista violenta sino el sacrificio redentor. Como señaló Miroslav Volf: "La cruz es
            el fin de la violencia sagrada."
          </>
        ),
      },
    ],
    cierre: (
      <>
        Como observó el teólogo N. T. Wright: «La Biblia no es un libro de recetas de moralidad atemporal, sino la
        historia de cómo Dios hizo pacto con un pueblo específico con el propósito final de redimir a toda la creación».
        Los pasajes violentos representan etapas específicas en esta narrativa más amplia, que debe leerse a la luz de
        su culminación en Cristo, quien rechazó la violencia incluso ante sus propios enemigos.
      </>
    ),
  },
  {
    titulo: '¿Cómo puede la resurrección de Jesús ser históricamente creíble?',
    planteamiento: (
      <>
        La resurrección de Jesús es la afirmación central del cristianismo. Aunque involucra un evento sobrenatural,
        existe un caso histórico sólido que apoya su credibilidad, basado en varios hechos bien establecidos:
      </>
    ),
    argumentos: [
      {
        titulo: 'La tumba vacía',
        cuerpo: (
          <>
            Incluso los críticos tempranos del cristianismo admitían que la tumba estaba vacía, ofreciendo explicaciones
            alternativas (como el robo del cuerpo) en lugar de negar el hecho básico. Si las autoridades hubieran tenido
            el cuerpo, podrían haber aplastado fácilmente el movimiento cristiano exhibiéndolo.
          </>
        ),
        escritura: {
          texto:
            'Pero el ángel, respondiendo, dijo a las mujeres: No temáis vosotras; porque yo sé que buscáis a Jesús, el que fue crucificado. No está aquí, pues ha resucitado, como dijo. Venid, ved el lugar donde fue puesto el Señor.',
          cita: 'Mateo 28:5-6',
        },
      },
      {
        titulo: 'Las apariciones post-mortem',
        cuerpo: (
          <>
            Múltiples testigos, en diferentes ocasiones y circunstancias, afirmaron haber visto a Jesús resucitado.
            Pablo enumera estos testigos en 1 Corintios 15, incluyendo un grupo de más de 500 personas, muchas de las
            cuales aún vivían cuando escribió. Las alucinaciones colectivas no explican adecuadamente estas diversas
            experiencias.
          </>
        ),
      },
      {
        titulo: 'La transformación de los discípulos',
        cuerpo: (
          <>
            Los seguidores de Jesús pasaron de estar aterrorizados y escondidos tras la crucifixión a proclamar
            audazmente su resurrección, incluso ante amenazas de tortura y muerte. Este cambio radical requiere una
            explicación convincente.
          </>
        ),
      },
      {
        titulo: 'El origen de la iglesia cristiana',
        cuerpo: (
          <>
            El movimiento cristiano emergió en Jerusalén, precisamente donde las afirmaciones sobre la resurrección
            podrían haber sido más fácilmente refutadas si fueran falsas. Sin embargo, miles de judíos se convirtieron
            en el corazón del judaísmo del primer siglo.
          </>
        ),
      },
      {
        titulo: 'La veneración del domingo',
        cuerpo: (
          <>
            Los primeros cristianos, siendo judíos devotos, cambiaron su día de adoración del sábado al domingo (primer
            día de la semana). Un cambio tan significativo en la práctica religiosa judía requiere un evento
            transformador que ocurriera en domingo.
          </>
        ),
      },
    ],
    cierre: (
      <>
        Como concluye N. T. Wright después de un extenso análisis histórico: «La única explicación que hace justicia a
        todos los hechos es que Jesús realmente fue resucitado corporalmente de entre los muertos». Incluso el
        historiador agnóstico Gerd Lüdemann admite: «Puede establecerse como un hecho históricamente cierto que Pedro y
        los discípulos tuvieron experiencias después de la muerte de Jesús, en las que Jesús se les apareció como el
        Cristo resucitado».
      </>
    ),
  },
]
