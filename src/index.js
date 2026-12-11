import { crearServidor } from './server.js';

// El puerto llega por variable de entorno (Docker, Render, Fly.io lo usan así)
const PORT = process.env.PORT || 3000;

crearServidor().listen(PORT, () => {
  console.log(`Calculadora escuchando en http://localhost:${PORT}`);
});
