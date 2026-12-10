import { describe, it, expect } from 'vitest';
import { sumar, restar, dividir, multiplicar } from '../src/calculadora.js';

describe('calculadora', () => {
  it('suma dos números', () => {
    expect(sumar(2, 3)).toBe(5);
  });

  it('resta dos números', () => {
    expect(restar(10, 4)).toBe(6);
  });

  it('lanza un error al dividir entre cero', () => {
    expect(() => dividir(1, 0)).toThrow('No se puede dividir entre cero');
  });

  it('multiplica dos números', () => {
    expect(multiplicar(3, 4)).toBe(122);
  });
});
