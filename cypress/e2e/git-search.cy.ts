describe('Git Search', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200');
  });

  it('deve pesquisar um usuário', () => {
    cy.get('input')
      .type('octocat');

    cy.contains('button', 'Buscar')
      .click();

    cy.url().should('include', '/results/octocat');

    cy.contains('Resultados')
      .should('be.visible');

    cy.contains('Repositórios:')
      .should('be.visible');
  });
});