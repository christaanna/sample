import { useState, useCallback } from 'react';


export const useChat = () => {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'bot', text: 'Hi there! 👋 Welcome to Vorcas Tech Lab. How can I help you today?', timestamp: 'Just now' }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const [quickReplies, setQuickReplies] = useState(['Our Services', 'Technologies', 'Careers', 'Contact Us', 'Talk to Human']);
    const [showLeadForm, setShowLeadForm] = useState(false);
    const [showFileUpload, setShowFileUpload] = useState(false);

    const addMessage = useCallback((text, sender = 'user') => {
        const newMessage = {
            id: Date.now(),
            sender,
            text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, newMessage]);
    }, []);

    const handleUserMessage = async (text) => {
        addMessage(text, 'user');
        setIsTyping(true);
        setQuickReplies([]); // Hide quick replies after selection

        // Send directly to backend
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text }) // userId can be added if we implement sessions
            });
            const data = await response.json();

            setIsTyping(false);
            if (data.reply) {
                addMessage(data.reply, 'bot');
            } else {
                addMessage("I'm having trouble connecting to the server. Please try again later.", 'bot');
            }

            // Lead Capture triggers (Client-side secondary check or could be moved to backend)
            if (text.toLowerCase().includes('human') || text.toLowerCase().includes('quote')) {
                setTimeout(() => setShowLeadForm(true), 1000);
            }

        } catch (error) {
            console.error("Error sending message:", error);
            setIsTyping(false);
            addMessage("Network error. Please check your connection.", 'bot');
        }
    };

    const handleLeadFormSubmit = (data) => {
        setShowLeadForm(false);
        addMessage(`Thanks ${data.name}! We have received your details. Our team will contact you at ${data.email} shortly.`, 'bot');
    };

    return {
        messages,
        isTyping,
        quickReplies,
        showLeadForm,
        showFileUpload,
        addMessage,
        handleUserMessage,
        handleLeadFormSubmit
    };
};
