import { motion } from 'framer-motion';
import { jsPDF } from 'jspdf';
import { SAMPLE_NOTES, SAMPLE_SONGS, STORY_SECTIONS } from '../../utils/content';
import styles from './PdfButton.module.css';

const STORY_OVERVIEW = STORY_SECTIONS.map(
  (section) => `${section.title}: ${section.description}`
).join('\n\n');

const INSTAGRAM_TEXT = [
  '1. Un chaval llamado Fran que estudiaba en el Ponce y que no sabía que iba a conocer a la persona más importante de su vida.',
  '2. Cuando te vi en instagram por primera vez, no recuerdo si quien fue te seguia o me seguias tu a mi, pero recuerdo que me llamó la atención tu perfil, y descubri que eras la mejor amiga de Sheyla y me dio impresion porque en ese monento Sheyla tenia caracter y obviamente no llevamos bien, pero no se quien empezamos a hablar y me di cuenta que eres diferente a lo que me imaginaba y pense que ibas a tener en contra de mi, pero me equivoque y ahi empezamos a hablar mas.',
  '3. Cuando nos empezamos a hablar a menudo, y se que Sheyla te cuentaba cosas de mi y que no me hablaras o que me llevase o algo similar, pero tu te atreviste a hablarme y me diste la oportunidad de conocerte y ver que las cosas no eran como te la contaba Sheyla (salvo algunas cosas que ya sabes de sobra) y no solo paso contigo si no tambien con Sheila la morena pero no es el tema que hablamos, la protagonista eres tu y yo, y me alegro que me dieras la oportunidad de conocerte y es verdad cuando empezamos a conservar y a veces nos discutiamos pero se nos pasa y seguimos hablando por fotos casi todos los dias hasta somos capaz mandarnos fotos sin ningun texto mas de un dia y hasta que un dia...',
  '4. Nos atrevio a mandarnos fotos prohibidas y no sabia que si ibas encantar, pero si me acuerdo perfectamente que estaba en mi pueblo con un nervios muy grande, porque podrias hacer algo malo pero...no mantuvimos el secreto y fijate aun guardamos el secreto y confie mucho en ti, puede que haya sido una muestra de confianza entre nosotros, es verdad que un dia dijiste lo de verdad o reto en casa de Sheila morena y aun asi no se han enterado o no se ha quedado claro y aun asi mantenimos el secreto hasta el dia de hoy...increible.',
  '5. Este día fue especial porque nos vimos por primera vez y no sabia como iba a ser, y tenia nervios y no se si recordaras que tenia las manos sudadas y estuvimos hablando y tal, pero ese dia nunca olvidare que hemos quedado por primera vez a darnos un gran paseo hasta que tuvimos meter en una iglesia que no conociamos y oscura tambien jejeje, y ese dia me pregunaste, nunca olvide la pregunta que me hiciste y me arrepiento mucho de que no he respondido o lo que yo queria responder, por culpa del tiempo y de mi mente, la pregunta era que si creemos que podriamos llegar a ser algo mas, yo recuerdo que dije que no lo se, que nunca se sabe o algo asi similar, y me arrepineto mucho, porque si hubiera corregido esa respuesta que era UN SI GRANDE.',
  '6. Un mini ancedota de este dia, me has sorpendido mucho cuando hablaste con unos turistas ingles dando instrucciones de como llegar en el metro y yo dandote en español y tu traduciendolas, al terminar, me quede loco, flipado de ti, y eras una tia muy inteligente y me quede impresionado de ti, y me di cuenta que no estoy con una persona normal y tal, no me acuerdo mucho de este dia, porque ha sido una despedida espontanea y no se si nos hemos despedido con un piquito (si lo es, fuiste la primera persona en besar).',
  '7. Y aun asi seguimos hablando por fotos y tal, hasta que un dia nos intercambiamos el telefono o whatsapp y empezamos a hablar mas a menudo y nos conocimos mejor...y si algun dia podemos volver mandar fotos como ese chats.',
  '8. Fuerteventura, ese viaje me hizo darme cuenta de que contigo cada sitio parece especial. No fue solo playa ni calor, fue sentir que por fin estaba en un lugar donde yo quería quedarme mucho más tiempo, contigo. Ese viaje lo guardo en mi memoria como uno de los mejores.',
  '9. Rivas. Un día normal que terminó siendo uno de esos momentos que te recuerdan por qué te gusta tanto estar con ella. Te miro, escucho y me doy cuenta de que cada cosa que hacemos se queda grabada en mi cabeza y me hace volver a pensar en lo bien que se siente estar contigo.',
  '10. Tu cumpleaños. La verdad es que ese día vi lo mucho que me importas y lo feliz que me hacía verte sonreír. Cada detalle, cada gesto, cada segundo contigo lo quiero guardar porque no hay nada que se compare con la sensación de estar a tu lado y verte feliz.',
  '11. Cercedilla fue ese día donde todo se sintió más relajado, más bonito, más tú. Esos paseos, esas conversaciones, esa tranquilidad, sin saber muy bien como, se volvieron recuerdo de algo bonito y cercano. Siempre me quedo con esa sensación de que contigo el tiempo pasa bien.'
].join('\n\n');

