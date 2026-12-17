/* Texto copiado tal cual de page/Estudios Exegéticos/planes/plan-devocional.html.
 * Las semanas van en orden (la 7 venía después de la 8) y los días se numeran seguidos del 1 al 48
 * (antes saltaban del 3 al 8 y la semana 7 llevaba los días 50 a 52), con la aprobación del usuario (2026-12-17). */

export const PORTADA = {
  etiqueta: 'Salmo 42:1-2',
  titulo: 'Plan devocional: el manantial',
  texto: 'Un viaje de 48 días para profundizar tu relación con Dios a través de la meditación, reflexión y oración.',
  botones: ['Comenzar el viaje', 'Recursos adicionales'],
} as const

export const INTRO = {
  titulo: 'Alimenta tu espíritu diariamente',
  subtitulo: 'Descubre la transformación que viene a través de pasar tiempo intencional en la Palabra de Dios cada día',
  pregunta: '¿Qué es un plan devocional?',
  parrafos: [
    'Un plan de lectura devocional no busca simplemente transmitir información bíblica, sino fomentar la transformación personal a través de la comunión diaria con Dios. Este plan está diseñado para guiarte en un tiempo de intimidad con el Señor que incluye:',
    'A diferencia de los planes de lectura que abarcan grandes secciones de texto, este plan devocional te invita a desacelerar, permitir que la Palabra penetre profundamente en tu corazón y desarrollar el hábito de escuchar la voz de Dios a través de su Palabra.',
  ],
  rasgos: [
    'Lectura pausada y reflexiva de pasajes bíblicos seleccionados',
    'Meditación guiada para aplicar las verdades a tu vida personal',
    'Preguntas de reflexión que te ayudan a profundizar en el texto',
    'Guías para la oración que conectan la Palabra con tu comunicación con Dios',
    'Sugerencias para aplicación práctica durante el día',
  ],
  beneficios: [
    {
      titulo: 'Lecturas enfocadas',
      texto: 'Pasajes cuidadosamente seleccionados para maximizar la reflexión personal y el crecimiento espiritual.',
    },
    {
      titulo: 'Meditación profunda',
      texto: 'Guías para rumiar la Palabra, permitiendo que transforme tu mente y corazón.',
    },
    {
      titulo: 'Oración dirigida',
      texto: 'Estructura para convertir las verdades bíblicas en conversación íntima con Dios.',
    },
  ],
} as const

export const PLAN = {
  titulo: 'Plan devocional de 48 días',
  subtitulo: 'Organizado en semanas temáticas para un viaje espiritual transformador',
  pestanas: [
    'Conociendo a Dios',
    'Gracia y perdón',
    'Fe y confianza',
    'El Espíritu Santo',
    'Oración íntima',
    'Crecimiento',
    'Servicio y amor',
    'Victoria final',
  ],
} as const

