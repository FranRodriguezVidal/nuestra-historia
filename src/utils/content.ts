// Contenido placeholder — sustituir por contenido real
import type { StorySection, Chapter, GalleryPhoto, Song, Note } from '../types';

export const STORY_SECTIONS: StorySection[] = [
  {
    id: 'instagram',
    title: 'Instagram',
    description: 'Aquí fue la primera vez que supe que tú existías.',
    icon: '/icons/instagram.svg',
    route: '/instagram',
    color: '#E1306C',
    isImage: true,
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    description: 'Aquí comenzamos a encajar las cosas y muchas historias, en la buena y en la mala.',
    icon: '/icons/whatsap.png',
    route: '/whatsapp',
    color: '#25D366',
    isImage: true,
  },
  {
    id: 'twitter',
    title: 'Twitter / X',
    description: 'Pensamientos en 280 caracteres.',
    icon: '/icons/twitter.svg',
    route: '/twitter',
    color: '#000000',
    isImage: true,
  },
  {
    id: 'blockblast',
    title: 'Block Blast!',
    description: 'Nuestras partidas y records favoritos.',
    icon: '/icons/blockblast.webp',
    route: '/blockblast',
    color: '#3B82F6',
    isImage: true,
  },

  {
    id: 'musica',
    title: 'Spotify',
    description: 'Nuestras canciones favoritas, dedicaciones y un recuerdo inolvidable en el Wanda con Bad Bunny.',
    icon: '/icons/spofity.webp',
    route: '/musica',
    color: '#1DB954',
    isImage: true,
  },

  {
    id: 'galeria',
    title: 'Galería',
    description: 'Un álbum de recuerdos que nunca olvidaré.',
    icon: '/icons/galeria.png',
    route: '/galeria',
    color: '#8B5CF6',
    isImage: true,
  },
  {
    id: 'notas',
    title: 'Notas',
    description:
      'Aquí donde escribo mini cartas, que te escribía incluso que no llegabas a leer y también compartimos nuestros planes y objetivos como el calendario.',
    icon: '/icons/notas.webp',
    route: '/notas',
    color: '#F59E0B',
    isImage: true,
  },

];

export const SAMPLE_CHAPTER: Chapter = {
  id: 'capitulo-1',
  number: 1,
  title: 'El comienzo',
  description: 'Así fue como todo empezó. Placeholder — añadir contenido real.',
  coverImage: undefined,
  theme: undefined,
  subchapters: [
    {
      id: 'sub-1-1',
      number: '1.1',
      title: 'El primer día',
      content: [
        {
          type: 'text',
          content:
            'Este es un texto de ejemplo para el primer subcapítulo. Aquí irá tu historia real. Recuerda sustituir este contenido por tus palabras y recuerdos.',
        },
        {
          type: 'quote',
          text: '"Las mejores historias son las que nunca planeamos escribir."',
          author: 'Placeholder',
        },
        {
          type: 'question',
          question: '¿Cuál de estos momentos recuerdas mejor?',
          options: ['La primera vez que hablamos', 'El primer encuentro', 'El primer mensaje'],
        },
      ],
    },
    {
      id: 'sub-1-2',
      number: '1.2',
      title: 'Los primeros mensajes',
      content: [
        {
          type: 'text',
          content:
            'Aquí irá el contenido del subcapítulo 1.2. Placeholder — sustituir por historia real.',
        },
        {
          type: 'vote',
          question: '¿Cuándo supiste que algo especial estaba pasando?',
          options: [
            { id: 'a', label: 'Desde el primer mensaje', image: '/icons/whatsap.png' },
            { id: 'b', label: 'Cuando nos vimos por primera vez', image: '/icons/galeria.png' },
            { id: 'c', label: 'Poco a poco', image: '/icons/blockblast.webp' },
          ],
        },
      ],
    },
  ],
};

