/*
 * Texto de la página Gnosticismo, tomado de la página original sin añadir contenido.
 * Marcas dentro del texto:
 *   {Jn 1:14}            cita bíblica (se agrupa por libro)
 *   {Jn 3:19-21|3:19-21} cita con otro texto a la vista
 *   [[pleroma]]          término del glosario (la clave va en minúsculas y sin tildes)
 *   [[eones|eón]]        término con otro texto a la vista
 *   _Adversus Haereses_  cursiva
 *   **Basílides**        negrita
 */

export type Bloque =
  | { tipo: 'p'; texto: string }
  | { tipo: 'h3'; texto: string; id?: string }
  | { tipo: 'h4'; texto: string }
  | { tipo: 'lista'; items: string[] }
  | { tipo: 'comparador' }
  | { tipo: 'fases'; fases: Fase[] }
  | { tipo: 'codices'; codices: Codice[] }

export interface Fase {
  periodo: string
  intro: string
  items: string[]
}

export interface Codice {
  id: string
  titulo: string
  parrafos: string[]
}

export interface Seccion {
  id: string
  titulo: string
  corto: string
  bloques: Bloque[]
}

export interface Aspecto {
  id: string
  aspecto: string
  gnostica: string
  ortodoxa: string
}

export interface Termino {
  clave: string
  nombre: string
  definicion: string
}

/** Definiciones sacadas de la propia página. */
export const GLOSARIO: Termino[] = [
  {
    clave: 'gnosis',
    nombre: 'Gnosis',
    definicion:
      'Del griego, «conocimiento» o «conciencia»: un conocimiento místico obtenido por experiencia directa de lo divino.',
  },
  {
    clave: 'demiurgo',
    nombre: 'Demiurgo',
    definicion:
      'Dios creador inferior y maligno (a menudo identificado con el Dios bíblico Yahvé), responsable de la creación del mundo material.',
  },
  { clave: 'pleroma', nombre: 'Pleroma', definicion: 'Plenitud celestial.' },
  {
    clave: 'eones',
    nombre: 'Eones',
    definicion: 'Emanaciones divinas que conforman el pleroma.',
  },
  { clave: 'sophia', nombre: 'Sophía', definicion: 'Sabiduría.' },
  {
    clave: 'docetismo',
    nombre: 'Docetismo',
    definicion: 'Jesús solo pareció humano (doctrina del cuerpo aparente).',
  },
  {
    clave: 'yaldabaoth',
    nombre: 'Yaldabaoth',
    definicion: 'Ser defectuoso nacido del error de Sophía; equivale al demiurgo.',
  },
  {
    clave: 'antinomianismo',
    nombre: 'Antinomianismo',
    definicion: 'Dado que solo importa el espíritu, los actos del cuerpo son moralmente irrelevantes.',
  },
]

export const ASPECTOS: Aspecto[] = [
  {
    id: 'dios',
    aspecto: 'Dios supremo frente al creador',
    gnostica:
      'Distinción radical: Dios supremo oculto frente a [[demiurgo]] creador inferior (a veces identificado con Yahvé). El creador del mundo material es ignorante o maligno.',
    ortodoxa:
      'Un solo Dios verdadero es Creador y Señor de todo lo visible e invisible. El Dios de Israel (Yahvé) es bueno y santo, idéntico al Padre de Jesucristo ({Mc 12:29}; {Jn 1:3}). No hay un «dios» rival que haya hecho un universo defectuoso.',
  },
  {
    id: 'mundo',
    aspecto: 'Mundo material',
    gnostica:
      'Dualismo materia/espíritu: la materia es corrupta, cárcel para el alma; la creación material es un error o acto maligno. El cuerpo es despreciable, sin esperanza de redención.',
    ortodoxa:
      'Bondad de la creación: el mundo material, aunque caído por el pecado, es originalmente bueno ({Gen 1:31}; {Rom 8:20-21}). No se ve la materia como intrínsecamente maligna. El cuerpo participa en la salvación (resurrección de la carne, {Rom 8:11}).',
  },
  {
    id: 'cristo',
    aspecto: 'Cristología (naturaleza de Cristo)',
    gnostica:
      '[[docetismo|Docetismo]] o divisiones: siendo la materia mala, Cristo no pudo asumir un cuerpo real. Para muchos gnósticos, Jesús solo pareció humano (doctrina del cuerpo aparente). Otros sostenían que el Cristo divino descendió sobre el hombre Jesús en el bautismo y lo abandonó antes de la cruz (adopcionismo parcial). En cualquier caso, niegan la unión plena de lo divino y lo humano en Jesús.',
    ortodoxa:
      'Encarnación real: Jesús es verdadero Dios y verdadero hombre; el Hijo de Dios asumió carne humana ({Jn 1:14}). Sufrió y murió realmente en la cruz y resucitó corporalmente ({Lc 24:39-43}). Negar que «Jesucristo ha venido en carne» es, según el Nuevo Testamento, espíritu del anticristo ({1 Jn 4:2-3}), una clara reacción contra el docetismo gnóstico.',
  },
  {
    id: 'salvacion',
    aspecto: 'Soteriología (salvación)',
    gnostica:
      'Salvación por [[gnosis]]: liberación del espíritu a través del conocimiento secreto de la verdad divina. La fe sencilla y la gracia no salvan; solo la iluminación interior despierta la chispa divina y permite al alma retornar al [[pleroma]] celestial. La muerte de Cristo se interpreta no como sacrificio redentor, sino como símbolo o como mera apariencia sin valor salvífico literal.',
    ortodoxa:
      'Salvación por gracia mediante la fe en Cristo: la redención se logra por la muerte y resurrección de Jesucristo por nuestros pecados ({1 Cor 15:3-4}; {Rom 5:8-10}). Es accesible a todos los que creen ({Rom 1:16}). No se requiere un conocimiento esotérico especial, sino confianza en Cristo y arrepentimiento. La gnosis para la Iglesia ortodoxa es más bien conocimiento de Dios que sigue a la fe, no un misterio oculto reservado a iniciados ({Ef 1:17-18}).',
  },
  {
    id: 'etica',
    aspecto: 'Ética y prácticas',
    gnostica:
      'Posturas extremas divergentes: algunos grupos eran rigurosamente ascéticos (mortificación del cuerpo, celibato estricto) para «castigar» la materia y liberar el alma. Otros, en cambio, abrazaban el [[antinomianismo]] total: dado que solo importa el espíritu, los actos del cuerpo son moralmente irrelevantes, permitiendo toda clase de licenciosidad. Algunos incluso rechazaban el matrimonio y la procreación por propagar la materia.',
    ortodoxa:
      'Ética cristiana moderada: ni ascetismo extremo obligatorio ni libertinaje. La ortodoxia valora la creación (incluido el matrimonio) pero llama a la santidad del cuerpo y el alma ({1 Cor 6:19-20}). Se enfatiza una moral basada en el amor, evitando excesos por defectos opuestos ({Col 2:20-23} condena el ascetismo legalista; {Jud 1:4} condena usar la gracia como libertinaje). La conducta sí importa, pero unida a la fe y la gracia.',
  },
  {
    id: 'interpretacion',
    aspecto: 'Interpretación bíblica',
    gnostica:
      'Esotérica y alegórica radical: los gnósticos reinterpretan las Escrituras alegóricamente para extraer significados ocultos acordes a su filosofía. Por ejemplo, el relato del Génesis es releído denunciando al Creador como opresor y elevando a la sabiduría ([[sophia|Sophía]]) caída o incluso a la serpiente del Edén como portadora de iluminación. Muchos personajes «villanos» bíblicos son vistos como héroes poseedores de gnosis oculta (p. ej., Caín, Edom o Judas, en algunos grupos).',
    ortodoxa:
      'Literal y tipológica (con límites): la Iglesia primitiva leía la Biblia reconociendo géneros literarios y usando alegoría moderada, sin subvertir el sentido básico. Afirmaba la bondad de Dios en la creación y la veracidad histórica fundamental de los Evangelios. Los padres apostólicos y apologistas combaten las lecturas gnósticas que invertían el significado moral de la Biblia. Por ejemplo, Ireneo defendía la interpretación clara de Génesis contra las especulaciones gnósticas que difamaban al Creador.',
  },
]

