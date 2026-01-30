import React from 'react';
import { Link } from "react-router-dom";
import './card_suchergebnis.css';
import DoctorRating from '../Bewertung/google_bewertung';

const Card = ({ googleRating = 0, docName, docAddr, docTel, place_id }) => {
    return (
        <div className="card" data-cy="card-suchergebnis">
                <div className="card-text-content">
                <div className="card-name-doctor">{docName}</div>
                <DoctorRating rating={googleRating} />
                <Link className='white-link card-text-line' to={`https://www.google.com/maps/search/?api=1&query=${docName}&query_place_id=${place_id}`} target={'_blank'}>{docAddr}</Link>
                <Link className="card-text-line white-link" to={`tel:${docTel}`}>{docTel}</Link>
            </div>
        </div>
    );
};

export default Card;