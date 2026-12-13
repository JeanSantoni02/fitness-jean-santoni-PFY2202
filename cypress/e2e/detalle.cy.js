describe('Detalle de un entrenamiento (API REST + API GraphQL)', () => {
  beforeEach(() => cy.espiarApis());

  it('muestra los ejercicios, repeticiones y calorías obtenidos con GraphQL', () => {
    cy.abrirEntrenamiento('Fuerza tren superior');
    cy.location('pathname').should('eq', '/entrenamientos/2');

    // Datos generales desde la API REST
    cy.contains('h1', 'Fuerza tren superior');
    cy.contains('Diego Muñoz');

    // La consulta GraphQL envía el id del entrenamiento como variable
    cy.get('@graphql').its('request.body.variables').should('deep.equal', { id: '2' });
    cy.get('[aria-label="Resumen del entrenamiento"]')
      .should('contain', '240 kcal')
      .and('contain', 'Fuerza e hipertrofia');
    cy.get('[data-cy=fila-ejercicio]').should('have.length', 5);
    cy.get('[data-cy=fila-ejercicio]')
      .first()
      .should('contain', 'Press de banca con mancuernas')
      .and('contain', '4 × 10 reps')
      .and('contain', '60 kcal');
  });

  it('informa cuando el entrenamiento no existe y permite volver al listado', () => {
    cy.visit('/entrenamientos/999');
    cy.get('[role=alert]').should('contain', 'Entrenamiento no encontrado');
    cy.contains('a', 'Volver a entrenamientos').click();
    cy.contains('h1', 'Entrenamientos disponibles');
  });
});
