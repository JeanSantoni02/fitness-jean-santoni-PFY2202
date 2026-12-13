import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { CLAVE_ALMACENAMIENTO, calcularEstadisticas, cargarEstado, planReducer } from './planLogica.js';

/*
 * Estado global del plan de ejercicios del usuario:
 *  - plan:      entrenamientos que el usuario agregó a su plan
 *  - registros: sesiones completadas (historial) con duración y calorías quemadas
 * Se guarda en localStorage para no perder el progreso al recargar la página.
 */
const PlanContext = createContext(null);

export function PlanProvider({ children }) {
  const [estado, despachar] = useReducer(planReducer, undefined, cargarEstado);

  useEffect(() => {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(estado));
  }, [estado]);

  const valor = useMemo(
    () => ({
      ...estado,
      estadisticas: calcularEstadisticas(estado.registros),
      estaEnPlan: (id) => estado.plan.some((e) => e.id === Number(id)),
      agregarAlPlan: (entrenamiento) => despachar({ tipo: 'agregar', entrenamiento }),
      quitarDelPlan: (id) => despachar({ tipo: 'quitar', id }),
      registrarSesion: (entrenamiento, calorias) =>
        despachar({ tipo: 'registrar', entrenamiento, calorias, fecha: new Date().toISOString() }),
      eliminarRegistro: (id) => despachar({ tipo: 'eliminarRegistro', id }),
      reiniciar: () => despachar({ tipo: 'reiniciar' })
    }),
    [estado]
  );

  return <PlanContext.Provider value={valor}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const contexto = useContext(PlanContext);
  if (!contexto) throw new Error('usePlan debe usarse dentro de <PlanProvider>');
  return contexto;
}
