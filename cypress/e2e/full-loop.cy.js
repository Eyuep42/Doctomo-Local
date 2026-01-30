describe('full loop chat flow', () => {
  beforeEach(() => {
    cy.visit('http://localhost:80');

    cy.get('[data-cy=chat-input]', { timeout: 10000 }).should('exist');
  })
  it('user flow start to end', () => {

    cy.get('[data-cy=chat-input]').type('Ich habe Schulterschmerzen{enter}');

    cy.contains('. . .', { timeout: 3000 }).should('be.visible');

    cy.contains('. . .', { timeout: 20000 }).should('not.exist');

    cy.contains('Postleitzahl', { timeout: 20000 }).should('be.visible');

    cy.get('[data-cy=chat-input]').type('63741{enter}');

    cy.contains('. . .', { timeout: 3000 }).should('be.visible');

    cy.contains('. . .', { timeout: 20000 }).should('not.exist');

    cy.contains('Suchradius', { timeout: 20000 }).should('exist');

    cy.get('[data-cy=chat-input]').type('5km{enter}');

    cy.get('[data-cy=card-suchergebnis]', { timeout: 15000 }).should('have.length.at.least', 1);
  })
})