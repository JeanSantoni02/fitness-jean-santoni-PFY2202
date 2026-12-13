import '@testing-library/jest-dom';
import { server } from './src/mocks/server.js';

// MSW intercepta todas las peticiones de red durante las pruebas.
// onUnhandledRequest: 'error' hace fallar la prueba si se llama a un endpoint sin mock.
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  localStorage.clear();
});
afterAll(() => server.close());
