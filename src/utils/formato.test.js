import { formatearDuracion, formatearFecha, formatearNumero, formatearSeries } from './formato.js';

describe('utils/formato', () => {
  test('formatearDuracion muestra minutos y horas', () => {
    expect(formatearDuracion(45)).toBe('45 min');
    expect(formatearDuracion(60)).toBe('1 h');
    expect(formatearDuracion(95)).toBe('1 h 35 min');
  });

  test('formatearNumero usa separador de miles chileno', () => {
    expect(formatearNumero(1500)).toBe('1.500');
  });

  test('formatearFecha incluye el año', () => {
    expect(formatearFecha('2026-12-13T15:30:00.000Z')).toMatch(/2026/);
  });

  test('formatearSeries distingue ejercicios por repeticiones o por tiempo', () => {
    expect(formatearSeries({ series: 4, repeticiones: 10, duracionSegundos: null })).toBe('4 × 10 reps');
    expect(formatearSeries({ series: 5, repeticiones: null, duracionSegundos: 40 })).toBe('5 × 40 s');
    expect(formatearSeries({ series: 1, repeticiones: null, duracionSegundos: 1500 })).toBe('1 × 25 min');
  });
});
