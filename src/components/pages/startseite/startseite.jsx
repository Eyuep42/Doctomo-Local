import './startseite.css'
import Header from '../../layout/header/header.jsx'
import Footer from '../../layout/footer/footer.jsx'
import Message_bot from '../../ui/chat_messages/Bot/message_bot.jsx'
import TextInputChat from '../../ui/text-input-field/text-input-field.jsx'
import { useEffect, useRef, useState } from "react";
import Card_suchergenis from "../../ui/card_suchergebnis/card_suchergenis.jsx";
import initialMessage from '../../ui/chat_messages/initialMessage/initialMessage.jsx';
import Message_user from "../../ui/chat_messages/User/message_user.jsx";
import NavigationButton from "../../ui/chat_messages/chat_navigation/chat-navigation.jsx"
import LoadingIndicator from '../../ui/chat_messages/loading_indicator/LoadingIndicator.jsx'; // Importieren!

function Startseite() {
    const userInput = useRef(null);
    const cardBoxRef = useRef(null);
    const chatBoxRef = useRef(null);
    const dynContentRef = useRef(null);
    const chatEndRef = useRef(null);
    const chatMessagesRef = useRef(null);
    const [doctors, setDoctors] = useState([]);
    const [showScrollButton, setShowScrollButton] = useState(false);

    const [ChatMap, setChatMap] = useState([
        { type: 'bot', content: initialMessage }
    ]);

    const scrollBottom = () => {
        const container = chatMessagesRef.current;
        if (!container) return;

        container.scrollTo({
            top: container.scrollHeight - container.clientHeight,
            behavior: 'smooth',
        });
    };

    useEffect(() => {
        scrollBottom();
    }, [ChatMap]);

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 1300);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 1300);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const checkScrollPosition = () => {
        if (chatMessagesRef.current) {
            const { scrollTop, scrollHeight, clientHeight } = chatMessagesRef.current;
            const isScrolledToBottom = (scrollTop + clientHeight >= scrollHeight - 50);
            const isScrollable = scrollHeight > clientHeight;
            setShowScrollButton(isScrollable && !isScrolledToBottom);
        }
    };

    useEffect(() => {
        const currentChatMessagesElement = chatMessagesRef.current;
        checkScrollPosition();

        if (currentChatMessagesElement) {
            currentChatMessagesElement.addEventListener('scroll', checkScrollPosition);
        }

        return () => {
            if (currentChatMessagesElement) {
                currentChatMessagesElement.removeEventListener('scroll', checkScrollPosition);
            }
        };
    }, [ChatMap]);
    useEffect(() => {
        if (isMobile && doctors.length > 0) {
            const cardBoxMobile = document.querySelector('.cardBox-mobile');
            if (cardBoxMobile) {
                cardBoxMobile.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }, [doctors, isMobile]);

    return (
        <>
            <div className="pageWrapper">
                <Header />
                <div className="dynmaic-content" ref={dynContentRef}>
                    <div className='chatBox' ref={chatBoxRef}>
                        <div className="chatShadow">
                            <div className="chatScrollWrapper">
                                <div className="chatMessages" ref={chatMessagesRef}>
                                    {ChatMap.map((item, index) => (
                                        item.type === 'user' ? (
                                            <Message_user key={index}>{item.content}</Message_user>
                                        ) : (
                                            <Message_bot key={index} btn_one={true} btn_two={true}>
                                                {item.isLoading ? (
                                                    <div className="loading-indicator-wrapper">
                                                        <LoadingIndicator />
                                                    </div>
                                                ) : (
                                                    item.content
                                                )}
                                            </Message_bot>
                                        )
                                    ))}
                                    <div ref={chatEndRef} />

                                    {isMobile && (
                                        <div className='cardBox-mobile'>
                                            {doctors.map((doctor, index) => (
                                                <Card_suchergenis
                                                    key={index}
                                                    googleRating={doctor.rating}
                                                    docName={doctor.name}
                                                    docAddr={doctor.formatted_address}
                                                    docTel={doctor.formatted_phone_number}
                                                    place_id={doctor.place_id}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="textInputWrapped">
                                    <TextInputChat
                                        ChatSetter={setChatMap}
                                        userInputRef={userInput}
                                        dynContent={dynContentRef}
                                        cardBox={cardBoxRef}
                                        docSetter={setDoctors}
                                        chatBox={chatBoxRef}
                                    />
                                    {showScrollButton && <NavigationButton onClick={scrollBottom} />}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        className='cardBox'
                        ref={cardBoxRef}
                        style={{ display: isMobile || doctors.length === 0 ? 'none' : 'flex' }}
                    >
                        {!isMobile &&
                            doctors.map((doctor, index) => (
                                <Card_suchergenis
                                    key={index}
                                    googleRating={doctor.rating}
                                    docName={doctor.name}
                                    docAddr={doctor.formatted_address}
                                    docTel={doctor.formatted_phone_number}
                                    place_id={doctor.place_id}
                                />
                            ))}
                    </div>
                </div>
                <Footer />
            </div>
        </>
    );
}

export default Startseite;