export const SEMANAS = [
  {
    titulo: 'Semana 1: conociendo a Dios',
    texto: 'Explorando los atributos divinos para una adoración más profunda e íntima',
    dias: [
      {
        ref: 'Salmo 103:1–14',
        texto:
          '"Bendice, alma mía, a Jehová, y bendiga todo mi ser su santo nombre... Él es quien perdona todas tus iniquidades, el que sana todas tus dolencias... Misericordioso y clemente es Jehová; lento para la ira, y grande en misericordia..."',
        preguntas: [
          '¿Qué atributos de Dios se destacan en este pasaje?',
          '¿Cuál de estos atributos tiene un significado especial para ti hoy?',
          '¿Cómo cambia tu perspectiva de tus problemas actuales cuando meditas en quién es Dios?',
        ],
        oracion:
          'Agradece a Dios por cada uno de sus atributos mencionados en el salmo. Convierte cada característica de Dios en adoración. Expresa cómo su misericordia, compasión y amor han impactado tu vida.',
        dia: 1,
      },
      {
        ref: 'Isaías 40:28–31',
        texto:
          '"¿No has sabido, no has oído que el Dios eterno es Jehová, el cual creó los confines de la tierra? No desfallece, ni se fatiga con cansancio, y su entendimiento no hay quien lo alcance... Los que esperan a Jehová tendrán nuevas fuerzas..."',
        preguntas: [
          '¿Qué nos dice este pasaje sobre el poder y la sabiduría de Dios?',
          '¿En qué áreas de tu vida necesitas recordar que Dios no se cansa ni se fatiga?',
          '¿Qué significa para ti "esperar en Jehová"? ¿Cómo se ve esto prácticamente?',
        ],
        oracion:
          'Reconoce la omnipotencia de Dios y su infinita sabiduría. Entrega a Dios las áreas donde te sientes débil o cansado. Pide que renueve tus fuerzas mientras aprendes a esperar en él.',
        dia: 2,
      },
      {
        ref: '1 Juan 4:7–12',
        texto:
          '"Amados, amémonos unos a otros; porque el amor es de Dios... El que no ama, no ha conocido a Dios; porque Dios es amor... En esto consiste el amor: no en que nosotros hayamos amado a Dios, sino en que él nos amó a nosotros, y envió a su Hijo en propiciación por nuestros pecados."',
        preguntas: [
          '¿Qué significa que "Dios es amor"? ¿Cómo se diferencia esto de decir simplemente que "Dios ama"?',
          '¿De qué manera el envío de Jesús revela la naturaleza del amor de Dios?',
          '¿Cómo puede tu relación con otros reflejar mejor este amor divino?',
        ],
        oracion:
          'Agradece a Dios por su amor inmerecido. Pídele que te ayude a comprender más profundamente la dimensión de su amor revelado en Cristo. Ora por un corazón que ame a otros como él te ha amado.',
        dia: 3,
      },
    ],
  },
  {
    titulo: 'Semana 2: gracia y perdón',
    texto: 'Experimentando la libertad que viene a través del perdón de Dios y aprendiendo a perdonar a otros',
    dias: [
      {
        ref: 'Efesios 2:1–10',
        texto:
          '"Pero Dios, que es rico en misericordia, por su gran amor con que nos amó, aun estando nosotros muertos en pecados, nos dio vida juntamente con Cristo... Porque por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios..."',
        preguntas: [
          '¿Cómo describe este pasaje nuestra condición antes de conocer a Cristo?',
          '¿Qué significa para ti personalmente ser "salvo por gracia"?',
          'Según el versículo 10, ¿cuál es el propósito de esta salvación por gracia?',
        ],
        oracion:
          'Agradece a Dios por su gracia inmerecida. Reconoce tu dependencia completa de su obra salvadora. Pide que te muestre las «buenas obras» que él ha preparado para ti hoy.',
        dia: 4,
      },
      {
        ref: 'Salmo 32:1–7',
        texto:
          '"Bienaventurado aquel cuya transgresión ha sido perdonada, y cubierto su pecado. Bienaventurado el hombre a quien Jehová no culpa de iniquidad... Mi pecado te declaré, y no encubrí mi iniquidad... Y tú perdonaste la maldad de mi pecado."',
        preguntas: [
          '¿Qué palabras usa David para describir la culpa del pecado y la experiencia del perdón?',
          '¿Por qué es importante confesar nuestros pecados en lugar de encubrirlos?',
          '¿Cómo se relaciona el perdón con tu bienestar emocional y espiritual?',
        ],
        oracion:
          'Abre tu corazón en confesión honesta ante Dios. Identifica áreas específicas donde necesitas su perdón. Descansa en la promesa de su perdón completo y celebra la libertad que él te da.',
        dia: 5,
      },
      {
        ref: 'Colosenses 3:12–14',
        texto:
          '"Vestíos, pues, como escogidos de Dios, santos y amados, de entrañable misericordia, de benignidad, de humildad, de mansedumbre, de paciencia; soportándoos unos a otros, y perdonándoos unos a otros si alguno tuviere queja contra otro. De la manera que Cristo os perdonó, así también hacedlo vosotros."',
        preguntas: [
          '¿Qué cualidades deben caracterizar a los "escogidos de Dios"?',
          '¿Por qué es tan difícil perdonar a aquellos que nos han herido?',
          '¿Cómo es el perdón de Cristo nuestro modelo para perdonar a otros?',
        ],
        oracion:
          'Pide a Dios que te muestre si hay alguien a quien necesitas perdonar. Reconoce cualquier resentimiento que hayas estado guardando. Ora por la gracia para perdonar como Cristo te ha perdonado.',
        dia: 6,
      },
      {
        ref: 'Mateo 18:21–35',
        texto:
          '"Entonces se le acercó Pedro y le dijo: Señor, ¿cuántas veces perdonaré a mi hermano que peque contra mí? ¿Hasta siete? Jesús le dijo: No te digo hasta siete, sino aun hasta setenta veces siete..."',
        preguntas: [
          '¿Qué nos enseña la parábola sobre la relación entre recibir perdón y otorgarlo?',
          '¿Por qué crees que el perdón debe ser ilimitado ("setenta veces siete")?',
          '¿Hay alguna situación en tu vida donde has puesto límites a tu disposición de perdonar?',
        ],
        oracion:
          'Medita en la magnitud del perdón que has recibido de Dios. Pide un corazón que refleje su generosidad para perdonar. Ora por personas específicas que te hayan ofendido repetidamente.',
        dia: 7,
      },
      {
        ref: 'Lucas 15:11–24',
        texto:
          '"...Y levantándose, vino a su padre. Y cuando aún estaba lejos, lo vio su padre, y fue movido a misericordia, y corrió, y se echó sobre su cuello, y le besó... traed el becerro gordo y matadlo, y comamos y hagamos fiesta; porque este mi hijo muerto era, y ha revivido; se había perdido, y es hallado."',
        preguntas: [
          '¿Qué nos revela esta parábola sobre el corazón del Padre hacia los que se han alejado?',
          '¿Con qué personaje de la historia te identificas más en este momento de tu vida?',
          '¿Cómo puede esta imagen del padre influir en tu propia disposición a perdonar?',
        ],
        oracion:
          'Agradece a Dios por su amor de Padre, que te recibe con los brazos abiertos. Si hay áreas donde te has alejado, regresa a él en arrepentimiento. Pide un corazón que refleje su misericordia hacia otros.',
        dia: 8,
      },
      {
        ref: 'Miqueas 7:18–19',
        texto:
          '"¿Qué Dios como tú, que perdona la maldad, y olvida el pecado del remanente de su heredad? No retuvo para siempre su enojo, porque se deleita en misericordia. Él volverá a tener misericordia de nosotros; sepultará nuestras iniquidades, y echará en lo profundo del mar todos nuestros pecados."',
        preguntas: [
          '¿Qué imágenes usa el profeta para describir el perdón de Dios?',
          '¿Qué significa que Dios "se deleita en misericordia"?',
          '¿Cómo puede esta visión del perdón divino cambiar tu forma de ver tus propios errores pasados?',
        ],
        oracion:
          'Alaba a Dios por su perdón inigualable. Visualiza tus pecados arrojados a lo profundo del mar y agradece a Dios por esta libertad. Pide ayuda para dejar de castigarte por lo que Dios ya ha perdonado.',
        dia: 9,
      },
      {
        ref: 'Romanos 8:1–4',
        texto:
          '"Ahora, pues, ninguna condenación hay para los que están en Cristo Jesús, los que no andan conforme a la carne, sino conforme al Espíritu. Porque la ley del Espíritu de vida en Cristo Jesús me ha librado de la ley del pecado y de la muerte."',
        preguntas: [
          '¿Qué significa vivir sin condenación en Cristo?',
          '¿De qué manera el Espíritu nos libera de la "ley del pecado y de la muerte"?',
          '¿Cómo puedes aprender a vivir desde la libertad de la gracia en lugar del temor a la condenación?',
        ],
        oracion:
          'Agradece a Dios por la libertad de la condenación que tienes en Cristo. Pide al Espíritu Santo que te guíe en vivir desde esta realidad. Ora por la capacidad de caminar cada día en la libertad que Cristo te ha dado.',
        dia: 10,
      },
    ],
  },
  {
    titulo: 'Semana 3: fe y confianza',
    texto: 'Fortaleciendo tu fe y aprendiendo a confiar en Dios en todas las circunstancias',
    dias: [
      {
        ref: 'Hebreos 11:1–6',
        texto:
          '"Es, pues, la fe la certeza de lo que se espera, la convicción de lo que no se ve... Por la fe entendemos haber sido constituido el universo por la palabra de Dios... Y sin fe es imposible agradar a Dios; porque es necesario que el que se acerca a Dios crea que le hay, y que es galardonador de los que le buscan."',
        preguntas: [
          '¿Cómo define este pasaje la fe? ¿Cómo se compara con tu propia comprensión de la fe?',
          '¿Por qué es imposible agradar a Dios sin fe?',
          '¿En qué áreas de tu vida estás teniendo dificultad para "ver lo invisible"?',
        ],
        oracion:
          'Pide a Dios que fortalezca tu fe. Identifica áreas donde necesitas mayor certeza y confianza en sus promesas. Agradece a Dios por las evidencias de su fidelidad en tu vida hasta ahora.',
        dia: 11,
      },
      {
        ref: 'Marcos 9:14–29',
        texto:
          '"Y uno de la multitud respondió: Maestro, traje a ti mi hijo, que tiene un espíritu mudo... Y Jesús le dijo: Si puedes creer, al que cree todo le es posible. E inmediatamente el padre del muchacho clamó y dijo: Creo; ayuda mi incredulidad."',
        preguntas: [
          '¿Qué te llama la atención de la respuesta del padre: "Creo; ayuda mi incredulidad"?',
          '¿Por qué Jesús enfatiza la importancia de la fe en este pasaje?',
          '¿En qué situaciones de tu vida podrías orar como este padre?',
        ],
        oracion:
          'Sé honesto con Dios acerca de tus luchas con la incredulidad. Pide que aumente tu fe donde más la necesitas. Entrega a Jesús aquellas situaciones donde tu fe está siendo probada.',
        dia: 12,
      },
      {
        ref: 'Proverbios 3:5–8',
        texto:
          '"Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia. Reconócelo en todos tus caminos, y él enderezará tus veredas. No seas sabio en tu propia opinión; teme a Jehová, y apártate del mal; porque será medicina a tu cuerpo, y refrigerio para tus huesos."',
        preguntas: [
          '¿Qué significa confiar en Dios "de todo tu corazón"?',
          '¿En qué áreas tiendes a apoyarte en tu propia sabiduría en lugar de la de Dios?',
          '¿Cómo puedes practicar el "reconocer a Dios en todos tus caminos"?',
        ],
        oracion:
          'Entrega a Dios tus preocupaciones y decisiones actuales. Confiesa las áreas donde has confiado más en tu propia sabiduría. Pide discernimiento para reconocer sus caminos en cada aspecto de tu vida.',
        dia: 13,
      },
      {
        ref: 'Génesis 22:1–14',
        texto:
          '"...Toma ahora tu hijo, tu único, Isaac, a quien amas, y vete a tierra de Moriah, y ofrécelo allí en holocausto... Y Abraham... tomó a Isaac su hijo... y se levantó, y fue al lugar que Dios le dijo... Y llamó Abraham el nombre de aquel lugar, Jehová proveerá."',
        preguntas: [
          '¿Qué te impresiona más de la fe de Abraham en esta historia?',
          '¿Qué «Isaac», es decir, qué cosa preciosa, podría estar pidiéndote Dios que le entregues?',
          '¿Cómo has experimentado el principio de "Jehová proveerá" en tu propia vida?',
        ],
        oracion:
          'Entrega a Dios aquello que más atesoras. Pide una fe como la de Abraham que obedece incluso cuando no entiende. Confía en la provisión de Dios para cada necesidad que enfrentes.',
        dia: 14,
      },
      {
        ref: 'Santiago 1:2–8',
        texto:
          '"Hermanos míos, tened por sumo gozo cuando os halléis en diversas pruebas, sabiendo que la prueba de vuestra fe produce paciencia... Pero pida con fe, no dudando nada; porque el que duda es semejante a la onda del mar, que es arrastrada por el viento y echada de una parte a otra."',
        preguntas: [
          '¿Por qué deberíamos considerar las pruebas como "sumo gozo"?',
          '¿Cómo se desarrolla y madura nuestra fe a través de las pruebas?',
          '¿Qué significa pedir "con fe, no dudando nada"? ¿Cómo podemos cultivar esta clase de fe?',
        ],
        oracion:
          'Identifica las pruebas que enfrentas actualmente y agradece a Dios por su potencial para fortalecer tu fe. Pide sabiduría con confianza plena en la bondad y generosidad de Dios. Ora por estabilidad en tu caminar de fe.',
        dia: 15,
      },
      {
        ref: 'Mateo 14:22–33',
        texto:
          '"...Pedro le respondió: Señor, si eres tú, manda que yo vaya a ti sobre las aguas. Y él dijo: Ven. Y descendiendo Pedro de la barca, andaba sobre las aguas para ir a Jesús. Pero al ver el fuerte viento, tuvo miedo; y comenzando a hundirse, dio voces, diciendo: ¡Señor, sálvame! Al momento Jesús, extendiendo la mano, asió de él, y le dijo: ¡Hombre de poca fe! ¿Por qué dudaste?"',
        preguntas: [
          '¿Qué te enseña esta historia sobre los altibajos de la fe?',
          '¿En qué "tormentas" de tu vida has apartado la mirada de Jesús?',
          '¿Qué "caminar sobre las aguas" podría estar llamándote Jesús a hacer hoy?',
        ],
        oracion:
          'Pide a Jesús que te ayude a mantener tus ojos fijos en él en medio de las tormentas. Considera qué pasos de fe te está llamando a dar. Agradece que, incluso cuando dudas, su mano está extendida para sostenerte.',
        dia: 16,
      },
      {
        ref: 'Filipenses 4:6–7',
        texto:
          '"Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús."',
        preguntas: [
          '¿Qué relación ves entre la oración, la gratitud y la paz en este pasaje?',
          '¿Por qué es la ansiedad una señal de falta de confianza en Dios?',
          '¿Qué preocupaciones necesitas entregar a Dios hoy?',
        ],
        oracion:
          'Entrega a Dios cada una de tus preocupaciones y ansiedades, nombrándolas específicamente. Con cada petición, añade un agradecimiento por algo que Dios ha hecho. Recibe su paz, que sobrepasa todo entendimiento.',
        dia: 17,
      },
    ],
  },
  {
    titulo: 'Semana 4: el Espíritu Santo',
    texto: 'Conociendo y experimentando el poder transformador del Espíritu Santo en tu vida',
    dias: [
      {
        ref: 'Juan 14:15–26',
        texto:
          '"Y yo rogaré al Padre, y os dará otro Consolador, para que esté con vosotros para siempre: el Espíritu de verdad... No os dejaré huérfanos; vendré a vosotros... Mas el Consolador, el Espíritu Santo, a quien el Padre enviará en mi nombre, él os enseñará todas las cosas, y os recordará todo lo que yo os he dicho."',
        preguntas: [
          '¿Qué nombres y roles del Espíritu Santo menciona Jesús en este pasaje?',
          '¿Cómo te consuela saber que no has sido dejado "huérfano"?',
          '¿De qué maneras has experimentado la enseñanza y el recordatorio del Espíritu en tu vida?',
        ],
        oracion:
          'Agradece a Jesús por enviarte al Espíritu Santo como tu Consolador. Pide al Espíritu que te enseñe más profundamente las palabras de Jesús. Invita al Espíritu a revelarte verdades específicas que necesitas hoy.',
        dia: 18,
      },
      {
        ref: 'Gálatas 5:16–25',
        texto:
          '"Digo, pues: Andad en el Espíritu, y no satisfagáis los deseos de la carne... El fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza... Si vivimos por el Espíritu, andemos también por el Espíritu."',
        preguntas: [
          '¿Cómo describe Pablo el conflicto entre la carne y el Espíritu?',
          'De los aspectos del fruto del Espíritu, ¿cuáles ves más desarrollados en tu vida? ¿Cuáles necesitan más crecimiento?',
          '¿Qué significa prácticamente "andar en el Espíritu" en tu vida diaria?',
        ],
        oracion:
          'Pide al Espíritu Santo que examine tu vida y revele cualquier área donde estés cediendo a los deseos de la carne. Ora por el desarrollo de cada aspecto del fruto del Espíritu en tu carácter. Comprométete a "andar por el Espíritu" hoy.',
        dia: 19,
      },
      {
        ref: 'Hechos 1:4–8',
        texto:
          '"... les mandó que no se fueran de Jerusalén, sino que esperasen la promesa del Padre... seréis bautizados con el Espíritu Santo dentro de no muchos días... recibiréis poder, cuando haya venido sobre vosotros el Espíritu Santo, y me seréis testigos en Jerusalén, en toda Judea, en Samaria, y hasta lo último de la tierra."',
        preguntas: [
          '¿Por qué era tan importante que los discípulos esperaran el bautismo del Espíritu Santo?',
          '¿Qué relación existe entre el poder del Espíritu y el testimonio cristiano?',
          '¿Cómo podría manifestarse el poder del Espíritu Santo en tu vida y testimonio?',
        ],
        oracion:
          'Pide una nueva llenura del Espíritu Santo en tu vida. Ora por poder para ser testigo en tus distintos círculos de influencia. Entrega a Dios tus temores relacionados con compartir tu fe.',
        dia: 20,
      },
      {
        ref: 'Romanos 8:5–17',
        texto:
          '"Porque los que son de la carne piensan en las cosas de la carne; pero los que son del Espíritu, en las cosas del Espíritu... Y si el Espíritu de aquel que levantó de los muertos a Jesús mora en vosotros, el que levantó de los muertos a Cristo Jesús vivificará también vuestros cuerpos mortales por su Espíritu que mora en vosotros."',
        preguntas: [
          '¿Cómo describe Pablo la diferencia entre la mentalidad de la carne y la del Espíritu?',
          '¿Qué significa que el Espíritu "mora en ti"? ¿Cómo cambia esto tu identidad?',
          '¿Qué significa que el Espíritu testifica a nuestro espíritu que somos hijos de Dios?',
        ],
        oracion:
          'Pide al Espíritu Santo que renueve tu mente según sus pensamientos. Agradece por la vida que el Espíritu trae a tu ser. Escucha en silencio al Espíritu, que testifica a tu espíritu que eres hijo o hija de Dios.',
        dia: 21,
      },
      {
        ref: '1 Corintios 12:4–11',
        texto:
          '"Ahora bien, hay diversidad de dones, pero el Espíritu es el mismo... Pero a cada uno le es dada la manifestación del Espíritu para provecho... Pero todas estas cosas las hace uno y el mismo Espíritu, repartiendo a cada uno en particular como él quiere."',
        preguntas: [
          '¿Qué dones espirituales menciona Pablo en este pasaje?',
          '¿Cuál es el propósito de los dones espirituales según el versículo 7?',
          '¿Qué dones has visto manifestarse en tu vida? ¿Cómo los estás usando para el bien común?',
        ],
        oracion:
          'Agradece al Espíritu por los dones específicos que te ha dado. Pide sabiduría para descubrir y desarrollar tus dones espirituales. Ora por oportunidades para usar tus dones para edificar a otros y glorificar a Dios.',
        dia: 22,
      },
      {
        ref: 'Efesios 5:15–21',
        texto:
          '"Mirad, pues, con diligencia cómo andéis... No os embriaguéis con vino, en lo cual hay disolución; antes bien sed llenos del Espíritu, hablando entre vosotros con salmos, con himnos y cánticos espirituales, cantando y alabando al Señor en vuestros corazones..."',
        preguntas: [
          '¿Por qué Pablo contrasta la embriaguez con ser lleno del Espíritu?',
          '¿Qué evidencias de una vida llena del Espíritu menciona este pasaje?',
          '¿Cómo puedes cultivar una vida de continua llenura del Espíritu?',
        ],
        oracion:
          'Pide al Señor que te llene nuevamente de su Espíritu. Dedica tiempo a adorar con «salmos, himnos y cánticos espirituales». Expresa gratitud por todas las cosas en el nombre de Jesucristo.',
        dia: 23,
      },
      {
        ref: 'Romanos 8:26–27',
        texto:
          '"Y de igual manera el Espíritu nos ayuda en nuestra debilidad; pues qué hemos de pedir como conviene, no lo sabemos, pero el Espíritu mismo intercede por nosotros con gemidos indecibles. Mas el que escudriña los corazones sabe cuál es la intención del Espíritu, porque conforme a la voluntad de Dios intercede por los santos."',
        preguntas: [
          '¿Cómo te consuela saber que el Espíritu ora por ti cuando no sabes qué pedir?',
          '¿En qué situaciones has experimentado esta "debilidad" en la oración?',
          '¿Cómo puedes cooperar más conscientemente con la obra intercesora del Espíritu?',
        ],
        oracion:
          'Reconoce tus debilidades en la oración. Invita al Espíritu a interceder por ti en las situaciones donde no sabes cómo orar. Dedica un tiempo de silencio permitiendo al Espíritu orar a través de ti.',
        dia: 24,
      },
    ],
  },
  {
    titulo: 'Semana 5: oración íntima',
    texto: 'Profundizando en la comunicación con Dios a través de diversos aspectos de la oración',
    dias: [
      {
        ref: 'Mateo 6:5–13',
        texto:
          '"Y cuando ores, no seas como los hipócritas... Mas tú, cuando ores, entra en tu aposento, y cerrada la puerta, ora a tu Padre que está en secreto... Y orando, no uséis vanas repeticiones... Vosotros, pues, oraréis así: Padre nuestro que estás en los cielos, santificado sea tu nombre..."',
        preguntas: [
          '¿Qué enseña Jesús sobre las motivaciones incorrectas en la oración?',
          '¿Cómo debería ser el lugar y la actitud de nuestra oración?',
          '¿Qué elementos incluye Jesús en el modelo de oración que nos enseña?',
        ],
        oracion:
          'Examina tus motivaciones para orar. Busca un lugar tranquilo para estar a solas con Dios. Ora siguiendo el modelo que Jesús enseñó, reflexionando sobre cada parte de la oración del Padre Nuestro.',
        dia: 25,
      },
      {
        ref: 'Salmo 63:1–8',
        texto:
          '"Dios, Dios mío eres tú; de madrugada te buscaré; mi alma tiene sed de ti, mi carne te anhela, en tierra seca y árida donde no hay aguas... Porque mejor es tu misericordia que la vida; mis labios te alabarán... Mi alma se saciará como de meollo y gordura, y con labios de júbilo te alabará mi boca..."',
        preguntas: [
          '¿Qué imágenes usa David para expresar su anhelo por Dios?',
          '¿Cómo describe David la satisfacción que encuentra en la presencia de Dios?',
          '¿Has experimentado este tipo de sed y satisfacción en tu relación con Dios?',
        ],
        oracion:
          'Expresa a Dios tu anhelo personal por él usando tus propias palabras y metáforas. Alaba a Dios por su misericordia, que es «mejor que la vida». Ora para que tu alma encuentre plena satisfacción en su presencia.',
        dia: 26,
      },
      {
        ref: '1 Juan 1:5–10',
        texto:
          '"Si decimos que tenemos comunión con él, y andamos en tinieblas, mentimos, y no practicamos la verdad... Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad. Si decimos que no hemos pecado, le hacemos a él mentiroso, y su palabra no está en nosotros."',
        preguntas: [
          '¿Por qué es la confesión un elemento esencial de la oración y la comunión con Dios?',
          '¿Qué promesas nos da Dios cuando confesamos nuestros pecados?',
          '¿Qué áreas de tu vida necesitan ser traídas a la luz a través de la confesión?',
        ],
        oracion:
          'Pide al Espíritu Santo que te revele áreas de pecado en tu vida. Confiesa estos pecados específicamente, confiando en la fidelidad de Dios para perdonar. Agradece por la limpieza y restauración que él ofrece.',
        dia: 27,
      },
      {
        ref: '1 Tesalonicenses 5:16–18',
        texto:
          '"Estad siempre gozosos. Orad sin cesar. Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús."',
        preguntas: [
          '¿Qué significa orar "sin cesar"? ¿Cómo podría esto verse en la vida diaria?',
          '¿Por qué la gratitud es tan fundamental en nuestra relación con Dios?',
          '¿En qué situaciones te resulta más difícil dar gracias? ¿Por qué?',
        ],
        oracion:
          'Practica la oración continua estableciendo "recordatorios" a lo largo del día para elevar tu mente a Dios. Haz una lista de diez cosas por las que estás agradecido, incluyendo algunas circunstancias difíciles. Agradece a Dios por cada una.',
        dia: 28,
      },
      {
        ref: 'Santiago 5:13–16',
        texto:
          '"¿Está alguno entre vosotros afligido? Haga oración. ¿Está alguno alegre? Cante alabanzas... ¿Está alguno enfermo entre vosotros? Llame a los ancianos de la iglesia, y oren por él... La oración eficaz del justo puede mucho."',
        preguntas: [
          '¿Qué situaciones diferentes para la oración menciona Santiago?',
          '¿Por qué es importante la oración en comunidad y la intercesión por otros?',
          '¿Qué significa que "la oración eficaz del justo puede mucho"?',
        ],
        oracion:
          'Identifica tus necesidades actuales y lístalas como peticiones específicas. Ora por personas que están enfermas o en dificultades. Pide a Dios que te muestre cómo puedes incorporar a otros en tu vida de oración.',
        dia: 29,
      },
      {
        ref: 'Salmo 46:10–11',
        texto:
          '"Estad quietos, y conoced que yo soy Dios; seré exaltado entre las naciones; enaltecido seré en la tierra. Jehová de los ejércitos está con nosotros; nuestro refugio es el Dios de Jacob."',
        preguntas: [
          '¿Por qué es tan difícil estar "quietos" en nuestra sociedad acelerada?',
          '¿Qué significa «conocer que él es Dios» en el contexto de la quietud y el silencio?',
          '¿Cómo puedes incorporar tiempos de silencio en tu práctica de oración?',
        ],
        oracion:
          'Dedica al menos cinco minutos a estar en silencio ante Dios, sin palabras, simplemente consciente de su presencia. Medita en lo que significa que él sea «exaltado entre las naciones». Descansa en la seguridad de que él es tu refugio.',
        dia: 30,
      },
      {
        ref: 'Colosenses 4:2–4',
        texto:
          '"Perseverad en la oración, velando en ella con acción de gracias; orando también al mismo tiempo por nosotros, para que el Señor nos abra puerta para la palabra, a fin de dar a conocer el misterio de Cristo... para que lo manifieste como debo hablar."',
        preguntas: [
          '¿Qué significa "perseverar" en la oración? ¿Por qué es esto necesario?',
          '¿Cómo se relaciona la vigilancia con la oración eficaz?',
          '¿Por qué Pablo pide específicamente oración por oportunidades para compartir el evangelio?',
        ],
        oracion:
          'Identifica áreas donde necesitas perseverar en oración. Ora por misioneros y líderes que están compartiendo el evangelio. Pide puertas abiertas para compartir tu fe y la valentía para hablar como debes.',
        dia: 31,
      },
    ],
  },
  {
    titulo: 'Semana 6: crecimiento',
    texto: 'Desarrollando un carácter semejante al de Cristo y cultivando disciplinas espirituales',
    dias: [
      {
        ref: '2 Pedro 1:3–8',
        texto:
          '"Como todas las cosas que pertenecen a la vida y a la piedad nos han sido dadas por su divino poder... vosotros también, poniendo toda diligencia por esto mismo, añadid a vuestra fe virtud; a la virtud, conocimiento; al conocimiento, dominio propio; al dominio propio, paciencia; a la paciencia, piedad; a la piedad, afecto fraternal; y al afecto fraternal, amor."',
        preguntas: [
          '¿Qué nos ha dado Dios según este pasaje? ¿Cómo afecta esto a nuestra capacidad de crecer?',
          '¿Por qué crees que Pedro presenta estas cualidades en una secuencia o progresión?',
          '¿En cuál de estas áreas sientes mayor necesidad de crecimiento actualmente?',
        ],
        oracion:
          'Agradece a Dios por darte todo lo que necesitas para la vida y la piedad. Ora por cada cualidad mencionada en el pasaje, pidiendo crecimiento específico donde más lo necesitas. Pide diligencia para participar activamente en tu desarrollo espiritual.',
        dia: 32,
      },
      {
        ref: 'Juan 15:1–8',
        texto:
          '"Yo soy la vid verdadera, y mi Padre es el labrador... Permaneced en mí, y yo en vosotros. Como el pámpano no puede llevar fruto por sí mismo, si no permanece en la vid, así tampoco vosotros, si no permanecéis en mí... El que permanece en mí, y yo en él, éste lleva mucho fruto; porque separados de mí nada podéis hacer."',
        preguntas: [
          '¿Qué significa "permanecer" en Jesús según esta metáfora?',
          '¿Por qué es imposible producir fruto espiritual separados de Cristo?',
          '¿Qué prácticas te ayudan a "permanecer" conectado a la vid?',
        ],
        oracion:
          'Reconoce tu dependencia total de Cristo para producir fruto. Identifica cualquier área donde estés intentando producir fruto «por ti mismo». Pide a Dios que te muestre cómo puedes permanecer más conscientemente en él durante el día.',
        dia: 33,
      },
      {
        ref: 'Romanos 12:1–2',
        texto:
          '"Así que, hermanos, os ruego por las misericordias de Dios, que presentéis vuestros cuerpos en sacrificio vivo, santo, agradable a Dios, que es vuestro culto racional. No os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento, para que comprobéis cuál sea la buena voluntad de Dios, agradable y perfecta."',
        preguntas: [
          '¿Qué significa presentar tu cuerpo como "sacrificio vivo"?',
          '¿Cómo se produce la transformación según este pasaje?',
          '¿En qué áreas de tu vida ves mayor conformidad al mundo en lugar de transformación?',
        ],
        oracion:
          'Ofrécete a Dios como un sacrificio vivo, presentando cada parte de tu cuerpo para su servicio. Pide que tu mente sea renovada a través de su Palabra. Ora por discernimiento para reconocer los patrones mundanos que necesitas abandonar.',
        dia: 34,
      },
      {
        ref: 'Salmo 1:1–3',
        texto:
          '"Bienaventurado el varón que no anduvo en consejo de malos... Sino que en la ley de Jehová está su delicia, y en su ley medita de día y de noche. Será como árbol plantado junto a corrientes de aguas, que da su fruto en su tiempo, y su hoja no cae; y todo lo que hace, prosperará."',
        preguntas: [
          '¿Qué contraste establece este salmo entre dos caminos de vida?',
          '¿Qué significa meditar en la Palabra de Dios "de día y de noche"?',
          '¿Cómo se relaciona la meditación en la Palabra con el crecimiento espiritual según la metáfora del árbol?',
        ],
        oracion:
          'Pide a Dios que cultive en ti un deleite genuino en su Palabra. Ora por disciplina para meditar regularmente en las Escrituras. Pide que tu vida produzca fruto constante y abundante como resultado de tu arraigo en la Palabra.',
        dia: 35,
      },
      {
        ref: 'Filipenses 3:12–14',
        texto:
          '"No que lo haya alcanzado ya, ni que ya sea perfecto; sino que prosigo, por ver si logro asir aquello para lo cual fui también asido por Cristo Jesús... olvidando ciertamente lo que queda atrás, y extendiéndome a lo que está adelante, prosigo a la meta, al premio del supremo llamamiento de Dios en Cristo Jesús."',
        preguntas: [
          '¿Qué actitud muestra Pablo hacia su propio crecimiento espiritual?',
          '¿Por qué es importante "olvidar lo que queda atrás" para seguir avanzando?',
          '¿Cuál es la "meta" y el "premio" hacia los que corres en tu vida cristiana?',
        ],
        oracion:
          'Pide a Dios una actitud de humildad que reconozca que aún no has "llegado". Libera el pasado (tanto fracasos como éxitos) que te impide avanzar. Renueva tu compromiso de perseguir la meta de ser como Cristo.',
        dia: 36,
      },
      {
        ref: '2 Timoteo 3:14–17',
        texto:
          '"Pero persiste tú en lo que has aprendido... Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia, a fin de que el hombre de Dios sea perfecto, enteramente preparado para toda buena obra."',
        preguntas: [
          '¿Qué afirma Pablo acerca del origen y la autoridad de las Escrituras?',
          '¿Cuáles son los propósitos de la Escritura mencionados en el pasaje?',
          '¿De qué maneras has experimentado que la Biblia te equipa para la madurez espiritual?',
        ],
        oracion:
          'Agradece a Dios por el regalo de su Palabra inspirada. Pide que la Escritura te enseñe, corrija, reprenda e instruya en tu caminar diario. Comprométete a persistir en lo que has aprendido de la Palabra.',
        dia: 37,
      },
      {
        ref: 'Hebreos 12:1–3',
        texto:
          '"Por tanto, nosotros también, teniendo en derredor nuestro tan grande nube de testigos, despojémonos de todo peso y del pecado que nos asedia, y corramos con paciencia la carrera que tenemos por delante, puestos los ojos en Jesús, el autor y consumador de la fe..."',
        preguntas: [
          '¿Qué metáfora usa el autor para describir la vida cristiana?',
          '¿Qué "pesos" y "pecados" te impiden correr eficazmente?',
          '¿Qué significa fijar los ojos en Jesús como "autor y consumador de la fe"?',
        ],
        oracion:
          'Identifica los «pesos» específicos y los pecados que te estorban, y entrégalos a Dios. Pide perseverancia para tu carrera espiritual. Enfoca tu mirada en Jesús, agradeciendo que él no solo inició tu fe, sino que la llevará a la perfección.',
        dia: 38,
      },
    ],
  },
  {
    titulo: 'Semana 7: servicio y amor',
    texto: 'Llevando el amor de Cristo al mundo a través del servicio desinteresado',
    dias: [
      {
        ref: 'Juan 13:3–17',
        texto:
          '"Sabiendo Jesús... que había salido de Dios, y a Dios iba, se levantó de la cena, y se quitó su manto, y tomando una toalla, se la ciñó. Luego puso agua en un lebrillo, y comenzó a lavar los pies de los discípulos..."',
        preguntas: [
          '¿Qué te impacta más del ejemplo de Jesús lavando los pies de sus discípulos?',
          '¿Cómo define Jesús la verdadera grandeza en este pasaje?',
          '¿Qué áreas de servicio humilde has evitado en tu vida?',
        ],
        oracion:
          'Agradece a Jesús por su ejemplo de humildad y servicio. Confiesa cualquier orgullo que te impida servir a otros. Pide a Dios que te muestre formas específicas de "lavar los pies" de alguien hoy.',
        dia: 39,
      },
      {
        ref: 'Mateo 25:31–40',
        texto:
          '"...tuve hambre, y me disteis de comer; tuve sed, y me disteis de beber... Y respondiendo el Rey, les dirá: De cierto os digo que en cuanto lo hicisteis a uno de estos mis hermanos más pequeños, a mí lo hicisteis."',
        preguntas: [
          '¿Qué nos enseña este pasaje sobre la conexión entre servir a otros y servir a Cristo?',
          '¿Cómo desafía este pasaje la forma en que ves a aquellos que están necesitados?',
          '¿Qué acciones prácticas de servicio puedes comenzar a desarrollar regularmente?',
        ],
        oracion:
          'Pide a Dios que te dé ojos para ver a Cristo en aquellos que sufren. Ora por oportunidades específicas para servir a los "más pequeños". Pide un corazón compasivo que responda a las necesidades que encuentras.',
        dia: 40,
      },
      {
        ref: '1 Corintios 13:1–8',
        texto:
          '"Si yo hablase lenguas humanas y angélicas, y no tengo amor, vengo a ser como metal que resuena, o címbalo que retiñe... El amor es sufrido, es benigno; el amor no tiene envidia, el amor no es jactancioso, no se envanece..."',
        preguntas: [
          '¿Por qué es el amor tan esencial para cualquier servicio o don espiritual?',
          'Examina las características del amor en este pasaje. ¿Cuáles te resultan más difíciles de vivir?',
          '¿Cómo podría transformarse tu servicio si estuviese completamente motivado por este tipo de amor?',
        ],
        oracion:
          'Confiesa las áreas donde has servido sin amor. Pide a Dios que llene tu corazón con su amor sobrenatural. Ora por la capacidad de amar incluso a quienes son difíciles de amar.',
        dia: 41,
      },
    ],
  },
  {
    titulo: 'Semana 8: victoria final',
    texto: 'Anticipando la esperanza futura mientras vivimos victoriosamente en el presente',
    dias: [
      {
        ref: '1 Corintios 15:50–58',
        texto:
          '"He aquí, os digo un misterio: No todos dormiremos; pero todos seremos transformados... Porque es necesario que esto corruptible se vista de incorrupción, y esto mortal se vista de inmortalidad... ¿Dónde está, oh muerte, tu aguijón? ¿Dónde, oh sepulcro, tu victoria?... gracias sean dadas a Dios, que nos da la victoria por medio de nuestro Señor Jesucristo."',
        preguntas: [
          '¿Qué esperanza nos ofrece este pasaje sobre nuestra futura transformación?',
          '¿Cómo ha vencido Cristo el poder de la muerte y el pecado?',
          'Según el versículo 58, ¿cómo debería afectar esta esperanza nuestra vida diaria?',
        ],
        oracion:
          'Agradece a Dios por la esperanza de la resurrección. Celebra la victoria que Cristo te ha dado sobre el pecado y la muerte. Pide fuerza para permanecer firme y abundar en la obra del Señor a la luz de esta esperanza.',
        dia: 42,
      },
      {
        ref: 'Apocalipsis 21:1–7',
        texto:
          '"Vi un cielo nuevo y una tierra nueva... Y oí una gran voz del cielo que decía: He aquí el tabernáculo de Dios con los hombres, y él morará con ellos; y ellos serán su pueblo, y Dios mismo estará con ellos como su Dios. Enjugará Dios toda lágrima de los ojos de ellos; y ya no habrá muerte, ni habrá más llanto, ni clamor, ni dolor; porque las primeras cosas pasaron."',
        preguntas: [
          '¿Qué aspectos de la descripción del cielo nuevo y la tierra nueva te resultan más consoladores?',
          '¿Qué significa que Dios "morará con los hombres"? ¿Cómo se relaciona esto con el propósito original de la creación?',
          '¿Cómo puede esta visión del futuro sostenerte en tiempos de dolor y dificultad?',
        ],
        oracion:
          'Expresa tu anhelo por la nueva creación. Entrega a Dios tus lágrimas, dolores y pérdidas, confiando en su promesa de restaurarlo todo. Agradece que él hará «nuevas todas las cosas» y que tú serás parte de esa realidad.',
        dia: 43,
      },
      {
        ref: 'Romanos 8:18–25',
        texto:
          '"Pues tengo por cierto que las aflicciones del tiempo presente no son comparables con la gloria venidera que en nosotros ha de manifestarse... también nosotros mismos, que tenemos las primicias del Espíritu, nosotros también gemimos dentro de nosotros mismos, esperando la adopción, la redención de nuestro cuerpo."',
        preguntas: [
          '¿Qué perspectiva nos da Pablo sobre nuestros sufrimientos actuales?',
          '¿Cómo describe la esperanza cristiana en este pasaje?',
          '¿Qué significa que tenemos "las primicias del Espíritu"?',
        ],
        oracion:
          'Entrega a Dios tus sufrimientos presentes a la luz de la gloria futura. Expresa tu anhelo por la plena redención de tu cuerpo y de toda la creación. Agradece por el Espíritu Santo como anticipo de lo que vendrá.',
        dia: 44,
      },
      {
        ref: 'Apocalipsis 19:6–9',
        texto:
          '"Y oí como la voz de una gran multitud... que decía: ¡Aleluya, porque el Señor nuestro Dios Todopoderoso reina! Gocémonos y alegrémonos y démosle gloria; porque han llegado las bodas del Cordero, y su esposa se ha preparado... Bienaventurados los que son llamados a la cena de las bodas del Cordero."',
        preguntas: [
          '¿Qué simboliza la imagen de las "bodas del Cordero" en la relación entre Cristo y la Iglesia?',
          '¿Qué significa que la esposa "se ha preparado"? ¿Cómo puedes participar en esta preparación?',
          '¿Cómo debería influir esta visión de celebración futura en tu adoración actual?',
        ],
        oracion:
          'Adora a Dios como el Rey Todopoderoso que reina. Celebra tu inclusión en la novia de Cristo. Pide que el Espíritu te ayude a prepararte para ese día glorioso, viviendo en santidad y fidelidad.',
        dia: 45,
      },
      {
        ref: '1 Pedro 1:3–9',
        texto:
          '"Bendito el Dios y Padre de nuestro Señor Jesucristo, que según su grande misericordia nos hizo renacer para una esperanza viva, por la resurrección de Jesucristo de los muertos, para una herencia incorruptible... reservada en los cielos para vosotros... para que sometida a prueba vuestra fe... sea hallada en alabanza, gloria y honra cuando sea manifestado Jesucristo."',
        preguntas: [
          '¿Cómo describe Pedro nuestra herencia futura?',
          '¿Cuál es el propósito de las pruebas según este pasaje?',
          '¿Cómo puede este pasaje ayudarte a mantener la perspectiva eterna en medio de dificultades?',
        ],
        oracion:
          'Bendice a Dios por la esperanza viva que tienes en Cristo. Agradece por la herencia incorruptible que te espera. Ora por fe probada que permanezca firme en las pruebas, fijando tus ojos en el gozo futuro.',
        dia: 46,
      },
      {
        ref: 'Juan 14:1–6',
        texto:
          '"No se turbe vuestro corazón; creéis en Dios, creed también en mí. En la casa de mi Padre muchas moradas hay... voy, pues, a preparar lugar para vosotros. Y si me fuere y os preparare lugar, vendré otra vez, y os tomaré a mí mismo, para que donde yo estoy, vosotros también estéis."',
        preguntas: [
          '¿Qué consuelo ofrecen estas palabras de Jesús a sus discípulos?',
          '¿Qué imagen usa Jesús para describir el cielo? ¿Qué nos dice esto sobre nuestra relación con él?',
          '¿Cómo afecta tu vida saber que Jesús ha prometido volver por ti?',
        ],
        oracion:
          'Entrega a Jesús tus preocupaciones y temores. Agradece que está preparando un lugar para ti. Ora por un corazón que anhele estar con él para siempre. Renueva tu compromiso de seguirlo como «el camino, la verdad y la vida».',
        dia: 47,
      },
      {
        ref: '2 Corintios 4:16–18',
        texto:
          '"Por tanto, no desmayamos; antes aunque este nuestro hombre exterior se va desgastando, el interior no obstante se renueva de día en día. Porque esta leve tribulación momentánea produce en nosotros un cada vez más excelente y eterno peso de gloria; no mirando nosotros las cosas que se ven, sino las que no se ven; pues las cosas que se ven son temporales, pero las que no se ven son eternas."',
        preguntas: [
          '¿Cómo contrasta Pablo lo temporal y lo eterno en este pasaje?',
          '¿Qué perspectiva nos ofrece sobre el sufrimiento y las dificultades?',
          '¿Cómo podemos cultivar la capacidad de "mirar las cosas que no se ven"?',
        ],
        oracion:
          'Pide a Dios que renueve tu hombre interior día a día. Entrega tus tribulaciones presentes con la confianza de que producen un "eterno peso de gloria". Ora por ojos de fe que vean más allá de lo temporal hacia lo eterno.',
        dia: 48,
      },
    ],
  },
] as const

export const RECURSOS = {
  titulo: 'Recursos para enriquecer tu devoción',
  subtitulo: 'Ideas para complementar tu tiempo devocional diario',
  items: [
    {
      titulo: 'Técnicas de meditación bíblica',
      texto:
        'Explora diversos métodos para meditar profundamente en las Escrituras, incluidos la lectio divina, el estudio inductivo y otros.',
    },
    {
      titulo: 'Diario devocional',
      texto:
        'Lleva un registro escrito de tus reflexiones, oraciones y aplicaciones personales de cada día del plan devocional.',
    },
    {
      titulo: 'Oración estructurada',
      texto:
        'Un método sencillo para estructurar tus tiempos de oración, basado en el modelo ACAS (Adoración, Confesión, Agradecimiento, Súplica).',
    },
  ],
} as const

export const CIERRE = {
  titulo: 'Comienza tu viaje hoy',
  texto:
    'No hay mejor momento que ahora para profundizar tu relación con Dios. Establece un tiempo diario para este plan devocional y observa cómo tu vida espiritual florece.',
  boton: 'Comenzar día 1',
  volver: 'Volver a planes de lectura',
} as const
