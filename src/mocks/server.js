// Servidor MSW para Node (Jest). Cada prueba puede sobrescribir handlers con server.use(...)
import { setupServer } from 'msw/node';
import { handlers } from './handlers.js';

export const server = setupServer(...handlers);
