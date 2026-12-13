import { Link, NavLink, Outlet } from 'react-router-dom';
import { usePlan } from '../context/PlanContext.jsx';

const claseEnlace = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-white text-emerald-700 shadow' : 'text-emerald-50 hover:bg-emerald-500'
  }`;

// Estructura común: barra de navegación, contenido de la ruta y pie de página
export default function Layout() {
  const { plan } = usePlan();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-emerald-600 shadow-md">
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white">
            <span aria-hidden="true">🏋️</span> FitTrack Santoni
          </Link>
          <ul className="flex flex-wrap items-center gap-2">
            <li>
              <NavLink to="/" end className={claseEnlace}>
                Inicio
              </NavLink>
            </li>
            <li>
              <NavLink to="/entrenamientos" className={claseEnlace}>
                Entrenamientos
              </NavLink>
            </li>
            <li>
              <NavLink to="/mi-plan" className={claseEnlace}>
                Mi plan
                <span
                  data-cy="contador-plan"
                  aria-label={`${plan.length} entrenamientos en el plan`}
                  className="ml-2 inline-flex min-w-6 justify-center rounded-full bg-amber-400 px-2 text-xs font-bold text-slate-900"
                >
                  {plan.length}
                </span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-slate-800 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} FitTrack Santoni · PFY2202 · Datos servidos por backend mock (REST + GraphQL)
      </footer>
    </div>
  );
}
