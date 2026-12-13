/*
 * ESLint (flat config): verifica la consistencia del código según estándares de React,
 * reglas de los hooks, buenas prácticas de pruebas (Jest/Testing Library) y de Cypress.
 * Prettier se encarga del formato; eslint-config-prettier desactiva reglas de estilo que chocan con él.
 */
import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import jest from 'eslint-plugin-jest';
import testingLibrary from 'eslint-plugin-testing-library';
import cypress from 'eslint-plugin-cypress';
import prettier from 'eslint-config-prettier';

export default [
  { ignores: ['dist/', 'coverage/', 'node_modules/', 'cypress/videos/', 'cypress/screenshots/'] },

  js.configs.recommended,

  // Código de la aplicación React
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } }
    },
    settings: { react: { version: 'detect' } },
    plugins: { react, 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.flat.recommended.rules,
      'react/prop-types': 'off',
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true, allowExportNames: ['usePlan'] }
      ],
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^_' }],
      eqeqeq: ['error', 'always'],
      'prefer-const': 'error',
      'no-var': 'error',
      'no-console': ['warn', { allow: ['error'] }]
    }
  },

  // Backend mock y archivos de configuración (Node.js)
  {
    files: ['mock-server/**/*.js', '*.config.{js,cjs}', 'jest.setup.js'],
    languageOptions: { globals: globals.node },
    rules: { 'no-console': 'off' }
  },
  { files: ['**/*.cjs'], languageOptions: { sourceType: 'commonjs', globals: globals.node } },

  // Pruebas unitarias: Jest + React Testing Library
  {
    files: ['src/**/*.test.{js,jsx}', 'jest.setup.js'],
    ...jest.configs['flat/recommended'],
    languageOptions: { globals: { ...globals.jest, ...globals.browser } }
  },
  {
    files: ['src/**/*.test.{js,jsx}'],
    ...testingLibrary.configs['flat/react']
  },

  // Pruebas E2E con Cypress
  {
    files: ['cypress/**/*.js'],
    ...cypress.configs.recommended,
    languageOptions: {
      globals: { ...cypress.configs.recommended.languageOptions?.globals, ...globals.browser, ...globals.mocha }
    }
  },

  prettier
];
