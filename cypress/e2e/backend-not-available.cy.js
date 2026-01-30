describe('Backend is not available', () => {
  beforeEach(() => {
    cy.intercept('POST', '/api/userMessage', {
      statuscode: 500,
      body: {},
    }).as('postMessage');

    cy.visit('http://localhost:80');
  });
  it('should show an error message if the backend is not available', () => {
    cy.get('[data-cy=chat-input]').type('Schulterschmerzen{enter}');

    cy.wait('@postMessage');

    cy.contains('Fehler ist aufgetreten', { timeout: 15000 }).should('be.visible');
  })
})