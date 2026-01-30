import './close_button.css'

function CloseButton({closeText}) {

    return (
        <>
            <button onClick={() => window.close()} className="btn-close">
                {closeText}
            </button>
        </>
    )
}

export default CloseButton
