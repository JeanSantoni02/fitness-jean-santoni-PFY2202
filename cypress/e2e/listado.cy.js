describe('Listado de entrenamientos (API REST)', () => {
  beforeEach(() => {
    cy.espiarApis();
    cy.visit('/entrenamientos');
    cy.wait('@listarEntrenamientos');
  });

  it('muestra todos los entrenamientos con título, duración y categoría', () => {
    cy.get('[data-cy=total-resultados]').should('have.text', '8 entrenamiento(s) encontrado(s)');
    cy.get('[data-cy=tarjeta-entrenamiento]')
      .should('have.length', 8)
      .first()
      .should('contain', 'Carrera continua 5K')
      .and('contain', 'Cardio')
      .and('contain', '35 min');
  });

  it('filtra por categoría y lo refleja en la URL', () => {
    cy.intercept({ method: 'GET', pathname: '/api/entrenamientos', query: { categoria: 'Fuerza' } }).as(
      'filtrarFuerza'
    );
    cy.contains('button', 'Fuerza').click();
    cy.wait('@filtrarFuerza').its('response.body').should('have.length', 2);
    cy.location('search').should('include', 'categoria=Fuerza');
    cy.get('[data-cy=tarjeta-entrenamiento]')
      .should('have.length', 2)
      .each(($tarjeta) => {
        cy.wrap($tarjeta).should('contain', 'Fuerza');
      });

    cy.contains('button', 'Todas').click();
    cy.get('[data-cy=tarjeta-entrenamiento]').should('have.length', 8);
  });

  it('busca entrenamientos por texto y avisa cuando no hay resultados', () => {
    cy.intercept({ method: 'GET', pathname: '/api/entrenamientos', query: { q: 'yoga' } }).as('buscarYoga');
    cy.get('input[type=search]').type('yoga');
    cy.wait('@buscarYoga');
    cy.get('input[type=search]').should('have.value', 'yoga');
    cy.get('[data-cy=tarjeta-entrenamiento]').should('have.length', 1).and('contain', 'Yoga para la flexibilidad');

    cy.get('input[type=search]').clear();
    cy.get('input[type=search]').type('natación');
    cy.contains('No se encontraron entrenamientos con esos filtros.');
  });
});
