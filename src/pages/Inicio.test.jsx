import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server.js';
import { renderApp } from '../test-utils.jsx';

describe('Página Inicio y navegación', () => {
  test('muestra el progreso y los 3 entrenamientos destacados', async () => {
    renderApp('/');
    expect(screen.getByRole('heading', { name: /Entrena, registra y mejora/ })).toBeInTheDocument();
    expect(screen.getByLabelText('Resumen de progreso')).toHaveTextContent('0 kcal');
    expect(await screen.findByRole('heading', { name: 'Carrera continua 5K' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Ver detalle/ })).toHaveLength(3);
  });

  test('muestra un error si la API REST no responde', async () => {
    server.use(
      http.get('*/api/entrenamientos', () => HttpResponse.json({ error: 'Servicio caído' }, { status: 503 }))
    );
    renderApp('/');
    expect(await screen.findByRole('alert')).toHaveTextContent('Servicio caído');
  });

  test('navega entre las páginas desde el menú', async () => {
    renderApp('/');
    await userEvent.click(screen.getByRole('link', { name: 'Entrenamientos' }));
    expect(await screen.findByRole('heading', { name: 'Entrenamientos disponibles' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: /Mi plan/ }));
    expect(screen.getByRole('heading', { name: 'Tu plan está vacío' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Inicio' }));
    expect(screen.getByRole('heading', { name: /Entrena, registra y mejora/ })).toBeInTheDocument();
    await screen.findByRole('heading', { name: 'Carrera continua 5K' });
  });

  test('abre el detalle de un entrenamiento destacado', async () => {
    renderApp('/');
    await userEvent.click(await screen.findByRole('heading', { name: 'Fuerza tren superior' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Fuerza tren superior' })).toBeInTheDocument();
    await screen.findByText('Dominadas asistidas');
  });

  test('muestra la página 404 en rutas inexistentes', async () => {
    renderApp('/ruta-que-no-existe');
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Volver al inicio' }));
    expect(screen.getByRole('heading', { name: /Entrena, registra y mejora/ })).toBeInTheDocument();
    await screen.findByRole('heading', { name: 'Carrera continua 5K' });
  });
});
