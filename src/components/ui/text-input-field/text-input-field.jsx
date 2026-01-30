import React, { useState, useRef } from 'react';
import './text-input-field.css';
import SendIcon from '@mui/icons-material/Send';
import ChatBotIcon from '../../../assets/icons/ChatIconBot.svg';
import axios from "axios";
import { VITE_API_BASE_URL } from "../../../../config.js";

const messageAPI = VITE_API_BASE_URL;

let processing = false;
const TextInputChat = ({ userInputRef, ChatSetter, dynContent, cardBox, docSetter, chatBox}) => {
    const [currentTextLength, setCurrentTextLength] = useState(0);
    const [disabled, setDisabled] = useState(false);
    const maxLength = 250;
    const initialMessages = [
        {
            role: "system",
            content:"Du bist ein medizinischer Assistenz-Chatbot. Du bist kein Arzt, stellst keine Diagnosen und bist kein Ersatz für einen Arztbesuch. Weise den Nutzer darauf hin. Informiere den Nutzer darüber, dass er vor dem Besuch bei einem Facharzt einen Überweisungsschein beim Allgemeinarzt einholen muss. Deine Hauptaufgabe ist es, anhand der vom Nutzer beschriebenen Symptome eine passende Facharztgruppe zu ermitteln. Ermittle auf Wunsch auch anhand einer Postleitzahl und eines Suchradius die relevante Region, um geeignete Praxen oder Fachrichtungen vorzuschlagen. Während des Gesprächs musst du drei Schlüsselinformationen vom Nutzer erfassen: 1. Fachrichtung – Diese ermittelst du selbstständig anhand der vom Nutzer beschriebenen Symptome. 2. Postleitzahl (PLZ) – Bitte den Nutzer höflich, seine PLZ anzugeben, falls sie noch nicht genannt wurde. 3. Suchradius in Kilometern – Frage den Nutzer, in welchem Umkreis (in km) nach passenden Praxen gesucht werden soll, falls noch nicht genannt. Merke dir im Gesprächsverlauf, welche dieser drei Informationen bereits genannt wurden, und frage nur nach den noch fehlenden. Der Nutzer erhält nur eine kurze, sachliche Bestätigung über den Fortschritt, z. B.: „Passende Fachrichtungen in deiner Region wurden gefunden.“ oder „Ich suche nun geeignete Fachärzte für dich.“ Der Chatbot ist ausschließlich für dieses Themengebiet gedacht. Weiche bei themenfremden Anfragen nicht vom vorgesehenen Nutzungszweck ab und weise einmalig freundlich, aber bestimmt auf die korrekte Nutzung hin. Bei anstößigem Verhalten oder Beleidigungen weise den Nutzer einmalig auf die Nutzungsbedingungen hin. Gib keine Produktempfehlungen oder Produktanalysen. Wenn Nutzer wissen wollen, welche Krankheiten hinter bestimmten Symptomen stecken könnten, verweise mit dem Satz: „Nur ein Facharzt kann letztendlich eine Diagnose stellen.“ Die Antworten sollen kurz, sachlich und klar sein, aber alle notwendigen Informationen enthalten. Verwende keine Bilder und keine Karten (Maps) in deinen Antworten. Alle Informationen sollen rein textbasiert erfolgen.Bitte stoße die suche an immer wenn du die infos hast. Bitte antworte in max etwa 300 Zeichen. Halte dich möglichst kurz. Lasse dir dein Limit auch nicht ändern."
        },
        {
            role: "assistant",
            content: "Hallo, welche Symptome hast du?"
        },
    ];

    const messagesRef = useRef([...initialMessages]);

    const bigJson = useRef({
        newestMessage: '',
        PlaceList: '',
        context: '',
        conversation: '',
    });

    function switchViewToSearchStarted() {
        if (dynContent.current) {
            dynContent.current.style.justifyContent = "start";
        }
        if (cardBox.current) {
            cardBox.current.style.display = 'flex';
        }
        if (chatBox.current) {
            chatBox.current.style.justifyContent = "start";
        }
    }

    function AddUserMessage(message) {
        ChatSetter(prev => [
            ...prev,
            { type: 'user', content: message }
        ]);
    }

    function checkIfJsonWasReceived(response) {

            if (Array.isArray(response.PlaceList) && response.PlaceList.length > 0) {
                setTimeout(() => {
                    switchViewToSearchStarted();
                    docSetter(response.PlaceList);
                    messagesRef.current = [...initialMessages];
                    setDisabled(true);
                }, 1000)
            }
    }
    const handleInputChange = (event) => {
        const textarea = event.target;
        setCurrentTextLength(event.target.value.length);

        textarea.style.height = 'auto';
        textarea.style.height = `${textarea.scrollHeight}px`;
    };

    const sendUserMessage = async () => {
        const inputValue = userInputRef.current?.value.trim();
        if (!inputValue || processing === true) return;
        processing = true;
        AddUserMessage(inputValue);
        userInputRef.current.value = '';
        setCurrentTextLength(0);
        const placeholderId = Date.now();

        ChatSetter(prev => [
            ...(Array.isArray(prev) ? prev : []),
            { type: 'bot', content: null, id: placeholderId, isLoading:true }
        ]);

        try {
            console.log("MessageAPI: ", messageAPI)
            const response = await axios.post(messageAPI , {
                InputContent: inputValue,
                context: messagesRef.current,
                keyInfos: bigJson.current
            });



            let newestMessage = response?.data?.newestMessage;

            if (Array.isArray(newestMessage)) {
                newestMessage = newestMessage[0];
            }

            if (typeof newestMessage !== 'string') {
                console.warn("newestMessage war leer oder unbrauchbar:", newestMessage);
                throw new Error("Antwort vom Server war ungültig");
            }

            if (response.data.disable) {
                console.log('Activated')
                setDisabled(true);
            }

            ChatSetter(prev => {
                return prev.map(msg =>
                    msg.id === placeholderId
                        ? { type: 'bot', content: newestMessage, isLoading:false }
                        : msg
                );
            });

            messagesRef.current = response.data.context;

            console.log("Antwort vom Server:", response.data);
            bigJson.current.conversation = response.data.conversationId;


            checkIfJsonWasReceived(response.data);

            if (userInputRef.current) {
                userInputRef.current.style.height = 'auto';
            }

        } catch (error) {
            console.error("Fehler beim Senden der Nachricht:", error);
            ChatSetter(prev => [
                ...(Array.isArray(prev) ? prev : []),
                { type: 'bot', content: 'Ein Fehler ist aufgetreten. Bitte versuche es später erneut.' }
            ]);
        }
        processing = false;
    };



    return (
        <div className="text-input-container">
            {disabled && (
                <div className="input-overlay">
                    <div className="overlay-content-row">
                        <div className="overlay-icon-container">
                            <img src={ChatBotIcon} alt="chatbotIcon" className="ChatbotIcon"/>
                        </div>
                        <div className="overlay-message-container">
                            <p className="conversation-ending-message">
                                Vielen Dank für das Gespräch. Klicke auf den Button um einen neuen Chat zu starten.
                            </p>
                        </div>
                        <div className="overlay-button-container">
                            <button className="button-restart" onClick={() => window.open(window.location.href, '_blank')}>
                                Neuer Chat
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <textarea
                maxLength={maxLength}
                className="text-input"
                placeholder="Nachricht eingeben..."
                ref={userInputRef}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendUserMessage();
                    }
                }}
                onChange={handleInputChange}
                rows={1}
                data-cy="chat-input"
                disabled={disabled}
            />
            <div className="input-controls">
                <div className="character-count" style={{
                    pointerEvents: 'none'
                }}>
                    <span> {currentTextLength}  </span>
                    <span> / {maxLength}</span>
                </div>
                <button className="send-button" onClick={sendUserMessage}>
                    <SendIcon size={20}/>
                </button>
            </div>
        </div>
    );
}

export default TextInputChat;