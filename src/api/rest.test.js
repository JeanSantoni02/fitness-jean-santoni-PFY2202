import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server.js';
import { obtenerEntrenamiento, obtenerEntrenamientos } from './rest.js';

describe('API REST de entrenamientos (respuestas mock con MSW)', () => {
  test('lista todos los entrenamientos con título, duración y categoría', async () => {
    const lista = await obtenerEntrenamientos();
    expect(lista).toHaveLength(8);
    expect(lista[0]).toEqual(
      expect.objectContaining({ titulo: 'Carrera continua 5K', duracion: 35, categoria: 'Cardio' })
    );
  });

  test('envía la categoría y la búsqueda como parámetros de consulta', async () => {
    let urlRecibida;
    server.use(
      http.get('*/api/entrenamientos', ({ request }) => {
        urlRecibida = new URL(request.url);
        return HttpResponse.json([]);
      })
    );
    await obtenerEntrenamientos({ categoria: 'Fuerza', q: 'piernas' });
    expect(urlRecibida.searchParams.get('categoria')).toBe('Fuerza');
    expect(urlRecibida.searchParams.get('q')).toBe('piernas');
  });

  test('filtra por categoría', async () => {
    const lista = await obtenerEntrenamientos({ categoria: 'HIIT' });
    expect(lista.map((e) => e.titulo)).toEqual(['HIIT quema grasa', 'Tabata express']);
  });

  test('obtiene un entrenamiento por id', async () => {
    const entrenamiento = await obtenerEntrenamiento(4);
    expect(entrenamiento.titulo).toBe('Yoga para la flexibilidad');
  });

  test('lanza el mensaje de error del backend cuando responde 404', async () => {
    await expect(obtenerEntrenamiento(999)).rejects.toThrow('Entrenamiento no encontrado');
  });

  test('usa un mensaje genérico si el error no trae cuerpo JSON', async () => {
    server.use(http.get('*/api/entrenamientos', () => new HttpResponse('falla', { status: 500 })));
    await expect(obtenerEntrenamientos()).rejects.toThrow('Error 500 al consultar la API REST');
  });

  test('informa cuando no hay conexión con el backend', async () => {
    server.use(http.get('*/api/entrenamientos', () => HttpResponse.error()));
    await expect(obtenerEntrenamientos()).rejects.toThrow('No se pudo conectar con el backend mock');
  });
});
