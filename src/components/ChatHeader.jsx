import { Bot, Minimize2, X } from 'lucide-react';
import './ChatHeader.css';

const ChatHeader = ({ onClose }) => { // src/components/ChatHeader.jsx
    return (
        <div className="chat-header">
            <div className="header-left">
                <div className="bot-avatar">
                    <Bot size={20} color="white" />
                    <div className="status-dot"></div>
                </div>
                <div className="header-info">
                    <h3>Vorcas Assistant</h3>
                    <p>Online • Ready to help</p>
                </div>
            </div>

            <div className="header-actions">
                <button className="icon-btn" onClick={() => console.log('Minimize')}>
                    <Minimize2 size={18} />
                </button>
                <button className="icon-btn" onClick={onClose}>
                    <X size={18} />
                </button>
            </div>
        </div>
    );
};

export default ChatHeader;
