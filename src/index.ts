import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { Hono } from 'hono';
import { initDb } from './db/client.js';
import authRoutes from './routes/authRoutes.js';
import homeRoutes from './routes/homeRoutes.js';

const app = new Hono();

await initDb();

app.use('/public/*', serveStatic({ root: './' }));
app.route('/', authRoutes);
app.route('/home', homeRoutes);

serve({ fetch: app.fetch, port: 3000 }, (info) => {
  console.log(`Server running at http://localhost:${info.port}/login`);
});