export const SAMPLE_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-1',
    src: '/images/Fuerteventura_valla.jpeg',
    alt: 'Foto placeholder 1',
    date: '2026-07',
    caption: 'Fuerteventura',
  },
  {
    id: 'photo-2',
    src: '/images/Fuerteventura_lago.jpeg',
    alt: 'Foto Fuerteventura lago',
    date: '2026-07',
    caption: 'Fuerteventura',
  },
  {
    id: 'photo-3',
    src: '/images/Piscina_Fuerteventura.jpeg',
    alt: 'Foto piscina Fuerteventura',
    date: '2026-07',
    caption: 'En la pisci de la casa de Luu en Fuerteventura',
  },
  {
    id: 'photo-4',
    src: '/images/Fuerteventura_Guapa.jpeg',
    alt: 'Foto Fuerteventura playa',
    date: '2026-07',
    caption: 'Selfie con la guapa',
  },

    {
    id: 'photo-5',
    src: '/images/Fuerteventura_IMBECIL.jpeg',
    alt: 'Foto Fuerteventura imbecil',
    date: '2026-07',
    caption: 'Selfie con el imbecil',
  },

  {
    id: 'photo-6',  
    src: '/images/CUMPLE.jpeg',
    alt: 'Cumpleaños de Luuuchi',
    date: '2025-04-05',
    caption: 'TU CUMPLEAÑOS',
  },
  
    {
    id: 'photo-7',  
    src: '/images/CERCEDILLA.jpeg',
    alt: 'Cercedilla',
    date: '2025-12-08',
    caption: 'Día en Cercedilla',
  },
  {
    id: 'photo-8',  
    src: '/images/RIVAS.jpeg',
    alt: 'Rivas',
    date: '2025-05-18',
    caption: 'Día en Rivas',
  },
    {
    id: 'photo-9',  
    src: '/images/GOIKO.jpeg',
    alt: 'Goiko',
    date: '2025-12-14',
    caption: 'Día en Goiko',
  }
  ,
    {
    id: 'photo-10',
    src: '/images/QUEDADAS.jpeg',
    alt: 'Quedadas',
    date: '2024-02-03',
    caption: 'De quedadas',
  }
];

export const SAMPLE_SONGS: Song[] = [
  {
    id: 'song-1',
    title: 'Baile inolvidable',
    artist: 'Bad Bunny',
    coverSrc: '/images/baileinolvidable.jpg',
    date: '9 ene 2025',
    duration: '3:19',
    audioSrc: '/audio/Bad Bunny - BAILE INoLVIDABLE.mp3',
    note: 'Recuerdo inolvidable en el Wanda con Bad Bunny.',
  },
  {
    id: 'song-2',
    title: 'Superestrella',
    artist: 'Aitana',
    coverSrc: '/images/superestrella.jpg',
    date: '30 may 2024',
    duration: '3:02',
    audioSrc: '/audio/Aitana - SUPERESTRELLA.mp3',
    note: 'Una de esas canciones que me recuerda a ti y te la mando.',
  },
  {
    id: 'song-3',
    title: '6 de Febrero',
    artist: 'Aitana',
    coverSrc: '/images/aitana_6_de_febrero-portada.jpg',
    date: '6 may 2025',
    duration: '3:38',
    audioSrc: '/audio/Aitana - 6 De Febreros.mp3',
    note: 'La cancion que me dedicaste',
  },
  {
    id: 'song-4',
    title: 'Mil vidas',
    artist: 'Mora ft. Ryan Castro',
    coverSrc: '/images/milvidas.jpg',
    date: '17 may 2025',
    duration: '3:52',
    audioSrc: '/audio/Mora Ft. Ryan Castro - MIL VIDAS.mp3',
    note: 'Una de esas canciones que nos dedica y que me hace pensar en todo lo que hemos vivido juntos.',
  },
  {
    id: 'song-5',
    title: 'Aurora',
    artist: 'Mora ft. De La Rose',
    coverSrc: '/images/aurora.jpg',
    date: '20 jun 2025',
    duration: '3:29',
    audioSrc: '/audio/Mora Ft. De La Rose - AURORA.mp3',
    note: 'A veces tambien te he dedicado esta canción porque me recuerda a ti y a esos momentos tranquilos que compartimos.',
  },
  {
    id: 'song-dedicate',
    title: 'Dedicame',
    artist: 'Especial para ti',
    coverSrc: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?auto=format&fit=crop&w=500&q=80',
    date: 'Nuestra dedicación',
    duration: 'Especial',
    note: 'Elija la canción que quieras dedicarme o que sientas ahora mismo conmigo y escribe tu dedicatoria aquí si te apetece.',
  },
];

