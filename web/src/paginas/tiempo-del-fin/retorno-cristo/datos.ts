/*
 * Lo que la página nueva añade a la vieja. No hay texto doctrinal propio: los versículos son Reina-Valera 1960
 * copiados de Bible Gateway (18 de diciembre de 2026).
 */
import type { Pasaje } from '../rvr1960'

export { DERECHOS_RVR1960 } from '../rvr1960'

/**
 * Citas del texto que se abren al tocarlas. La clave es la cita tal como aparece en la página; «25:31-46» y
 * «19:11-16» van sin el libro porque siguen a otra cita del mismo libro.
 */
export const VERSICULOS: Record<string, Pasaje> = {
  'Hechos 1:11': {
    cita: 'Hechos 1:11',
    versos: [
      {
        n: 11,
        texto:
          'los cuales también les dijeron: Varones galileos, ¿por qué estáis mirando al cielo? Este mismo Jesús, que ha sido tomado de vosotros al cielo, así vendrá como le habéis visto ir al cielo.',
      },
    ],
  },
  'Daniel 7:13-14': {
    cita: 'Daniel 7:13-14',
    versos: [
      {
        n: 13,
        texto:
          'Miraba yo en la visión de la noche, y he aquí con las nubes del cielo venía uno como un hijo de hombre, que vino hasta el Anciano de días, y le hicieron acercarse delante de él.',
      },
      {
        n: 14,
        texto:
          'Y le fue dado dominio, gloria y reino, para que todos los pueblos, naciones y lenguas le sirvieran; su dominio es dominio eterno, que nunca pasará, y su reino uno que no será destruido.',
      },
    ],
  },
  'Zacarías 14:4,9': {
    cita: 'Zacarías 14:4,9',
    versos: [
      {
        n: 4,
        texto:
          'Y se afirmarán sus pies en aquel día sobre el monte de los Olivos, que está en frente de Jerusalén al oriente; y el monte de los Olivos se partirá por en medio, hacia el oriente y hacia el occidente, haciendo un valle muy grande; y la mitad del monte se apartará hacia el norte, y la otra mitad hacia el sur.',
      },
      { n: 9, texto: 'Y Jehová será rey sobre toda la tierra. En aquel día Jehová será uno, y uno su nombre.' },
    ],
  },
  'Zacarías 14:4-9': {
    cita: 'Zacarías 14:4-9',
    versos: [
      {
        n: 4,
        texto:
          'Y se afirmarán sus pies en aquel día sobre el monte de los Olivos, que está en frente de Jerusalén al oriente; y el monte de los Olivos se partirá por en medio, hacia el oriente y hacia el occidente, haciendo un valle muy grande; y la mitad del monte se apartará hacia el norte, y la otra mitad hacia el sur.',
      },
      {
        n: 5,
        texto:
          'Y huiréis al valle de los montes, porque el valle de los montes llegará hasta Azal; huiréis de la manera que huisteis por causa del terremoto en los días de Uzías rey de Judá; y vendrá Jehová mi Dios, y con él todos los santos.',
      },
      { n: 6, texto: 'Y acontecerá que en ese día no habrá luz clara, ni oscura.' },
      {
        n: 7,
        texto:
          'Será un día, el cual es conocido de Jehová, que no será ni día ni noche; pero sucederá que al caer la tarde habrá luz.',
      },
      {
        n: 8,
        texto:
          'Acontecerá también en aquel día, que saldrán de Jerusalén aguas vivas, la mitad de ellas hacia el mar oriental, y la otra mitad hacia el mar occidental, en verano y en invierno.',
      },
      { n: 9, texto: 'Y Jehová será rey sobre toda la tierra. En aquel día Jehová será uno, y uno su nombre.' },
    ],
  },
  'Mateo 24:27': {
    cita: 'Mateo 24:27',
    versos: [
      {
        n: 27,
        texto:
          'Porque como el relámpago que sale del oriente y se muestra hasta el occidente, así será también la venida del Hijo del Hombre.',
      },
    ],
  },
  'Mateo 24:30-31': {
    cita: 'Mateo 24:30-31',
    versos: [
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
    ],
  },
  '25:31-46': {
    cita: 'Mateo 25:31-46',
    versos: [
      {
        n: 31,
        texto:
          'Cuando el Hijo del Hombre venga en su gloria, y todos los santos ángeles con él, entonces se sentará en su trono de gloria,',
      },
      {
        n: 32,
        texto:
          'y serán reunidas delante de él todas las naciones; y apartará los unos de los otros, como aparta el pastor las ovejas de los cabritos.',
      },
      { n: 33, texto: 'Y pondrá las ovejas a su derecha, y los cabritos a su izquierda.' },
      {
        n: 34,
        texto:
          'Entonces el Rey dirá a los de su derecha: Venid, benditos de mi Padre, heredad el reino preparado para vosotros desde la fundación del mundo.',
      },
      {
        n: 35,
        texto:
          'Porque tuve hambre, y me disteis de comer; tuve sed, y me disteis de beber; fui forastero, y me recogisteis;',
      },
      { n: 36, texto: 'estuve desnudo, y me cubristeis; enfermo, y me visitasteis; en la cárcel, y vinisteis a mí.' },
      {
        n: 37,
        texto:
          'Entonces los justos le responderán diciendo: Señor, ¿cuándo te vimos hambriento, y te sustentamos, o sediento, y te dimos de beber?',
      },
      { n: 38, texto: '¿Y cuándo te vimos forastero, y te recogimos, o desnudo, y te cubrimos?' },
      { n: 39, texto: '¿O cuándo te vimos enfermo, o en la cárcel, y vinimos a ti?' },
      {
        n: 40,
        texto:
          'Y respondiendo el Rey, les dirá: De cierto os digo que en cuanto lo hicisteis a uno de estos mis hermanos más pequeños, a mí lo hicisteis.',
      },
      {
        n: 41,
        texto:
          'Entonces dirá también a los de la izquierda: Apartaos de mí, malditos, al fuego eterno preparado para el diablo y sus ángeles.',
      },
      { n: 42, texto: 'Porque tuve hambre, y no me disteis de comer; tuve sed, y no me disteis de beber;' },
      {
        n: 43,
        texto:
          'fui forastero, y no me recogisteis; estuve desnudo, y no me cubristeis; enfermo, y en la cárcel, y no me visitasteis.',
      },
      {
        n: 44,
        texto:
          'Entonces también ellos le responderán diciendo: Señor, ¿cuándo te vimos hambriento, sediento, forastero, desnudo, enfermo, o en la cárcel, y no te servimos?',
      },
      {
        n: 45,
        texto:
          'Entonces les responderá diciendo: De cierto os digo que en cuanto no lo hicisteis a uno de estos más pequeños, tampoco a mí lo hicisteis.',
      },
      { n: 46, texto: 'E irán estos al castigo eterno, y los justos a la vida eterna.' },
    ],
  },
  'Lucas 21:25-28': {
    cita: 'Lucas 21:25-28',
    versos: [
      {
        n: 25,
        texto:
          'Entonces habrá señales en el sol, en la luna y en las estrellas, y en la tierra angustia de las gentes, confundidas a causa del bramido del mar y de las olas;',
      },
      {
        n: 26,
        texto:
          'desfalleciendo los hombres por el temor y la expectación de las cosas que sobrevendrán en la tierra; porque las potencias de los cielos serán conmovidas.',
      },
      { n: 27, texto: 'Entonces verán al Hijo del Hombre, que vendrá en una nube con poder y gran gloria.' },
      {
        n: 28,
        texto:
          'Cuando estas cosas comiencen a suceder, erguíos y levantad vuestra cabeza, porque vuestra redención está cerca.',
      },
    ],
  },
  'Tito 2:13': {
    cita: 'Tito 2:13',
    versos: [
      {
        n: 13,
        texto:
          'aguardando la esperanza bienaventurada y la manifestación gloriosa de nuestro gran Dios y Salvador Jesucristo,',
      },
    ],
  },
  '1 Tesalonicenses 4:13-18': {
    cita: '1 Tesalonicenses 4:13-18',
    versos: [
      {
        n: 13,
        texto:
          'Tampoco queremos, hermanos, que ignoréis acerca de los que duermen, para que no os entristezcáis como los otros que no tienen esperanza.',
      },
      {
        n: 14,
        texto:
          'Porque si creemos que Jesús murió y resucitó, así también traerá Dios con Jesús a los que durmieron en él.',
      },
      {
        n: 15,
        texto:
          'Por lo cual os decimos esto en palabra del Señor: que nosotros que vivimos, que habremos quedado hasta la venida del Señor, no precederemos a los que durmieron.',
      },
      {
        n: 16,
        texto:
          'Porque el Señor mismo con voz de mando, con voz de arcángel, y con trompeta de Dios, descenderá del cielo; y los muertos en Cristo resucitarán primero.',
      },
      {
        n: 17,
        texto:
          'Luego nosotros los que vivimos, los que hayamos quedado, seremos arrebatados juntamente con ellos en las nubes para recibir al Señor en el aire, y así estaremos siempre con el Señor.',
      },
      { n: 18, texto: 'Por tanto, alentaos los unos a los otros con estas palabras.' },
    ],
  },
  '2 Pedro 3:3-4': {
    cita: '2 Pedro 3:3-4',
    versos: [
      {
        n: 3,
        texto:
          'sabiendo primero esto, que en los postreros días vendrán burladores, andando según sus propias concupiscencias,',
      },
      {
        n: 4,
        texto:
          'y diciendo: ¿Dónde está la promesa de su advenimiento? Porque desde el día en que los padres durmieron, todas las cosas permanecen así como desde el principio de la creación.',
      },
    ],
  },
  'Apocalipsis 19:11-16': {
    cita: 'Apocalipsis 19:11-16',
    versos: [
      {
        n: 11,
        texto:
          'Entonces vi el cielo abierto; y he aquí un caballo blanco, y el que lo montaba se llamaba Fiel y Verdadero, y con justicia juzga y pelea.',
      },
      {
        n: 12,
        texto:
          'Sus ojos eran como llama de fuego, y había en su cabeza muchas diademas; y tenía un nombre escrito que ninguno conocía sino él mismo.',
      },
      { n: 13, texto: 'Estaba vestido de una ropa teñida en sangre; y su nombre es: EL VERBO DE DIOS.' },
      {
        n: 14,
        texto:
          'Y los ejércitos celestiales, vestidos de lino finísimo, blanco y limpio, le seguían en caballos blancos.',
      },
      {
        n: 15,
        texto:
          'De su boca sale una espada aguda, para herir con ella a las naciones, y él las regirá con vara de hierro; y él pisa el lagar del vino del furor y de la ira del Dios Todopoderoso.',
      },
      { n: 16, texto: 'Y en su vestidura y en su muslo tiene escrito este nombre: REY DE REYES Y SEÑOR DE SEÑORES.' },
    ],
  },
  '1 Tesalonicenses 4:16-17': {
    cita: '1 Tesalonicenses 4:16-17',
    versos: [
      {
        n: 16,
        texto:
          'Porque el Señor mismo con voz de mando, con voz de arcángel, y con trompeta de Dios, descenderá del cielo; y los muertos en Cristo resucitarán primero.',
      },
      {
        n: 17,
        texto:
          'Luego nosotros los que vivimos, los que hayamos quedado, seremos arrebatados juntamente con ellos en las nubes para recibir al Señor en el aire, y así estaremos siempre con el Señor.',
      },
    ],
  },
  'Apocalipsis 1:7': {
    cita: 'Apocalipsis 1:7',
    versos: [
      {
        n: 7,
        texto:
          'He aquí que viene con las nubes, y todo ojo le verá, y los que le traspasaron; y todos los linajes de la tierra harán lamentación por él. Sí, amén.',
      },
    ],
  },
  '19:11-16': {
    cita: 'Apocalipsis 19:11-16',
    versos: [
      {
        n: 11,
        texto:
          'Entonces vi el cielo abierto; y he aquí un caballo blanco, y el que lo montaba se llamaba Fiel y Verdadero, y con justicia juzga y pelea.',
      },
      {
        n: 12,
        texto:
          'Sus ojos eran como llama de fuego, y había en su cabeza muchas diademas; y tenía un nombre escrito que ninguno conocía sino él mismo.',
      },
      { n: 13, texto: 'Estaba vestido de una ropa teñida en sangre; y su nombre es: EL VERBO DE DIOS.' },
      {
        n: 14,
        texto:
          'Y los ejércitos celestiales, vestidos de lino finísimo, blanco y limpio, le seguían en caballos blancos.',
      },
      {
        n: 15,
        texto:
          'De su boca sale una espada aguda, para herir con ella a las naciones, y él las regirá con vara de hierro; y él pisa el lagar del vino del furor y de la ira del Dios Todopoderoso.',
      },
      { n: 16, texto: 'Y en su vestidura y en su muslo tiene escrito este nombre: REY DE REYES Y SEÑOR DE SEÑORES.' },
    ],
  },
  'Mateo 25:31': {
    cita: 'Mateo 25:31',
    versos: [
      {
        n: 31,
        texto:
          'Cuando el Hijo del Hombre venga en su gloria, y todos los santos ángeles con él, entonces se sentará en su trono de gloria,',
      },
    ],
  },
  '1 Tesalonicenses 5:2': {
    cita: '1 Tesalonicenses 5:2',
    versos: [
      { n: 2, texto: 'Porque vosotros sabéis perfectamente que el día del Señor vendrá así como ladrón en la noche;' },
    ],
  },
  '1 Corintios 15:52': {
    cita: '1 Corintios 15:52',
    versos: [
      {
        n: 52,
        texto:
          'en un momento, en un abrir y cerrar de ojos, a la final trompeta; porque se tocará la trompeta, y los muertos serán resucitados incorruptibles, y nosotros seremos transformados.',
      },
    ],
  },
  '1 Corintios 15:51-52': {
    cita: '1 Corintios 15:51-52',
    versos: [
      { n: 51, texto: 'He aquí, os digo un misterio: No todos dormiremos; pero todos seremos transformados,' },
      {
        n: 52,
        texto:
          'en un momento, en un abrir y cerrar de ojos, a la final trompeta; porque se tocará la trompeta, y los muertos serán resucitados incorruptibles, y nosotros seremos transformados.',
      },
    ],
  },
  '1 Tesalonicenses 4:13-17': {
    cita: '1 Tesalonicenses 4:13-17',
    versos: [
      {
        n: 13,
        texto:
          'Tampoco queremos, hermanos, que ignoréis acerca de los que duermen, para que no os entristezcáis como los otros que no tienen esperanza.',
      },
      {
        n: 14,
        texto:
          'Porque si creemos que Jesús murió y resucitó, así también traerá Dios con Jesús a los que durmieron en él.',
      },
      {
        n: 15,
        texto:
          'Por lo cual os decimos esto en palabra del Señor: que nosotros que vivimos, que habremos quedado hasta la venida del Señor, no precederemos a los que durmieron.',
      },
      {
        n: 16,
        texto:
          'Porque el Señor mismo con voz de mando, con voz de arcángel, y con trompeta de Dios, descenderá del cielo; y los muertos en Cristo resucitarán primero.',
      },
      {
        n: 17,
        texto:
          'Luego nosotros los que vivimos, los que hayamos quedado, seremos arrebatados juntamente con ellos en las nubes para recibir al Señor en el aire, y así estaremos siempre con el Señor.',
      },
    ],
  },
  '1 Tesalonicenses 4:17': {
    cita: '1 Tesalonicenses 4:17',
    versos: [
      {
        n: 17,
        texto:
          'Luego nosotros los que vivimos, los que hayamos quedado, seremos arrebatados juntamente con ellos en las nubes para recibir al Señor en el aire, y así estaremos siempre con el Señor.',
      },
    ],
  },
  'Filipenses 3:20-21': {
    cita: 'Filipenses 3:20-21',
    versos: [
      {
        n: 20,
        texto:
          'Mas nuestra ciudadanía está en los cielos, de donde también esperamos al Salvador, al Señor Jesucristo;',
      },
      {
        n: 21,
        texto:
          'el cual transformará el cuerpo de la humillación nuestra, para que sea semejante al cuerpo de la gloria suya, por el poder con el cual puede también sujetar a sí mismo todas las cosas.',
      },
    ],
  },
  '2 Corintios 5:10': {
    cita: '2 Corintios 5:10',
    versos: [
      {
        n: 10,
        texto:
          'Porque es necesario que todos nosotros comparezcamos ante el tribunal de Cristo, para que cada uno reciba según lo que haya hecho mientras estaba en el cuerpo, sea bueno o sea malo.',
      },
    ],
  },
  '1 Corintios 3:12-15': {
    cita: '1 Corintios 3:12-15',
    versos: [
      {
        n: 12,
        texto: 'Y si sobre este fundamento alguno edificare oro, plata, piedras preciosas, madera, heno, hojarasca,',
      },
      {
        n: 13,
        texto:
          'la obra de cada uno se hará manifiesta; porque el día la declarará, pues por el fuego será revelada; y la obra de cada uno cuál sea, el fuego la probará.',
      },
      { n: 14, texto: 'Si permaneciere la obra de alguno que sobreedificó, recibirá recompensa.' },
      {
        n: 15,
        texto:
          'Si la obra de alguno se quemare, él sufrirá pérdida, si bien él mismo será salvo, aunque así como por fuego.',
      },
    ],
  },
  '2 Tesalonicenses 2:8': {
    cita: '2 Tesalonicenses 2:8',
    versos: [
      {
        n: 8,
        texto:
          'Y entonces se manifestará aquel inicuo, a quien el Señor matará con el espíritu de su boca, y destruirá con el resplandor de su venida;',
      },
    ],
  },
  'Apocalipsis 19:19-21': {
    cita: 'Apocalipsis 19:19-21',
    versos: [
      {
        n: 19,
        texto:
          'Y vi a la bestia, a los reyes de la tierra y a sus ejércitos, reunidos para guerrear contra el que montaba el caballo, y contra su ejército.',
      },
      {
        n: 20,
        texto:
          'Y la bestia fue apresada, y con ella el falso profeta que había hecho delante de ella las señales con las cuales había engañado a los que recibieron la marca de la bestia, y habían adorado su imagen. Estos dos fueron lanzados vivos dentro de un lago de fuego que arde con azufre.',
      },
      {
        n: 21,
        texto:
          'Y los demás fueron muertos con la espada que salía de la boca del que montaba el caballo, y todas las aves se saciaron de las carnes de ellos.',
      },
    ],
  },
  'Mateo 25:31-46': {
    cita: 'Mateo 25:31-46',
    versos: [
      {
        n: 31,
        texto:
          'Cuando el Hijo del Hombre venga en su gloria, y todos los santos ángeles con él, entonces se sentará en su trono de gloria,',
      },
      {
        n: 32,
        texto:
          'y serán reunidas delante de él todas las naciones; y apartará los unos de los otros, como aparta el pastor las ovejas de los cabritos.',
      },
      { n: 33, texto: 'Y pondrá las ovejas a su derecha, y los cabritos a su izquierda.' },
      {
        n: 34,
        texto:
          'Entonces el Rey dirá a los de su derecha: Venid, benditos de mi Padre, heredad el reino preparado para vosotros desde la fundación del mundo.',
      },
      {
        n: 35,
        texto:
          'Porque tuve hambre, y me disteis de comer; tuve sed, y me disteis de beber; fui forastero, y me recogisteis;',
      },
      { n: 36, texto: 'estuve desnudo, y me cubristeis; enfermo, y me visitasteis; en la cárcel, y vinisteis a mí.' },
      {
        n: 37,
        texto:
          'Entonces los justos le responderán diciendo: Señor, ¿cuándo te vimos hambriento, y te sustentamos, o sediento, y te dimos de beber?',
      },
      { n: 38, texto: '¿Y cuándo te vimos forastero, y te recogimos, o desnudo, y te cubrimos?' },
      { n: 39, texto: '¿O cuándo te vimos enfermo, o en la cárcel, y vinimos a ti?' },
      {
        n: 40,
        texto:
          'Y respondiendo el Rey, les dirá: De cierto os digo que en cuanto lo hicisteis a uno de estos mis hermanos más pequeños, a mí lo hicisteis.',
      },
      {
        n: 41,
        texto:
          'Entonces dirá también a los de la izquierda: Apartaos de mí, malditos, al fuego eterno preparado para el diablo y sus ángeles.',
      },
      { n: 42, texto: 'Porque tuve hambre, y no me disteis de comer; tuve sed, y no me disteis de beber;' },
      {
        n: 43,
        texto:
          'fui forastero, y no me recogisteis; estuve desnudo, y no me cubristeis; enfermo, y en la cárcel, y no me visitasteis.',
      },
      {
        n: 44,
        texto:
          'Entonces también ellos le responderán diciendo: Señor, ¿cuándo te vimos hambriento, sediento, forastero, desnudo, enfermo, o en la cárcel, y no te servimos?',
      },
      {
        n: 45,
        texto:
          'Entonces les responderá diciendo: De cierto os digo que en cuanto no lo hicisteis a uno de estos más pequeños, tampoco a mí lo hicisteis.',
      },
      { n: 46, texto: 'E irán estos al castigo eterno, y los justos a la vida eterna.' },
    ],
  },
  'Joel 3:1-3': {
    cita: 'Joel 3:1-3',
    versos: [
      {
        n: 1,
        texto:
          'Porque he aquí que en aquellos días, y en aquel tiempo en que haré volver la cautividad de Judá y de Jerusalén,',
      },
      {
        n: 2,
        texto:
          'reuniré a todas las naciones, y las haré descender al valle de Josafat, y allí entraré en juicio con ellas a causa de mi pueblo, y de Israel mi heredad, a quien ellas esparcieron entre las naciones, y repartieron mi tierra;',
      },
      {
        n: 3,
        texto:
          'y echaron suertes sobre mi pueblo, y dieron los niños por una ramera, y vendieron las niñas por vino para beber.',
      },
    ],
  },
  'Apocalipsis 20:4-6': {
    cita: 'Apocalipsis 20:4-6',
    versos: [
      {
        n: 4,
        texto:
          'Y vi tronos, y se sentaron sobre ellos los que recibieron facultad de juzgar; y vi las almas de los decapitados por causa del testimonio de Jesús y por la palabra de Dios, los que no habían adorado a la bestia ni a su imagen, y que no recibieron la marca en sus frentes ni en sus manos; y vivieron y reinaron con Cristo mil años.',
      },
      {
        n: 5,
        texto:
          'Pero los otros muertos no volvieron a vivir hasta que se cumplieron mil años. Esta es la primera resurrección.',
      },
      {
        n: 6,
        texto:
          'Bienaventurado y santo el que tiene parte en la primera resurrección; la segunda muerte no tiene potestad sobre estos, sino que serán sacerdotes de Dios y de Cristo, y reinarán con él mil años.',
      },
    ],
  },
  'Isaías 11:1-16': {
    cita: 'Isaías 11:1-16',
    versos: [
      { n: 1, texto: 'Saldrá una vara del tronco de Isaí, y un vástago retoñará de sus raíces.' },
      {
        n: 2,
        texto:
          'Y reposará sobre él el Espíritu de Jehová; espíritu de sabiduría y de inteligencia, espíritu de consejo y de poder, espíritu de conocimiento y de temor de Jehová.',
      },
      {
        n: 3,
        texto:
          'Y le hará entender diligente en el temor de Jehová. No juzgará según la vista de sus ojos, ni argüirá por lo que oigan sus oídos;',
      },
      {
        n: 4,
        texto:
          'sino que juzgará con justicia a los pobres, y argüirá con equidad por los mansos de la tierra; y herirá la tierra con la vara de su boca, y con el espíritu de sus labios matará al impío.',
      },
      { n: 5, texto: 'Y será la justicia cinto de sus lomos, y la fidelidad ceñidor de su cintura.' },
      {
        n: 6,
        texto:
          'Morará el lobo con el cordero, y el leopardo con el cabrito se acostará; el becerro y el león y la bestia doméstica andarán juntos, y un niño los pastoreará.',
      },
      { n: 7, texto: 'La vaca y la osa pacerán, sus crías se echarán juntas; y el león como el buey comerá paja.' },
      {
        n: 8,
        texto:
          'Y el niño de pecho jugará sobre la cueva del áspid, y el recién destetado extenderá su mano sobre la caverna de la víbora.',
      },
      {
        n: 9,
        texto:
          'No harán mal ni dañarán en todo mi santo monte; porque la tierra será llena del conocimiento de Jehová, como las aguas cubren el mar.',
      },
      {
        n: 10,
        texto:
          'Acontecerá en aquel tiempo que la raíz de Isaí, la cual estará puesta por pendón a los pueblos, será buscada por las gentes; y su habitación será gloriosa.',
      },
      {
        n: 11,
        texto:
          'Asimismo acontecerá en aquel tiempo, que Jehová alzará otra vez su mano para recobrar el remanente de su pueblo que aún quede en Asiria, Egipto, Patros, Etiopía, Elam, Sinar y Hamat, y en las costas del mar.',
      },
      {
        n: 12,
        texto:
          'Y levantará pendón a las naciones, y juntará los desterrados de Israel, y reunirá los esparcidos de Judá de los cuatro confines de la tierra.',
      },
      {
        n: 13,
        texto:
          'Y se disipará la envidia de Efraín, y los enemigos de Judá serán destruidos. Efraín no tendrá envidia de Judá, ni Judá afligirá a Efraín;',
      },
      {
        n: 14,
        texto:
          'sino que volarán sobre los hombros de los filisteos al occidente, saquearán también a los de oriente; Edom y Moab les servirán, y los hijos de Amón los obedecerán.',
      },
      {
        n: 15,
        texto:
          'Y secará Jehová la lengua del mar de Egipto; y levantará su mano con el poder de su espíritu sobre el río, y lo herirá en sus siete brazos, y hará que pasen por él con sandalias.',
      },
      {
        n: 16,
        texto:
          'Y habrá camino para el remanente de su pueblo, el que quedó de Asiria, de la manera que lo hubo para Israel el día que subió de la tierra de Egipto.',
      },
    ],
  },
  'Mateo 24:36': {
    cita: 'Mateo 24:36',
    versos: [
      { n: 36, texto: 'Pero del día y la hora nadie sabe, ni aun los ángeles de los cielos, sino solo mi Padre.' },
    ],
  },
  'Mateo 24:32-33': {
    cita: 'Mateo 24:32-33',
    versos: [
      {
        n: 32,
        texto:
          'De la higuera aprended la parábola: Cuando ya su rama está tierna, y brotan las hojas, sabéis que el verano está cerca.',
      },
      { n: 33, texto: 'Así también vosotros, cuando veáis todas estas cosas, conoced que está cerca, a las puertas.' },
    ],
  },
  'Lucas 21:29-31': {
    cita: 'Lucas 21:29-31',
    versos: [
      { n: 29, texto: 'También les dijo una parábola: Mirad la higuera y todos los árboles.' },
      { n: 30, texto: 'Cuando ya brotan, viéndolo, sabéis por vosotros mismos que el verano está ya cerca.' },
      {
        n: 31,
        texto: 'Así también vosotros, cuando veáis que suceden estas cosas, sabed que está cerca el reino de Dios.',
      },
    ],
  },
  'Mateo 24:5, 24': {
    cita: 'Mateo 24:5, 24',
    versos: [
      { n: 5, texto: 'Porque vendrán muchos en mi nombre, diciendo: Yo soy el Cristo; y a muchos engañarán.' },
      {
        n: 24,
        texto:
          'Porque se levantarán falsos Cristos, y falsos profetas, y harán grandes señales y prodigios, de tal manera que engañarán, si fuere posible, aun a los escogidos.',
      },
    ],
  },
  'Mateo 24:6-7': {
    cita: 'Mateo 24:6-7',
    versos: [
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
    ],
  },
  'Mateo 24:7': {
    cita: 'Mateo 24:7',
    versos: [
      {
        n: 7,
        texto:
          'Porque se levantará nación contra nación, y reino contra reino; y habrá pestes, y hambres, y terremotos en diferentes lugares.',
      },
    ],
  },
  'Lucas 21:11': {
    cita: 'Lucas 21:11',
    versos: [
      {
        n: 11,
        texto:
          'y habrá grandes terremotos, y en diferentes lugares hambres y pestilencias; y habrá terror y grandes señales del cielo.',
      },
    ],
  },
  'Mateo 24:9': {
    cita: 'Mateo 24:9',
    versos: [
      {
        n: 9,
        texto:
          'Entonces os entregarán a tribulación, y os matarán, y seréis aborrecidos de todas las gentes por causa de mi nombre.',
      },
    ],
  },
  '2 Tesalonicenses 2:3': {
    cita: '2 Tesalonicenses 2:3',
    versos: [
      {
        n: 3,
        texto:
          'Nadie os engañe en ninguna manera; porque no vendrá sin que antes venga la apostasía, y se manifieste el hombre de pecado, el hijo de perdición,',
      },
    ],
  },
  '2 Timoteo 3:1-5': {
    cita: '2 Timoteo 3:1-5',
    versos: [
      { n: 1, texto: 'También debes saber esto: que en los postreros días vendrán tiempos peligrosos.' },
      {
        n: 2,
        texto:
          'Porque habrá hombres amadores de sí mismos, avaros, vanagloriosos, soberbios, blasfemos, desobedientes a los padres, ingratos, impíos,',
      },
      {
        n: 3,
        texto: 'sin afecto natural, implacables, calumniadores, intemperantes, crueles, aborrecedores de lo bueno,',
      },
      { n: 4, texto: 'traidores, impetuosos, infatuados, amadores de los deleites más que de Dios,' },
      { n: 5, texto: 'que tendrán apariencia de piedad, pero negarán la eficacia de ella; a estos evita.' },
    ],
  },
  'Mateo 24:14': {
    cita: 'Mateo 24:14',
    versos: [
      {
        n: 14,
        texto:
          'Y será predicado este evangelio del reino en todo el mundo, para testimonio a todas las naciones; y entonces vendrá el fin.',
      },
    ],
  },
  'Apocalipsis 13:16-17': {
    cita: 'Apocalipsis 13:16-17',
    versos: [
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
    ],
  },
  '1 Juan 3:3': {
    cita: '1 Juan 3:3',
    versos: [
      { n: 3, texto: 'Y todo aquel que tiene esta esperanza en él, se purifica a sí mismo, así como él es puro.' },
    ],
  },
  'Marcos 13:33': {
    cita: 'Marcos 13:33',
    versos: [{ n: 33, texto: 'Mirad, velad y orad; porque no sabéis cuándo será el tiempo.' }],
  },
  'Romanos 8:18': {
    cita: 'Romanos 8:18',
    versos: [
      {
        n: 18,
        texto:
          'Pues tengo por cierto que las aflicciones del tiempo presente no son comparables con la gloria venidera que en nosotros ha de manifestarse.',
      },
    ],
  },
  '2 Corintios 4:17': {
    cita: '2 Corintios 4:17',
    versos: [
      {
        n: 17,
        texto:
          'Porque esta leve tribulación momentánea produce en nosotros un cada vez más excelente y eterno peso de gloria;',
      },
    ],
  },
}