const WHATSAPP_TEXT = [
  '1. Luuuchii❤️‍🩹 una cosa que quiero decirte',
  '2. bueeeno, si es sobre de amor, olvidate eh',
  '3. jajaj, bueno si un poco',
  '4. anda anda tira de paseo',
  '5. Evidente no voy a copiar y pegar toda la conversación, pero si te dire algunas palabrillas, bueno varios parrafos',
  '6. Escribiendo...',
  '7. joer por si que esta largo el texto',
  '8. Aquí, en esos casi 6 años, ese chat literalmente es un libro, lleno de todo tipo de cosas, incluso secretos de otra persona que nos podrían meter en la cárcel, nah, algunas cosillas que hemos pasado como por ejemplo criticar, contar chismes, pero bueno, lo importante es que hemos encajado las cosas y muchas historias, en la buena y en la mala.',
  '9. Además, también en este mensaje quiero agradecerte esos 5 o 6 años o incluso más, hemos pasado muchísimas cosas, obviamente quiero agradecerte por estos años que has estado apoyándome, incluso se podría decir protegiéndome, hiciste cosas por mí (No olvidaré lo de Rivas, me has sorprendido y las cosas que has hecho por mí), sé que me dijiste que eres una chica difícil y te cuesta mucho mostrar el cariño o expresar algo así, pero con el tiempo te entiendo, sé cuándo me muestras el cariño, también agradezco cuando estoy mal y siempre estás ahí pendiente cuando estabas lidiando con varias cosas, de verdad eres una gran persona ❤️',
  '10. No olvidaré los buenos momentos que hemos pasado, por ejemplo Cercedilla, en La Gavia (perdón, éramos casi algo), pero te diré momentos que hemos compartido, como por ejemplo tu cumpleaños sorpresa, Parque de Atracciones, 100 Montaditos, da igual si estamos solos o con amigos, contigo siempre me lo paso muy bien, aunque los últimos días no fueron tan bien, pero asumo que es mi culpa por no poner bien el humor y espero que podamos compartir más momentos contigo, contigo siempre aprendo muchas cosas, cada día aprendo más, me das muchas lecciones, broncas bien merecidas, sin ti podría ser otra persona o distinta, obviamente me queda mucho por mejorar, y gracias por todo.',
  '11. joder vaya textazo, me da pereza leer eh',
  '12. jajaja bueno, espero que te guste, ah y no me olvido de las videollamadas que hacíamos, de verdad en algunas videollamadas habíamos llegado a hablar conversaciones profundas pero bonitas jejej',
  '13. Y te quiero decir también que aunque a veces no lo dijera bien, yo siempre me he sentido muy cómodo contigo, más de lo que me gustaría admitir. Hay cosas con las que no necesito explicar nada porque tú ya me entiendes. Eso es raro y precioso a la vez.',
  '14. jaaaa, eso suena a que me quieres poner más nerviosa todavía',
  '15. No te preocupes, solo te lo digo porque es verdad. Hay momentos en los que me das más calma que nadie y en otros me haces sentir que el mundo está bien. Eso también me importa más de lo que parece.',
  '16. mira que eres pesado...',
  '17. Lo sé, pero me gusta decirte las cosas cuando las siento. Y aunque no siempre lo diga bien, por dentro me acuerdo de cada conversación, cada detalle, cada momento raro que hemos vivido y me hace pensar que esto no es casualidad.',
  '18. Si algo me ha quedado claro es que contigo la historia no es un simple “nos conocimos”, sino más bien un montón de cosas que se fueron encajando poquito a poco y que terminaron haciendo que valiera la pena seguir hablando, seguir quedando y seguir creyendo en nosotros.'
].join('\n\n');

