import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Check } from 'lucide-react';
import './LeadCaptureForm.css';

const LeadCaptureForm = ({ onComplete }) => { // src/components/LeadCaptureForm.jsx
    const [step, setStep] = useState(0);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        requirements: ''
    });

    const fields = [
        { name: 'name', placeholder: 'Your Name', type: 'text' },
        { name: 'email', placeholder: 'Email Address', type: 'email' },
        { name: 'phone', placeholder: 'Phone Number', type: 'tel' },
        { name: 'company', placeholder: 'Company Name (Optional)', type: 'text' },
        { name: 'requirements', placeholder: 'Tell us about your project...', type: 'textarea' }
    ];

    const handleNext = () => {
        if (step < fields.length - 1) {
            setStep(step + 1);
        } else {
            // Final step
            onComplete?.(formData);
        }
    };

    const currentField = fields[step];

    return (
        <div className="lead-form-container">
            <div className="step-indicator">
                Step {step + 1} of {fields.length}
            </div>

            <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="form-step"
            >
                {currentField.type === 'textarea' ? (
                    <textarea
                        className="form-input textarea"
                        placeholder={currentField.placeholder}
                        value={formData[currentField.name]}
                        onChange={(e) => setFormData({ ...formData, [currentField.name]: e.target.value })}
                        autoFocus
                    />
                ) : (
                    <input
                        type={currentField.type}
                        className="form-input"
                        placeholder={currentField.placeholder}
                        value={formData[currentField.name]}
                        onChange={(e) => setFormData({ ...formData, [currentField.name]: e.target.value })}
                        onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                        autoFocus
                    />
                )}

                <button className="next-btn" onClick={handleNext}>
                    {step === fields.length - 1 ? <Check size={18} /> : <ChevronRight size={18} />}
                </button>
            </motion.div>
        </div>
    );
};

export default LeadCaptureForm;
