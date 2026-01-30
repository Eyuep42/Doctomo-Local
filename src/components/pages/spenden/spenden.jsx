import './spenden.css'
import Header from '../../layout/header/header.jsx'
import Footer from '../../layout/footer/footer.jsx'
import Infosection from '../../ui/infosection/infosection.jsx'
import WrapperCardVerbrauch from "../../ui/card_verbrauch/card_verbrauch_wrapper.jsx";

function Spenden() {

    return (
        <>
            <title>Spenden</title>
            <div className='pageWrapper'>
                <Header/>
                    <div className='dynmaic-content'>
                        <Infosection
                            title={'Spendenhinweis'}
                            link={false}
                            transparent={true}
                            content={
                                <>
                                    <p>
                                        <b>Doctomo</b> ist ein innovatives Projekt, das im Rahmen der Ausbildung bei der <strong>romeisIE GmbH </strong>
                                        von engagierten Auszubildenden entwickelt wird.
                                    </p>

                                    <p>
                                        Die Suche nach Symptomen mit herkömmlichen Suchmaschinen, führt oftmals zu vielseitigen Verdachtsdiagnosen und zum Verkauf von Marketing-Produkten. Eine zuverlässige und präzise Diagnose kann allerdings nur von einem Facharzt ausgestellt werden.
                                    </p>

                                    <p>
                                        Doctomo erspart Ihnen diese Unsicherheit und hilft Ihnen gezielt den passenden Facharzt in Ihrer Nähe zu finden - ohne Werbung und versteckte Kosten.
                                    </p>

                                    <p>
                                        Als Ausbildungsprojekt wird Doctomo auschließlich über <a className='dark-link' target='_blank' href='https://www.paypal.com/de/home'>freiwillige
                                        Spenden</a> finanziert. Mit Ihrer Spende ermöglichen Sie uns, den Betrieb, weitere Verbesserungen und neue Funktionen zu finanzieren.
                                    </p>

                                    <p><strong>Vielen Dank für Ihre Unterstützung!</strong></p>

                                </>
                            }
                        />
                    </div>
                <Footer/>
            </div>
        </>
    )
}

export default Spenden;