export const SECCIONES: Seccion[] = [
  {
    id: 'introduccion',
    titulo: 'Introducción',
    corto: 'Introducción',
    bloques: [
      {
        tipo: 'p',
        texto:
          'El gnosticismo se refiere a un conjunto heterogéneo de corrientes religiosas de los siglos I al IV d. C., caracterizadas por enfatizar la [[gnosis]] (conocimiento esotérico) como vía de salvación. El término _gnosis_ proviene del griego y significa «conocimiento» o «conciencia», específicamente un conocimiento místico obtenido por experiencia directa de lo divino.',
      },
      {
        tipo: 'p',
        texto:
          'Estas corrientes gnósticas surgieron en el entorno del cristianismo primitivo y del judaísmo helenístico, mimetizándose en parte con la fe cristiana pero introduciendo doctrinas heterodoxas que contrastaban fuertemente con la ortodoxia bíblica emergente.',
      },
      {
        tipo: 'p',
        texto:
          'A continuación se analizan en detalle cuatro enfoques clave sobre el gnosticismo en relación con la Biblia:',
      },
      {
        tipo: 'lista',
        items: [
          'El enfoque teológico (sus ideas y su contraste con la teología cristiana primitiva «ortodoxa»)',
          'El enfoque histórico (orígenes y contexto en los siglos I–II, incluyendo influencias del judaísmo helenístico)',
          'El enfoque literario (presencia de elementos gnósticos en libros bíblicos del Nuevo Testamento, como Juan o las epístolas paulinas)',
          'Los textos gnósticos extracanónicos (por ejemplo, los descubiertos en Nag Hammadi en 1945) y su diálogo o contraste con los escritos canónicos del cristianismo',
        ],
      },
    ],
  },
  {
    id: 'teologico',
    titulo: 'Enfoque teológico: doctrinas gnósticas frente a la ortodoxia cristiana primitiva',
    corto: 'Enfoque teológico',
    bloques: [
      {
        tipo: 'p',
        texto:
          'En términos teológicos, el gnosticismo cristiano presenta una cosmovisión y doctrina de la salvación muy diferente a la de la fe cristiana ortodoxa tal como se consolidó posteriormente. Los cristianos gnósticos concedían autoridad suprema al conocimiento espiritual secreto (gnosis) por encima de las enseñanzas públicas y la tradición de la Iglesia naciente.',
      },
      {
        tipo: 'p',
        texto:
          'En general, la cosmogonía gnóstica es dualista: distingue entre un Dios supremo, trascendente y oculto, y un dios creador inferior y maligno (a menudo identificado con el Dios bíblico Yahvé). Este [[demiurgo]] defectuoso sería el responsable de la creación del mundo material. En consecuencia, los gnósticos veían el mundo material como algo intrínsecamente defectuoso o incluso malvado, una prisión para la chispa divina del ser humano.',
      },
      {
        tipo: 'p',
        texto:
          'La salvación, por tanto, no dependía del perdón de los pecados mediante la fe en Cristo, sino de despertar esa chispa divina mediante la gnosis del Dios verdadero oculto. Según esta doctrina, el ser humano es autónomo para salvarse a sí mismo a través de la revelación interna, y ni la sola fe ni la muerte redentora de Cristo bastan para salvar. La gnosis mística es la clave: un «conocer» interior de la propia esencia espiritual y su origen divino, mediante intuiciones o revelaciones esotéricas. Muchos textos gnósticos, de hecho, hablan más en términos de ilusión frente a iluminación (ignorancia frente a conocimiento), en lugar de pecado frente a arrepentimiento, al describir la condición humana y la salvación.',
      },
      {
        tipo: 'p',
        texto:
          'En contraste, la teología cristiana ortodoxa (la de los apóstoles y de la «Gran Iglesia» que se fue definiendo) afirmaba el monoteísmo ético: un único Dios bueno creó intencionalmente el universo material y lo declaró «bueno» ({Gen 1:31}). El problema del mal se atribuía a la caída y al pecado, no a la materia en sí. Asimismo, en la ortodoxia la salvación proviene de la fe en Jesucristo (en su encarnación real, muerte expiatoria y resurrección corporal), ofrecida como gracia a todos los creyentes, no mediante revelaciones secretas reservadas a una élite (cf. {Ef 2:8-9}, {Jn 3:16}).',
      },
      { tipo: 'h3', texto: 'Tabla comparativa: teología gnóstica frente a cristiana ortodoxa', id: 'tabla' },
      { tipo: 'comparador' },
      {
        tipo: 'p',
        texto:
          'Como se aprecia, las ideas gnósticas chocaban con los pilares de la fe cristiana apostólica. No obstante, ambas compartían en su discurso cierta terminología bíblica, aunque con significados distintos, lo que al comienzo hacía difícil distinguir a un maestro gnóstico de uno ortodoxo a simple vista.',
      },
      {
        tipo: 'p',
        texto:
          'Por ejemplo, términos como Logos, luz, espíritu, vida, verdad, plenitud ([[pleroma]]), etc., aparecen en labios de ambos, pero integrados en marcos conceptuales opuestos. Esta cercanía superficial de vocabulario contribuyó a que en el siglo I coexistieran diversas interpretaciones de la «verdad cristiana» antes de definirse la ortodoxia.',
      },
      {
        tipo: 'p',
        texto:
          'Los líderes de la Iglesia primitiva finalmente identificaron al gnosticismo como herejía. Padres y teólogos como Ireneo de Lyon (ca. 180 d. C.) o Hipólito de Roma escribieron largas refutaciones de las doctrinas gnósticas, clasificándolas como desviaciones peligrosas de la fe. Ireneo, en _Adversus Haereses_, denunció especialmente las enseñanzas de Valentín, Basílides y otros gnósticos, defendiendo la unidad de Dios, la realidad de la encarnación de Cristo y la sucesión apostólica de la Iglesia. De hecho, Tertuliano apodó burlonamente a un prominente gnóstico, Marción, «el ratón que roía las Escrituras» por su tendencia a mutilar la Biblia según su doctrina.',
      },
      {
        tipo: 'p',
        texto:
          'Para finales del siglo II, la Iglesia proto-ortodoxa (es decir, la gran corriente mayoritaria que daría lugar al catolicismo y la ortodoxia) reaccionó con firmeza estableciendo «salvaguardas» doctrinales y estructurales frente al gnosticismo: el desarrollo del Credo apostólico (regla de fe), el cierre progresivo del canon del Nuevo Testamento y la consolidación del episcopado monárquico fueron, según el historiador Gilles Quispel, respuestas directas para mantener la unidad en la verdad frente a la diversidad gnóstica. Es decir, la amenaza gnóstica forzó a la Iglesia a articular con mayor claridad qué creía y a reforzar su autoridad institucional.',
      },
      {
        tipo: 'p',
        texto:
          'Desde una perspectiva académica moderna, se reconoce que el cristianismo de los siglos I y II era extraordinariamente diverso, y lo que luego se llamó «herejía» pudo haber sido en algunas regiones una forma temprana del cristianismo. Walter Bauer ya sugirió en 1934 que muchas de las llamadas herejías (gnosticismo incluido) podrían haber sido expresiones iniciales legítimas de la fe en distintos lugares, antes de ser marginadas por la rama ganadora de la Iglesia. Elaine Pagels coincide en que la formación de la «Gran Iglesia» ortodoxa se dio en diálogo y disputa con comunidades gnósticas; dichas controversias ayudaron a definir la teología ortodoxa por oposición.',
      },
      {
        tipo: 'p',
        texto:
          'En resumen, teológicamente el gnosticismo representó una visión alternativa de la fe cristiana (enfática en el conocimiento esotérico y la denigración de la materia) que la Iglesia mayoritaria rechazó por inconciliable con el testimonio apostólico. Esa confrontación fue decisiva para la maduración doctrinal del cristianismo primitivo.',
      },
    ],
  },
  {
    id: 'declive',
    titulo: 'Finales del siglo II-siglo IV: reacción ortodoxa y declive',
    corto: 'Reacción y declive',
    bloques: [
      {
        tipo: 'p',
        texto:
          'A medida que la Iglesia establecida consolidó su teología y autoridad, el gnosticismo fue siendo marginado y finalmente suprimido. Ireneo, Tertuliano, Orígenes y otros polemistas cristianos refutaron sistemáticamente las ideas gnósticas entre 180 y 250 d. C., definiendo la fe «correcta» frente a esas «herejías».',
      },
      {
        tipo: 'p',
        texto:
          'Para inicios del siglo IV, con el apoyo del Imperio romano tras Constantino, el cristianismo ortodoxo pudo imponerse totalmente: los textos gnósticos que no se habían perdido cayeron bajo proscripción. Hubo esfuerzos deliberados por destruir la literatura gnóstica (como la quema de libros) que lograron que muy pocas obras gnósticas sobrevivieran después en circulación abierta.',
      },
      {
        tipo: 'p',
        texto:
          'Solo pequeños grupos disidentes continuaron en la clandestinidad o en la periferia (por ejemplo, los mandeos en Mesopotamia, una secta gnóstica bautista que curiosamente perdura hasta hoy en Irak e Irán).',
      },
      { tipo: 'h3', texto: 'La influencia del maniqueísmo' },
      {
        tipo: 'p',
        texto:
          'En paralelo, en Persia el movimiento maniqueo (siglo III, fundado por Mani) retomó muchas ideas gnósticas cristianas mezclándolas con zoroastrismo y budismo, difundiendo una religión dualista que se propagó hasta la China. Pero en el Mediterráneo cristiano, tras el siglo IV el gnosticismo fue prácticamente erradicado o asimilado en formas sincréticas neopaganas. Solo resurgiría indirectamente muchos siglos después con interés académico y espiritual (lo que se llama a veces neognosticismo).',
      },
      { tipo: 'h3', texto: 'Gnosticismo y judaísmo' },
      {
        tipo: 'p',
        texto:
          'Un aspecto histórico relevante es la tensa relación con el judaísmo que muestra el gnosticismo. Dado que muchos sistemas gnósticos denigraban al Dios creador del Antiguo Testamento identificándolo con el Demiurgo maligno, sus textos expresan a menudo un rechazo frontal de la teología judía.',
      },
      {
        tipo: 'p',
        texto:
          'Varios escritos de Nag Hammadi contienen duras críticas o «inversiones» de las historias bíblicas hebreas. El estudioso Gershom Scholem llegó a calificar al gnosticismo como «el caso más grande de antisemitismo metafísico», pues invierte radicalmente los valores: lo que para el judaísmo es divino y bueno (Yahvé, la Ley, la creación) para el gnóstico es ignorancia u opresión a superar.',
      },
      {
        tipo: 'p',
        texto:
          'Sin embargo, es irónico que el gnosticismo probablemente naciera en parte dentro de comunidades judías sincretizadas con la filosofía griega. La figura de [[sophia|Sophía]] (Sabiduría), eje en muchos mitos gnósticos como el eón caído que origina al demiurgo, proviene del judaísmo sapiencial (p. ej., {Proverbios 8}, Sabiduría de Sirácides), pero se reinterpreta de manera radical.',
      },
      {
        tipo: 'p',
        texto:
          'También muchos términos y personajes gnósticos (Adán, Eva, el Edén, los arcontes, etc.) se toman de la tradición judía. Esto muestra que el gnosticismo estaba en constante diálogo conflictivo con el judaísmo: lo necesitaba como referencia para resignificarlo, pero a la vez lo repudiaba en su intento por construir un relato «superior».',
      },
      { tipo: 'h3', texto: 'Figura de Simón el Mago' },
      {
        tipo: 'p',
        texto:
          'En el imaginario cristiano, _a posteriori_, se llegó a considerar al primer gnóstico como Simón el Mago, un samaritano del siglo I mencionado en Hechos de los Apóstoles ({Hch 8:9-24}) que pretendía comprar el poder del Espíritu Santo. Padres de la Iglesia como Ireneo e Hipólito identificaron a Simón como una raíz de herejías gnósticas posteriores, y sus seguidores (simonianos) desarrollaron mitos similares a los gnósticos (Simón y Helena como manifestaciones de Dios y su pensamiento caído). Algunos cristianos de la antigüedad lo etiquetaron directamente de «gnóstico».',
      },
      {
        tipo: 'p',
        texto:
          'Si bien es difícil probar una línea directa desde Simón hasta movimientos gnósticos posteriores, esta conexión legendaria indica cómo los antiguos veían la continuidad de las desviaciones: Simón el Mago → Menandro (discípulo de Simón) → sectas gnósticas sirias, etc.',
      },
      {
        tipo: 'p',
        texto:
          'En cualquier caso, la personalidad más relevante del gnosticismo histórico fue Valentín en el siglo II, cuya escuela produjo abundante literatura y posiblemente evangelizó a muchos, lo que provocó seria competencia para la Iglesia católica en lugares como Egipto, Siria e incluso Roma.',
      },
    ],
  },
  {
    id: 'historico',
    titulo: 'Enfoque histórico: orígenes del gnosticismo e influencia en los siglos I-II',
    corto: 'Enfoque histórico',
    bloques: [
      {
        tipo: 'p',
        texto:
          'Históricamente, el fenómeno gnóstico surge en el cruce de caminos del judaísmo tardío, el helenismo grecorromano y el naciente cristianismo. Sus orígenes exactos son complejos y han sido objeto de debate académico. No se trató de una «invasión» externa al cristianismo, sino de un desarrollo sincrético dentro del mismo caldo cultural del Mediterráneo oriental en la era apostólica.',
      },
      { tipo: 'h3', texto: 'Influencias culturales y filosóficas' },
      {
        tipo: 'p',
        texto:
          'Estudios modernos señalan que el gnosticismo bebió de múltiples fuentes religiosas y filosóficas. La erudita Elaine Pagels, entre otros, ha reconocido la influencia de elementos del judaísmo helenístico, del zoroastrismo persa (con su marcado dualismo entre fuerzas del bien y del mal) y del platonismo medio grecorromano en varios textos gnósticos de Nag Hammadi.',
      },
      {
        tipo: 'lista',
        items: [
          'Del judaísmo provienen conceptos como la Sabiduría divina (Sophía) personificada y ciertos mitos de ángeles caídos',
          'Del platonismo, la fuerte dicotomía entre el mundo de las ideas perfectas y el mundo material (reflejada en la noción gnóstica de pleroma celestial frente al cosmos físico)',
          'Del zoroastrismo, la oposición radical de dos principios (luz contra oscuridad)',
        ],
      },
      {
        tipo: 'p',
        texto:
          'Incluso se han propuesto paralelos con religiones orientales: algunos investigadores han buscado vínculos con el pensamiento budista e hinduista, por ejemplo en la idea de la liberación del ciclo material (samsara/reencarnación) mediante la iluminación. No obstante, la evidencia de una influencia directa de Oriente lejano no es concluyente.',
      },
      {
        tipo: 'p',
        texto:
          'En cualquier caso, el gnosticismo resultó ser altamente sincrético: tomó elementos de diversas tradiciones para forjar un mensaje religioso nuevo que pretendía revelar los «misterios ocultos» tras las religiones convencionales.',
      },
      { tipo: 'h3', texto: 'Contexto judeocristiano y helenístico' },
      {
        tipo: 'p',
        texto:
          'Es importante situar el surgimiento del gnosticismo en la atmósfera del judaísmo helenístico de los siglos I a. C. y I d. C. La diáspora judía, especialmente en lugares como Alejandría, había dado lugar a interpretaciones alegóricas de la Biblia (como las de Filón de Alejandría) y a especulaciones sobre seres intermedios (Logos, Sabiduría, ángeles) que influyeron en el pensamiento cristiano primitivo.',
      },
      {
        tipo: 'p',
        texto:
          'Algunos historiadores de la religión opinan que ciertas sectas judías sincréticas podrían ser protognósticas. Por ejemplo, fragmentos de textos de Qumrán y apócrifos judíos muestran mitos de ángeles rebeldes y revelaciones secretas que resuenan con temas gnósticos, aunque no llegan a la dicotomía absoluta gnosticista.',
      },
      {
        tipo: 'p',
        texto:
          'Además, las primeras herejías cristianas de las que hablan los apóstoles podrían relacionarse con ideas gnósticas incipientes. El Nuevo Testamento mismo atestigua conflictos doctrinales en comunidades del siglo I que recuerdan aspectos gnósticos:',
      },
      {
        tipo: 'lista',
        items: [
          'En Colosenses, Pablo advierte contra filosofías «huecas» y prácticas ascéticas, adoración de ángeles y pretensiones de visiones especiales ({Col 2:18-23}), elementos que parecen anticipar la mezcla de ascetismo, culto angélico y revelación secreta propia de ciertas corrientes gnósticas.',
          'Las epístolas pastorales (1-2 Timoteo, Tito), de fines del siglo I, denuncian «mitos y genealogías interminables» ({1 Tim 1:4}, {Tit 3:9}) y una «falsamente llamada gnosis» ({1 Tim 6:20}) que se oponía a la sana doctrina, probablemente refiriéndose a doctrinas esotéricas incipientes en la comunidad cristiana.',
          'El apóstol Juan, en sus cartas, combate a quienes negaban que Jesús hubiera venido realmente en carne ({1 Jn 4:2-3}, {2 Jn 1:7}), lo cual apunta directamente al [[docetismo]] gnóstico ya en el siglo I.',
        ],
      },
      {
        tipo: 'p',
        texto:
          'Estos ejemplos sugieren que ya durante la composición del Nuevo Testamento había corrientes dentro o alrededor de la Iglesia que propugnaban «otro evangelio» con tintes de gnosis secreta, lo que obligó a los apóstoles a corregir y advertir a los fieles.',
      },
      { tipo: 'h3', texto: 'Desarrollo y auge (siglo I–II)' },
      {
        tipo: 'p',
        texto:
          'Aproximadamente entre los años 50 y 150 d. C., las ideas gnósticas fueron cristalizando en grupos más definidos. Se suelen distinguir tres fases en la evolución del gnosticismo clásico:',
      },
      {
        tipo: 'fases',
        fases: [
          {
            periodo: 'Finales del siglo I a inicios del II: gestación de ideas gnósticas',
            intro:
              'Contemporánea a la redacción del Nuevo Testamento. En este período temprano, distintos intentos de reinterpretar la fe tuvieron lugar:',
            items: [
              '**Relectura de la tradición judía:** algunos círculos releían el Génesis presentando a Yahvé no como el Dios supremo, sino como un dios menor, celoso y opresor del que era preciso liberarse. Este germen se ve después en sistemas gnósticos donde el Dios del Éxodo es degradado a demiurgo maligno y la serpiente del Edén es reivindicada por dar conocimiento.',
              '**Tradición sapiencial de Jesús:** se empezó a transmitir una colección de dichos de Jesús interpretados de forma esotérica, como portadores de una sabiduría secreta que diviniza el alma. Algunos académicos sugieren que el Evangelio de Tomás (una colección de dichos atribuidos a Jesús) podría remontarse en parte a este contexto, preservando enseñanzas sin el enfoque apocalíptico de los evangelios canónicos. De hecho, Helmut Koester ha propuesto que los dichos de Tomás representan una corriente temprana donde Jesús era visto principalmente como maestro de sabiduría más que como mesías escatológico. Otros investigadores, sin embargo, datan a Tomás en el siglo II como una compilación gnóstica posterior que eliminó deliberadamente la expectativa del fin del mundo cuando esta no se cumplió, reinterpretando a Jesús en clave mística.',
              '**Mito del redentor celeste:** paralelamente, se fue formando un mito cosmogónico acerca de un ser divino que desciende desde el cielo para revelar a las almas su verdadero origen celestial y liberarlas. Este esquema (un redentor proveniente del pleroma) se integra más claramente en los sistemas gnósticos posteriores, identificando a ese redentor con Cristo (pero entendido de manera distinta al Cristo de la predicación apostólica).',
            ],
          },
          {
            periodo: 'Mediados del siglo II a comienzos del III: auge de los maestros gnósticos clásicos',
            intro: 'Es el período de las grandes escuelas gnósticas y sus líderes carismáticos:',
            items: [
              '**Valentín (Valentinus)** en Roma y Alejandría (florece ca. 140-160 d. C.) desarrolló un elaborado sistema gnóstico cristiano con mitos de emanaciones divinas ([[eones]]), caída de la Sophía y redención a través de Cristo como eón venido a corregir el caos. Sus seguidores (valentinianos) producían evangelios y comentarios gnósticos y afirmaban poseer la «verdad interior» que Jesús habría revelado privadamente. Curiosamente, Valentín consideraba su enseñanza como perfectamente cristiana; se dice que aspiró a ser obispo en Roma, lo que muestra cuán difusas estaban las fronteras doctrinales antes de su condena.',
              '**Basílides** en Alejandría (ca. 120-140 d. C.) enseñó sobre 365 cielos y un Dios incognoscible e interpretó la crucifixión de manera docética (Cristo habría cambiado de lugar con Simón de Cirene, según fuentes patrísticas).',
              '**Marción de Sinope** (m. ca. 160), aunque a veces no se lo clasifica estrictamente como gnóstico, compartía aspectos gnósticos: predicó que el Dios de amor revelado por Jesús era distinto y superior al Dios legalista del AT. Rechazó el AT por completo y creó el primer «canon» limitado (Evangelio de Lucas modificado y diez cartas paulinas). Su fuerte dualismo entre el Dios bueno y el Dios justo influyó en corrientes gnósticas y forzó a la Iglesia a definir el propio canon bíblico.',
              '**Otros grupos:** ofitas o naasenos (adoradores simbólicos de la serpiente, símbolo del conocimiento), cainitas (que reivindicaban a figuras bíblicas «rebeldes» como Caín, Esaú y Judas) y sectas samaritanas de Simón el Mago proliferaron en este período, compartiendo la idea de que poseían una verdad oculta para entendidos. Muchos de estos grupos interpretaban a Cristo de maneras divergentes, pero coincidían en despreciar la fe simple de la gran Iglesia.',
            ],
          },
        ],
      },
      {
        tipo: 'p',
        texto:
          'Durante este apogeo, algunas formas de gnosticismo incluso gozaron de cierto prestigio intelectual dentro del cristianismo. Hubo pensadores cristianos cultos que se sintieron atraídos por la síntesis filosófica gnóstica. Por ejemplo, se dice que Valentín tenía seguidores en círculos cercanos a la iglesia romana antes de ser rechazado. Este escenario plural terminó cambiando hacia finales del siglo II cuando los obispos «proto-católicos» comenzaron a declarar abiertamente heréticas estas doctrinas.',
      },
    ],
  },
  {
    id: 'literatura',
    titulo: 'Enfoque literario: elementos gnósticos en el Nuevo Testamento',
    corto: 'Enfoque literario',
    bloques: [
      {
        tipo: 'p',
        texto:
          'Dado que el gnosticismo se desarrolló simultáneamente con la composición y difusión de los escritos del Nuevo Testamento, es natural encontrar ecos, paralelos o polémicas vinculadas a ideas gnósticas dentro de la misma Biblia. Varios libros del NT abordan, ya sea implícita o explícitamente, conceptos que los gnósticos enfatizaban, bien sea para refutarlos o porque comparten un trasfondo cultural común.',
      },
      { tipo: 'h3', texto: 'El Evangelio de Juan y la literatura joánica' },
      {
        tipo: 'p',
        texto:
          'El Evangelio según san Juan (compuesto a fines del siglo I) presenta un perfil teológico singular dentro del canon, con un elevado énfasis en la divinidad de Cristo, la luz, la vida espiritual y el conocimiento de Dios. Esto ha llevado a muchos estudiosos a explorar su relación con el pensamiento gnóstico, dado que los gnósticos más tarde apreciaron y usaron este evangelio.',
      },
      {
        tipo: 'p',
        texto:
          'El prólogo de Juan ({Jn 1:1-18}) introduce al Logos preexistente que «era Dios» y que «se hizo carne». Los gnósticos también hablaban de un Logos o Mente divina, pero en el Evangelio de Juan este Logos es identificado sin ambigüedad con Jesús encarnado como la luz verdadera que vino al mundo. Esta afirmación de la encarnación («el Logos se hizo carne y habitó entre nosotros», {Jn 1:14}) contrasta con la postura gnóstica doceta que negaba que lo divino pudiera asumir materia.',
      },
      {
        tipo: 'p',
        texto:
          'Es posible que el énfasis de Juan en «vino en carne» estuviera dirigido contra tendencias docetas incipientes. Ahora bien, el lenguaje y simbología joánicos exhiben paralelos con ideas gnósticas:',
      },
      {
        tipo: 'lista',
        items: [
          'La oposición entre _luz y tinieblas_ es central en Juan (p. ej., {Jn 1:5}, {Jn 3:19-21|3:19-21}) y también en el dualismo gnóstico.',
          'La idea de _Jesús como revelador venido de lo alto_ se subraya en Juan: «nadie subió al cielo sino el que descendió del cielo, el Hijo del Hombre» ({Jn 3:13}).',
          'Pasajes de tono aparentemente «antijudío» (p. ej., Jesús discutiendo con «los judíos» y diciéndoles «vosotros sois de vuestro padre el diablo», {Jn 8:44}).',
        ],
      },
      {
        tipo: 'p',
        texto:
          'Las cartas de Juan (especialmente 1 Juan) evidencian conflictos interpretativos dentro de la comunidad joánica. {1 Juan 2:18-27} habla de «antimesías» (anticristos) que habían salido de la comunidad y negaban al Hijo; {1 Juan 4:1-3} insiste en probar a los espíritus y afirma que «todo espíritu que no confiesa que Jesucristo ha venido en carne, no es de Dios». Esto combate claramente las doctrinas de corte doceta o gnóstico que circulaban entonces.',
      },
      { tipo: 'h3', texto: 'Las epístolas paulinas y la gnosis' },
      {
        tipo: 'p',
        texto:
          'Las cartas de Pablo también jugaron un papel significativo en relación con el gnosticismo. Pablo de Tarso (cuyas epístolas datan de los años 50-65 d. C.) obviamente no era gnóstico en el sentido pleno, pero su manera de exponer el evangelio (profunda, a veces mística y con énfasis en las revelaciones de Dios y la sabiduría oculta que Dios preparó para los creyentes, cf. {1 Cor 2:6-10}) resultó muy atractiva para los pensadores gnósticos posteriores.',
      },
      {
        tipo: 'p',
        texto:
          'De hecho, en el siglo II Pablo fue reivindicado por los gnósticos como uno de sus inspiradores, al punto que el padre de la Iglesia Tertuliano lo llamó «el apóstol de los herejes». Varios factores contribuyeron:',
      },
      {
        tipo: 'lista',
        items: [
          'Pablo insistía en haber recibido su evangelio «no de hombres, ni por medio de hombre, sino por revelación de Jesucristo» ({Gál 1:11-12}). Esta apelación a una revelación directa y personal sintonizaba con la pretensión gnóstica de acceso individual a la verdad divina.',
          'En 1 Corintios, Pablo reprende a un grupo que se creía poseedor de conocimiento especial (gnosis): «el conocimiento [gnosis] envanece, pero el amor edifica» ({1 Cor 8:1}) y habla irónicamente de aquellos que tienen «conocimiento» pero ofenden a sus hermanos más débiles con su libertad.',
          'En {1 Corintios 2:6-8}, Pablo habla de una «sabiduría entre los que han alcanzado madurez... la sabiduría oculta que Dios predestinó para nuestra gloria antes de los siglos». Aunque Pablo identifica inmediatamente esa sabiduría con el plan de Dios cumplido en Cristo crucificado, maestros gnósticos posteriores tomaron frases como «sabiduría oculta» para afirmar que Pablo enseñaba misterios profundos solo a unos pocos perfectos.',
          'Pablo devaluó ciertos aspectos de la Ley mosaica y la tradición judía (por ejemplo, llamó a la Ley «pedagogo» temporal, {Gál 3:24-25}). Los gnósticos, que generalmente despreciaban al Dios del AT y sus leyes, se sintieron cercanos a Pablo en esa ruptura con el judaísmo.',
        ],
      },
      {
        tipo: 'p',
        texto:
          'A pesar de estas resonancias, es crucial notar que Pablo también combate lo que podríamos llamar protognosticismo: además de los casos ya mencionados, en {1 Timoteo 6:20} (texto probablemente de escuela paulina) se rechazan las «contradicciones de la falsamente llamada gnosis». En Colosenses y Efesios se enfatiza que en Cristo habita «corporalmente» toda la plenitud de la divinidad ({Col 2:9}) y que hemos sido llenos en Él, contrarrestando la idea gnóstica de buscar plenitud en otra fuente.',
      },
      { tipo: 'h3', texto: 'Otros textos del Nuevo Testamento relevantes' },
      { tipo: 'p', texto: 'Además de Juan y Pablo, otros escritos del NT muestran conexiones con temas gnósticos:' },
      {
        tipo: 'lista',
        items: [
          'La Epístola a los Hebreos (finales del siglo I) habla del contraste entre el santuario celestial y el terrenal, el mundo visible e invisible, etc., en términos que los gnósticos también apreciaban.',
          'El libro de Apocalipsis (Revelación) de Juan (ca. 95 d. C.) combate ciertas herejías en las iglesias de Asia: menciona a los nicolaítas ({Ap 2:6, 15}) y a la falsa profetisa «Jezabel» en Tiatira, que inducía a la idolatría y la fornicación ({Ap 2:20}). Algunos padres identificaron a los nicolaítas como una secta de tipo gnóstico.',
          'Judas y 2 Pedro denuncian herejes que «siguen el camino de Caín» o «Balaam» ({Jud 1:11}; {2 Pe 2:15-19}) y que se jactan de libertinaje. Los caínitas gnósticos precisamente honraban a Caín y otros «malos» bíblicos como poseedores de la gnosis contra el demiurgo.',
          'El prólogo del Evangelio de Lucas ({Lc 1:1-4}) resalta que «muchos han intentado narrar los hechos» sobre Jesús y que Lucas escribe para que conozcamos la «certeza» de las enseñanzas recibidas. Esto implica la existencia de tradiciones alternativas de Jesús que circulaban cuando Lucas escribió, hacia el año 80 d. C.',
        ],
      },
      {
        tipo: 'p',
        texto:
          'En conclusión del enfoque literario, el Nuevo Testamento refleja tanto la influencia como la refutación de ideas gnósticas tempranas. Por un lado, utiliza imaginería y lenguaje que los gnósticos harían suyos (luz y tinieblas, hombre nuevo interior frente al viejo, conocimiento de Dios, etc.), porque esa imaginería formaba parte de la cultura religiosa del tiempo. Por otro lado, los autores inspirados se esfuerzan en afirmar puntos que frenan la posible deriva gnóstica: la bondad de la encarnación, la realidad histórica de la cruz, la universalidad del evangelio, la importancia del amor y la moral, etc.',
      },
    ],
  },
  {
    id: 'nag-hammadi',
    titulo: 'Textos gnósticos extracanónicos: Nag Hammadi y su relación con los textos canónicos',
    corto: 'Nag Hammadi',
    bloques: [
      {
        tipo: 'p',
        texto:
          'Nuestro entendimiento actual del gnosticismo primitivo se ha transformado radicalmente gracias al descubrimiento de textos gnósticos extracanónicos, es decir, escritos antiguos que no forman parte del canon bíblico pero que proceden de círculos gnósticos cristianos tempranos.',
      },
      {
        tipo: 'p',
        texto:
          'En 1945, unos campesinos egipcios hallaron en Nag Hammadi (Alto Egipto) una colección de códices de papiro enterrados en vasijas de barro. Este tesoro, hoy conocido como la Biblioteca de Nag Hammadi, contenía 52 textos en idioma copto, en su mayoría de carácter gnóstico o hermético, copiados hacia el siglo IV d. C., pero que reflejan obras compuestas originalmente en los siglos II y III.',
      },
      {
        tipo: 'p',
        texto:
          'Entre ellos se hallaban escritos de los que solo se tenía noticia por las polémicas de los padres de la Iglesia, e incluso algunos completamente desconocidos. La biblioteca incluye, por ejemplo, el Evangelio apócrifo de Tomás, el Apócrifo (Secreto) de Juan, el Evangelio de Felipe, el Evangelio de la Verdad, el Apocalipsis de Adán, entre muchos otros.',
      },
      {
        tipo: 'p',
        texto:
          'El hallazgo fue revolucionario porque, durante siglos, el conocimiento académico del gnosticismo había dependido casi exclusivamente de las citas fragmentarias y resúmenes tendenciosos de los escritores ortodoxos (Ireneo, Tertuliano, etc.). Ahora, por primera vez, se podía leer la literatura gnóstica de primera mano (sus himnos, mitos y enseñanzas), lo que permitió comprender mejor su pensamiento y sus matices.',
      },
      { tipo: 'h3', texto: 'Textos destacados de Nag Hammadi' },
      {
        tipo: 'codices',
        codices: [
          {
            id: 'tomas',
            titulo: 'Evangelio de Tomás',
            parrafos: [
              'Es una colección de 114 dichos atribuidos a Jesús, sin narrativa ni contexto, presentados como palabras secretas reveladas a sus discípulos (especialmente a Tomás Dídimo). Este evangelio no relata la pasión, muerte ni resurrección de Cristo; más bien, se enfoca en enseñanzas sobre el reino.',
              'Muchas frases de Tomás tienen paralelos casi textuales en los evangelios sinópticos (Mateo, Marcos, Lucas), lo que indica una fuente de tradición común. Sin embargo, la teología subyacente es distinta: en Tomás, Jesús enseña que el reino de Dios está dentro de uno mismo y ya presente, accesible al reconocer la luz interior, mientras que los evangelios canónicos enfatizan a la vez la dimensión futura y escatológica del reino (y la necesidad de conversión para entrar en él).',
              'Por ejemplo, un dicho de Tomás dice: «El reino está dentro de vosotros y alrededor de vosotros», acorde con una espiritualización gnóstica, en contraste con las parábolas sinópticas del reino que hablan de un rey que vendrá a juzgar.',
            ],
          },
          {
            id: 'apocrifo-juan',
            titulo: 'Apócrifo de Juan',
            parrafos: [
              'También llamado Evangelio Secreto de Juan, es un texto revelatorio en el que el apóstol Juan supuestamente recibe de Jesús (tras la resurrección) la explicación mística de cómo comenzó el universo. Es uno de los escritos gnósticos setianos más importantes.',
              'En él se describe una compleja mitología cosmogónica: existe el Dios supremo, incognoscible, y una serie de emanaciones divinas (llamadas [[eones]]) que conforman el [[pleroma]] (plenitud celestial). La última de estas emanaciones, el eón Sophía (Sabiduría), comete un error y da origen, sin el consentimiento del Dios supremo, a un ser defectuoso: [[yaldabaoth|Yaldabaoth]], quien equivale al demiurgo.',
              'Yaldabaoth (identificado con el Dios creador del AT) es ignorante y arrogante; crea los mundos materiales y forma al primer hombre (Adán) atrapando en él una chispa de luz que proviniera de la Sabiduría. La historia sigue con la revelación de la gnosis a ciertos elegidos (por medio de un Redentor, Cristo, que desciende como emisario del Dios verdadero para enseñar a las almas a liberarse de Yaldabaoth).',
              'Este mito es claramente un «contrarrelato» del Génesis: lo que la Biblia narra como creación buena, el Apócrifo de Juan lo pinta como una catástrofe cósmica; el Dios bíblico es degradado a villano y la caída del hombre se reinterpreta como algo positivo (la serpiente y Eva ayudan a que Adán obtenga conocimiento contra la voluntad del demiurgo).',
            ],
          },
          {
            id: 'felipe',
            titulo: 'Evangelio de Felipe',
            parrafos: [
              'De corte valentiniano, reflexiona sobre los sacramentos desde una perspectiva gnóstica. Habla de conceptos como la cámara nupcial (un símbolo de unión mística).',
            ],
          },
          {
            id: 'apocalipsis-pedro',
            titulo: 'Apocalipsis de Pedro (versión gnóstica)',
            parrafos: [
              'Presenta al apóstol Pedro recibiendo revelación de Jesús sobre la crucifixión. Describe que durante la crucifixión, el Cristo verdadero estaba por encima de la cruz riendo, mientras la forma corporal (Jesús físico) moría en la cruz.',
            ],
          },
          {
            id: 'maria-magdalena',
            titulo: 'Evangelio de María Magdalena',
            parrafos: [
              'Descubierto en un papiro de El Cairo a finales del siglo XIX (no en Nag Hammadi), muestra a María Magdalena como receptora de revelaciones privadas de Jesús después de la resurrección.',
            ],
          },
        ],
      },
      { tipo: 'h3', texto: 'Relación con los textos canónicos' },
      {
        tipo: 'p',
        texto: 'En general, los textos gnósticos extracanónicos dialogan con los canónicos de dos formas principales:',
      },
      {
        tipo: 'lista',
        items: [
          '**Rellenando silencios:** es decir, presentándose como revelaciones adicionales que Jesús dio en privado a ciertos discípulos tras la resurrección (por ejemplo, diálogos secretos durante los 40 días).',
          '**Reinterpretando radicalmente:** tomando narraciones o figuras bíblicas y dándoles un significado inverso (Dios creador malo, serpiente buena, Tomás el incrédulo convertido en Tomás el visionario que recibe los mejores secretos, etc.).',
        ],
      },
      {
        tipo: 'p',
        texto:
          'Esta dinámica muestra que los gnósticos no ignoraban la tradición canónica, sino que la resignificaban a la luz de su gnosis, alegando tener la verdadera comprensión oculta donde la Iglesia solo tenía la «letra muerta».',
      },
      {
        tipo: 'p',
        texto:
          'Para la Iglesia, los textos gnósticos fueron finalmente rechazados y excluidos del canon por no alinearse con la «regla de fe» apostólica. Ireneo de Lyon, por ejemplo, al conocer el Evangelio de Judas (utilizado por la secta de los cainitas) o el Evangelio de Verdad valentiniano, los denunció por corromper el verdadero significado del evangelio de Cristo. Esta decisión histórica definió qué sería considerado «Biblia» y qué no.',
      },
      {
        tipo: 'p',
        texto:
          'Pero la mera existencia de los escritos de Nag Hammadi nos recuerda que el proceso fue complejo: el cristianismo pudo haber tomado caminos distintos. Las ideas gnósticas, aunque derrotadas institucionalmente, siguieron ejerciendo fascinación en la historia, resurgiendo en formas esotéricas, en la literatura (p. ej., en algunos textos medievales cataristas) e incluso en movimientos contemporáneos que se llaman neognósticos.',
      },
    ],
  },
  {
    id: 'conclusion',
    titulo: 'Conclusión',
    corto: 'Conclusión',
    bloques: [
      {
        tipo: 'p',
        texto:
          'El gnosticismo en la Biblia es un tema que involucra tanto oposición como influencia. Teológicamente, representó un desafío radical a la visión bíblica de Dios, la creación y la salvación, lo que llevó a la Iglesia a definir la ortodoxia en contraste con la gnosis.',
      },
      {
        tipo: 'p',
        texto:
          'Históricamente, surgió en el mismo entorno que el cristianismo primitivo, impregnando algunas comunidades cristianas hasta que fue marginado como herejía, pero no sin antes dejar su huella en debates y desarrollos doctrinales.',
      },
      {
        tipo: 'p',
        texto:
          'Literariamente, el Nuevo Testamento muestra rastros de ese diálogo conflictivo con ideas gnósticas tempranas, afirmando la encarnación y la fe sencilla frente a pretensiones esotéricas.',
      },
      {
        tipo: 'p',
        texto:
          'Finalmente, los textos gnósticos extracanónicos descubiertos (especialmente Nag Hammadi) proporcionan un espejo para entender mejor cómo aquellos «cristianos gnósticos» leían la Biblia y concebían a Cristo, ya sea complementando o contradiciendo abiertamente los escritos canónicos.',
      },
    ],
  },
]

export const BIBLIOGRAFIA = [
  'Escritos de padres de la Iglesia (Ireneo, _Adversus Haereses_; Tertuliano, _De Praescriptione Haereticorum_)',
  'Códices de Nag Hammadi (ed. J. M. Robinson)',
  'Pagels, Elaine. _The Gnostic Gospels_',
  'Grant, R. M. _Gnosis and Faith in Early Christianity_',
  'Wilson, R. McL. _Nag Hammadi and the New Testament_',
  'Obras de Bentley Layton, Birger Pearson, Kurt Rudolph, etc.',
]
