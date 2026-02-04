import { useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import MessageBubble from './MessageBubble';
import QuickReplies from './QuickReplies';
import LeadCaptureForm from './LeadCaptureForm';
import FileUpload from './FileUpload';
import './ChatBody.css';

const ChatBody = ({
  messages,
  isTyping,
  quickReplies,
  showLeadForm,
  showFileUpload,
  onQuickReply,
  onFormSubmit
}) => { // src/components/ChatBody.jsx
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, showLeadForm, showFileUpload]);

  return (
    <div className="chat-body custom-scrollbar">
      <div className="messages-container">
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            sender={msg.sender}
            text={msg.text}
            timestamp={msg.timestamp}
          />
        ))}

        {isTyping && (
          <div className="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        )}

        <QuickReplies options={quickReplies} onSelect={onQuickReply} />

        <AnimatePresence>
          {showLeadForm && (
            <LeadCaptureForm onComplete={onFormSubmit} />
          )}
          {showFileUpload && (
            <FileUpload />
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default ChatBody;
