import { colorCategoria } from '../utils/categorias.js';

// Etiqueta de color según la categoría del entrenamiento (cardio, fuerza, etc.)
export default function BadgeCategoria({ categoria }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${colorCategoria(categoria)}`}>
      {categoria}
    </span>
  );
}
