import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { obtenerEntrenamiento } from '../api/rest.js';
import { obtenerDetalleEntrenamiento } from '../api/graphql.js';
import { useAsync } from '../utils/useAsync.js';
import { usePlan } from '../context/PlanContext.jsx';
import { formatearDuracion } from '../utils/formato.js';
import BadgeCategoria from '../components/BadgeCategoria.jsx';
import TablaEjercicios from '../components/TablaEjercicios.jsx';
import { Cargando, MensajeError } from '../components/Estados.jsx';

// Detalle de un entrenamiento: datos generales (API REST) + ejercicios y calorías (API GraphQL)
export default function DetalleEntrenamiento() {
  const { id } = useParams();
  const { estaEnPlan, agregarAlPlan, quitarDelPlan, registrarSesion } = usePlan();
  const [registradoId, setRegistradoId] = useState(null);

  const rest = useAsync(() => obtenerEntrenamiento(id), [id]);
  const graphql = useAsync(() => obtenerDetalleEntrenamiento(id), [id]);

  if (rest.cargando) return <Cargando texto="Cargando entrenamiento..." />;
  if (rest.error) {
    return (
      <div className="space-y-4">
        <MensajeError error={rest.error} onReintentar={rest.recargar} />
        <Link to="/entrenamientos" className="text-emerald-700 underline">
          Volver a entrenamientos
        </Link>
      </div>
    );
  }

  const entrenamiento = rest.datos;
  const detalle = graphql.datos;
  const enPlan = estaEnPlan(entrenamiento.id);

  const registrar = () => {
    registrarSesion(entrenamiento, detalle.caloriasQuemadas);
    setRegistradoId(id);
  };

  return (
    <div className="space-y-6">
      <Link to="/entrenamientos" className="text-sm font-medium text-emerald-700 hover:underline">
        ← Todos los entrenamientos
      </Link>

      <section className="grid gap-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:grid-cols-[150px_1fr]">
        <div
          className="flex aspect-square items-center justify-center rounded-xl bg-emerald-50 text-7xl"
          aria-hidden="true"
        >
          {entrenamiento.emoji}
        </div>
        <div>
          <BadgeCategoria categoria={entrenamiento.categoria} />
          <h1 className="mt-2 text-3xl font-bold text-slate-800">{entrenamiento.titulo}</h1>
          <p className="mt-2 text-slate-600">{entrenamiento.descripcion}</p>
          <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-slate-500">Duración</dt>
              <dd className="font-medium">{formatearDuracion(entrenamiento.duracion)}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Nivel</dt>
              <dd className="font-medium">{entrenamiento.nivel}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Entrenador(a)</dt>
              <dd className="font-medium">{entrenamiento.entrenador}</dd>
            </div>
          </dl>
          <div className="mt-5 flex flex-wrap gap-3">
            {enPlan ? (
              <button
                type="button"
                onClick={() => quitarDelPlan(entrenamiento.id)}
                className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-300"
              >
                Quitar de mi plan
              </button>
            ) : (
              <button
                type="button"
                onClick={() => agregarAlPlan(entrenamiento)}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Agregar a mi plan
              </button>
            )}
            <button
              type="button"
              onClick={registrar}
              disabled={!detalle}
              className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Registrar sesión completada
            </button>
          </div>
          {registradoId === id && (
            <p role="status" className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              ¡Sesión registrada! Sumaste {detalle.caloriasQuemadas} kcal a tu progreso.{' '}
              <Link to="/mi-plan" className="font-semibold underline">
                Ver mi plan
              </Link>
            </p>
          )}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Ejercicios del entrenamiento</h2>
        {graphql.cargando && <Cargando texto="Consultando API GraphQL de ejercicios..." />}
        {graphql.error && <MensajeError error={graphql.error} onReintentar={graphql.recargar} />}
        {detalle && (
          <>
            <dl className="grid gap-4 sm:grid-cols-4" aria-label="Resumen del entrenamiento">
              {[
                ['Objetivo', detalle.objetivo],
                ['Ejercicios', detalle.totalEjercicios],
                ['Series totales', detalle.totalSeries],
                ['Calorías quemadas', `${detalle.caloriasQuemadas} kcal`]
              ].map(([etiqueta, valor]) => (
                <div key={etiqueta} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                  <dt className="text-xs text-slate-500">{etiqueta}</dt>
                  <dd className="mt-1 text-lg font-bold text-slate-800">{valor}</dd>
                </div>
              ))}
            </dl>
            <TablaEjercicios ejercicios={detalle.ejercicios} />
            <p className="text-sm text-slate-600">
              <span className="font-semibold">Equipamiento:</span> {detalle.equipamiento.join(', ')}
            </p>
          </>
        )}
      </section>
    </div>
  );
}
