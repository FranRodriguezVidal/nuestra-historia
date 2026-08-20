import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import styles from './sections.module.css';

const MATCHES = [
  { id: '1', title: 'Partida de madrugada', score: '21.430', note: 'Terminamos diciendo “una más” mil veces.' },
  { id: '2', title: 'Racha imposible', score: '18.920', note: 'Ese combo fue de locos.' },
  { id: '3', title: 'Remontada épica', score: '24.110', note: 'Parecía perdida y salió perfecta.' },
];

export function BlockBlastPage() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div className={styles.headerContent}>
            <img src="/icons/blockblast.webp" alt="Block Blast" className={styles.sectionIconImage} />
            <h1 className={styles.sectionTitle}>Block Blast!</h1>
            <p className={styles.sectionDesc}>Nuestras partidas y records favoritos.</p>
          </div>
        </header>

        <main className={styles.content}>
          <div className={styles.notes}>
            {MATCHES.map((match, i) => (
              <motion.article
                key={match.id}
                className={styles.noteCard}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <div className={styles.noteHeader}>
                  <h3 className={styles.noteTitle}>{match.title}</h3>
                  <span className={styles.noteDate}>{match.score}</span>
                </div>
                <p className={styles.noteContent}>{match.note}</p>
              </motion.article>
            ))}
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
