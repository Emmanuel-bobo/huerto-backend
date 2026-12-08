// Controlador de huertos: aquí está la lógica de cada operación del CRUD.
// Cada función recibe la petición (req) y construye la respuesta (res).
import { query } from '../db/pool.js';

// ------------------------------------------------------------
// Funciones de ayuda
// ------------------------------------------------------------

// Crea un error con un código HTTP. El errorHandler lo convertirá en respuesta JSON.
function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

// Comprueba los datos que llegan del frontend y devuelve solo los campos permitidos.
// Si algo está mal, lanza un error 400 (Bad Request).
function validarHuerto(body) {
  const { nombre, ubicacion, ancho_m, largo_m, descripcion } = body;

  if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
    throw httpError(400, 'El nombre es obligatorio');
  }
  if (nombre.length > 100) {
    throw httpError(400, 'El nombre no puede tener más de 100 caracteres');
  }
  for (const [campo, valor] of [['ancho_m', ancho_m], ['largo_m', largo_m]]) {
    if (valor !== undefined && valor !== null && !(Number(valor) > 0)) {
      throw httpError(400, `${campo} debe ser un número mayor que 0`);
    }
  }

  return {
    nombre: nombre.trim(),
    ubicacion: ubicacion ?? null, // ?? → si no viene, guardamos null
    ancho_m: ancho_m ?? null,
    largo_m: largo_m ?? null,
    descripcion: descripcion ?? null,
  };
}

// ------------------------------------------------------------
// Operaciones del CRUD
// ------------------------------------------------------------

// GET /api/huertos → lista todos los huertos
export async function listarHuertos(req, res) {
  const { rows } = await query('SELECT * FROM huertos ORDER BY id');
  res.json(rows);
}

// GET /api/huertos/:id → devuelve un huerto concreto
export async function obtenerHuerto(req, res) {
  const { rows } = await query('SELECT * FROM huertos WHERE id = $1', [req.params.id]);
  if (rows.length === 0) throw httpError(404, 'Huerto no encontrado');
  res.json(rows[0]);
}

// POST /api/huertos → crea un huerto nuevo
export async function crearHuerto(req, res) {
  const h = validarHuerto(req.body);
  const { rows } = await query(
    `INSERT INTO huertos (nombre, ubicacion, ancho_m, largo_m, descripcion)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`, // RETURNING * → PostgreSQL nos devuelve la fila creada (con su id)
    [h.nombre, h.ubicacion, h.ancho_m, h.largo_m, h.descripcion]
  );
  res.status(201).json(rows[0]); // 201 = Created
}

// PUT /api/huertos/:id → modifica un huerto existente
export async function actualizarHuerto(req, res) {
  const h = validarHuerto(req.body);
  const { rows } = await query(
    `UPDATE huertos
     SET nombre = $1, ubicacion = $2, ancho_m = $3, largo_m = $4, descripcion = $5
     WHERE id = $6
     RETURNING *`,
    [h.nombre, h.ubicacion, h.ancho_m, h.largo_m, h.descripcion, req.params.id]
  );
  if (rows.length === 0) throw httpError(404, 'Huerto no encontrado');
  res.json(rows[0]);
}

// DELETE /api/huertos/:id → borra un huerto
export async function borrarHuerto(req, res) {
  const { rowCount } = await query('DELETE FROM huertos WHERE id = $1', [req.params.id]);
  if (rowCount === 0) throw httpError(404, 'Huerto no encontrado');
  res.status(204).end(); // 204 = No Content (borrado, no hay nada que devolver)
}
