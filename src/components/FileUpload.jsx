import { UploadCloud } from 'lucide-react';
import './FileUpload.css';

const FileUpload = () => { // src/components/FileUpload.jsx
    return (
        <div className="file-upload-card glass-panel">
            <div className="upload-icon-wrapper">
                <UploadCloud size={24} color="#F97316" />
            </div>
            <div className="upload-text">
                <p className="upload-title">Upload your requirement file</p>
                <p className="upload-subtitle">PDF, PNG, JPG (Max 5MB)</p>
            </div>
        </div>
    );
};

export default FileUpload;
