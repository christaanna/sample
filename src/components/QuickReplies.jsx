import { motion } from 'framer-motion';
import './QuickReplies.css';

const QuickReplies = ({ options, onSelect }) => { // src/components/QuickReplies.jsx
    if (!options || options.length === 0) return null;

    return (
        <div className="quick-replies-container">
            {options.map((option, index) => (
                <motion.button
                    key={index}
                    className="quick-reply-chip"
                    onClick={() => onSelect(option)}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, borderColor: 'var(--accent-orange)' }}
                    whileTap={{ scale: 0.95 }}
                >
                    {option}
                </motion.button>
            ))}
        </div>
    );
};

export default QuickReplies;
