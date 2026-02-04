import { motion } from 'framer-motion';
import './MessageBubble.css';

const MessageBubble = ({ sender = 'bot', text, timestamp }) => { // src/components/MessageBubble.jsx
    const isBot = sender === 'bot';

    return (
        <motion.div
            className={`message-row ${isBot ? 'bot-row' : 'user-row'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className={`message-bubble ${isBot ? 'bot-bubble' : 'user-bubble'}`}>
                {text}
            </div>
            {timestamp && <span className="message-time">{timestamp}</span>}
        </motion.div>
    );
};

export default MessageBubble;
