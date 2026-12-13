import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { PlanProvider } from './context/PlanContext.jsx';
import { CLAVE_ALMACENAMIENTO } from './context/planLogica.js';
import App from './App.jsx';

// Renderiza toda la aplicación (rutas + contexto) partiendo en la ruta indicada
export function renderApp(ruta = '/') {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <PlanProvider>
        <App />
      </PlanProvider>
    </MemoryRouter>
  );
}

// Renderiza un componente suelto con router y contexto del plan
export function renderConProveedores(ui, { ruta = '/', patron = '*' } = {}) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <PlanProvider>
        <Routes>
          <Route path={patron} element={ui} />
        </Routes>
      </PlanProvider>
    </MemoryRouter>
  );
}

// Guarda un estado inicial del plan en localStorage antes de renderizar
export function precargarPlan(estado) {
  localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(estado));
}
