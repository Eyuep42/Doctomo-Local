import React from 'react';
import './message_bot.css';
import ChatBotIcon from '../../../../assets/icons/ChatIconBot.svg';
function Message_bot({ children }) {
    return (
        <>
            <div className="chat-message-container_bot" data-cy="message-bot">
                <div className="chat-content_bot">
                    <div className="icon-div">
                        <img src={ChatBotIcon} alt="chatbotIcon" className="ChatbotIcon"/>
                    </div>
                        <div className="chat-message_bot">
                            {children}
                        </div>
                </div>
            </div>
        </>
    );
}

export default Message_bot;