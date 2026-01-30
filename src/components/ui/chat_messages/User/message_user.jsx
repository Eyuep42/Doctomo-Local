import React from 'react';
import './message_user.css';

function Message_user({ children }) {
    return (
        <>
            <div className="chat-message-container_user" data-cy="message-user">
                <div className="chat-content_user">
                    <div className="chat-message_user">
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
}

export default Message_user;