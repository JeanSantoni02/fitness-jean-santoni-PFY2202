/*
 * Cliente de la API REST mock (listado de entrenamientos).
 */
import { MENSAJE_SIN_CONEXION, URL_API } from './config.js';

async function obtenerJSON(url) {
  let respuesta;
  try {
    respuesta = await fetch(url);
  } catch {
    throw new Error(MENSAJE_SIN_CONEXION);
  }
  if (!respuesta.ok) {
    const cuerpo = await respuesta.json().catch(() => ({}));
    throw new Error(cuerpo.error ?? `Error ${respuesta.status} al consultar la API REST`);
  }
  return respuesta.json();
}

// GET /api/entrenamientos?categoria=...&q=...
export function obtenerEntrenamientos({ categoria, q } = {}) {
  const parametros = new URLSearchParams();
  if (categoria) parametros.set('categoria', categoria);
  if (q) parametros.set('q', q);
  const consulta = parametros.toString();
  return obtenerJSON(`${URL_API}/entrenamientos${consulta ? `?${consulta}` : ''}`);
}

// GET /api/entrenamientos/:id
export function obtenerEntrenamiento(id) {
  return obtenerJSON(`${URL_API}/entrenamientos/${id}`);
}
