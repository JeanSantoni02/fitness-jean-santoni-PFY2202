import { graphql, http, HttpResponse } from 'msw';
import { server } from '../mocks/server.js';
import { consultaGraphQL, obtenerDetalleEntrenamiento, QUERY_DETALLE } from './graphql.js';

describe('API GraphQL de detalle (respuestas mock con MSW)', () => {
  test('obtiene ejercicios, repeticiones y calorías quemadas de un entrenamiento', async () => {
    const detalle = await obtenerDetalleEntrenamiento(2);
    expect(detalle.titulo).toBe('Fuerza tren superior');
    expect(detalle.totalEjercicios).toBe(5);
    expect(detalle.caloriasQuemadas).toBe(240);
    expect(detalle.ejercicios[0]).toEqual(
      expect.objectContaining({ nombre: 'Press de banca con mancuernas', series: 4, repeticiones: 10 })
    );
  });

  test('envía la query DetalleEntrenamiento con el id como variable', async () => {
    let variables;
    server.use(
      graphql.query('DetalleEntrenamiento', ({ variables: v }) => {
        variables = v;
        return HttpResponse.json({ data: { detalleEntrenamiento: null } });
      })
    );
    await expect(obtenerDetalleEntrenamiento(7)).rejects.toThrow('No se encontró el detalle');
    expect(variables).toEqual({ id: '7' });
  });

  test('propaga los errores que devuelve GraphQL', async () => {
    server.use(
      graphql.query('DetalleEntrenamiento', () =>
        HttpResponse.json({ errors: [{ message: 'Campo inválido' }, { message: 'Otro error' }] })
      )
    );
    await expect(consultaGraphQL(QUERY_DETALLE, { id: '1' })).rejects.toThrow('Campo inválido, Otro error');
  });

  test('informa cuando no hay conexión con el backend', async () => {
    server.use(http.post('*/graphql', () => HttpResponse.error()));
    await expect(obtenerDetalleEntrenamiento(1)).rejects.toThrow('No se pudo conectar con el backend mock');
  });
});
