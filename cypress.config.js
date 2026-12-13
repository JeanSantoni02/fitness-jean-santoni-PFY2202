import { defineConfig } from 'cypress';

// Pruebas E2E: Cypress abre la app real (Vite en :5173) conectada al backend mock (REST + GraphQL en :4000).
// Ejecutar con "npm run e2e" (levanta los servidores automáticamente) o "npm run cy:open" con "npm run dev" corriendo.
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
    defaultCommandTimeout: 8000
  }
});
