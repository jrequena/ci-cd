import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { crearServidor } from '../src/server.js';

let servidor;
let base;

// Puerto 0 = el sistema operativo elige uno libre (evita choques en CI)
beforeAll(async () => {
  servidor = crearServidor();
  await new Promise((resolve) => servidor.listen(0, resolve));
  base = `http://localhost:${servidor.address().port}`;
});

afterAll(() => {
  servidor.close();
});

describe('servidor HTTP', () => {
  it('responde ok en /health', async () => {
    const res = await fetch(`${base}/health`);
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ status: 'ok', version: expect.any(String) });
  });

  it('responde ok en /version', async () => {
    const res = await fetch(`${base}/version`);
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ version: expect.any(String) });
  });

  it('suma vía /sumar?a=2&b=3', async () => {
    const res = await fetch(`${base}/sumar?a=2&b=3`);
    expect(await res.json()).toEqual({ resultado: 5 });
  });

  it('devuelve 400 al dividir entre cero', async () => {
    const res = await fetch(`${base}/dividir?a=1&b=0`);
    expect(res.status).toBe(400);
  });

  it('devuelve 404 en rutas desconocidas', async () => {
    const res = await fetch(`${base}/potencia?a=2&b=3`);
    expect(res.status).toBe(404);
  });
});
