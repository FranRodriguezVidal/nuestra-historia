import { FormEvent, useEffect, useState } from 'react';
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
  const [pin, setPin] = useState(() => sessionStorage.getItem('responses_pin') ?? '');
  const [authorized, setAuthorized] = useState(() => Boolean(sessionStorage.getItem('responses_pin')));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadResponses = async (pinValue: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getResponses(pinValue);
      setItems(res.data);
      setAuthorized(true);
      sessionStorage.setItem('responses_pin', pinValue);
    } catch (err) {
      setAuthorized(false);
      setItems([]);
      setError(err instanceof Error ? err.message : 'No se pudieron cargar las respuestas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authorized || !pin) return;
    let mounted = true;
    void (async () => {
      try {
        const res = await api.getResponses(pin);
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
  }, [authorized, pin]);

  const handleSubmitPin = async (e: FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) {
      setError('Introduce el PIN para ver respuestas.');
      return;
    }
    await loadResponses(pin.trim());
  };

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
          {!authorized && (
            <form className={styles.pinForm} onSubmit={handleSubmitPin}>
              <p className={styles.sectionDesc}>Introduce el PIN para entrar en /preguntas.</p>
              <input
                className={styles.pinInput}
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="PIN"
                autoComplete="off"
              />
              <button className={styles.viewResponsesButton} type="submit" disabled={loading}>
                {loading ? 'Comprobando...' : 'Entrar'}
              </button>
            </form>
          )}
          {loading && <p className={styles.sectionDesc}>Cargando respuestas...</p>}
          {error && <p className={styles.sectionDesc}>{error}</p>}
          {authorized && !loading && !error && items.length === 0 && (
            <p className={styles.sectionDesc}>Todavía no hay respuestas.</p>
          )}
          {authorized && items.map((item) => (
            <article key={item.id} className={styles.noteCard}>
              <div className={styles.noteHeader}>
                <h3 className={styles.noteTitle}>
                  {item.type === 'vote' ? 'Encuesta' : 'Comentario'}
                </h3>
                <span className={styles.noteDate}>{new Date(item.createdAt).toLocaleString()}</span>
              </div>
              <p className={styles.noteContent}><strong>Sección:</strong> {item.sectionId}</p>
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