const TWITTER_TEXT = [
  'Tweet 1 — @franrodrividal: puede o parezca una tontería usar esa red social, pero es un medio muy bueno para nosotros donde expresamos sentimientos y pensamientos, y asi podremos saber que sentimos y poder tratar aunque deberiamos ser directos y hablarlo, pero bueno aun asi, podemos saber como esta, y asi estamos dispuestos a preguntarle y tratar el asunto.',
  'Tweet 2 — @luuizquierdoo: fran me tienes fritooo 🍳',
  'Tweet 3 — @franrodrividal: y creo que no solo eso, sino que tambien es mandar indirectas o necesidades que nosotros no nos atrevamos a decirlo o que la otra persona que quiera sepa que es lo que queremos decir, y asi podemos ayudarnos y tratar el asunto.',
  'Tweet 4 — @luuizquierdoo: porfin me he puesto morena ☀️',
  'Tweet 5 — @franrodrividal: y obvio no siempre es solo para nosotros, sino expresar lo que nos apetezca (disculpa por el ego jejej)😅',
  'Tweet 6 — @luuizquierdoo: espero que me invites un dia a una cenita chicken roast 🍔🐔',
  'Tweet 7 — @franrodrividal: pero no nos olvidemos que estuvimos una semana sin hablar y por el twitter nos mandamos indirectas (que me hable o que te hable o sea hablamos jajaj) y nos dimos cuenta de que no nos gustaba estar asi, y que nos teniamos que hablar y tratar el asunto, y asi fue, y por eso es un medio muy bueno para nosotros.',
  'Tweet 8 — @luuizquierdoo: bueno que opinas tu de todo esto? 🤔',
  'Tweet 9 — @franrodrividal: creo que la gente no se da cuenta de lo importante que es hablar sin rodeos, pero con ella siempre intento hacerlo bien porque si algo me ha enseñado es que no todo tiene que ser perfecto para que signifique mucho.',
  'Tweet 10 — @luuizquierdoo: y si te digo que a veces me gusta que te vuelvas un poco pesado? no sé, porque a veces también me hace sentir que me tienes en cuenta 😌',
  'Tweet 11 — @franrodrividal: no me hagas caso, pero yo si sé que contigo siempre me dejo llevar un poco más, y no quiero que eso se convierta en una mentira ni en una excusa. quiero que sepas de verdad lo que siento.',
  'Tweet 12 — @luuizquierdoo: y aun así, no puedo evitar recordarte que me das igual cuando me haces pataleta por un chiste y luego me haces reír con una tontería. eso también cuenta.',
  'Tweet 13 — @franrodrividal: a veces la mejor explicación es un simple “te echo de menos” y no más, porque no siempre hace falta ser poético para que signifique algo verdad.'
].join('\n\n');

const BLOCKBLAST_TEXT = [
  'Mis puntos son... 477.112...vale aun me ganas, pero ya te alcanzare.',
  'Bolos: Es verdad que ya hemos jugado pero nunca un 1vs1...',
  'Billar: Jajaja, se que odias, por lo menos una partida porfis porfis.',
  'Futbol: Sisisi tal cual como has leido, hay que echar una pachanga todo el mundo dices que eres buena, es cierto que pateas bien, ¿pero pa cuando jugamos juntos?',
  'Nintendo switch: Tenemos la nintendo, pero nunca hemos jugado 1 vs 1 o juegos similares en la consola.',
  'Cartas de Holanda: Eres buenisima jugandolas, quiero mi revancha y poder ganarte.',
  'Te toca a ti: Bueno te toca a ti, propone algo, el que quieras, venga di una anda.',
  'Paseo + mini reto: Que sepas que yo también quiero competir contigo en algo absurdo, como quien se la juega por una cena o por un premio tonto, porque a veces lo más bonito es esa tontería entre los dos.',
  'Quedada en grupo: Creo que la mejor rivalidad es la que se hace con risas, porque aunque compitamos, me gusta más cuando estamos los dos en la misma sintonía y nos reímos como si fuera una partida sin fin.',
  'El siguiente objetivo: Ahora quiero que lo siguiente sea algo más serio: que el siguiente reto no sea solo un juego, sino otra forma de demostrar que queremos seguir haciendo cosas juntos y que no se nos va a olvidar cómo se disfruta estando así.'
].join('\n\n');

const MUSIC_TEXT = SAMPLE_SONGS.map(
  (song) => `${song.title} — ${song.artist}${song.date ? ` (${song.date})` : ''}${song.note ? `\n${song.note}` : ''}`
).join('\n\n');

const NOTES_TEXT = SAMPLE_NOTES.map(
  (note) => `${note.title} (${note.date})\n${note.content}`
).join('\n\n');

const COVER_TEXT = 'Nuestra historia\nUn recuerdo de todo lo vivido juntos.';

