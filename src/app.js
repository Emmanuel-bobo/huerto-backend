// Configuración de la aplicación Express (sin arrancarla).
// Separarlo de index.js permite, más adelante, testear la app sin abrir un puerto.
import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health.routes.js';
import huertosRoutes from './routes/huertos.routes.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';

const app = express();

// 1. Middlewares globales (se ejecutan en todas las peticiones, en este orden)
app.use(cors({ origin: process.env.CORS_ORIGIN })); // deja que el frontend (otro puerto) llame a la API
app.use(express.json()); // convierte el cuerpo JSON de la petición en req.body

// 2. Rutas
app.use('/api/health', healthRoutes);
app.use('/api/huertos', huertosRoutes);

// 3. Si nada ha respondido: 404, y si algo ha fallado: error
app.use(notFound);
app.use(errorHandler);

export default app;
