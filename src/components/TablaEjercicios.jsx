import { formatearSeries } from '../utils/formato.js';

// Tabla con los ejercicios específicos obtenidos desde la API GraphQL
export default function TablaEjercicios({ ejercicios }) {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3">#</th>
            <th className="px-4 py-3">Ejercicio</th>
            <th className="px-4 py-3">Series × repeticiones</th>
            <th className="px-4 py-3">Descanso</th>
            <th className="px-4 py-3">Calorías</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {ejercicios.map((ejercicio, indice) => (
            <tr key={ejercicio.id} data-cy="fila-ejercicio">
              <td className="px-4 py-3 text-slate-400">{indice + 1}</td>
              <td className="px-4 py-3">
                <p className="font-semibold text-slate-800">{ejercicio.nombre}</p>
                <p className="text-xs text-slate-500">{ejercicio.musculos.join(' · ')}</p>
              </td>
              <td className="px-4 py-3 whitespace-nowrap">{formatearSeries(ejercicio)}</td>
              <td className="px-4 py-3 whitespace-nowrap">
                {ejercicio.descansoSegundos ? `${ejercicio.descansoSegundos} s` : 'Sin descanso'}
              </td>
              <td className="px-4 py-3 whitespace-nowrap">{ejercicio.calorias} kcal</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
