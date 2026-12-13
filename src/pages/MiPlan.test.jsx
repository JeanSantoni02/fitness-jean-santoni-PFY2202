import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { precargarPlan, renderApp } from '../test-utils.jsx';

const ESTADO = {
  plan: [
    { id: 1, titulo: 'Carrera continua 5K', categoria: 'Cardio', duracion: 35, emoji: '🏃' },
    { id: 4, titulo: 'Yoga para la flexibilidad', categoria: 'Flexibilidad', duracion: 40, emoji: '🧘' }
  ],
  registros: [
    {
      id: 'r1',
      entrenamientoId: 1,
      titulo: 'Carrera continua 5K',
      categoria: 'Cardio',
      duracion: 35,
      calorias: 320,
      fecha: '2026-12-10T10:00:00.000Z'
    },
    {
      id: 'r2',
      entrenamientoId: 7,
      titulo: 'Tabata express',
      categoria: 'HIIT',
      duracion: 20,
      calorias: 175,
      fecha: '2026-12-11T10:00:00.000Z'
    }
  ]
};

describe('Página MiPlan', () => {
  test('muestra un estado vacío con enlace a los entrenamientos', async () => {
    renderApp('/mi-plan');
    expect(screen.getByRole('heading', { name: 'Tu plan está vacío' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Ver entrenamientos' }));
    expect(await screen.findByRole('heading', { name: 'Entrenamientos disponibles' })).toBeInTheDocument();
  });

  test('muestra el plan, el historial y las estadísticas', () => {
    precargarPlan(ESTADO);
    renderApp('/mi-plan');
    expect(screen.getByText('Entrenamientos planificados (2)')).toBeInTheDocument();
    expect(screen.getByText('Historial de sesiones (2)')).toBeInTheDocument();
    expect(screen.getByText('495 kcal')).toBeInTheDocument();
    expect(screen.getByText('55 min')).toBeInTheDocument();
  });

  test('quita entrenamientos del plan y elimina registros', async () => {
    precargarPlan(ESTADO);
    renderApp('/mi-plan');
    await userEvent.click(screen.getByRole('button', { name: 'Quitar Carrera continua 5K del plan' }));
    await userEvent.click(screen.getByRole('button', { name: 'Quitar Yoga para la flexibilidad del plan' }));
    expect(screen.getByText('No tienes entrenamientos planificados.')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Eliminar registro de Tabata express' }));
    expect(screen.getByText('Historial de sesiones (1)')).toBeInTheDocument();
  });

  test('muestra un mensaje cuando hay plan pero no hay sesiones registradas', () => {
    precargarPlan({ ...ESTADO, registros: [] });
    renderApp('/mi-plan');
    expect(screen.getByText(/Aún no registras sesiones/)).toBeInTheDocument();
  });

  test('reinicia el progreso solo después de confirmar', async () => {
    precargarPlan(ESTADO);
    renderApp('/mi-plan');
    await userEvent.click(screen.getByRole('button', { name: 'Reiniciar progreso' }));
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(screen.getByText('Entrenamientos planificados (2)')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Reiniciar progreso' }));
    await userEvent.click(screen.getByRole('button', { name: 'Sí, borrar todo' }));
    expect(screen.getByRole('heading', { name: 'Tu plan está vacío' })).toBeInTheDocument();
  });
});
