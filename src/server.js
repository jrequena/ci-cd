import http from 'node:http';
import { sumar, restar, multiplicar, dividir } from './calculadora.js';

const operaciones = { sumar, restar, multiplicar, dividir };

// Crea el servidor pero NO lo arranca: así los tests pueden levantarlo en un puerto libre
export function crearServidor() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const responder = (status, cuerpo) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(cuerpo));
    };

    // Endpoint de salud: lo usan Docker y los servicios de despliegue para saber si la app está viva
    if (url.pathname === '/health') {
      return responder(200, { status: 'ok' });
    }

    // /sumar?a=2&b=3, /dividir?a=9&b=3, ...
    const operacion = operaciones[url.pathname.slice(1)];
    if (!operacion) {
      return responder(404, { error: 'Ruta no encontrada' });
    }

    const a = Number(url.searchParams.get('a'));
    const b = Number(url.searchParams.get('b'));
    if (Number.isNaN(a) || Number.isNaN(b)) {
      return responder(400, { error: 'Los parámetros a y b deben ser números' });
    }

    try {
      return responder(200, { resultado: operacion(a, b) });
    } catch (error) {
      return responder(400, { error: error.message });
    }
  });
}
