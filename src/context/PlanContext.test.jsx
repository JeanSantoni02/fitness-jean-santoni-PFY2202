import { act, renderHook } from '@testing-library/react';
import { PlanProvider, usePlan } from './PlanContext.jsx';
import { CLAVE_ALMACENAMIENTO, calcularEstadisticas, cargarEstado, planReducer } from './planLogica.js';
import { entrenamientos } from '../mocks/handlers.js';

const [carrera, fuerza] = entrenamientos;
const usarPlan = () => renderHook(() => usePlan(), { wrapper: PlanProvider });

describe('PlanContext', () => {
  test('agrega y quita entrenamientos del plan sin duplicarlos', () => {
    const { result } = usarPlan();
    act(() => result.current.agregarAlPlan(carrera));
    act(() => result.current.agregarAlPlan(carrera));
    act(() => result.current.agregarAlPlan(fuerza));
    expect(result.current.plan.map((e) => e.id)).toEqual([1, 2]);
    expect(result.current.estaEnPlan('1')).toBe(true);

    act(() => result.current.quitarDelPlan(1));
    expect(result.current.plan.map((e) => e.id)).toEqual([2]);
    expect(result.current.estaEnPlan(1)).toBe(false);
  });

  test('registra sesiones completadas y calcula las estadísticas', () => {
    const { result } = usarPlan();
    act(() => result.current.registrarSesion(carrera, 320));
    act(() => result.current.registrarSesion(fuerza, 240));
    act(() => result.current.registrarSesion(carrera, 320));

    const { estadisticas, registros } = result.current;
    expect(registros).toHaveLength(3);
    expect(registros[0]).toEqual(expect.objectContaining({ titulo: 'Carrera continua 5K', calorias: 320 }));
    expect(estadisticas).toEqual(
      expect.objectContaining({ sesiones: 3, minutos: 120, calorias: 880, categoriaFavorita: 'Cardio' })
    );

    act(() => result.current.eliminarRegistro(registros[0].id));
    expect(result.current.registros).toHaveLength(2);
  });

  test('guarda el progreso en localStorage y lo reinicia', () => {
    const { result } = usarPlan();
    act(() => result.current.agregarAlPlan(fuerza));
    expect(JSON.parse(localStorage.getItem(CLAVE_ALMACENAMIENTO)).plan).toHaveLength(1);

    act(() => result.current.reiniciar());
    expect(result.current.plan).toEqual([]);
    expect(result.current.registros).toEqual([]);
  });

  test('carga el estado guardado y descarta datos corruptos', () => {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify({ plan: [{ id: 3 }], registros: [] }));
    expect(cargarEstado().plan).toEqual([{ id: 3 }]);

    localStorage.setItem(CLAVE_ALMACENAMIENTO, '{no es json');
    expect(cargarEstado()).toEqual({ plan: [], registros: [] });

    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify({ plan: 'x' }));
    expect(cargarEstado()).toEqual({ plan: [], registros: [] });
  });

  test('el reducer rechaza acciones desconocidas', () => {
    expect(() => planReducer({ plan: [], registros: [] }, { tipo: 'otra' })).toThrow('Acción desconocida');
  });

  test('las estadísticas de un historial vacío no tienen categoría favorita', () => {
    expect(calcularEstadisticas([])).toEqual({
      sesiones: 0,
      minutos: 0,
      calorias: 0,
      porCategoria: {},
      categoriaFavorita: null
    });
  });

  test('usePlan falla fuera de <PlanProvider>', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => usePlan())).toThrow('usePlan debe usarse dentro de <PlanProvider>');
    console.error.mockRestore();
  });
});
