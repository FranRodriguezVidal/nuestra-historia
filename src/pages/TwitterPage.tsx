// Sección Twitter / X
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { api } from '../services/api';
import styles from './sections.module.css';

const TWEETS = [
  {
    id: '1',
    handle: '@franrodrividal',
    name: 'Fran 💎',
    avatar: '/icons/foto_perfil_fran.jpeg',
    text: 'puede o parezca una tontería usar esa red social, pero es un medio muy bueno para nosotros donde expresamos sentimientos y pensamientos, y asi podremos saber que sentimos y poder tratar aunque deberiamos ser directos y hablarlo, pero bueno aun asi, podemos saber como esta, y asi estamos dispuestos a preguntarle y tratar el asunto.',
    date: '14 feb · 2024',
    likes: 100000,
    retweets: 200526,
  },
  {
    id: '2',
    handle: '@luuizquierdoo',
    name: 'luluu',
    avatar: '/icons/foto_perfil_lucia.jpeg',
    text: 'fran me tienes fritooo 🍳',
    date: '20 mar · 2024',
    likes: 83,
    retweets: 5,
  },
  {
    id: '3',
    handle: '@franrodrividal',
    name: 'Fran 💎',
    avatar: '/icons/foto_perfil_fran.jpeg',
    text: 'y creo que no solo eso, sino que tambien es mandar indirectas o necesidades que nosotros no nos atrevamos a decirlo o que la otra persona que quiera sepa que es lo que queremos decir, y asi podemos ayudarnos y tratar el asunto',
    date: '1 abr · 2024',
    likes: 129,
    retweets: 22,
  },
  {
    id: '4',
    handle: '@luuizquierdoo',
    name: 'luluu',
    avatar: '/icons/foto_perfil_lucia.jpeg',
    text: 'porfin me he puesto morena ☀️',
    date: '20 mar · 2024',
    likes: 2000,
    retweets: 2304,
  },
  {
    id: '5',
    handle: '@franrodrividal',
    name: 'Fran 💎',
    avatar: '/icons/foto_perfil_fran.jpeg',
    text: 'y obvio no siempre es solo para nosotros, sino expresar lo que nos apetezca (disculpa por el ego jejej)😅',
    date: '1 abr · 2024',
    likes: 12932,
    retweets: 24342,
  },
  {
    id: '6',
    handle: '@luuizquierdoo',
    name: 'luluu',
    avatar: '/icons/foto_perfil_lucia.jpeg',
    text: 'espero que me invites un dia a una cenita chicken roast 🍔🐔',
    date: '20 mar · 2024',
    likes: 2000,
    retweets: 2304,
  },
  {
    id: '7',
    handle: '@franrodrividal',
    name: 'Fran 💎',
    avatar: '/icons/foto_perfil_fran.jpeg',
    text: 'pero no nos olvidemos que estuvimos una semana sin hablar y por el twitter nos mandamos indirectas (que me hable o que te hable o sea hablamos jajaj) y nos dimos cuenta de que no nos gustaba estar asi, y que nos teniamos que hablar y tratar el asunto, y asi fue, y por eso es un medio muy bueno para nosotros.',
    date: '1 abr · 2024',
    likes: 12932,
    retweets: 24342,
  },
  {
    id: '8',
    handle: '@luuizquierdoo',
    name: 'luluu',
    avatar: '/icons/foto_perfil_lucia.jpeg',
    text: 'bueno que opinas tu de todo esto? 🤔',
    date: '20 mar · 2024',
    likes: 2000,
    retweets: 2304,
  },

];

export function TwitterPage() {
  const navigate = useNavigate();
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [commentsByTweet, setCommentsByTweet] = useState<Record<string, string[]>>({});
  const [sendingByTweet, setSendingByTweet] = useState<Record<string, boolean>>({});
  const [errorByTweet, setErrorByTweet] = useState<Record<string, string | null>>({});

  const handleCommentChange = (tweetId: string, value: string) => {
    setDrafts((current) => ({ ...current, [tweetId]: value }));
    setErrorByTweet((current) => ({ ...current, [tweetId]: null }));
  };

  const handleCommentSubmit = async (tweetId: string) => {
    const message = drafts[tweetId]?.trim();

    if (!message) return;

    setSendingByTweet((current) => ({ ...current, [tweetId]: true }));
    setErrorByTweet((current) => ({ ...current, [tweetId]: null }));

    try {
      await api.sendComment({
        sectionId: 'twitter',
        text: message,
      });

      setCommentsByTweet((current) => ({
        ...current,
        [tweetId]: [...(current[tweetId] ?? []), message],
      }));
      setDrafts((current) => ({ ...current, [tweetId]: '' }));
    } catch (error) {
      setErrorByTweet((current) => ({
        ...current,
        [tweetId]: error instanceof Error ? error.message : 'No se pudo guardar el comentario.',
      }));
    } finally {
      setSendingByTweet((current) => ({ ...current, [tweetId]: false }));
    }
  };

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div className={styles.headerContent}>
            <img src="/icons/twitter.svg" alt="Twitter / X" className={styles.sectionIconImage} />
            <h1 className={styles.sectionTitle}>Twitter / X</h1>
            <p className={styles.sectionDesc}>Nuestro medio para expresar sentimientos y pensamientos.</p>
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
                  <div className={styles.tweetAvatar}>
                    <img src={tweet.avatar} alt={tweet.name} />
                  </div>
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

                {tweet.id === '8' && (
                  <div className={styles.tweetComments}>
                    <div className={styles.commentList}>
                      {(commentsByTweet[tweet.id] ?? []).map((comment, index) => (
                        <div key={`${tweet.id}-${index}`} className={styles.commentItem}>
                          {comment}
                        </div>
                      ))}
                    </div>

                    <div className={styles.commentForm}>
                      <input
                        className={styles.commentInput}
                        type="text"
                        value={drafts[tweet.id] ?? ''}
                        onChange={(event) => handleCommentChange(tweet.id, event.target.value)}
                        placeholder="comentari1"
                        disabled={sendingByTweet[tweet.id]}
                      />
                      <button
                        type="button"
                        className={styles.commentButton}
                        onClick={() => void handleCommentSubmit(tweet.id)}
                        disabled={sendingByTweet[tweet.id]}
                      >
                        {sendingByTweet[tweet.id] ? 'Guardando...' : 'Comentar'}
                      </button>
                    </div>
                    {errorByTweet[tweet.id] && (
                      <p className={styles.commentError}>{errorByTweet[tweet.id]}</p>
                    )}
                  </div>
                )}

              </motion.article>
            ))}
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
