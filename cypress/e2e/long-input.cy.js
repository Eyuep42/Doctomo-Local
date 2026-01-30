describe('User Input is too long', () => {
  beforeEach(() => {
    cy.visit('http://localhost:80');

    cy.get('[data-cy=chat-input]', {timeout: 10000}).should('exist');
  });
  it('should handle long or unusual input', () => {
    const longMessage = '👨‍⚕️'.repeat(100) + ' sehr langer Text'.repeat(50);
    cy.get('[data-cy=chat-input]').type(`${longMessage}{enter}`);
    cy.contains('. . .').should('be.visible');
  })
})