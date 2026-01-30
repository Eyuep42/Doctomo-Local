import './card_verbrauch.css';

const CardVerbrauch = ({ label, value }) => {
    return (
        <div className="cardVerbrauch">
            <span className="cardLabel">{label}</span>
            <span className="cardValue">{value.toFixed(5) != null ? `${value.toFixed(5)} $` : "Lade..."}</span>
        </div>
    );
};

export default CardVerbrauch;