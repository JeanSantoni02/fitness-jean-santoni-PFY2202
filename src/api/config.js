/*
 * URL base del backend. En el navegador se usa el mismo origen del frontend
 * (Vite redirige /api y /graphql al backend mock, ver vite.config.js).
 * En las pruebas unitarias (Jest + jsdom) el origen es http://localhost y MSW responde.
 */
export const ORIGEN = window.location.origin;
export const URL_API = `${ORIGEN}/api`;
export const URL_GRAPHQL = `${ORIGEN}/graphql`;

export const MENSAJE_SIN_CONEXION = 'No se pudo conectar con el backend mock. ¿Está corriendo "npm run dev"?';
