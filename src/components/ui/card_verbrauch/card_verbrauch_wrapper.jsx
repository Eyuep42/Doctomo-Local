import { useEffect, useState } from 'react';
import axios from "axios";
import CardVerbrauch from './card_verbrauch';
import { VITE_API_BASE_URL } from '../../../../config.js';
import "./card_verbrauch.css";

const WrapperCardVerbrauch = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            console.log(VITE_API_BASE_URL);
            try {
                const response = await axios.get(`${VITE_API_BASE_URL}/costs`);
                console.log("Response:", response.data);
                setData(response.data);
            } catch (err) {
                console.error("Fehler beim Laden:", err);
            }
        };

        fetchData();
    }, []);

    if (!data) {
        return <p>Lade Daten...</p>;
    }

    console.log(data)
    return (
        <div className="card_verbrauch-wrapper">
            <CardVerbrauch label="Kosten vom bisherigen Tag:" value={data.tokenCostsForToday} />
            <CardVerbrauch label="Kosten vom bisherigen Monat:" value={data.tokenCostsForCurrentMonth} />
        </div>
    )
}

export default WrapperCardVerbrauch;