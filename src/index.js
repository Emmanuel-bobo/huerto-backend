// Punto de entrada: arranca el servidor.
import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API del huerto escuchando en http://localhost:${PORT}`);
});
