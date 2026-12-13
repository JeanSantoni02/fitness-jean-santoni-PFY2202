import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server.js';
import { precargarPlan, renderApp } from '../test-utils.jsx';

describe('Página Entrenamientos (API REST con MSW)', () => {
  test('lista los entrenamientos disponibles', async () => {
    renderApp('/entrenamientos');
    expect(screen.getByRole('status')).toHaveTextContent('Consultando API REST');
    expect(await screen.findByText('8 entrenamiento(s) encontrado(s)')).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(8);
  });

  test('filtra por categoría', async () => {
    renderApp('/entrenamientos');
    await screen.findByText('8 entrenamiento(s) encontrado(s)');
    await userEvent.click(screen.getByRole('button', { name: 'Flexibilidad' }));
    expect(await screen.findByText('2 entrenamiento(s) encontrado(s)')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Yoga para la flexibilidad' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Flexibilidad' })).toHaveAttribute('aria-pressed', 'true');
  });

  test('busca por texto y muestra un mensaje si no hay resultados', async () => {
    renderApp('/entrenamientos');
    await screen.findByText('8 entrenamiento(s) encontrado(s)');
    const buscador = screen.getByRole('searchbox', { name: 'Buscar entrenamiento' });

    await userEvent.type(buscador, 'tabata');
    expect(await screen.findByText('1 entrenamiento(s) encontrado(s)')).toBeInTheDocument();

    await userEvent.clear(buscador);
    await userEvent.type(buscador, 'natación');
    expect(await screen.findByText('No se encontraron entrenamientos con esos filtros.')).toBeInTheDocument();
  });

  test('lee los filtros iniciales desde la URL y marca los que están en el plan', async () => {
    precargarPlan({ plan: [{ id: 2, titulo: 'Fuerza tren superior' }], registros: [] });
    renderApp('/entrenamientos?categoria=Fuerza');
    expect(await screen.findByText('2 entrenamiento(s) encontrado(s)')).toBeInTheDocument();
    const tarjeta = screen.getByRole('link', { name: /Fuerza tren superior/ });
    expect(within(tarjeta).getByText('✓ En mi plan')).toBeInTheDocument();
  });

  test('muestra el error de la API y permite reintentar', async () => {
    server.use(http.get('*/api/entrenamientos', () => HttpResponse.error(), { once: true }));
    renderApp('/entrenamientos');
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo conectar con el backend mock');

    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument());
    expect(await screen.findByText('8 entrenamiento(s) encontrado(s)')).toBeInTheDocument();
  });
});
