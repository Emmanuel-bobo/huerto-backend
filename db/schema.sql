-- Esquema de la base de datos del huerto.
-- Se irá ampliando sprint a sprint con las tablas de las historias de usuario.
-- Cómo ejecutarlo: en pgAdmin, clic derecho en la base de datos "huerto"
-- → Query Tool → abrir este archivo → Execute (F5).

-- ============================================================
-- SPRINT 1: huertos
-- ============================================================

-- Si la tabla ya existe la borramos, así podemos ejecutar el script varias veces.
DROP TABLE IF EXISTS huertos;

CREATE TABLE huertos (
  id           SERIAL PRIMARY KEY,                 -- número que PostgreSQL asigna solo (1, 2, 3...)
  nombre       VARCHAR(100) NOT NULL,              -- obligatorio
  ubicacion    VARCHAR(150),                       -- opcional, p. ej. "Patio trasero"
  ancho_m      NUMERIC(6,2) CHECK (ancho_m > 0),   -- metros, con 2 decimales, mayor que 0
  largo_m      NUMERIC(6,2) CHECK (largo_m > 0),
  descripcion  TEXT,
  creado_en    TIMESTAMP NOT NULL DEFAULT NOW()    -- fecha de creación automática
);

-- Datos de ejemplo para probar
INSERT INTO huertos (nombre, ubicacion, ancho_m, largo_m, descripcion) VALUES
  ('Huerto del patio', 'Patio trasero', 4, 6, 'Tomates, pimientos y lechugas'),
  ('Bancal de aromáticas', 'Terraza', 1.2, 2.5, 'Albahaca, romero y tomillo');
