import React from 'react';
import './LoadingIndicator.css';

const LoadingIndicator = () => {
    return (
        <div className="chat-loader">
            <div className="dot" />
            <div className="dot" />
            <div className="dot" />
        </div>
    );
};
export default LoadingIndicator;