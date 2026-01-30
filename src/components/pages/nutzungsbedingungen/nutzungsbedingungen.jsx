import './nutzungsbedingungen.css'
import Header from '../../layout/header/header.jsx'
import Footer from '../../layout/footer/footer.jsx'
import Infosection from '../../ui/infosection/infosection.jsx'

function Nutzungsbedingungen() {

    return (
        <>
            <title>Nutzungsbedingungen</title>
            <div className="pageWrapper">
                <Header/>
                    <div className="dynmaic-content">
                        <Infosection
                            title={'Nutzungsbedingungen'}
                            content={
                                <>
                                    <p><strong>Rechtlicher Hinweis</strong></p>
                                    <p>
                                        Doctomo dient ausschließlich der Vermittlung an die passende Fachrichtung und nahegelegene Arztpraxen
                                        basierend auf den eingegebenen Symptomen und der Postleitzahl. Er stellt keine medizinische Diagnose
                                        und ersetzt keinesfalls den Arztbesuch.
                                    </p>
                                    <p>
                                        Um einen Termin bei einem Facharzt zu erhalten, muss zuerst ein Überweisungsschein bei einem
                                        Allgemeinarzt (Hausarzt) eingeholt werden. Doctomo kann diesen Prozess nicht ersetzen oder Termine
                                        direkt vermitteln.
                                    </p>
                                    <p>
                                        Die Betreiber von Doctomo übernehmen keine Verantwortung für etwaige Folgen, die aus der Nichtwahrnehmung
                                        eines Arztbesuchs resultieren. Es liegt in der alleinigen Verantwortung des Nutzers, sich bei
                                        gesundheitlichen Beschwerden an einen Arzt zu wenden.
                                    </p>
                                    <p><a className={'dark-link'} href="/datenschutz" target="_blank" rel="noopener noreferrer">Zur Datenschutzerklärung</a></p>
                                </>
                            }
                        />
                    </div>
                <Footer/>
            </div>
        </>
    )
}

export default Nutzungsbedingungen;
