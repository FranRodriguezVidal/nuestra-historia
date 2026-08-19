// Página de capítulo individual con subcapítulos
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { PageTransition } from '../../components/PageTransition';
import { Question } from '../../components/Question';
import { Vote } from '../../components/Vote';
import { CommentBox } from '../../components/CommentBox';
import { SAMPLE_CHAPTER } from '../../utils/content';
import type { ContentBlock } from '../../types';
import styles from './chapters.module.css';

// Mapa de capítulos — añadir los reales aquí
const CHAPTERS_MAP: Record<string, typeof SAMPLE_CHAPTER> = {
  'capitulo-1': SAMPLE_CHAPTER,
};

function renderBlock(block: ContentBlock, idx: number) {
  switch (block.type) {
    case 'text':
      return (
        <motion.p
          key={idx}
          className={styles.blockText}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.05 }}
        >
          {block.content}
        </motion.p>
      );
    case 'quote':
      return (
        <motion.blockquote
          key={idx}
          className={styles.blockQuote}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p>{block.text}</p>
          {block.author && <cite>— {block.author}</cite>}
        </motion.blockquote>
      );
    case 'image':
      return (
        <motion.figure
          key={idx}
          className={styles.blockImage}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <img src={block.src} alt={block.alt} loading="lazy" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </motion.figure>
      );
    case 'question':
      return <Question key={idx} question={block.question} options={block.options} />;
    case 'vote':
      return <Vote key={idx} question={block.question} options={block.options} />;
    case 'comment':
      return <CommentBox key={idx} prompt={block.prompt} />;
    default:
      return null;
  }
}

export function ChapterPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const chapter = id ? CHAPTERS_MAP[id] : null;

  if (!chapter) {
    return (
      <div className={styles.notFound}>
        <p>Capítulo no encontrado.</p>
        <button onClick={() => navigate('/historia')}>← Volver</button>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.header}>
          <button className={styles.back} onClick={() => navigate('/historia')}>← Todos los capítulos</button>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className={styles.eyebrow}>Capítulo {chapter.number}</span>
            <h1 className={styles.title}>{chapter.title}</h1>
          </motion.div>
        </header>

        <main className={styles.main}>
          {chapter.subchapters.map((sub, si) => (
            <motion.section
              key={sub.id}
              className={styles.subchapter}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.subHeader}>
                <span className={styles.subNumber}>{sub.number}</span>
                <h2 className={styles.subTitle}>{sub.title}</h2>
              </div>
              <div className={styles.subContent}>
                {sub.content.map((block, bi) => renderBlock(block, si * 100 + bi))}
              </div>
            </motion.section>
          ))}
        </main>
      </div>
    </PageTransition>
  );
}
