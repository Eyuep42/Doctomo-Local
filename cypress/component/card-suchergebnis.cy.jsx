import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import Card from '../../src/components/ui/card_suchergebnis/card_suchergenis.jsx';

describe('renders doctor card with correct data', () => {
  it('renders doctor card including correct data', () => {
  cy.mount(
      <MemoryRouter>
      <Card
        googleRating={4.5}
        docName={"Dr. Musterfrau"}
        docAddr={"Musterstraße 1"}
        docTel={"0123456789"}
        place_id="abc123"
      />
      </MemoryRouter>
  );

  cy.contains('Dr. Musterfrau').should('exist');
  cy.contains('Musterstraße 1').should('have.attr', 'href').and('include', 'google.com/maps');
  cy.contains('0123456789').should('have.attr', 'href').and('include', '0123456789');
  });
});