export function PdfButton() {
  const handleClick = () => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 48;
    let cursorY = 72;

    const addSection = (title: string, text: string, options?: { largeTitle?: boolean }) => {
      const largeTitle = options?.largeTitle ?? false;

      if (cursorY > pageHeight - 120) {
        doc.addPage();
        cursorY = 72;
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(largeTitle ? 22 : 16);
      doc.text(title, margin, cursorY);
      cursorY += largeTitle ? 28 : 24;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);

      const paragraphs = text.split(/\n\s*\n/).filter((paragraph) => paragraph.trim().length > 0);

      paragraphs.forEach((paragraph) => {
        const lines = doc.splitTextToSize(paragraph.trim(), pageWidth - margin * 2);

        lines.forEach((line: string) => {
          if (cursorY > pageHeight - 48) {
            doc.addPage();
            cursorY = 72;
          }

          doc.text(line, margin, cursorY);
          cursorY += 14;
        });

        cursorY += 8;
      });
    };

    doc.setFillColor(246, 214, 218);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    doc.setTextColor(63, 38, 52);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(30);
    doc.text('Nuestra historia', margin, 140);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(16);
    doc.text('Un recuerdo de todo lo vivido juntos', margin, 176);

    doc.setFontSize(12);
    const coverLines = doc.splitTextToSize(COVER_TEXT, pageWidth - margin * 2);
    doc.text(coverLines, margin, 240);

    doc.setDrawColor(108, 84, 92);
    doc.line(margin, 280, pageWidth - margin, 280);

        const chapters = [
      { title: 'Índice', text: STORY_OVERVIEW },
      { title: 'Instagram', text: INSTAGRAM_TEXT },
      { title: 'WhatsApp', text: WHATSAPP_TEXT },
      { title: 'Twitter / X', text: TWITTER_TEXT },
      { title: 'Block Blast!', text: BLOCKBLAST_TEXT },
      { title: 'Spotify', text: MUSIC_TEXT },
      { title: 'Galería', text: 'Un álbum de recuerdos que nunca olvidaré.\n\nFotografías, momentos, caras, miradas y recuerdos que hablan por sí solos: cada imagen guarda una historia y cada una de ellas cuenta algo de lo que hemos vivido.' },
      { title: 'Notas', text: NOTES_TEXT },
      { title: 'Cierre', text: 'Gracias por todas las fotos, por todos los momentos, por todos los recuerdos que nunca olvidaré.\n\nGracias por ser tú, por la forma en la que me haces sentir y por todo lo que hemos compartido. Te quiero.' },
    ];

        const addPageNumber = (pageNumber: number) => {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);
          doc.setTextColor(96, 78, 86);
          doc.text(String(pageNumber), pageWidth - margin, pageHeight - 24, { align: 'right' });
        };

        const addBookDivider = (y: number) => {
          doc.setDrawColor(125, 96, 108);
          doc.setLineWidth(0.75);
          doc.line(margin, y, pageWidth - margin, y);
        };

        doc.setFillColor(250, 239, 242);
        doc.rect(0, 0, pageWidth, pageHeight, 'F');
        doc.setTextColor(54, 38, 46);
        doc.setFont('times', 'bold');
        doc.setFontSize(30);
        doc.text('Nuestra historia', margin, 150);
        doc.setFont('times', 'italic');
        doc.setFontSize(16);
        doc.text('Libro de recuerdos', margin, 184);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(11);
        const coverBlurb = doc.splitTextToSize('Un recuerdo de todo lo vivido juntos.', pageWidth - margin * 2);
        doc.text(coverBlurb, margin, 222);
        addBookDivider(260);
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(12);
        doc.text('Hecho con cariño, con memoria y con todo lo que no queremos olvidar.', margin, 286);
        addPageNumber(1);

        doc.addPage();
        cursorY = 72;
        let pageIndex = 2;

        chapters.forEach((chapter, chapterIndex) => {
          if (chapterIndex > 0) {
            addBookDivider(cursorY - 18);
          }

          addSection(chapter.title, chapter.text, { largeTitle: chapter.title === 'Índice' });
          addPageNumber(pageIndex);
          pageIndex += 1;

          if (pageIndex > 2 && chapterIndex < chapters.length - 1) {
            doc.addPage();
            cursorY = 72;
          }
        });

        doc.save('nuestra-historia.pdf');
  };

  return (
    <div className={styles.wrapper}>
      <motion.button
        className={styles.button}
        onClick={handleClick}
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className={styles.icon}>📄</span>
        <span>Descargar nuestra historia en PDF</span>
      </motion.button>
      <p className={styles.note}>
        El PDF puede servir como recuerdo, pero la web es recomendada porque es más cómoda, más visual, más interactiva y mejor para vivir la historia en detalle.
      </p>
    </div>
  );
}
