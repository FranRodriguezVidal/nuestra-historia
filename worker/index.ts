// Backend — Cloudflare Worker con Hono
import { Hono } from 'hono';
import { cors } from 'hono/cors';

// Tipos de bindings de Cloudflare (ampliables con KV, D1, R2, etc.)
interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  // Añadir aquí futuros bindings:
  // COMMENTS_KV: KVNamespace;
  // DB: D1Database;
}

const app = new Hono<{ Bindings: Env }>();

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

  // TODO: persistir en KV o D1 cuando esté configurado
  console.log('[vote]', { questionId: body.questionId, optionId: body.optionId });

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

  // TODO: persistir en KV o D1 cuando esté configurado
  console.log('[comment] sectionId:', body.sectionId);

  return c.json({ success: true, message: 'Comentario guardado' });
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
