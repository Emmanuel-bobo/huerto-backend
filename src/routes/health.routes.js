// Ruta de comprobación: sirve para saber si la API y la base de datos responden.
import { Router } from 'express';
import { query } from '../db/pool.js';

const router = Router();

// GET /api/health
router.get('/', async (req, res) => {
  // Si la consulta falla, Express 5 manda el error al errorHandler solo.
  const { rows } = await query('SELECT NOW() AS hora');
  res.json({ estado: 'ok', baseDeDatos: 'conectada', hora: rows[0].hora });
});

export default router;
