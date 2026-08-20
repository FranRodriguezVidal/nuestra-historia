// Sección Twitter / X
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import styles from './sections.module.css';

const TWEETS = [
  {
    id: '1',
    handle: '@placeholder',
    name: 'Placeholder',
    text: 'Hay días que se quedan grabados para siempre. Hoy es uno de ellos. ✨',
    date: '14 feb · 2024',
    likes: 47,
    retweets: 12,
  },
  {
    id: '2',
    handle: '@placeholder',
    name: 'Placeholder',
    text: 'Placeholder — aquí irán los tweets o publicaciones reales que quieras recordar.',
    date: '20 mar · 2024',
    likes: 83,
    retweets: 5,
  },
  {
    id: '3',
    handle: '@placeholder',
    name: 'Placeholder',
    text: 'A veces las mejores cosas no tienen explicación. Solo pasan.',
    date: '1 abr · 2024',
    likes: 129,
    retweets: 22,
  },
];

export function TwitterPage() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div className={styles.headerContent}>
            <img src="/icons/twitter.svg" alt="Twitter / X" className={styles.sectionIconImage} />
            <h1 className={styles.sectionTitle}>Twitter / X</h1>
            <p className={styles.sectionDesc}>Pensamientos en 280 caracteres.</p>
          </div>
        </header>

        <main className={styles.content}>
          <div className={styles.tweets}>
            {TWEETS.map((tweet, i) => (
              <motion.article
                key={tweet.id}
                className={styles.tweet}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className={styles.tweetHeader}>
                  <div className={styles.tweetAvatar}>𝕏</div>
                  <div>
                    <p className={styles.tweetName}>{tweet.name}</p>
                    <p className={styles.tweetHandle}>{tweet.handle}</p>
                  </div>
                </div>
                <p className={styles.tweetText}>{tweet.text}</p>
                <div className={styles.tweetFooter}>
                  <span className={styles.tweetDate}>{tweet.date}</span>
                  <span className={styles.tweetStat}>♥ {tweet.likes}</span>
                  <span className={styles.tweetStat}>↻ {tweet.retweets}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
