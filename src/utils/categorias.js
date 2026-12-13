// Categorías de entrenamiento y sus colores (clases de Tailwind)
export const CATEGORIAS = ['Cardio', 'Fuerza', 'HIIT', 'Flexibilidad'];

const COLORES = {
  Cardio: 'bg-sky-100 text-sky-800',
  Fuerza: 'bg-amber-100 text-amber-800',
  HIIT: 'bg-rose-100 text-rose-800',
  Flexibilidad: 'bg-violet-100 text-violet-800'
};

export const colorCategoria = (categoria) => COLORES[categoria] ?? 'bg-slate-100 text-slate-700';
