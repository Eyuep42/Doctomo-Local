describe('invalid input tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:80');

    cy.get('[data-cy=chat-input]', {timeout: 10000}).should('exist');
  });

  it('should not send a message when the inpur it empty or filled with whitespace only', () => {
    cy.get('[data-cy=chat-input]').type('{enter}');

    cy.get('.chat-message_user').should('have.length', 0);

    cy.get('[data-cy=chat-input]').clear().type('        {enter}');

    cy.get('.chat-message_user').should('have.length', 0);
  });
});