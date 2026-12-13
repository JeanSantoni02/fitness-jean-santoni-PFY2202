import { Link } from 'react-router-dom';
import BadgeCategoria from './BadgeCategoria.jsx';
import { formatearDuracion } from '../utils/formato.js';

// Tarjeta de un entrenamiento obtenido desde la API REST (título, duración y categoría)
export default function TarjetaEntrenamiento({ entrenamiento, enPlan = false }) {
  const { id, titulo, categoria, duracion, nivel, emoji, descripcion } = entrenamiento;
  return (
    <Link
      to={`/entrenamientos/${id}`}
      data-cy="tarjeta-entrenamiento"
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div
        className="flex h-24 items-center justify-center bg-gradient-to-br from-emerald-100 to-teal-50 text-5xl"
        aria-hidden="true"
      >
        {emoji}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <BadgeCategoria categoria={categoria} />
          {enPlan && <span className="text-xs font-semibold text-emerald-700">✓ En mi plan</span>}
        </div>
        <h3 className="mt-2 text-lg font-bold text-slate-800">{titulo}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500">{descripcion}</p>
        <div className="mt-auto flex items-center gap-4 pt-4 text-sm text-slate-600">
          <span>⏱️ {formatearDuracion(duracion)}</span>
          <span>📶 {nivel}</span>
        </div>
        <span className="pt-3 text-sm font-semibold text-emerald-700 group-hover:underline">Ver detalle →</span>
      </div>
    </Link>
  );
}
