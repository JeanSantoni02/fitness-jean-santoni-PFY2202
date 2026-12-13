/*
 * Handlers de MSW: respuestas mock de TODAS las integraciones con el backend.
 *  - REST:    GET /api/entrenamientos y GET /api/entrenamientos/:id
 *  - GraphQL: query DetalleEntrenamiento
 * Usan los mismos datos JSON que el backend mock para que las pruebas sean realistas.
 */
import { graphql, http, HttpResponse } from 'msw';
import entrenamientos from '../../mock-server/data/entrenamientos.json';
import detalles from '../../mock-server/data/detalles.json';

export { entrenamientos, detalles };

export function construirDetalle(id) {
  const base = entrenamientos.find((e) => e.id === Number(id));
  const detalle = detalles.find((d) => d.entrenamientoId === Number(id));
  if (!base || !detalle) return null;
  return {
    id: String(base.id),
    titulo: base.titulo,
    categoria: base.categoria,
    objetivo: detalle.objetivo,
    equipamiento: detalle.equipamiento,
    totalEjercicios: detalle.ejercicios.length,
    totalSeries: detalle.ejercicios.reduce((suma, e) => suma + e.series, 0),
    caloriasQuemadas: detalle.ejercicios.reduce((suma, e) => suma + e.calorias, 0),
    ejercicios: detalle.ejercicios
  };
}

export const handlers = [
  http.get('*/api/entrenamientos', ({ request }) => {
    const url = new URL(request.url);
    const categoria = url.searchParams.get('categoria');
    const q = url.searchParams.get('q')?.toLowerCase();
    let resultado = entrenamientos;
    if (categoria) resultado = resultado.filter((e) => e.categoria === categoria);
    if (q)
      resultado = resultado.filter(
        (e) => e.titulo.toLowerCase().includes(q) || e.descripcion.toLowerCase().includes(q)
      );
    return HttpResponse.json(resultado);
  }),

  http.get('*/api/entrenamientos/:id', ({ params }) => {
    const entrenamiento = entrenamientos.find((e) => e.id === Number(params.id));
    if (!entrenamiento) return HttpResponse.json({ error: 'Entrenamiento no encontrado' }, { status: 404 });
    return HttpResponse.json(entrenamiento);
  }),

  graphql.query('DetalleEntrenamiento', ({ variables }) =>
    HttpResponse.json({ data: { detalleEntrenamiento: construirDetalle(variables.id) } })
  )
];
