// Middlewares finales: se ejecutan cuando ninguna ruta ha respondido o algo ha fallado.

// 404: ninguna ruta coincide con la URL pedida.
export function notFound(req, res) {
  res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
}

// Errores: Express sabe que es un manejador de errores porque recibe 4 parámetros.
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: status === 500 ? 'Error interno del servidor' : err.message });
}
