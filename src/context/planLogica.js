/*
 * Lógica pura del plan de ejercicios (sin React): estado inicial, persistencia,
 * reducer con las acciones del usuario y cálculo de estadísticas.
 */
export const CLAVE_ALMACENAMIENTO = 'fittrack-santoni';
const ESTADO_INICIAL = { plan: [], registros: [] };

export function cargarEstado() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_ALMACENAMIENTO));
    if (Array.isArray(guardado?.plan) && Array.isArray(guardado?.registros)) return guardado;
  } catch {
    // Si el JSON guardado está corrupto se parte desde cero
  }
  return ESTADO_INICIAL;
}

const resumir = ({ id, titulo, categoria, duracion, emoji }) => ({ id, titulo, categoria, duracion, emoji });
const nuevoId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export function planReducer(estado, accion) {
  switch (accion.tipo) {
    case 'agregar':
      if (estado.plan.some((e) => e.id === accion.entrenamiento.id)) return estado;
      return { ...estado, plan: [...estado.plan, resumir(accion.entrenamiento)] };
    case 'quitar':
      return { ...estado, plan: estado.plan.filter((e) => e.id !== accion.id) };
    case 'registrar':
      return {
        ...estado,
        registros: [
          {
            id: nuevoId(),
            entrenamientoId: accion.entrenamiento.id,
            titulo: accion.entrenamiento.titulo,
            categoria: accion.entrenamiento.categoria,
            duracion: accion.entrenamiento.duracion,
            calorias: accion.calorias,
            fecha: accion.fecha
          },
          ...estado.registros
        ]
      };
    case 'eliminarRegistro':
      return { ...estado, registros: estado.registros.filter((r) => r.id !== accion.id) };
    case 'reiniciar':
      return ESTADO_INICIAL;
    default:
      throw new Error(`Acción desconocida: ${accion.tipo}`);
  }
}

// Totales del historial: sesiones, minutos, calorías y categoría más entrenada
export function calcularEstadisticas(registros) {
  const porCategoria = {};
  registros.forEach((r) => {
    porCategoria[r.categoria] = (porCategoria[r.categoria] ?? 0) + 1;
  });
  const categoriaFavorita = Object.entries(porCategoria).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  return {
    sesiones: registros.length,
    minutos: registros.reduce((suma, r) => suma + r.duracion, 0),
    calorias: registros.reduce((suma, r) => suma + r.calorias, 0),
    porCategoria,
    categoriaFavorita
  };
}
