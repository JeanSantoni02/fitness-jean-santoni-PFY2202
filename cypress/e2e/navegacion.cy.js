describe('Navegación general del sitio', () => {
  beforeEach(() => cy.espiarApis());

  it('carga la página de inicio con el progreso y los entrenamientos destacados', () => {
    cy.visit('/');
    cy.contains('h1', 'Entrena, registra y mejora cada semana');
    cy.get('[aria-label="Resumen de progreso"]')
      .should('contain', 'Sesiones completadas')
      .and('contain', '0 kcal');
    cy.wait('@listarEntrenamientos').its('response.statusCode').should('eq', 200);
    cy.get('[data-cy=tarjeta-entrenamiento]').should('have.length', 3);
  });

  it('recorre las páginas desde el menú y muestra la página 404', () => {
    cy.visit('/');
    cy.get('nav').contains('Entrenamientos').click();
    cy.location('pathname').should('eq', '/entrenamientos');
    cy.contains('h1', 'Entrenamientos disponibles');

    cy.get('nav').contains('Mi plan').click();
    cy.location('pathname').should('eq', '/mi-plan');
    cy.contains('h1', 'Tu plan está vacío');

    cy.visit('/ruta-inexistente');
    cy.contains('h1', 'Página no encontrada');
    cy.contains('a', 'Volver al inicio').click();
    cy.location('pathname').should('eq', '/');
  });
});
