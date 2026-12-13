/*
 * Configuración de Jest + React Testing Library.
 *  - jest-fixed-jsdom: entorno jsdom con fetch/Request/Response de Node, necesario para MSW.
 *  - MSW se inicia en jest.setup.js y responde todas las llamadas a la API REST y GraphQL.
 *  - Umbral de cobertura mínimo de 70% en sentencias, funciones y líneas.
 */
export default {
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: { customExportConditions: [''] },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  transform: { '^.+\\.m?[jt]sx?$': 'babel-jest' },
  // Algunas dependencias de MSW se publican solo como módulos ES: se transforman con Babel
  transformIgnorePatterns: ['/node_modules/(?!(msw|@mswjs|@open-draft|rettime|until-async)/)'],
  moduleNameMapper: { '\\.(css)$': 'identity-obj-proxy' },
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/mocks/**',
    '!src/test-utils.jsx',
    '!src/**/*.test.{js,jsx}'
  ],
  coverageReporters: ['text', 'text-summary', 'lcov'],
  coverageThreshold: {
    global: { statements: 70, functions: 70, lines: 70 }
  }
};
