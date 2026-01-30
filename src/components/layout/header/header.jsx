import './header.css'
import doctomoLogo from '../../../assets/icons/doctomo_logo_bot.svg';

function Header() {


    return (
        <>

            <div className="navbar-fixed-top header-grid">
                <div className="logo-header">
                    <img src={doctomoLogo} alt="doctomoLogo" className="doctomo-logo"/>
                    <div className="title">
                        Doctomo
                    </div>
                </div>

            </div>

        </>
    )
}

export default Header
