const formatoFecha = new Intl.DateTimeFormat('es-CL', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
});
const formatoNumero = new Intl.NumberFormat('es-CL');

// 45 -> "45 min" · 90 -> "1 h 30 min" · 120 -> "2 h"
export function formatearDuracion(minutos) {
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  if (horas === 0) return `${resto} min`;
  return resto === 0 ? `${horas} h` : `${horas} h ${resto} min`;
}

// 1500 -> "1.500"
export const formatearNumero = (valor) => formatoNumero.format(valor);

// Fecha ISO -> "13 dic 2026, 15:30"
export const formatearFecha = (iso) => formatoFecha.format(new Date(iso));

// Ejercicio -> "4 × 10 reps" o "5 × 40 s" (series por repeticiones o por tiempo)
export function formatearSeries({ series, repeticiones, duracionSegundos }) {
  if (repeticiones) return `${series} × ${repeticiones} reps`;
  if (duracionSegundos >= 120 && duracionSegundos % 60 === 0) return `${series} × ${duracionSegundos / 60} min`;
  return `${series} × ${duracionSegundos} s`;
}
