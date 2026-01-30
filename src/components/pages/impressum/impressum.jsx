import './impressum.css'
import Header from '../../layout/header/header.jsx'
import Footer from '../../layout/footer/footer.jsx'
import Infosection from '../../ui/infosection/infosection.jsx'

function Impressum() {

    return (
        <>
            <title>Impressum</title>
            <div className="pageWrapper">
                <Header/>
                    <div className="dynmaic-content">
                        <Infosection
                            title={'Impressum'}
                            content={
                                <>
                                    <div className="text-box">
                                        <p><strong>Angaben gemäß § 5 DDG</strong></p>
                                        <p>
                                            <strong>romeis Information Engineering GmbH</strong><br/>
                                            Kirchbergstraße 2<br/>
                                            D-63584 Gründau-Rothenbergen<br/>
                                        </p>

                                        <p>
                                            <strong>Telefon:</strong><a className={'dark-link'} href='tel:06051700309-5'>  +49 (0) 60 51 / 700 309-5</a><br/>
                                            <strong>E-Mail:</strong> <a className={'dark-link'} href="mailto:mail@r-IE.de">mail@r-IE.de</a><br/>
                                            <strong>Internet:</strong> <a className={'dark-link'} href="https://www.romeis-ie.de" target="_blank">www.romeis-ie.de</a>
                                        </p>

                                        <p>
                                            <strong>Sitz:</strong> Gründau<br/>
                                            <strong>Registergericht:</strong> Hanau<br/>
                                            <strong>Handelsregisternummer:</strong> HRB 94272<br/>
                                            <strong>Geschäftsführer:</strong> Christian Romeis<br/>
                                            <strong>USt-IdNr.:</strong> DE 287 034 235
                                        </p>
                                    </div>
                                </>
                            }
                        />
                    </div>
                <Footer/>
            </div>
        </>
    )
}

export default Impressum;
