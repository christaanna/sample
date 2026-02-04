import { useState } from 'react';
import { Send, Paperclip, Smile } from 'lucide-react';
import './ChatInput.css';

const ChatInput = ({ onSend }) => { // src/components/ChatInput.jsx
    const [text, setText] = useState('');

    const handleSend = () => {
        if (text.trim()) {
            onSend(text);
            setText('');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="chat-input-area">
            <div className="input-container glass-panel">
                <input
                    type="text"
                    placeholder="Type a message..."
                    className="chat-input-field"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                />

                <div className="input-actions">
                    <button className="action-btn">
                        <Paperclip size={18} />
                    </button>
                    <button className="action-btn">
                        <Smile size={18} />
                    </button>
                    <button
                        className="send-btn"
                        onClick={handleSend}
                        disabled={!text.trim()}
                        style={{ opacity: text.trim() ? 1 : 0.5, cursor: text.trim() ? 'pointer' : 'default' }}
                    >
                        <Send size={18} color="white" />
                    </button>
                </div>
            </div>

            <div className="powered-by">
                Powered by <span style={{ color: 'var(--text-primary)' }}>Vorcas AI</span>
            </div>
        </div>
    );
};

export default ChatInput;
