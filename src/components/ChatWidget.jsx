import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Launcher from './Launcher';
import ChatWindow from './ChatWindow';
import { useChat } from '../hooks/useChat';
import './ChatWidget.css';

const ChatWidget = () => { // src/components/ChatWidget.jsx
    const [isOpen, setIsOpen] = useState(false);
    const {
        messages,
        isTyping,
        quickReplies,
        showLeadForm,
        showFileUpload,
        handleUserMessage,
        handleLeadFormSubmit
    } = useChat();

    const toggleChat = () => setIsOpen(!isOpen);

    return (
        <div className="chat-widget-container">
            <AnimatePresence>
                {isOpen && (
                    <ChatWindow
                        onClose={() => setIsOpen(false)}
                        messages={messages}
                        isTyping={isTyping}
                        quickReplies={quickReplies}
                        showLeadForm={showLeadForm}
                        showFileUpload={showFileUpload}
                        onSendMessage={handleUserMessage}
                        onFormSubmit={handleLeadFormSubmit}
                    />
                )}
            </AnimatePresence>

            <Launcher isOpen={isOpen} onClick={toggleChat} />
        </div>
    );
};

export default ChatWidget;
