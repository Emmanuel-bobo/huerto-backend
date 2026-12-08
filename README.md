# 🌱 Huerto – Backend

API REST del **planificador de huerto y cuaderno de labores**, proyecto final del ciclo de Desarrollo de Aplicaciones Web (DAW).

## Tecnologías

- **Node.js** + **Express 5** – servidor y API REST
- **PostgreSQL** – base de datos
- **pg** – conexión de Node con PostgreSQL

## Estructura

```
huerto-backend/
├── db/schema.sql          → tablas de la base de datos y datos de ejemplo
├── src/
│   ├── index.js           → arranca el servidor
│   ├── app.js             → configuración de Express (middlewares y rutas)
│   ├── db/pool.js         → conexión a PostgreSQL
│   ├── routes/            → URLs de la API
│   ├── controllers/       → lógica de cada operación
│   └── middlewares/       → gestión de errores y rutas no encontradas
├── peticiones.http        → pruebas de la API (extensión REST Client de VS Code)
└── .env.example           → plantilla de configuración
```

## Puesta en marcha

Requisitos: Node.js 20.6 o superior y PostgreSQL.

1. Instalar dependencias:
```bash
   npm install
```
2. Crear una base de datos llamada `huerto` y ejecutar `db/schema.sql` (por ejemplo, desde el Query Tool de pgAdmin).
3. Copiar `.env.example` como `.env` y poner la contraseña de PostgreSQL.
4. Arrancar el servidor:
```bash
   npm run dev
```
5. Comprobar en el navegador: http://localhost:3000/api/health

## Endpoints (Sprint 1)

| Método | URL | Descripción | Respuesta |
|---|---|---|---|
| GET | `/api/health` | Comprueba que la API y la base de datos funcionan | 200 |
| GET | `/api/huertos` | Lista todos los huertos | 200 |
| GET | `/api/huertos/:id` | Devuelve un huerto | 200 / 404 |
| POST | `/api/huertos` | Crea un huerto | 201 / 400 |
| PUT | `/api/huertos/:id` | Modifica un huerto | 200 / 400 / 404 |
| DELETE | `/api/huertos/:id` | Borra un huerto | 204 / 404 |

Ejemplo de cuerpo para POST y PUT:

```json
{
  "nombre": "Huerto del patio",
  "ubicacion": "Patio trasero",
  "ancho_m": 4,
  "largo_m": 6,
  "descripcion": "Tomates, pimientos y lechugas"
}
```

Solo `nombre` es obligatorio. `ancho_m` y `largo_m`, si se envían, deben ser mayores que 0.

## Seguridad

- Consultas parametrizadas (`$1, $2...`) para evitar inyección SQL.
- Validación de datos en el backend y restricciones `CHECK` en la base de datos.
- El archivo `.env` con las credenciales no se sube al repositorio.

## Autor

Emmanuel Bobo – 2º DAW