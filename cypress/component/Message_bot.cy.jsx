import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import Message_bot from '../../src/components/ui/chat_messages/Bot/message_bot.jsx';
import { mount } from 'cypress/react';

describe('Message_bot component', () => {
  it('renders bot message', () => {
    mount(
        <MemoryRouter>
          <Message_bot type="bot">Hallo, ich bin ein Bot</Message_bot>
        </MemoryRouter>
    );
    cy.get('[data-cy=message-bot]').should('exist').and('contain', 'Hallo, ich bin ein Bot');
  });
})