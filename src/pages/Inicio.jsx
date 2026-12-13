import { Link } from 'react-router-dom';
import { obtenerEntrenamientos } from '../api/rest.js';
import { useAsync } from '../utils/useAsync.js';
import { usePlan } from '../context/PlanContext.jsx';
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento.jsx';
import ResumenEstadisticas from '../components/ResumenEstadisticas.jsx';
import { Cargando, MensajeError } from '../components/Estados.jsx';

const PASOS = [
  {
    n: 1,
    titulo: 'Explora entrenamientos',
    texto: 'Revisa título, duración y categoría de cada rutina (API REST).'
  },
  {
    n: 2,
    titulo: 'Conoce el detalle',
    texto: 'Mira los ejercicios, repeticiones y calorías quemadas (API GraphQL).'
  },
  { n: 3, titulo: 'Sigue tu progreso', texto: 'Agrega rutinas a tu plan y registra cada sesión completada.' }
];

export default function Inicio() {
  const { estadisticas, estaEnPlan } = usePlan();
  const { datos: entrenamientos, cargando, error, recargar } = useAsync(() => obtenerEntrenamientos(), []);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 p-8 text-white shadow-lg sm:p-10">
        <h1 className="text-3xl font-bold sm:text-4xl">Entrena, registra y mejora cada semana</h1>
        <p className="mt-3 max-w-2xl text-emerald-50">
          FitTrack Santoni te ayuda a armar tu plan de ejercicios, conocer el detalle de cada rutina y llevar el
          seguimiento de tus sesiones, minutos y calorías quemadas.
        </p>
        <Link
          to="/entrenamientos"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-2.5 font-semibold text-emerald-700 hover:bg-emerald-50"
        >
          Ver entrenamientos
        </Link>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Tu progreso</h2>
        <ResumenEstadisticas estadisticas={estadisticas} />
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {PASOS.map((p) => (
          <div key={p.n} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
              {p.n}
            </span>
            <h3 className="mt-3 font-semibold">{p.titulo}</h3>
            <p className="mt-1 text-sm text-slate-600">{p.texto}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Entrenamientos destacados</h2>
        {cargando && <Cargando texto="Cargando entrenamientos..." />}
        {error && <MensajeError error={error} onReintentar={recargar} />}
        {entrenamientos && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {entrenamientos.slice(0, 3).map((e) => (
              <TarjetaEntrenamiento key={e.id} entrenamiento={e} enPlan={estaEnPlan(e.id)} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
