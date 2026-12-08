// Conexión a PostgreSQL.
// Un "pool" es un conjunto de conexiones abiertas que se reutilizan:
// así no abrimos y cerramos una conexión nueva en cada petición.
import pg from 'pg';

const { Pool } = pg;

// Sin pasarle nada, Pool lee solo las variables PGHOST, PGPORT, PGUSER,
// PGPASSWORD y PGDATABASE del entorno (las cargamos desde .env).
export const pool = new Pool();

// Función de ayuda para lanzar consultas desde el resto del código.
// Usamos parámetros ($1, $2...) en vez de concatenar texto,
// así PostgreSQL se protege de la inyección SQL.
export const query = (text, params) => pool.query(text, params);
