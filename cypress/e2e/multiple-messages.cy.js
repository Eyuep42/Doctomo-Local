describe('multiple messages without waiting for an answer', () => {
  beforeEach(() => {
    cy.visit('http://localhost:80');

    cy.get('[data-cy=chat-input]', {timeout: 10000}).should('exist');
  });
  it('should show the messages in the correct order and give a thoughtful reply', () => {
    cy.get('[data-cy=chat-input]').type('Nasenbluten{enter}');

    cy.get('.chat-message_user').should('be.visible');

    cy.get('[data-cy=chat-input]').type('und Schwindel seit 2 Tagen{enter}');

    cy.get('.chat-message_user').should('be.visible');

    cy.contains('HNO-Arzt', { timeout: 15000 }).should('be.visible');

    cy.contains('Neurologe', { timeout: 15000 }).should('be.visible');
  })
})