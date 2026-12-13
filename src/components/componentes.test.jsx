import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Cargando, MensajeError } from './Estados.jsx';
import BadgeCategoria from './BadgeCategoria.jsx';
import FiltroCategorias from './FiltroCategorias.jsx';
import TarjetaEntrenamiento from './TarjetaEntrenamiento.jsx';
import TablaEjercicios from './TablaEjercicios.jsx';
import ResumenEstadisticas from './ResumenEstadisticas.jsx';
import { construirDetalle, entrenamientos } from '../mocks/handlers.js';

describe('Componentes de estado', () => {
  test('Cargando muestra el texto por defecto y uno personalizado', () => {
    const { rerender } = render(<Cargando />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando...');
    rerender(<Cargando texto="Consultando..." />);
    expect(screen.getByRole('status')).toHaveTextContent('Consultando...');
  });

  test('MensajeError muestra el error y ejecuta el reintento', async () => {
    const onReintentar = jest.fn();
    render(<MensajeError error={new Error('Sin conexión')} onReintentar={onReintentar} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Sin conexión');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onReintentar).toHaveBeenCalledTimes(1);
  });

  test('MensajeError sin reintento no muestra el botón y acepta textos', () => {
    render(<MensajeError error="texto plano" />);
    expect(screen.getByRole('alert')).toHaveTextContent('texto plano');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

describe('BadgeCategoria', () => {
  test('aplica un color según la categoría y uno neutro si es desconocida', () => {
    const { rerender } = render(<BadgeCategoria categoria="Cardio" />);
    expect(screen.getByText('Cardio')).toHaveClass('bg-sky-100');
    rerender(<BadgeCategoria categoria="Natación" />);
    expect(screen.getByText('Natación')).toHaveClass('bg-slate-100');
  });
});

describe('FiltroCategorias', () => {
  test('marca la categoría activa y avisa al seleccionar otra', async () => {
    const onSeleccionar = jest.fn();
    render(<FiltroCategorias seleccionada="Fuerza" onSeleccionar={onSeleccionar} />);
    expect(screen.getByRole('button', { name: 'Fuerza' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Todas' })).toHaveAttribute('aria-pressed', 'false');

    await userEvent.click(screen.getByRole('button', { name: 'HIIT' }));
    expect(onSeleccionar).toHaveBeenCalledWith('HIIT');
    await userEvent.click(screen.getByRole('button', { name: 'Todas' }));
    expect(onSeleccionar).toHaveBeenLastCalledWith('');
  });
});

describe('TarjetaEntrenamiento', () => {
  test('muestra título, duración y categoría con enlace al detalle', () => {
    render(
      <MemoryRouter>
        <TarjetaEntrenamiento entrenamiento={entrenamientos[1]} enPlan />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'Fuerza tren superior' })).toBeInTheDocument();
    expect(screen.getByText('Fuerza')).toBeInTheDocument();
    expect(screen.getByText(/50 min/)).toBeInTheDocument();
    expect(screen.getByText('✓ En mi plan')).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/entrenamientos/2');
  });
});

describe('TablaEjercicios', () => {
  test('lista ejercicios con series, repeticiones, descanso y calorías', () => {
    render(<TablaEjercicios ejercicios={construirDetalle(1).ejercicios} />);
    const filas = screen.getAllByRole('row');
    expect(filas).toHaveLength(5); // encabezado + 4 ejercicios
    expect(screen.getByText('Trote continuo')).toBeInTheDocument();
    expect(screen.getByText('2 × 12 reps')).toBeInTheDocument();
    expect(screen.getByText('1 × 25 min')).toBeInTheDocument();
    expect(screen.getAllByText('Sin descanso')).toHaveLength(2);
    expect(screen.getByText('260 kcal')).toBeInTheDocument();
  });
});

describe('ResumenEstadisticas', () => {
  test('muestra las estadísticas formateadas', () => {
    render(
      <ResumenEstadisticas
        estadisticas={{ sesiones: 3, minutos: 125, calorias: 1250, categoriaFavorita: 'HIIT' }}
      />
    );
    expect(screen.getByText('2 h 5 min')).toBeInTheDocument();
    expect(screen.getByText('1.250 kcal')).toBeInTheDocument();
    expect(screen.getByText('HIIT')).toBeInTheDocument();
  });

  test('muestra un guion si no hay categoría favorita', () => {
    render(
      <ResumenEstadisticas estadisticas={{ sesiones: 0, minutos: 0, calorias: 0, categoriaFavorita: null }} />
    );
    expect(screen.getByText('—')).toBeInTheDocument();
  });
});
