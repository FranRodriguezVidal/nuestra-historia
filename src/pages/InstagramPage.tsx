// Sección Instagram
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { Vote } from '../components/Vote';
import { CommentBox } from '../components/CommentBox';
import { api } from '../services/api';
import styles from './sections.module.css';

const POSTS = [
  {
    id: '1',
    image: 'images/ceeponce.jpg',
    likes: 147,
    caption: 'Un chaval llamado Fran que estudiaba en el Ponce y que no sabía que iba a conocer a la persona más importante de su vida.',
    date: 'Hace más de 6 años',
  },
  {
    id: '2',
    image: 'images/gaudem.webp',
    likes: 89,
    caption: 'Cuando te vi en instagram por primera vez, no recuerdo si quien fue te seguia o me seguias tu a mi, pero recuerdo que me llamó la atención tu perfil, y descubri que eras la mejor amiga de Sheyla y me dio impresion porque en ese monento Sheyla tenia caracter y obviamente no llevamos bien, pero no se quien empezamos a hablar y me di cuenta que eres diferente a lo que me imaginaba y pense que ibas a tener en contra de mi, pero me equivoque y ahi empezamos a hablar mas.',
    date: 'Hace más de 6 años',
  },
  {
    id: '3',
    image: 'images/conoceme.jpg',
    likes: 203,
    caption: 'Cuando nos empezamos a hablar a menudo, y se que Sheyla te cuentaba cosas de mi y que no me hablaras o que me llevase o algo similar, pero tu te atreviste a hablarme y me diste la oportunidad de conocerte y ver que las cosas no eran como te la contaba Sheyla (salvo algunas cosas que ya sabes de sobra) y no solo paso contigo si no tambien con Sheila la morena pero no es el tema que hablamos, la protagonista eres tu y yo, y me alegro que me dieras la oportunidad de conocerte y es verdad cuando empezamos a conservar y a veces nos discutiamos pero se nos pasa y seguimos hablando por fotos casi todos los dias hasta somos capaz mandarnos fotos sin ningun texto mas de un dia y hasta que un dia...',
    date: 'Hace más de 6 años',
  },
  {
    id: '4',
    image: 'images/fotosprohibidas.jpg',
    likes: 312,
    caption: 'Nos atrevio a mandarnos fotos prohibidas y no sabia que si ibas encantar, pero si me acuerdo perfectamente que estaba en mi pueblo con un nervios muy grande, porque podrias hacer algo malo pero...no mantuvimos el secreto y fijate aun guardamos el secreto y confie mucho en ti, puede que haya sido una muestra de confianza entre nosotros, es verdad que un dia dijiste lo de verdad o reto en casa de Sheila morena y aun asi no se han enterado o no se ha quedado claro y aun asi mantenimos el secreto hasta el dia de hoy...increible.',
    date: 'Hace más de 6 años',
  },
  {
    id: '5',
    image: 'images/plazaespaña.jpg',
    likes: 312,
    caption: 'Este día fue especial porque nos vimos por primera vez y no sabia como iba a ser, y tenia nervios y no se si recordaras que tenia las manos sudadas y estuvimos hablando y tal, pero ese dia nunca olvidare que hemos quedado por primera vez a darnos un gran paseo hasta que tuvimos meter en una iglesia que no conociamos y oscura tambien jejeje, y ese dia me pregunaste, nunca olvide la pregunta que me hiciste y me arrepiento mucho de que no he respondido o lo que yo queria responder, por culpa del tiempo y de mi mente, la pregunta era que si creemos que podriamos llegar a ser algo mas, yo recuerdo que dije que no lo se, que nunca se sabe o algo asi similar, y me arrepineto mucho, porque si hubiera corregido esa respuesta que era UN SI GRANDE ',
    date: 'UN DIA ESPECIAL DE FEBRERO',
  },
    {
    id: '6',
    image: 'images/line5ingles.jpg',
    likes: 312,
    caption: 'Un mini ancedota de este dia, me has sorpendido mucho cuando hablaste con unos turistas ingles dando instrucciones de como llegar en el metro y yo dandote en español y tu traduciendolas, al terminar, me quede loco, flipado de ti, y eras una tia muy inteligente y me quede impresionado de ti, y me di cuenta que no estoy con una persona normal y tal, no me acuerdo mucho de este dia, porque ha sido una despedida espontanea y no se si nos hemos despedido con un piquito (si lo es, fuiste la primera persona en besar)',
    date: 'UN DIA ESPECIAL DE FEBRERO',
  },
      {
    id: '7',
    image: 'images/chatfotos.png',
    likes: 312,
    caption: 'Y aun asi seguimos hablando por fotos y tal, hasta que un dia nos intercambiamos el telefono o whatsapp y empezamos a hablar mas a menudo y nos conocimos mejor...y si algun dia podemos volver mandar fotos como ese chats',
    date: 'Hace más de 6 años',
  },
];

export function InstagramPage() {
  const navigate = useNavigate();
  
  const handleFinalVote = async (optionId: string) => {
    await api.sendVote({
      questionId: 'instagram-historia-pico',
      optionId,
    });
  };

  const handleFinalComment = async (text: string) => {
    await api.sendComment({
      sectionId: 'instagram',
      text,
    });
  };

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div className={styles.headerContent}>
            <img src="/icons/instagram.svg" alt="Instagram" className={styles.sectionIconImage} />
            <h1 className={styles.sectionTitle}>Instagram</h1>
            <p className={styles.sectionDesc}>Toda la historia que empezó todo aquí</p>
            <p className={styles.sectionDesc}>Aquí descubrí tu existencia y no sabía que ibas a ser la persona más importante en mi vida.</p>
          </div>
        </header>

        <main className={styles.content}>
          <h1 className={styles.sectionTitle}>Resumen de fotos</h1>
          {/* Cuadrícula estilo Instagram */}
          <div className={styles.igGrid}>
            {POSTS.map((post, i) => (
              <motion.div
                key={post.id}
                className={styles.igPost}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.02 }}
              >
                <img src={post.image} alt={post.caption} className={styles.igImage} loading="lazy" />
                <div className={styles.igOverlay}>
                  <span className={styles.igLikes}>♥ {post.likes}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Posts detallados */}
          <div className={styles.igPosts}>
            {POSTS.map((post, i) => (
              <motion.article
                key={`detail-${post.id}`}
                className={styles.igCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <img src={post.image} alt={post.caption} className={styles.igCardImage} loading="lazy" />
                <div className={styles.igCardBody}>
                  <p className={styles.igCaption}>{post.caption}</p>
                  <div className={styles.igMeta}>
                    <span className={styles.igDate}>{post.date}</span>
                    <span className={styles.igLikesSmall}>♥ {post.likes}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <Vote
            question="¿Es cierta esta historia y es verdad que nos dimos un pico ese día?"
            options={[
              { id: 'si-es-correcta', label: 'Si es correcta' },
              { id: 'no-es-correcta', label: 'No es correcta' },
              { id: 'no-me-acuerdo-bien', label: 'No me acuerdo bien' },
            ]}
            onVote={handleFinalVote}
          />

          <CommentBox
            prompt="Déjame tu opinión o comentario final de esta historia."
            onSubmit={handleFinalComment}
          />

          <button className={styles.viewResponsesButton} onClick={() => navigate('/respuestas')}>
            Ver respuestas guardadas
          </button>
        </main>
      </div>
    </PageTransition>
  );
}