/**
 * 1 Juan 2:28 no seguía la Reina-Valera 1960. Por decisión del usuario (18 de diciembre de 2026) se muestra en
 * RVR1960, como en base profética; las citas cortas dentro de los párrafos quedan como estaban.
 */
export const CORRECCIONES_RVR1960: Record<string, { antes: string; ahora: string }> = {
  '1 Juan 2:28': {
    antes:
      'Y ahora, hijitos, permaneced en él, para que cuando se manifieste, tengamos confianza, y no seamos avergonzados delante de él en su venida.',
    ahora:
      'Y ahora, hijitos, permaneced en él, para que cuando se manifieste, tengamos confianza, para que en su venida no nos alejemos de él avergonzados.',
  },
}

/** Dónde pone el rapto cada postura, con las palabras de su propia descripción. */
export const MOMENTO_DEL_RAPTO: Record<string, { lugar: 'antes' | 'mitad' | 'final'; palabras: string }> = {
  Pretribulacionismo: { lugar: 'antes', palabras: 'antes de la gran tribulación' },
  Mesotribulacionismo: { lugar: 'mitad', palabras: 'a mitad de la tribulación' },
  Postribulacionismo: { lugar: 'final', palabras: 'al final de este período' },
}

/** Enlace propio de cada pregunta frecuente, en el mismo orden que la página vieja. */
export const ANCLAS_PREGUNTAS = ['rapto', 'fecha', 'dos-venidas', 'juicio-y-misericordia'] as const
