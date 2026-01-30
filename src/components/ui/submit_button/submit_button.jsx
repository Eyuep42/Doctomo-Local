import './submit_button.css'
import { useEffect, useRef } from 'react';


function SubmitButton({submitText='I am a Button', reference='/', hidden=false}) {

    const btnRef = useRef(null);

    useEffect(() => {
        if (btnRef.current) {
            if (hidden) {
                btnRef.current.classList.add('hidden');
            } else {
                btnRef.current.classList.remove('hidden');
            }
        }
    }, [hidden])


    return (
        <>
            <button ref={btnRef} onClick={() => window.open(reference)} className="btn-submit">
                {submitText}
            </button>
        </>
    )
}

export default SubmitButton