export const SAMPLE_NOTES: Note[] = [
  {
    id: 'note-24-07-26',
    title: 'Carta para luuuchii❤️‍🩹',
    content:
      'Hola luuuchii o amor, más bien a la única persona que diría miles apodos como mi tesoro, mi reina, mi jefa, o sea resumiendo mi todo, eres una persona muy importante para mí, mi pilar fundamental, una de mis pilares que sostiene mi vida, sin ti caería en pedazos, como ahora está agrietados…por el error que hice, un error q no se puede arreglar, un error que reconozco y que podría haber evitado, me arrepiento muchísimo, si tuviera una opción para retroceder el tiempo solo una vez, y no creas que arreglo en otro momento, sino en el aquel momento que no debería hacer y me arrepiento muchísimo, cada día pienso en eso, es como estuviera teniendo un post it en la frente con un superglue, contigo me siento súper feliz, super cómodo, super seguro, hasta que me encanta, sé que no debería hacer así, me encanta que sepas si estoy bien, mal, rayado, y tal, es vrd estos 5 años me he dado cuenta y aprendí muchas lecciones de ti y de la vida, para mí eres un referente, admiración, me encanta como me tratas, me encanta tu infinita paciencia conmigo q tienes y lo tendrás, incluso en aquel momento que hemos quedado por primera vez, me arrepiento de contestar la pregunta que me hiciste, es decir no quería contestar esa respuesta, además sé que estás muy dolida, sé que nuestro principal 3 puntos, uno de ellos he fallado, la confianza, he destrozado, después de todo eso, acabo destrozando con mi sentimiento, realmente estoy muy enamorado, te rogaría mil veces, incluso me a rodillo o me tumbo como los japoneses, sé que me dijiste que hablaremos y q no hay nada q hablar, \n\ntengo con el deseo de ganas de hablarte y contar todo lo q me siento, cada día pienso esos errores, q podría haber evitado, tmb en el aquel momento q más estupidez (liarme con esas dos personas que ya lo sabes qn es) eso tmb me dolí mucho, aun todavía me sigue doliendo en ambas cosas, y estoy dispuesto a pagar todo, estaré ahí siempre para cumplirlas me da igual unas condiciones o algo, eres muy importante para mí, yo estoy dispuesto a cuidarte, a estar a rh lado siempre en la malas y en las buenas tmb, y tmb quiero demostrarte que podemos seguir siendo una buena pareja como nos ha dicho Hugo y mert, además el día q nos vimos o más bien verme de entrenar ahí me encantabas como me tratabas, pido mil veces, lo q sea, arrepiento mucho, yo quiero arreglar porque hasta llega un punto que no se que poder demostrarte y que no me digas pesado o algo similar y podemos salir adelante y dejar las cosas, y seguimos, me encantaría pero me importa más que tú estés bien y que no estés dolida \n\nperdóname, vuelvo a repetir dame otra oportunidad una segunda oportunidad, para ti es una tercera oportunidad lo sé, y sé q a la tercera no es la vencida como tú decías ohhh la típica frase que no te va colar \n\nse q no te doy pena pero y si quieres creer que podemos seguir, dime qué condiciones o q puntos que ti debo cumplir, si me tengo q cambiar, lo cambiare, lo haré por ti, te quiero mucho (pd no te hagas la dura porfi)',
    date: '24/7/26',
  },
  {
    id: 'note-4-07-26',
    title: '4/7/26',
    content:
      'hola lucia, tú sabes que no soy esos chicos que se rinde fácilmente, repito por mis huevos q se puede, lucia te pido último empujón, estamos haciendo bien más bien tú lo estás haciendo de puta madre, yo cometí el error, fui estupido, fui gilipollas, fui débil, fui cobarde y todo, me gustaría q me dieses la última oportunidad, la tercera es la vencida, de vrd, seré más maduro, no voy a estar más rayado, te lo prometo a quien quieras, porfavor dame otra oportunidad te lo suplico de rodilla, tú y yo sabemos q tenemos una relación diferente que lo demás incluso muy bonita y rara, sé que te he hecho muchísimo daño, sé que la confianza es 0 o incluso en numero rojos, porfa intentemos, te prometo porfavor, dime qué cambio, dime lo q quieras, q lo cambiaré por ti, lo haré todo por ti, sé que te he decepcionado, sé que te has sentido tonta por darme otra oportunidad, de vrd la tercera vale mucho oro, porfa inténtanos, quiero que el mes de julio sea la mejor de nuestras vidas te lo prometo, yo jamás te mentiría, incluso lo sabes todito, me conoces perfectamente, aún más conociéndolo que no puedo vernos separados, de vrd yo siento q estamos destinados, solo q tu intentes, yo me encargo cambiarme todo, yo lo arreglo, yo haré todo, tú solo simplemente intentar, sin ningún confianza, soy yo el q tengo q pagar todos los errores, todos los cambios q tengo q hacer, estaré cuidándote, además me he sentido muy dolido y arrepentido, te confesé después de cagarla, espero poder cumplir entre la comunicación y la sinceridad, y la confianza la cague, lucia porfa dame otra oportunidad te lo suplico, piénsalo bn lucia, te quiero mucho, yo quiero hacerlo bien, de vrd, jamás te oculto, lo siento de vrd, dame otra oportunidad lucia',
    date: '4/7/26',
  },
  {
    id: 'note-30-06-26',
    title: '30/6/26',
    content:
      'textaco \n\nhola amor, ya sabes que a veces suelo hacer texto largo, quería responder pero antes de responder quería pensármelo muy bien, y me dormí, porque me sentía mal, cansancio y sueño, ahora mismo aún sigo viajando y nos falta 7-8 paradas por delante posiblemente 2-3 horas aprox, perdón por hacerte perdonar por segunda vez, dijiste que caigo en la presión, no solo de ágata, sino de sus amigos matthem y Laura, menos mal que ondrej no estaba dentro del ese plan que, ha estado intentando planear para follar, en la última noche, y obvio me huye de ellos, porque no para decirme has comprado los preservativos y tal, si quieres le puedes preguntar a Kevin total no te va mentir, que está todo planeado para que yo caiga, tú me dijiste que caigo fácil en la presión, yo en aquel estaba muy cansado, de vrd fue mi gran error, me dijiste q somos nada, y yo quería pensármelo que ya somos novios, y si tú y yo fuéramos novios no habría pasado, porque me sentiría más fuerte y que podía decir q no, q tengo novia y tal, pero claro ahora no somos novios, y obviamente quiero que lo seamos, entiendo q tenemos q ir poco a poco, y no cuide bien la confianza, de todo modo tendré que recuperar si o si por mis huevos, lo siento, quiero volver a intentarlo y te agradezco un montón de q hayamos intentar una y otra vez hasta miles veces, yo ahora me gustaría mucho de vrd, de poder quedar de vez cuando, obviamente dándote espacio y toda las cosa, sin sentirte presiones y tal, te sincero, quiero q seas mi novia ya de vrd, en plan se q estamos en proceso en algún momento tenia miedo o pensativos que pone a sentirme inseguro y yo no quiero, sabes de sobra que confío en ti, y me encanta de que como cuides, y quiero q sigamos así, y espero q no hayas sentido una carga más para ti o una atención más hacia a mi comparando en los últimos meses/semanas que el febrero/enero, además estoy dispuesto de cuidarte y de todo, quiero verte feliz, de vrd lo siento, soy un niñato, infiel, inútil, que no me merezco tanto, soy muy estupido a la hora tomar decisiones, perdóname de vrd',
    date: '30/6/26',
  },
  {
    id: 'note-07-05-26',
    title: '7/5/26',
    content:
      'Ánimos \n\nhola lucia, seguramente cuando vayas leer, vas a decir buenooo ya estamos fran el cartitas jajaj, sé que te da pereza leer un textaco pero merece pena, simplemente vengo q decirte una cosa, se que este mes va ser muy intenso para ti, y tmb vas a estar “desaparecida” y lo entiendo, es normal, simplemente quiero que te sientas un apoyo más, es decir ojalá pudiera desear suerte cada examen pero no se tan claro cuando lo tienes (se q no quieres decirme para que no te sientas agobiada y una presión encima) simplemente voy a estar aquí apoyándote, si después de algún examen querrás hablar, comentar, explotar, o soltar barbaridades lo q sea estaré ahí, no sé si te parece bn que un día después de un examen, voy a verte (no me enrollo tranqui, te doy alguna comidita, me das algo y te piras) y que te vaya muy bien el último día de las clases, y que te deseo mucha suerte a esa terrible cantidad de exámenes, voy a estar ahí siempre🙂‍↕️ \n\nánimo examen \n\nDar comida \n\nver abrazar y reloj \n\nánimos por si quiere desahogarse o necesitar algo',
    date: '7/5/26',
  },
  {
    id: 'note-09-04-26',
    title: '9/4/26',
    content:
      'Cumple \n\nmuchas felicidades, creo que ya me conoces, no te felicitaría así de forma, pero me gustaría agradecerte con un resumencito porque soy capaz de hacerte una carta jajaja, puede que en el texto exprese poco pero con voz o LSE expresaría más.\n\nte agradezco mucho, por las cosas q me haces, parece poco pero son muchas cosas, no solo por mi eh, tmb lo demás , he visto que has hecho muchas cosas a cambio de nada, y eso demuestra que tienes un gran corazón aunque te vea cabezona o con mala leche, pero en el fondo te queremos.\n\ntmb te agradezco mucho que estés ahí ayudando cuando estás mal estuviste siempre ahí aguantándome, de verdad no dejes ser así, no cambies nunca porfavor , me haces feliz, me haces reír, te sabes cuando miento, me conoces de sobra, gracias por sentirme o hacerme seguro  (se me sale lágrima mientras escribo por tu culpa jajaja) \n\nsé q me enrollo mucho, resumiendo gracias por todo de vrd, quiero y voy estar a tu lado, voy a estar apoyando con tus decisiones, con tus objetivos, con tus sueños/ deseos, espero seguir siendo tu compañero de viaje aunque discutimos o algo así siempre voy a estar ahí (siempre en las malas y en las buenas no te olvides) , ya q estás en una parte de mi corazón. \n\ny siento por insistir sobre el regalo personal, dímelo q quieres, es q te lo mereces, eres una chica increíble, no hay igual en este mundo, te quiero. \n\ngracias por todo luuuchii!❤️‍🩹 \n\nFran',
    date: '9/4/26',
  },
  {
    id: 'note-14-04-25',
    title: '14/4/25',
    content:
      'Para Luchi🫶🏻 \n\nHola Lucía, probablemente te dé pereza leer este textazo tan largo (perdón jejeje), pero esta vez es básicamente para darte las gracias. En algún momento ya te habré dado las gracias, pero aun así quería hacerlo de nuevo.\n\nPuedo decirte que eres una persona muy importante para mí. Aunque parezca mentira, has sido tú quien me ha enseñado (muchas cosas \n\ntanto buenas como malas) , lecciones valiosas que me han marcado. También podría decir que fuiste la persona que más tiempo me gustó… y, en algún momento, incluso llegué a enamorarme de ti.\n\nEs verdad que en algunos momentos te hice daño, incluso llegué a decepcionarte. No supe valorar ni aprovechar las oportunidades que me diste. Sé que no merezco que me las vuelvas a dar, pero aun así siento que debo esforzarme por recuperar esa oportunidad. Obviamente, te pido perdón por el daño que causé cuando no supe valorar lo que tenía. Me gustaría, a partir de ahora, poder recuperar y valorar esa oportunidad como se debe.\n\nTambién sé que muchas de mis acciones no estuvieron a la altura, nada que ver con las tuyas. Eso también pudo haberte decepcionado, y reconozco que no cumplí con el compromiso que teníamos.\n\nAdemás, sé que eres una persona complicada a veces (y lo digo con cariño), pero eso no importa. Quiero que sepas que siempre estaré ahí para apoyarte, para estar a tu lado cuando me necesites. Y, sobre todo, quiero darte las gracias porque tú estuviste ahí para mí cuando más lo necesitaba.\n\nTambién quiero agradecerte por todos estos años en los que estuvimos charlando. Me gustaría decirte que nuestra conversación siempre ha sido especial, diferente a cualquier otra. Hubo momentos en los que compartimos una confianza enorme… gracias a ti, incluso llegué a experimentar cosas que no se deberían (ya sabemos a qué nos referimos).\n\nY a pesar de las discusiones, siempre acabamos resolviéndolo de una forma u otra. Sabemos que, aunque pasen días o semanas sin hablar, al final algo (incluso un simple tuit) nos empuja a volver a conversar. Es como si algo nos dijera que no podemos estar mucho tiempo sin hablarnos.\n\nPor eso, gracias a ti una y mil veces por aguantar mis tonterías, mis mensajes, mis bromas, mi presencia… Al final eres tú quien me ha dado tantas lecciones y me ha enseñado lo que es la paciencia.\n\nSiempre te bromeo diciéndote que eres una millonaria, pero resulta que eres una millonaria de lecciones. Y eso vale mucho más \n\nTambién me gustaría pedirte un favor, algo que creo que sería bueno para nosotros. A pesar de nuestras discusiones o errores, me encantaría que nuestra relación (sea la que sea) tuviera unas pequeñas normas.\n\nLo primero, y más importante, es el respeto. Pero también quiero que siempre haya comunicación y sinceridad. Que si algo pasa o nos enteramos de algo, lo digamos tal cual es, sin rodeos.\n\nY sobre todo, que si alguna vez escucho algo sobre ti, que venga directamente a preguntártelo a ti, sin involucrar a terceras personas. Porque ya sabemos que cuando metemos a otros en el medio, siempre terminamos cargando con el marrón de cosas que no van con nosotros.\n\nNo sé si estarás de acuerdo, pero creo que esto nos haría mucho bien.\n\nY con esto ya estaría. Gracias por ser como eres, por mostrarte tal cual, con tu naturalidad, tus hábitos… esas cosas que me encanta conocer de ti. Y, por supuesto, yo también seguiré mostrando mi naturalidad contigo, sin filtros.\n\nObviamente, quiero seguir siendo amigos. Y bueno… más que amigos también podría ser, quién sabe. Pero para eso, que sea lo que surja… pues lo que tenga que surgir.\n\nY el amor… esa mierda maravillosa.\n\nTe aprecio muchísimo. Me cuesta decirlo, pero… te quiero.\n\nY de corazón, espero poder darte un abrazo sincero algún día.\n\n(Si se puede, un besito también… ya tú sabes jajaja).\n\nFran💕',
    date: '14/4/25',
  },
  {
    id: 'note-planes',
    title: 'Planes (compartido con Luuuchii❤️‍🩹)',
    content:
      'Planes \n\n- Ver atardecer\n\n- Cenar\n- Desayunar juntos\n- Dormir juntos\n\n- Viajar/escapada\n- Ver una peli juntos\n- Su pulsera\n- Funda\n- Comprar su collar\n- picnic sorpresa\n- Ir al cine\n- Cocinar juntos\n- Meses de comida extranjera\n- Feria\n- Ir a tiendas y pillar un libro para ella\n- Fotomatón\n- Helados kalua\n- Paseo nocturno (como el febrero)\n- Ir al mejorada\n- acompañar a la uni\n- comer mariscos\n- pijamas conjuntados\n- Trends TikToks',
    date: 'Planes',
  },
  { 
    id: 'note-manual',
    title: 'Perdon y oportunidad',
    content:
      'Bueno, lo primero de todo, yo tenia pensado hacerte una linda sorpresita de como agradecimientos y los recuerdos que hemos pasado juntos, notas, fotos, como nos conocimos y tal, solo tenia pensado hacerte, y no hacer pedirte otra oportunidad o rogarse pero...siempre hay una linea que se me escapara, lo primero de todo quiero pedirte perdon por hacerte daño no en sola esta ocasion sino en todas las ocasiones que te he hecho daño, tambien quiero pedirte perdon por no haber sabido valorar lo que tenia contigo, perdon por perder esa grandiosa oportunidad, y acabe muy mal, que con un no, no habria pasado nada, perdon por mostrarte mis malos actitudes en los ultimos dias y los dias ocasionados, y tambien pido perdon por ser muy insistente y rayarme mucho cuando es una cosa tonteria o mas bien una cosa bonita o positiva para mi, tambien pido perdon por no supe valorar esa oportunidad que me diste, y pido perdon por usar palabras si fueramos novios no habria pasado, pido perdon por usarlo y se que es muy feo y no debi decirte, pido perdon por romper la confianza que tenemos, y creo escribiria muchos perdones, incluso perdon por el celos que tuve cuando las cosas son logicas de no ponerme celos (ya sabes de sobra), tambien pido perdon por no cumplir las promesas, cuando debi callarme y no hablar mucho y ojala me dieses otra oportunidad, y trabajare mucho con si mismo, hare todo lo posible para demostrarte, quiero intentarlo de nuevo, se que es muy dificil para ti, para mi me he hecho mucho daño de que te he fallado y no he hecho las cosas bien, asumo el error, y aprenderme la leccion, y la verdad te estoy extrañando un monton y ya estaria, gracias por leer tooooooodo el texto, y se que te va costar leer todo con las ortografias que tengo y espero que te haya gustado. ',
    date: 'Perdones y oportunidades', 
  }
];
