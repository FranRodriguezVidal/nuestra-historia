import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { api } from '../services/api';
import styles from './sections.module.css';

interface ResponseItem {
  id: string;
  type: 'vote' | 'comment';
  sectionId: string;
  questionId?: string;
  optionId?: string;
  text?: string;
  createdAt: string;
}

export function RespuestasPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<ResponseItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    void (async () => {
      try {
        const res = await api.getResponses('instagram');
        if (mounted) {
          setItems(res.data);
        }
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'No se pudieron cargar las respuestas');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/instagram')}>← Volver</button>
          <div className={styles.headerContent}>
            <h1 className={styles.sectionTitle}>Respuestas</h1>
            <p className={styles.sectionDesc}>Aquí ves la encuesta y comentarios guardados.</p>
          </div>
        </header>
        <main className={styles.content}>
          {loading && <p className={styles.sectionDesc}>Cargando respuestas...</p>}
          {error && <p className={styles.sectionDesc}>{error}</p>}
          {!loading && !error && items.length === 0 && (
            <p className={styles.sectionDesc}>Todavía no hay respuestas.</p>
          )}
          {items.map((item) => (
            <article key={item.id} className={styles.noteCard}>
              <div className={styles.noteHeader}>
                <h3 className={styles.noteTitle}>
                  {item.type === 'vote' ? 'Encuesta' : 'Comentario'}
                </h3>
                <span className={styles.noteDate}>{new Date(item.createdAt).toLocaleString()}</span>
              </div>
              {item.type === 'vote' ? (
                <>
                  <p className={styles.noteContent}><strong>Pregunta:</strong> {item.questionId}</p>
                  <p className={styles.noteContent}><strong>Respuesta:</strong> {item.optionId}</p>
                </>
              ) : (
                <p className={styles.noteContent}>{item.text}</p>
              )}
            </article>
          ))}
        </main>
      </div>
    </PageTransition>
  );
}
