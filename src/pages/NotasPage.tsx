// Sección Notas
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { api } from '../services/api';
import { SAMPLE_NOTES } from '../utils/content';
import styles from './sections.module.css';

export function NotasPage() {
  const navigate = useNavigate();
  const [draftNote, setDraftNote] = useState('');
  const [savedNotes, setSavedNotes] = useState<string[]>([]);
  const [savingNote, setSavingNote] = useState(false);
  const [noteError, setNoteError] = useState<string | null>(null);
  const [vote, setVote] = useState<string | null>(null);
  const [voteSending, setVoteSending] = useState(false);
  const [voteError, setVoteError] = useState<string | null>(null);

  const handleSaveNote = async () => {
    const value = draftNote.trim();
    if (!value || savingNote) return;

    setSavingNote(true);
    setNoteError(null);

    try {
      await api.sendComment({ sectionId: 'notas', text: value });
      setSavedNotes((current) => [value, ...current]);
      setDraftNote('');
    } catch (error) {
      setNoteError(error instanceof Error ? error.message : 'No se pudo guardar la nota.');
    } finally {
      setSavingNote(false);
    }
  };

  const handleVote = async (optionId: string) => {
    if (vote || voteSending) return;

    setVoteSending(true);
    setVoteError(null);

    try {
      await api.sendVote({ questionId: 'pagina-notas-gustado', optionId });
      setVote(optionId);
    } catch (error) {
      setVoteError(error instanceof Error ? error.message : 'No se pudo guardar la respuesta.');
    } finally {
      setVoteSending(false);
    }
  };

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div className={styles.headerContent}>
            <img src="/icons/notas.webp" alt="Notas" className={styles.sectionIconImage} />
            <h1 className={styles.sectionTitle}>Notas</h1>
            <p className={styles.sectionDesc}>
              Aquí donde escribo mini cartas, que te escribía incluso que no llegabas a leer y también compartimos nuestros planes y objetivos como el calendario. Y muchas de ellas sin corregir, muchas ortografias y queria demostrar las notas que tengo para ti sin tapar, execpto la ultima que he hecho manualmente recientemente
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

                <div className={styles.noteContentBlock}>
                  {note.content.split('\n\n').map((paragraph, paragraphIndex) => (
                    <p key={`${note.id}-${paragraphIndex}`} className={styles.noteContent}>
                      {paragraph}
                    </p>
                  ))}
                </div>

                {note.photo && (
                  <img src={note.photo} alt="Foto de la nota" className={styles.notePhoto} />
                )}
              </motion.article>
            ))}

            <motion.article
              className={styles.noteCard}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className={styles.noteHeader}>
                <h3 className={styles.noteTitle}>Nota nueva</h3>
                <span className={styles.noteDate}>Escribe tú</span>
              </div>

              <div className={styles.noteWriteBox}>
                <textarea
                  value={draftNote}
                  onChange={(event) => {
                    setDraftNote(event.target.value);
                    setNoteError(null);
                  }}
                  placeholder="Escribe aquí tu nota, recuerdo o lo que quieras decirle..."
                  rows={5}
                />
                <div className={styles.noteSubmitRow}>
                  <button
                    type="button"
                    className={styles.noteSubmitButton}
                    onClick={() => void handleSaveNote()}
                    disabled={!draftNote.trim() || savingNote}
                  >
                    {savingNote ? 'Guardando...' : 'Guardar nota'}
                  </button>
                </div>
                {noteError && <p className={styles.commentError}>{noteError}</p>}
              </div>

              {savedNotes.length > 0 && (
                <div className={styles.commentList}>
                  {savedNotes.map((entry, index) => (
                    <motion.div
                      key={`saved-note-${index}`}
                      className={styles.commentItem}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      {entry}
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.article>

            <motion.article
              className={styles.noteCard}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className={styles.noteHeader}>
                <h3 className={styles.noteTitle}>¿Te ha gustado la página?</h3>
                <span className={styles.noteDate}>Vota</span>
              </div>

              <div className={styles.voteRow}>
                {[
                  { id: 'si', label: 'Sí' },
                  { id: 'no', label: 'No' },
                ].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className={`${styles.voteButton} ${vote === option.id ? styles.voteButtonActive : ''}`}
                    onClick={() => void handleVote(option.id)}
                    disabled={voteSending || !!vote}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              {vote && <p className={styles.voteThanks}>¡Gracias por tu voto! ✨</p>}
              {voteError && <p className={styles.commentError}>{voteError}</p>}
            </motion.article>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
