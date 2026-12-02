import express from 'express';
import cors from 'cors';

import peliculasRoutes from './routes/peliculas.routes.js';
import avesRoutes from './routes/aves.routes.js';
import comidaRoutes from './routes/comida.routes.js';
import animeRoutes from './routes/anime.routes.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas de los módulos
app.use('/api/peliculas', peliculasRoutes);
app.use('/api/aves', avesRoutes);
app.use('/api/comida', comidaRoutes);
app.use('/api/anime', animeRoutes);

// Ruta principal
app.get('/', (_req, res) => {
  res.json({
    mensaje: 'API de CAPA funcionando correctamente',
    proyecto: 'CAPA',
    modulos: ['peliculas', 'aves', 'comida', 'anime']
  });
});

// Ruta de salud
app.get('/api/health', (_req, res) => {
  res.json({
    estado: 'activo',
    servicio: 'CAPA API'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor CAPA ejecutándose en http://localhost:${PORT}`);
});
