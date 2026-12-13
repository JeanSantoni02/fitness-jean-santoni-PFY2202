import { formatearDuracion, formatearNumero } from '../utils/formato.js';

// Tarjetas con el progreso del usuario calculado a partir de sus sesiones registradas
export default function ResumenEstadisticas({ estadisticas }) {
  const { sesiones, minutos, calorias, categoriaFavorita } = estadisticas;
  const items = [
    { etiqueta: 'Sesiones completadas', valor: formatearNumero(sesiones), icono: '✅' },
    { etiqueta: 'Tiempo entrenado', valor: formatearDuracion(minutos), icono: '⏱️' },
    { etiqueta: 'Calorías quemadas', valor: `${formatearNumero(calorias)} kcal`, icono: '🔥' },
    { etiqueta: 'Categoría favorita', valor: categoriaFavorita ?? '—', icono: '⭐' }
  ];
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Resumen de progreso">
      {items.map((item) => (
        <div key={item.etiqueta} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <dt className="text-sm text-slate-500">
            <span aria-hidden="true">{item.icono}</span> {item.etiqueta}
          </dt>
          <dd className="mt-1 text-2xl font-bold text-slate-800">{item.valor}</dd>
        </div>
      ))}
    </dl>
  );
}
