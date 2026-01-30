import React from 'react';
import './google_bewertung.css';

export default function DoctorRating({ rating = 0 }) {
    return (
        <div className="doctor-rating">
            <div className="zahl">{rating}</div>
            <div className="stars-wrapper">
                <div className="stars-background">★★★★★</div>
                <div className="stars-visible" style={{ width: `${(rating / 5) * 100}%` }}>
                    <div className="stars">★★★★★</div>
                </div>
            </div>

        </div>
    );
}