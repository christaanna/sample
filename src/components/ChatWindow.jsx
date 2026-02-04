import { motion } from 'framer-motion';
import ChatHeader from './ChatHeader';
import ChatBody from './ChatBody';
import ChatInput from './ChatInput';
import './ChatWindow.css';

const ChatWindow = ({
    onClose,
    messages,
    isTyping,
    quickReplies,
    showLeadForm,
    showFileUpload,
    onSendMessage,
    onFormSubmit
}) => { // src/components/ChatWindow.jsx
    return (
        <motion.div
            className="chat-window glass-panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
        >
            <ChatHeader onClose={onClose} />
            <ChatBody
                messages={messages}
                isTyping={isTyping}
                quickReplies={quickReplies}
                showLeadForm={showLeadForm}
                showFileUpload={showFileUpload}
                onQuickReply={onSendMessage}
                onFormSubmit={onFormSubmit}
            />
            <ChatInput onSend={onSendMessage} />
        </motion.div>
    );
};

export default ChatWindow;
