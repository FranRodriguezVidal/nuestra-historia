// Sección Música
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { api } from '../services/api';
import { SAMPLE_SONGS } from '../utils/content';
import styles from './sections.module.css';

export function MusicaPage() {
  const navigate = useNavigate();
  const fixedPlayerRef = useRef<HTMLAudioElement | null>(null);
  const [query, setQuery] = useState('');
  const [currentTrackId, setCurrentTrackId] = useState<string>(SAMPLE_SONGS[0]?.id ?? '');
  const [customText, setCustomText] = useState('');
  const [comments, setComments] = useState<string[]>([]);
  const [isFixedPlayerPlaying, setIsFixedPlayerPlaying] = useState(false);
  const [savingDedication, setSavingDedication] = useState(false);
  const [dedicationError, setDedicationError] = useState<string | null>(null);

  const currentTrack = SAMPLE_SONGS.find((song) => song.id === currentTrackId) ?? SAMPLE_SONGS[0];
  const visibleSongs = SAMPLE_SONGS.filter((song) => {
    if (song.id === 'song-dedicate') return false;
    if (!query.trim()) return true;

    return `${song.title} ${song.artist} ${song.note ?? ''}`.toLowerCase().includes(query.trim().toLowerCase());
  });

  useEffect(() => {
    const audio = fixedPlayerRef.current;
    if (!audio) return;

    const handlePlay = () => setIsFixedPlayerPlaying(true);
    const handlePause = () => setIsFixedPlayerPlaying(false);
    const handleEnded = () => setIsFixedPlayerPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackId]);

  const handleStartTrack = async (track: (typeof SAMPLE_SONGS)[number]) => {
    const audio = fixedPlayerRef.current;
    if (!audio || !track.audioSrc) return;

    setCurrentTrackId(track.id);
    audio.pause();
    audio.src = track.audioSrc;
    audio.load();
    audio.currentTime = 0;

    if (audio.readyState >= 2) {
      await audio.play();
      return;
    }

    await new Promise<void>((resolve) => {
      const onReady = () => {
        audio.removeEventListener('loadeddata', onReady);
        audio.removeEventListener('canplay', onReady);
        resolve();
      };

      audio.addEventListener('loadeddata', onReady, { once: true });
      audio.addEventListener('canplay', onReady, { once: true });
    });

    await audio.play();
  };

  const handleToggleTrack = async (songId: string) => {
    const track = SAMPLE_SONGS.find((song) => song.id === songId);
    if (!track || !track.audioSrc) return;

    if (currentTrackId === songId) {
      if (isFixedPlayerPlaying) {
        const audio = fixedPlayerRef.current;
        if (audio) audio.pause();
        return;
      }
    }

    await handleStartTrack(track);
  };

  const handleToggleFixedPlayer = async () => {
    const audio = fixedPlayerRef.current;
    if (!audio || !currentTrack?.audioSrc) return;

    if (audio.paused) {
      if (audio.getAttribute('src') !== currentTrack.audioSrc) {
        audio.src = currentTrack.audioSrc;
        audio.load();
      }
      await audio.play();
      return;
    }

    audio.pause();
  };

  const handleSaveDedication = async () => {
    const value = customText.trim();
    if (!value || savingDedication) return;

    setSavingDedication(true);
    setDedicationError(null);

    try {
      await api.sendComment({
        sectionId: 'musica',
        text: value,
      });
      setComments((current) => [value, ...current]);
      setCustomText('');
    } catch (error) {
      setDedicationError(error instanceof Error ? error.message : 'No se pudo guardar la dedicación.');
    } finally {
      setSavingDedication(false);
    }
  };

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div className={styles.headerContent}>
            <img src="/icons/spofity.webp" alt="Música" className={styles.sectionIconImage} />
            <h1 className={styles.sectionTitle}>Spotify</h1>
            <p className={styles.sectionDesc}>Nuestras canciones favoritas, dedicaciones y un recuerdo inolvidable en el Wanda con Bad Bunny.</p>
          </div>
        </header>

        <main className={styles.content}>
          <div className={styles.musicShell}>
            <div className={styles.musicSearchBar}>
              <span className={styles.musicSearchIcon}>🔎</span>
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Busca una canción o artista..."
                aria-label="Buscar canción para dedicar"
              />
            </div>

            <div className={styles.songs}>
              {visibleSongs.map((song, i) => (
                <motion.article
                  key={song.id}
                  className={styles.songCard}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className={styles.songCover}>
                    {song.coverSrc ? (
                      <img src={song.coverSrc} alt={song.title} />
                    ) : (
                      <img src="/icons/spofity.webp" alt="Portada de música" />
                    )}
                  </div>

                  <div className={styles.songInfo}>
                    <div className={styles.songHeaderRow}>
                      <span className={styles.songNumber}>{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <h3 className={styles.songTitle}>{song.title}</h3>
                        <p className={styles.songArtist}>{song.artist}</p>
                      </div>
                    </div>

                    <div className={styles.songMetaRow}>
                      {song.date && <span>{song.date}</span>}
                      {song.duration && <span>{song.duration}</span>}
                    </div>

                    {song.note && <p className={styles.songNote}>“{song.note}”</p>}

                    {song.audioSrc && (
                      <div className={styles.songPlayerWrap}>
                        <button
                          type="button"
                          className={styles.songPlayerButton}
                          onClick={() => void handleToggleTrack(song.id)}
                          aria-label={currentTrackId === song.id && isFixedPlayerPlaying ? 'Pausar canción' : 'Reproducir canción'}
                        >
                          {currentTrackId === song.id && isFixedPlayerPlaying ? '⏸' : '▶'}
                        </button>
                        <span className={styles.songPlayerLabel}>
                          {currentTrackId === song.id && isFixedPlayerPlaying ? 'Pausar' : 'Reproducir'}
                        </span>
                        {song.duration && <span className={styles.songPlayerDuration}>{song.duration}</span>}
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}

              <motion.article
                key="song-dedicate"
                className={styles.songCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className={styles.songCover}>
                  <img src="/icons/spofity.webp" alt="Dedicame" />
                </div>

                <div className={styles.songInfo}>
                  <div className={styles.songHeaderRow}>
                    <span className={styles.songNumber}>06</span>
                    <div>
                      <h3 className={styles.songTitle}>Dedicame</h3>
                      <p className={styles.songArtist}>Dedicame una cancion o dime que sientes ahora conmigo, como tu prefieras</p>
                    </div>
                  </div>

                  <div className={styles.dedicationBox}>
                    <div className={styles.commentList}>
                      {comments.map((comment, index) => (
                        <motion.div
                          key={`music-comment-${index}`}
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
                        value={customText}
                        onChange={(event) => {
                          setCustomText(event.target.value);
                          setDedicationError(null);
                        }}
                        placeholder="Dedicame una cancion o dime que sientes ahora conmigo, como tu prefieras"
                        disabled={savingDedication}
                      />
                      <button
                        type="button"
                        className={styles.commentButton}
                        onClick={() => void handleSaveDedication()}
                        disabled={savingDedication || !customText.trim()}
                      >
                        {savingDedication ? 'Guardando...' : 'Comentar'}
                      </button>
                    </div>

                    {dedicationError && <p className={styles.commentError}>{dedicationError}</p>}
                  </div>
                </div>
              </motion.article>
            </div>
          </div>
        </main>

        {currentTrack?.audioSrc && (
          <div className={styles.fixedPlayerBar}>
            <div className={styles.fixedPlayerInner}>
              <div className={styles.fixedPlayerCover}>
                <img src={currentTrack.coverSrc ?? '/icons/spofity.webp'} alt={currentTrack.title} />
              </div>

              <div className={styles.fixedPlayerInfo}>
                <strong>{currentTrack.title}</strong>
                <span>{currentTrack.artist}</span>
              </div>

              <button
                type="button"
                className={styles.fixedPlayerButton}
                onClick={() => void handleToggleFixedPlayer()}
                aria-label={isFixedPlayerPlaying ? 'Pausar canción' : 'Reproducir canción'}
              >
                {isFixedPlayerPlaying ? '⏸' : '▶'}
              </button>

              <audio ref={fixedPlayerRef} className={styles.fixedPlayerAudio} src={currentTrack.audioSrc} />
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
