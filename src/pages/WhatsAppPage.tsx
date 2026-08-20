// Sección WhatsApp — conversación narrativa
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import styles from './sections.module.css';

const MESSAGES = [
  { id: '1', from: 'them', text: 'Hola 👋', time: '18:42', date: 'Hace mucho tiempo' },
  { id: '2', from: 'me', text: 'Hola! Qué sorpresa...', time: '18:43', date: '' },
  { id: '3', from: 'them', text: 'Llevas mucho tiempo en mi cabeza', time: '18:45', date: '' },
  { id: '4', from: 'me', text: '¿Sí? 😊', time: '18:46', date: '' },
  { id: '5', from: 'them', text: 'Muchísimo. No sé cómo explicarlo.', time: '18:47', date: '' },
  { id: '6', from: 'me', text: 'No hace falta que expliques nada.', time: '18:49', date: '' },
  {
    id: '7',
    from: 'them',
    text: 'Placeholder — aquí irán los mensajes reales. Estos son solo de ejemplo para ver el diseño.',
    time: '18:52',
    date: 'Un poco después',
  },
  { id: '8', from: 'me', text: '✨', time: '18:53', date: '' },
];

export function WhatsAppPage() {
  const navigate = useNavigate();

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
            <p>En este chat se puede convertir un libro lleno de todo tipo de cosas, incluso secretos de otra persona que nos podrían meter en la cárcel 🤐.</p>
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
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
