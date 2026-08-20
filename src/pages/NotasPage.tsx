// Sección Notas
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { SAMPLE_NOTES } from '../utils/content';
import styles from './sections.module.css';

export function NotasPage() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div className={styles.headerContent}>
            <img src="/icons/notas.webp" alt="Notas" className={styles.sectionIconImage} />
            <h1 className={styles.sectionTitle}>Comentario</h1>
            <p className={styles.sectionDesc}>
              Aquí donde escribo mini cartas, que te escribía incluso que no llegabas a leer y también compartimos nuestros planes y objetivos como el calendario.
            </p>
          </div>
        </header>

        <main className={styles.content}>
          <div className={styles.notes}>
            {SAMPLE_NOTES.map((note, i) => (
              <motion.article
                key={note.id}
                className={styles.noteCard}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -2 }}
              >
                <div className={styles.noteHeader}>
                  <h3 className={styles.noteTitle}>{note.title}</h3>
                  <span className={styles.noteDate}>{note.date}</span>
                </div>
                <p className={styles.noteContent}>{note.content}</p>
                {note.photo && (
                  <img src={note.photo} alt="Foto de la nota" className={styles.notePhoto} />
                )}
              </motion.article>
            ))}
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
