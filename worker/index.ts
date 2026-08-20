// Backend — Cloudflare Worker con Hono
import { Hono } from 'hono';
import { cors } from 'hono/cors';

// Tipos de bindings de Cloudflare (ampliables con KV, D1, R2, etc.)
interface KVListResult {
  keys: Array<{ name: string }>;
}

interface KVBinding {
  put(key: string, value: string): Promise<void>;
  get(key: string): Promise<string | null>;
  list(options?: { prefix?: string; limit?: number }): Promise<KVListResult>;
}

interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  RESPONSES_KV: KVBinding;
  RESPONSES_PIN: string;
  // Añadir aquí futuros bindings:
  // COMMENTS_KV: KVNamespace;
  // DB: D1Database;
}

const app = new Hono<{ Bindings: Env }>();

interface VoteResponseEntry {
  id: string;
  type: 'vote';
  sectionId: string;
  questionId: string;
  optionId: string;
  createdAt: string;
}

interface CommentResponseEntry {
  id: string;
  type: 'comment';
  sectionId: string;
  text: string;
  createdAt: string;
}

type ResponseEntry = VoteResponseEntry | CommentResponseEntry;

type SaveResponseEntryInput =
  | {
    type: 'vote';
    sectionId: string;
    questionId: string;
    optionId: string;
  }
  | {
    type: 'comment';
    sectionId: string;
    text: string;
  };

async function saveResponseEntry(c: { env: Env }, entry: SaveResponseEntryInput) {
  const createdAt = new Date().toISOString();
  const id = crypto.randomUUID();
  const stored: ResponseEntry = { ...entry, id, createdAt };
  const key = `response:${createdAt}:${id}`;
  await c.env.RESPONSES_KV.put(key, JSON.stringify(stored));
}

// CORS para desarrollo local
app.use('/api/*', cors({ origin: '*' }));

// ─── /api/health ──────────────────────────────────────────────────────────────
app.get('/api/health', (c) => {
  return c.json({
    status: 'ok',
    service: 'nuestra-historia-api',
    timestamp: new Date().toISOString(),
    version: '0.1.0',
  });
});

// ─── /api/feedback ────────────────────────────────────────────────────────────
app.post('/api/feedback', async (c) => {
  const body = await c.req.json<{
    type?: string;
    sectionId?: string;
    value?: string | string[];
  }>();

  if (!body.type || !body.sectionId || body.value === undefined) {
    return c.json({ success: false, error: 'Faltan campos requeridos: type, sectionId, value' }, 400);
  }

  const allowedTypes = ['question', 'vote', 'comment', 'memory'];
  if (!allowedTypes.includes(body.type)) {
    return c.json({ success: false, error: 'Tipo no válido' }, 400);
  }

  // TODO: persistir en KV o D1 cuando esté configurado
  console.log('[feedback]', { type: body.type, sectionId: body.sectionId });

  return c.json({ success: true, message: 'Feedback recibido' });
});

// ─── /api/votes ───────────────────────────────────────────────────────────────
app.post('/api/votes', async (c) => {
  const body = await c.req.json<{
    questionId?: string;
    optionId?: string;
  }>();

  if (!body.questionId || !body.optionId) {
    return c.json({ success: false, error: 'Faltan campos: questionId, optionId' }, 400);
  }

  await saveResponseEntry(c, {
    type: 'vote',
    sectionId: 'instagram',
    questionId: body.questionId,
    optionId: body.optionId,
  });

  return c.json({ success: true, message: 'Voto registrado' });
});

// ─── /api/comments ────────────────────────────────────────────────────────────
app.post('/api/comments', async (c) => {
  const body = await c.req.json<{
    sectionId?: string;
    text?: string;
  }>();

  if (!body.sectionId || !body.text) {
    return c.json({ success: false, error: 'Faltan campos: sectionId, text' }, 400);
  }

  if (body.text.length > 1000) {
    return c.json({ success: false, error: 'El comentario es demasiado largo (máx. 1000 caracteres)' }, 400);
  }

  await saveResponseEntry(c, {
    type: 'comment',
    sectionId: body.sectionId,
    text: body.text,
  });

  return c.json({ success: true, message: 'Comentario guardado' });
});

// ─── /api/responses ───────────────────────────────────────────────────────────
app.get('/api/responses', async (c) => {
  const providedPin = c.req.header('x-responses-pin');
  if (!providedPin || providedPin !== c.env.RESPONSES_PIN) {
    return c.json({ success: false, error: 'PIN no válido' }, 401);
  }

  const sectionId = c.req.query('sectionId');
  const listed = await c.env.RESPONSES_KV.list({ prefix: 'response:', limit: 1000 });
  const rawEntries = await Promise.all(
    listed.keys.map(async (item: { name: string }) => c.env.RESPONSES_KV.get(item.name)),
  );

  const parsed = rawEntries
    .filter((value: string | null): value is string => Boolean(value))
    .map((value: string) => JSON.parse(value) as ResponseEntry)
    .filter((entry: ResponseEntry) => (sectionId ? entry.sectionId === sectionId : true))
    .sort((a: ResponseEntry, b: ResponseEntry) => b.createdAt.localeCompare(a.createdAt));

  return c.json({ success: true, data: parsed });
});

// ─── /api/uploads ─────────────────────────────────────────────────────────────
app.post('/api/uploads', (c) => {
  // TODO: implementar subida de imágenes a R2 cuando esté configurado
  return c.json({
    success: false,
    message: 'Subida de archivos no implementada aún. Configura R2 en wrangler.jsonc.',
  }, 501);
});

// El Worker exporta el handler de Hono.
// Cloudflare servirá los assets estáticos directamente para rutas que no empiecen por /api/*
export default app;
