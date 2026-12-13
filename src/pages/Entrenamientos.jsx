import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { obtenerEntrenamientos } from '../api/rest.js';
import { useAsync } from '../utils/useAsync.js';
import { usePlan } from '../context/PlanContext.jsx';
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento.jsx';
import FiltroCategorias from '../components/FiltroCategorias.jsx';
import { Cargando, MensajeError } from '../components/Estados.jsx';

// Listado de entrenamientos disponibles obtenido desde la API REST mock
export default function Entrenamientos() {
  const { estaEnPlan } = usePlan();
  // Los filtros se guardan en la URL (?categoria=...&q=...) y se envían como parámetros a la API REST
  const [parametros, setParametros] = useSearchParams();
  const categoria = parametros.get('categoria') ?? '';
  const q = parametros.get('q') ?? '';
  // El texto del buscador vive en un estado local para que el input responda al instante
  // (la URL se actualiza en una transición y, si el input dependiera solo de ella, se perderían letras)
  const [texto, setTexto] = useState(q);

  const actualizar = (clave, valor) => {
    setParametros(
      (previos) => {
        const nuevos = new URLSearchParams(previos);
        if (valor) nuevos.set(clave, valor);
        else nuevos.delete(clave);
        return nuevos;
      },
      { replace: true }
    );
  };

  const {
    datos: entrenamientos,
    cargando,
    error,
    recargar
  } = useAsync(() => obtenerEntrenamientos({ categoria, q: q.trim() }), [categoria, q.trim()]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Entrenamientos disponibles</h1>
        <p className="mt-1 text-slate-500">Selecciona un entrenamiento para ver sus ejercicios y calorías.</p>
      </div>

      <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <input
          type="search"
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            actualizar('q', e.target.value);
          }}
          placeholder="Buscar por nombre o descripción..."
          aria-label="Buscar entrenamiento"
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <FiltroCategorias seleccionada={categoria} onSeleccionar={(valor) => actualizar('categoria', valor)} />
      </div>

      {cargando && <Cargando texto="Consultando API REST de entrenamientos..." />}
      {error && <MensajeError error={error} onReintentar={recargar} />}
      {entrenamientos &&
        (entrenamientos.length === 0 ? (
          <p className="py-10 text-center text-slate-500">No se encontraron entrenamientos con esos filtros.</p>
        ) : (
          <>
            <p className="text-sm text-slate-500" data-cy="total-resultados">
              {entrenamientos.length} entrenamiento(s) encontrado(s)
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {entrenamientos.map((e) => (
                <TarjetaEntrenamiento key={e.id} entrenamiento={e} enPlan={estaEnPlan(e.id)} />
              ))}
            </div>
          </>
        ))}
    </div>
  );
}
