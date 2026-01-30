import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import Message_user from '../../src/components/ui/chat_messages/User/message_user.jsx';
import { mount } from 'cypress/react';

describe('Message_user component', () => {
  it('renders user message', () => {
    mount(
        <MemoryRouter>
            <Message_user type="user">Hallo, ich bin ein User</Message_user>
        </MemoryRouter>
  );
    cy.get('[data-cy=message-user]').should('exist').and('contain', 'Hallo, ich bin ein User');
  });
})