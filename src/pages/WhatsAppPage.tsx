// Sección WhatsApp — conversación narrativa
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { CommentBox } from '../components/CommentBox';
import { api } from '../services/api';
import styles from './sections.module.css';

const MESSAGES = [
  { id: '1', from: 'them', text: 'Luuuchii❤️‍🩹 una cosa que quiero decirte', time: '18:42', date: 'Hace mucho tiempo' },
  { id: '2', from: 'me', text: 'bueeeno, si es sobre de amor, olvidate eh', time: '18:43', date: '' },
  { id: '3', from: 'them', text: 'jajaj, bueno si un poco', time: '18:45', date: '' },
  { id: '4', from: 'me', text: 'anda anda tira de paseo', time: '18:46', date: '' },
  { id: '5', from: 'them', text: 'Evidente no voy a copiar y pegar toda la conversación, pero si te dire algunas palabrillas, bueno varios parrafos', time: '18:47', date: '' },
  { id: '6', from: 'them', text: 'Escribiendo...', time: '18:48', date: '' },
  { id: '7', from: 'me', text: 'joer por si que esta largo el texto', time: '18:49', date: '' },
  {
    id: '8',
    from: 'them',
    text: 'Aquí, en esos casi 6 años, ese chat literalmente es un libro, lleno de todo tipo de cosas, incluso secretos de otra persona que nos podrían meter en la cárcel, nah, algunas cosillas que hemos pasado como por ejemplo criticar, contar chismes, pero bueno, lo importante es que hemos encajado las cosas y muchas historias, en la buena y en la mala.',
    time: '18:52',
    date: 'Un poco después ',
  },
  { id: '9', from: 'them', text: 'Además, también en este mensaje quiero agradecerte esos 5 o 6 años o incluso más, hemos pasado muchísimas cosas, obviamente quiero agradecerte por estos años que has estado apoyándome, incluso se podría decir protegiéndome, hiciste cosas por mí (No olvidaré lo de Rivas, me has sorprendido y las cosas que has hecho por mí), sé que me dijiste que eres una chica difícil y te cuesta mucho mostrar el cariño o expresar algo así, pero con el tiempo te entiendo, sé cuándo me muestras el cariño, también agradezco cuando estoy mal y siempre estás ahí pendiente cuando estabas lidiando con varias cosas, de verdad eres una gran persona ❤️', time: '18:53', date: '' },
  { id: '10', from: 'them', text: 'No olvidaré los buenos momentos que hemos pasado, por ejemplo Cercedilla, en La Gavia (perdón, éramos casi algo), pero te diré momentos que hemos compartido, como por ejemplo tu cumpleaños sorpresa, Parque de Atracciones, 100 Montaditos, da igual si estamos solos o con amigos, contigo siempre me lo paso muy bien, aunque los últimos días no fueron tan bien, pero asumo que es mi culpa por no poner bien el humor y espero que podamos compartir más momentos contigo, contigo siempre aprendo muchas cosas, cada día aprendo más, me das muchas lecciones, broncas bien merecidas, sin ti podría ser otra persona o distinta, obviamente me queda mucho por mejorar, y gracias por todo', time: '18:56', date: '' },
  { id: '11', from: 'me', text: 'joder vaya textazo, me da pereza leer eh', time: '18:59', date: '' },
  { id: '12', from: 'them', text: 'jajaja bueno, espero que te guste, ah y no me olvido de las videollamadas que hacíamos, de verdad en algunas videollamadas habíamos llegado a hablar conversaciones profundas pero bonitas jejej', time: '19:00', date: '' },
  ];

export function WhatsAppPage() {
  const navigate = useNavigate();
  
  const handleWhatsAppComment = async (text: string) => {
    await api.sendComment({
      sectionId: 'whatsapp',
      text,
    });
  };

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div className={styles.headerContent}>
            <img src="/icons/whatsap.png" alt="WhatsApp" className={styles.sectionIconImage} />
            <h1 className={styles.sectionTitle}>WhatsApp</h1>
            <p className={styles.sectionDesc}>Aquí comenzamos a encajar las cosas y muchas historias, en la buena y en la mala.</p>
          </div>
        </header>

        <main className={styles.content}>
          <div className={styles.chatNote}>
            <p>En este chat se vería como un resumen pero el chat de verdad se puede convertir un libro lleno de todo tipo de cosas, incluso secretos de otra persona que nos podrían meter en la cárcel 🤐.</p>
          </div>

          <div className={styles.chat}>
            {MESSAGES.map((msg, i) => (
              <div key={msg.id}>
                {msg.date && (
                  <div className={styles.chatDate}>{msg.date}</div>
                )}
                <motion.div
                  className={`${styles.bubble} ${msg.from === 'me' ? styles.bubbleMe : styles.bubbleThem}`}
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <p className={styles.bubbleText}>{msg.text}</p>
                  <span className={styles.bubbleTime}>{msg.time}</span>
                </motion.div>
              </div>
            ))}

            <motion.div
              className={`${styles.bubble} ${styles.bubbleThem}`}
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: MESSAGES.length * 0.06, duration: 0.3 }}
            >
              <p className={styles.bubbleText}>pon algo que opinar o que quieras comentar.</p>
            </motion.div>

            <div className={styles.commentInChat}>
              <CommentBox
                prompt="Escribe aquí tu comentario."
                onSubmit={handleWhatsAppComment}
              />
            </div>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
