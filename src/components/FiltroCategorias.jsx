import { CATEGORIAS } from '../utils/categorias.js';

// Botones para filtrar por categoría; el valor se envía como parámetro a la API REST
export default function FiltroCategorias({ seleccionada, onSeleccionar }) {
  const opciones = ['', ...CATEGORIAS];
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
      {opciones.map((categoria) => {
        const activa = categoria === seleccionada;
        return (
          <button
            key={categoria || 'todas'}
            type="button"
            aria-pressed={activa}
            onClick={() => onSeleccionar(categoria)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              activa ? 'bg-emerald-600 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {categoria || 'Todas'}
          </button>
        );
      })}
    </div>
  );
}
