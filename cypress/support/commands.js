// Comandos personalizados reutilizables en las pruebas E2E

// Espía las llamadas reales a las APIs para poder esperarlas con cy.wait('@...')
Cypress.Commands.add('espiarApis', () => {
  cy.intercept('GET', '/api/entrenamientos*').as('listarEntrenamientos');
  cy.intercept('GET', '/api/entrenamientos/*').as('obtenerEntrenamiento');
  cy.intercept('POST', '/graphql').as('graphql');
});

// Abre el detalle de un entrenamiento desde el listado haciendo clic en su tarjeta
Cypress.Commands.add('abrirEntrenamiento', (titulo) => {
  cy.visit('/entrenamientos');
  cy.wait('@listarEntrenamientos');
  cy.contains('[data-cy=tarjeta-entrenamiento]', titulo).click();
  cy.wait(['@obtenerEntrenamiento', '@graphql']);
});
