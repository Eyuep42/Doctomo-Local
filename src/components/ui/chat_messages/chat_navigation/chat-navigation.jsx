import React from 'react';
import './chat-navigation.css';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

function NavigationButton({ onClick }) {
    return (
        <button className="navigation-button" onClick={onClick} style={{ marginTop: '10px' }}>
            <ArrowDownwardIcon/>
        </button>
    );
}

export default NavigationButton;