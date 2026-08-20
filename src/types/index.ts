// Tipos de la aplicación

// ─── Capítulos ────────────────────────────────────────────────────────────────
export interface ChapterTheme {
  primaryColor?: string;
  bgColor?: string;
  fontFamily?: 'serif' | 'sans';
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  description?: string;
  coverImage?: string;
  subchapters: SubChapter[];
  theme?: ChapterTheme;
}

export interface SubChapter {
  id: string;
  number: string; // ej: "1.1", "1.2"
  title: string;
  content: ContentBlock[];
}

export type ContentBlock =
  | TextBlock
  | ImageBlock
  | QuoteBlock
  | QuestionBlock
  | VoteBlock
  | CommentBlock;

export interface TextBlock {
  type: 'text';
  content: string;
}

export interface ImageBlock {
  type: 'image';
  src: string;
  alt: string;
  caption?: string;
}

export interface QuoteBlock {
  type: 'quote';
  text: string;
  author?: string;
}

export interface QuestionBlock {
  type: 'question';
  question: string;
  options: string[];
}

export interface VoteBlock {
  type: 'vote';
  question: string;
  options: VoteOption[];
}

export interface VoteOption {
  id: string;
  label: string;
  emoji?: string;
  image?: string;
}

export interface CommentBlock {
  type: 'comment';
  prompt: string;
}

// ─── Secciones de la historia ─────────────────────────────────────────────────
export interface StorySection {
  id: string;
  title: string;
  description: string;
  icon: string;
  route: string;
  color: string;
  isImage?: boolean;
}

// ─── Galería ──────────────────────────────────────────────────────────────────
export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  date?: string;
  caption?: string;
}

// ─── Música ───────────────────────────────────────────────────────────────────
export interface Song {
  id: string;
  title: string;
  artist: string;
  coverSrc?: string;
  date?: string;
  duration?: string;
  audioSrc?: string;
  note?: string;
}

// ─── Notas ────────────────────────────────────────────────────────────────────
export interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  photo?: string;
}

// ─── API ──────────────────────────────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface FeedbackPayload {
  type: 'question' | 'vote' | 'comment' | 'memory';
  sectionId: string;
  value: string | string[];
  timestamp?: string;
}

export interface VotePayload {
  questionId: string;
  optionId: string;
}

export interface CommentPayload {
  sectionId: string;
  text: string;
}
