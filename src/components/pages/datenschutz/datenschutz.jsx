import './datenschutz.css'
import Header from '../../layout/header/header.jsx'
import Footer from '../../layout/footer/footer.jsx'
import Infosection from '../../ui/infosection/infosection.jsx'
import {Link} from "react-router";

function Datenschutz() {

    return (
        <>
            <title>Datenschutzerklärung</title>
            <div className="pageWrapper">
                <Header/>
                    <div className="dynmaic-content">
                        <Infosection title='Datenschutzerklärung' content={
                            <>
                                <strong>Verantwortlicher</strong>
                                <p>
                                    romeis Information Engineering GmbH<br/>
                                    Kirchbergstrasse 2<br/>
                                    D-63584 Gründau-Rothenbergen<br/>
                                    <Link className={'dark-link'} to="mailto:mail@r-IE.de">mail@r-IE.de</Link>
                                </p>

                                <strong>Art der verarbeiteten Daten</strong>
                                <p>Bei der Nutzung des Chatbots können folgende Daten verarbeitet werden:</p>
                                <ul>
                                    <li>Vom Nutzer eingegebene Nachrichten</li>
                                    <li>Technische Metadaten (z. B. IP-Adresse, Gerätetyp, Zeitstempel)</li>
                                </ul>

                                <strong>Zweck und Rechtsgrundlage</strong>
                                <p>
                                    Die Datenverarbeitung erfolgt zur Bereitstellung und Verbesserung des Chatbots sowie der angebotenen Funktionen (z. B. Karten- und Adresssuche)
                                    gemäß Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung) oder auf Grundlage berechtigter Interessen nach Art. 6 Abs. 1 lit. f DSGVO.
                                </p>

                                <strong>Speicherung und Löschung der Daten</strong>
                                <p>
                                    Wir speichern Daten erst nach aktiver Eingabe durch den Nutzer – nicht im Vorfeld.<br/>
                                    Alle eingegebenen Daten werden anonymisiert gespeichert. Eine Rückverfolgung auf einzelne Personen ist nicht möglich.<br/>
                                    Die anonymisierten Daten verwenden wir ausschließlich zur statistischen Auswertung und zur Verbesserung unseres Modells.<br/>
                                    Bitte geben Sie nach Möglichkeit keine personenbezogenen Daten ein.<br/>
                                    Die Daten werden gelöscht, sobald sie für die genannten Zwecke nicht mehr erforderlich sind.
                                </p>

                                <strong>Weitergabe an Dritte</strong>
                                <p>
                                    Zur Bereitstellung des Chatbots werden folgende externe Dienste eingebunden:
                                </p>
                                <ul>
                                    <li>
                                        <strong>OpenAI:</strong> Anfragen und eingegebene Nachrichten werden zur Generierung von Antworten an OpenAI übermittelt.
                                        OpenAI speichert keine personenbezogenen Daten langfristig. <br/>
                                        Weitere Informationen finden Sie in der <Link className={'dark-link'} to="https://openai.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von OpenAI</Link>.
                                    </li>
                                    <li>
                                        <strong>Google Maps Platform:</strong> Bei Nutzung von Funktionen wie Geocoding, "Nearby Search" oder "Place Details" werden Standortdaten an Google übermittelt.<br/>
                                        Diese Daten werden von Google gemäß deren <Link className={'dark-link'} to="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Google</Link> verarbeitet.
                                    </li>
                                </ul>

                                <strong>Rechte der Nutzer</strong>
                                <p>
                                    Nutzer haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung ihrer Daten gemäß DSGVO.
                                    Beschwerden können an die zuständige Datenschutzbehörde gerichtet werden.
                                </p>

                                <strong>Kontakt</strong>
                                <p>
                                    Bei Fragen zum Datenschutz kontaktieren Sie uns unter:<br/>
                                    <Link className={'dark-link'} to="mailto:mail@r-IE.de">mail@r-IE.de</Link>
                                </p>
                            </>
                        }/>
                    </div>
                <Footer/>
            </div>
        </>
    )
}

export default Datenschutz;
