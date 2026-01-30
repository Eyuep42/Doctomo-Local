const initialMessage = (
    <>
        <div className="upperMessage">Hallo! Ich bin Doctomo, dein Assistent für die Facharztsuche.<br/>
            Ich helfe dir, anhand deiner Symptome den passenden Facharzt zu finden.
            <div className="important">
                <p>⚠ Wichtig:</p>
                <ul>
                    <li>Ich stelle keine Diagnosen und gebe keine Behandlungsempfehlungen.</li>
                    <li>Für die empfohlenen Fachärzte benötigst du in der Regel eine Überweisung von deinem Hausarzt.
                    </li>
                    <li>Ich ersetze keinen Arzt, sondern helfe dir lediglich dabei, den passenden Facharzt zu finden.
                    </li>
                    <li>Mit der Nutzung von Doctomo stimmst du den <a href="/nutzungsbedingungen" target="_blank"
                                                                      rel="noopener noreferrer">Nutzungsbedingungen</a> und
                        der <a href="/datenschutz" target="_blank"
                               rel="noopener noreferrer">Datenschutzerklärung</a> zu.
                    </li>
                </ul>
            </div>
            <p>Welche Symptome hast du?</p>
        </div>
    </>
);

export default initialMessage;