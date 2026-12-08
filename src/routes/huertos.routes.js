// Rutas de huertos: relaciona cada URL + método HTTP con su función del controlador.
import { Router } from 'express';
import {
  listarHuertos,
  obtenerHuerto,
  crearHuerto,
  actualizarHuerto,
  borrarHuerto,
} from '../controllers/huertos.controller.js';

const router = Router();

// Comprueba que el :id de la URL es un número entero antes de llegar al controlador.
router.param('id', (req, res, next, id) => {
  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ error: 'El id debe ser un número entero' });
  }
  next();
});

// Todas estas rutas empiezan por /api/huertos (lo indicamos en app.js)
router.get('/', listarHuertos);        // GET    /api/huertos
router.get('/:id', obtenerHuerto);     // GET    /api/huertos/3
router.post('/', crearHuerto);         // POST   /api/huertos
router.put('/:id', actualizarHuerto);  // PUT    /api/huertos/3
router.delete('/:id', borrarHuerto);   // DELETE /api/huertos/3

export default router;
