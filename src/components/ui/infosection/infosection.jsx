import  "./infosection.css"
import WrapperCardVerbrauch from "../card_verbrauch/card_verbrauch_wrapper.jsx";

function Infosection({ title, content, transparent = false }) {
    return (
        <>
            <div className="infosection-wrapper">
                <div className="infosection-container">
                    <div className="infosection-title">{title}</div>
                    <div className="infosection-body">{content}</div>
                    <div className="infosection-footer"></div>

                    {transparent && (
                        <div className="box-cardVerbrauch">
                            <WrapperCardVerbrauch />
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default Infosection
