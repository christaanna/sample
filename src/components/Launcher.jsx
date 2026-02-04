import { MessageCircle, X } from 'lucide-react';
import { motion } from 'framer-motion';
import './Launcher.css';

const Launcher = ({ isOpen, onClick }) => { // src/components/Launcher.jsx
    return (
        <motion.button
            className="launcher-btn glass-panel"
            onClick={onClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
            <div className="icon-container">
                <motion.div
                    initial={false}
                    animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1, scale: isOpen ? 0.5 : 1 }}
                    transition={{ duration: 0.2 }}
                    style={{ position: 'absolute' }}
                >
                    <MessageCircle size={28} color="white" />
                </motion.div>

                <motion.div
                    initial={false}
                    animate={{ rotate: isOpen ? 0 : -90, opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0.5 }}
                    transition={{ duration: 0.2 }}
                    style={{ position: 'absolute' }}
                >
                    <X size={28} color="white" />
                </motion.div>
            </div>
        </motion.button>
    );
};

export default Launcher;
