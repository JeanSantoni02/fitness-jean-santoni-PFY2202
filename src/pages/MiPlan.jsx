import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePlan } from '../context/PlanContext.jsx';
import { formatearDuracion, formatearFecha } from '../utils/formato.js';
import BadgeCategoria from '../components/BadgeCategoria.jsx';
import ResumenEstadisticas from '../components/ResumenEstadisticas.jsx';

// Plan de ejercicios del usuario y seguimiento de las sesiones registradas
export default function MiPlan() {
  const { plan, registros, estadisticas, quitarDelPlan, eliminarRegistro, reiniciar } = usePlan();
  const [confirmando, setConfirmando] = useState(false);

  if (plan.length === 0 && registros.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-6xl" aria-hidden="true">
          📋
        </p>
        <h1 className="mt-4 text-2xl font-semibold">Tu plan está vacío</h1>
        <p className="mt-2 text-slate-500">
          Agrega entrenamientos y registra tus sesiones para seguir tu progreso.
        </p>
        <Link
          to="/entrenamientos"
          className="mt-6 inline-block rounded-lg bg-emerald-600 px-5 py-2 font-semibold text-white hover:bg-emerald-700"
        >
          Ver entrenamientos
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Mi plan de entrenamiento</h1>
        <p className="mt-1 text-slate-500">
          Revisa tus rutinas planificadas y el historial de sesiones completadas.
        </p>
      </div>

      <ResumenEstadisticas estadisticas={estadisticas} />

      <section aria-labelledby="titulo-plan">
        <h2 id="titulo-plan" className="mb-3 text-xl font-bold">
          Entrenamientos planificados ({plan.length})
        </h2>
        {plan.length === 0 ? (
          <p className="text-slate-500">No tienes entrenamientos planificados.</p>
        ) : (
          <ul className="divide-y divide-slate-100 rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
            {plan.map((e) => (
              <li key={e.id} data-cy="item-plan" className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl" aria-hidden="true">
                    {e.emoji}
                  </span>
                  <div>
                    <Link to={`/entrenamientos/${e.id}`} className="font-semibold text-slate-800 hover:underline">
                      {e.titulo}
                    </Link>
                    <p className="flex items-center gap-2 text-sm text-slate-500">
                      <BadgeCategoria categoria={e.categoria} /> {formatearDuracion(e.duracion)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => quitarDelPlan(e.id)}
                  aria-label={`Quitar ${e.titulo} del plan`}
                  className="text-sm text-rose-600 hover:underline"
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="titulo-historial">
        <h2 id="titulo-historial" className="mb-3 text-xl font-bold">
          Historial de sesiones ({registros.length})
        </h2>
        {registros.length === 0 ? (
          <p className="text-slate-500">Aún no registras sesiones. ¡Completa un entrenamiento y regístralo!</p>
        ) : (
          <ul className="divide-y divide-slate-100 rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
            {registros.map((r) => (
              <li
                key={r.id}
                data-cy="item-registro"
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div>
                  <p className="font-semibold text-slate-800">{r.titulo}</p>
                  <p className="text-sm text-slate-500">
                    {formatearFecha(r.fecha)} · {formatearDuracion(r.duracion)} · {r.calorias} kcal
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => eliminarRegistro(r.id)}
                  aria-label={`Eliminar registro de ${r.titulo}`}
                  className="text-sm text-rose-600 hover:underline"
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="border-t border-slate-200 pt-6">
        {confirmando ? (
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm font-medium text-rose-700">¿Seguro? Se borrará tu plan y todo tu historial.</p>
            <button
              type="button"
              onClick={() => {
                reiniciar();
                setConfirmando(false);
              }}
              className="rounded-lg bg-rose-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-rose-700"
            >
              Sí, borrar todo
            </button>
            <button
              type="button"
              onClick={() => setConfirmando(false)}
              className="rounded-lg bg-slate-200 px-4 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-300"
            >
              Cancelar
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmando(true)}
            className="text-sm font-semibold text-rose-600 hover:underline"
          >
            Reiniciar progreso
          </button>
        )}
      </div>
    </div>
  );
}
