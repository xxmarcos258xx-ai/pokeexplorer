import express from 'express';
import path from 'node:path';
import pokemonRoutes from './routes/pokemon.routes.js';
import typesRoutes from './routes/types.routes.js';
import favoritesRoutes from './routes/favorites.routes.js';

import teamRoutes from './routes/team.routes.js';

const app = express();

app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, '../public')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/pokemon', pokemonRoutes);
app.use('/api/types', typesRoutes);
app.use('/api/favorites', favoritesRoutes);
app.use('/api/team', teamRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: 'Ocurrió un error' });
});

export default app;
