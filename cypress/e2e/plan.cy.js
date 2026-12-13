describe('Registro y seguimiento del plan de ejercicios', () => {
  beforeEach(() => cy.espiarApis());

  it('agrega entrenamientos al plan, registra una sesión y ve el progreso', () => {
    cy.abrirEntrenamiento('HIIT quema grasa');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.get('[data-cy=contador-plan]').should('have.text', '1');
    cy.contains('button', 'Registrar sesión completada').click();
    cy.get('[role=status]').should('contain', '¡Sesión registrada! Sumaste 260 kcal');

    cy.abrirEntrenamiento('Yoga para la flexibilidad');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.get('[data-cy=contador-plan]').should('have.text', '2');

    cy.get('nav').contains('Mi plan').click();
    cy.get('[data-cy=item-plan]').should('have.length', 2);
    cy.get('[data-cy=item-registro]').should('have.length', 1).and('contain', 'HIIT quema grasa');
    cy.get('[aria-label="Resumen de progreso"]')
      .should('contain', '260 kcal')
      .and('contain', '25 min')
      .and('contain', 'HIIT');
  });

  it('mantiene el progreso al recargar y permite quitar y reiniciar', () => {
    cy.abrirEntrenamiento('Ciclismo indoor');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.contains('button', 'Registrar sesión completada').click();

    cy.visit('/mi-plan');
    cy.reload();
    cy.get('[data-cy=item-plan]').should('have.length', 1).and('contain', 'Ciclismo indoor');
    cy.get('[data-cy=item-registro]').should('have.length', 1);

    cy.contains('button', 'Quitar').click();
    cy.contains('No tienes entrenamientos planificados.');
    cy.get('[data-cy=contador-plan]').should('have.text', '0');

    cy.contains('button', 'Reiniciar progreso').click();
    cy.contains('button', 'Sí, borrar todo').click();
    cy.contains('h1', 'Tu plan está vacío');
  });
});
