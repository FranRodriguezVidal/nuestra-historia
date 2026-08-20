// Sección Música
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { SAMPLE_SONGS } from '../utils/content';
import styles from './sections.module.css';

export function MusicaPage() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div className={styles.headerContent}>
            <img src="/icons/spofity.webp" alt="Música" className={styles.sectionIconImage} />
            <h1 className={styles.sectionTitle}>Spofity</h1>
            <p className={styles.sectionDesc}>Nuestras canciones favoritas, dedicaciones y un recuerdo inolvidable en el Wanda con Bad Bunny.</p>
          </div>
        </header>

        <main className={styles.content}>
          <div className={styles.songs}>
            {SAMPLE_SONGS.map((song, i) => (
              <motion.article
                key={song.id}
                className={styles.songCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className={styles.songCover}>
                  {song.coverSrc ? (
                    <img src={song.coverSrc} alt={song.title} />
                  ) : (
                    <img src="/icons/spofity.webp" alt="Portada de música" />
                  )}
                </div>
                <div className={styles.songInfo}>
                  <h3 className={styles.songTitle}>{song.title}</h3>
                  <p className={styles.songArtist}>{song.artist}</p>
                  <p className={styles.songWhy}>{song.why}</p>
                  {song.note && <p className={styles.songNote}>"{song.note}"</p>}
                </div>
              </motion.article>
            ))}
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
