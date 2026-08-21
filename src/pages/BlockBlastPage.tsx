import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { api } from '../services/api';
import styles from './sections.module.css';

const MATCHES = [
  { id: '1', title: 'Mis puntos son...', score: '', note: '477.112...vale aun me ganas, pero ya te alcanzare' },
  { id: '2', title: 'Bolos', score: '', note: 'Es verdad que ya hemos jugado pero nunca un 1vs1...' },
  { id: '3', title: 'Billar', score: '', note: 'Jajaja, se que odias, por lo menos una partida porfis porfis' },
  { id: '4', title: 'Futbol', score: '', note: 'Sisisi tal cual como has leido, hay que echar una pachanga todo el mundo dices que eres buena, es cierto que pateas bien, ¿pero pa cuando jugamos juntos?' },
  { id: '5', title: 'Nintendo switch', score: '', note: 'Tenemos la nintendo, pero nunca hemos jugado 1 vs 1 o juegos similares en la consola.' },
  { id: '6', title: 'Cartas de Holanda', score: '', note: 'Eres buenisima jugandolas, quiero mi revancha y poder ganarte' },
  { id: '7', title: 'Te toca a ti', score: '', note: 'Bueno te toca a ti, propone algo, el que quieras, venga di una anda' },
  ];

export function BlockBlastPage() {
  const navigate = useNavigate();
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [commentsByMatch, setCommentsByMatch] = useState<Record<string, string[]>>({});
  const [sendingByMatch, setSendingByMatch] = useState<Record<string, boolean>>({});
  const [errorByMatch, setErrorByMatch] = useState<Record<string, string | null>>({});

  const handleSubmit = async (matchId: string) => {
    const value = (drafts[matchId] ?? '').trim();
    if (!value || sendingByMatch[matchId]) return;

    setSendingByMatch((current) => ({ ...current, [matchId]: true }));
    setErrorByMatch((current) => ({ ...current, [matchId]: null }));

    try {
      await api.sendComment({
        sectionId: 'blockblast',
        text: value,
      });

      setCommentsByMatch((current) => ({
        ...current,
        [matchId]: [...(current[matchId] ?? []), value],
      }));
      setDrafts((current) => ({ ...current, [matchId]: '' }));
    } catch (err) {
      setErrorByMatch((current) => ({
        ...current,
        [matchId]: err instanceof Error ? err.message : 'No se pudo guardar el comentario.',
      }));
    } finally {
      setSendingByMatch((current) => ({ ...current, [matchId]: false }));
    }
  };

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div className={styles.headerContent}>
            <img src="/icons/blockblast.webp" alt="Block Blast" className={styles.sectionIconImage} />
            <h1 className={styles.sectionTitle}>Block Blast!</h1>
            <p className={styles.sectionDesc}>Puse ese app, por poner jaja, nah, a veces me gusta la picardía de que competimos.</p>
            <p className={styles.sectionDesc}>Esos son mis propuestas de que tenemos que jugar o hacer planes de competencia...por eso puse block blast!  </p>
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

                {match.id === '7' && (
                  <div className={styles.tweetComments}>
                    <div className={styles.commentList}>
                      {(commentsByMatch[match.id] ?? []).map((comment, index) => (
                        <motion.div
                          key={`${match.id}-${index}`}
                          className={styles.commentItem}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          {comment}
                        </motion.div>
                      ))}
                    </div>

                    <div className={styles.commentForm}>
                      <input
                        className={styles.commentInput}
                        type="text"
                        value={drafts[match.id] ?? ''}
                        onChange={(event) => {
                          setDrafts((current) => ({ ...current, [match.id]: event.target.value }));
                          setErrorByMatch((current) => ({ ...current, [match.id]: null }));
                        }}
                        placeholder="comentari1"
                        disabled={sendingByMatch[match.id]}
                      />
                      <button
                        type="button"
                        className={styles.commentButton}
                        onClick={() => void handleSubmit(match.id)}
                        disabled={sendingByMatch[match.id] || !(drafts[match.id] ?? '').trim()}
                      >
                        {sendingByMatch[match.id] ? 'Guardando...' : 'Comentar'}
                      </button>
                    </div>

                    {errorByMatch[match.id] && <p className={styles.commentError}>{errorByMatch[match.id]}</p>}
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
