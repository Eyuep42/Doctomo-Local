import './footer.css'
import CopyrightIcon from '@mui/icons-material/Copyright';
import { Link } from "react-router";

function Footer() {



    return (
        <>
            <div className="footer-fixed-bottom footer-grid">
                <div className="copyright">
                    <CopyrightIcon /> 2025
                </div>
                <div className='spenden'>
                    <Link className={'spenden-link'} to={'/spenden'} target="_blank" rel="noopener noreferrer">Spenden</Link>
                </div>
                <div className="impressum">
                    <Link className={'impressum-link'} to={'/impressum'} target="_blank" rel="noopener noreferrer">Impressum</Link>
                </div>
            </div>
        </>
    )
}

export default Footer
