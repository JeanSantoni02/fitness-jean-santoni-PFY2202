import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server.js';
import { renderApp } from '../test-utils.jsx';

describe('Página DetalleEntrenamiento (REST + GraphQL con MSW)', () => {
  test('muestra los datos generales (REST) y los ejercicios (GraphQL)', async () => {
    renderApp('/entrenamientos/3');
    expect(await screen.findByRole('heading', { level: 1, name: 'HIIT quema grasa' })).toBeInTheDocument();
    expect(screen.getByText('Valentina Soto')).toBeInTheDocument();
    expect(screen.getByText('25 min')).toBeInTheDocument();

    expect(await screen.findByText('Burpees')).toBeInTheDocument();
    expect(screen.getByText('260 kcal')).toBeInTheDocument();
    expect(screen.getByText('Pérdida de grasa')).toBeInTheDocument();
    expect(screen.getByText('4 × 20 reps')).toBeInTheDocument();
    expect(screen.getByText(/Colchoneta, Cronómetro/)).toBeInTheDocument();
  });

  test('agrega y quita el entrenamiento del plan actualizando el contador', async () => {
    renderApp('/entrenamientos/1');
    const contador = screen.getByLabelText('0 entrenamientos en el plan');
    await userEvent.click(await screen.findByRole('button', { name: 'Agregar a mi plan' }));
    expect(contador).toHaveTextContent('1');

    await userEvent.click(screen.getByRole('button', { name: 'Quitar de mi plan' }));
    expect(contador).toHaveTextContent('0');
    expect(screen.getByRole('button', { name: 'Agregar a mi plan' })).toBeInTheDocument();
  });

  test('registra una sesión completada con las calorías de GraphQL', async () => {
    renderApp('/entrenamientos/2');
    await screen.findByText('Press de banca con mancuernas');
    await userEvent.click(screen.getByRole('button', { name: 'Registrar sesión completada' }));
    expect(screen.getByText(/¡Sesión registrada! Sumaste 240 kcal/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: 'Ver mi plan' }));
    expect(await screen.findByRole('heading', { name: 'Mi plan de entrenamiento' })).toBeInTheDocument();
    expect(screen.getByText('Historial de sesiones (1)')).toBeInTheDocument();
  });

  test('muestra un error si el entrenamiento no existe (404 REST)', async () => {
    renderApp('/entrenamientos/999');
    expect(await screen.findByRole('alert')).toHaveTextContent('Entrenamiento no encontrado');
    await userEvent.click(screen.getByRole('link', { name: 'Volver a entrenamientos' }));
    expect(await screen.findByRole('heading', { name: 'Entrenamientos disponibles' })).toBeInTheDocument();
  });

  test('muestra el error de GraphQL y deshabilita el registro de la sesión', async () => {
    server.use(
      graphql.query('DetalleEntrenamiento', () => HttpResponse.json({ errors: [{ message: 'GraphQL caído' }] }))
    );
    renderApp('/entrenamientos/1');
    expect(await screen.findByRole('alert')).toHaveTextContent('GraphQL caído');
    expect(screen.getByRole('button', { name: 'Registrar sesión completada' })).toBeDisabled();
  });
});
