/*
 * Cliente de la API GraphQL mock (detalle de cada entrenamiento).
 */
import { MENSAJE_SIN_CONEXION, URL_GRAPHQL } from './config.js';

// Envía una consulta GraphQL (POST con { query, variables }) y devuelve "data"
export async function consultaGraphQL(query, variables = {}) {
  let respuesta;
  try {
    respuesta = await fetch(URL_GRAPHQL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables })
    });
  } catch {
    throw new Error(MENSAJE_SIN_CONEXION);
  }
  const { data, errors } = await respuesta.json();
  if (errors?.length) throw new Error(errors.map((e) => e.message).join(', '));
  return data;
}

export const QUERY_DETALLE = /* GraphQL */ `
  query DetalleEntrenamiento($id: ID!) {
    detalleEntrenamiento(id: $id) {
      id
      titulo
      categoria
      objetivo
      equipamiento
      totalEjercicios
      totalSeries
      caloriasQuemadas
      ejercicios {
        id
        nombre
        series
        repeticiones
        duracionSegundos
        descansoSegundos
        calorias
        musculos
      }
    }
  }
`;

export async function obtenerDetalleEntrenamiento(id) {
  const data = await consultaGraphQL(QUERY_DETALLE, { id: String(id) });
  if (!data.detalleEntrenamiento) throw new Error('No se encontró el detalle del entrenamiento');
  return data.detalleEntrenamiento;
}
