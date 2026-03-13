import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { Eye, Hand, UploadCloud, FileImage, ShieldCheck, ChevronLeft, RefreshCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import '../styles/Upload.css';

const Upload = () => {
    const navigate = useNavigate();
    const [imageType, setImageType] = useState('conjunctiva'); // 'conjunctiva' or 'fingertip'
    const [file, setFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    // States: 'idle' -> 'scanning' -> 'result'
    const [uploadState, setUploadState] = useState('idle');
    const [scanProgress, setScanProgress] = useState(0);
    const [resultData, setResultData] = useState(null);

    // Ensure cleanup of object URLs to avoid memory leaks
    useEffect(() => {
        return () => {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
        };
    }, [previewUrl]);

    const onDrop = useCallback(acceptedFiles => {
        if (acceptedFiles?.length > 0) {
            const selectedFile = acceptedFiles[0];
            setFile(selectedFile);
            setPreviewUrl(URL.createObjectURL(selectedFile));
            setUploadState('ready'); // Stop auto-scanning. Demand user input.
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/jpeg': ['.jpeg', '.jpg'],
            'image/png': ['.png']
        },
        maxFiles: 1,
        disabled: uploadState !== 'idle' && uploadState !== 'ready'
    });

    const startScanningProcess = () => {
        if (!file) return;
        setUploadState('scanning');

        // Simulate CNN Analysis processing time
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);

                // Simulate CNN Result returning after 100%
                setTimeout(() => {
                    generateMockResult();
                }, 800);
            }
            setScanProgress(Math.min(progress, 100));
        }, 300);
    };

    const generateMockResult = () => {
        // Generate a random Hb between 8.0 and 16.0 for demonstration
        const mockHb = (Math.random() * (16.0 - 8.0) + 8.0).toFixed(1);
        const floatHb = parseFloat(mockHb);

        let status = 'Normal';
        let colorClass = 'liquid-color-green';

        if (floatHb < 11.0) {
            status = 'Severe Anemia';
            colorClass = 'liquid-color-red';
        } else if (floatHb < 13.0) {
            status = 'Mild Anemia';
            colorClass = 'liquid-color-yellow';
        }

        setResultData({
            hb: mockHb,
            status,
            colorClass,
            confidence: (Math.random() * (99 - 85) + 85).toFixed(1)
        });
        setUploadState('result');
    };

    const resetUpload = () => {
        setFile(null);
        setPreviewUrl(null);
        setScanProgress(0);
        setResultData(null);
        setUploadState('idle');
    };

    const handleSaveToDashboard = () => {
        Swal.fire({
            title: 'Scan Saved Successfully!',
            text: 'Your current Hemoglobin result has been logged into your historical records.',
            icon: 'success',
            background: '#0f172a',
            color: '#fff',
            confirmButtonColor: '#3b82f6',
            confirmButtonText: 'Go to Dashboard',
            customClass: {
                popup: 'glass-popup'
            }
        }).then((result) => {
            if (result.isConfirmed) {
                navigate('/dashboard');
            }
        });
    };

    return (
        <div className="upload-container">
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                <button
                    onClick={() => navigate('/dashboard')}
                    style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: 'white', padding: '12px', borderRadius: '12px', cursor: 'pointer' }}
                >
                    <ChevronLeft size={20} />
                </button>
                <div>
                    <h1 className="welcome-title text-gradient" style={{ margin: 0 }}>Scan Model</h1>
                    <p className="welcome-subtitle">Upload a clear image to predict Hemoglobin levels instantly.</p>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {(uploadState === 'idle' || uploadState === 'ready') && (
                    <motion.div
                        key="idle-state"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                    >
                        {/* Selector */}
                        <div className="category-selector">
                            <button
                                className={`category-btn ${imageType === 'conjunctiva' ? 'active' : ''}`}
                                onClick={() => setImageType('conjunctiva')}
                            >
                                <Eye size={28} />
                                Palpebral Conjunctiva
                            </button>
                            <button
                                className={`category-btn ${imageType === 'fingertip' ? 'active' : ''}`}
                                onClick={() => setImageType('fingertip')}
                            >
                                <Hand size={28} />
                                Fingertip Surface
                            </button>
                        </div>

                        {/* Dropzone or Preview Step */}
                        {uploadState === 'idle' ? (
                            <div
                                {...getRootProps()}
                                className={`dropzone ${isDragActive ? 'active' : ''}`}
                            >
                                <input {...getInputProps()} />
                                <div className="drop-icon">
                                    <UploadCloud size={32} />
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <p className="drop-text">Drag & drop your image here</p>
                                    <p className="drop-subtext">or click to browse from your device</p>
                                </div>

                                <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                                        <FileImage size={14} /> JPG, PNG only
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#34d399' }}>
                                        <ShieldCheck size={14} /> Data Encrypted
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <div className="ready-state-container">
                                <div className="image-preview-wrapper" style={{ margin: '0 auto 24px auto' }}>
                                    <img src={previewUrl} alt="Ready to Scan" className="preview-img" />
                                </div>
                                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                                    <button className="btn-secondary" onClick={resetUpload} style={{ background: 'rgba(255,255,255,0.05)' }}>
                                        Cancel
                                    </button>
                                    <button className="btn-primary" onClick={startScanningProcess}>
                                        Start Analysis
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}

                {uploadState === 'scanning' && previewUrl && (
                    <motion.div
                        key="scanning-state"
                        className="scan-container"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="image-preview-wrapper">
                            <img src={previewUrl} alt="Upload Preview" className="preview-img" />
                            <div className="scan-line"></div>
                            <div className="scan-overlay"></div>
                        </div>

                        <div className="ai-status">
                            <span className="ai-status-text text-gradient">HemoAI is Analyzing...</span>
                            <span className="ai-status-sub">Extracting colorimetric features from {imageType} image</span>

                            <div style={{ width: '200px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '16px', overflow: 'hidden' }}>
                                <motion.div
                                    style={{ height: '100%', background: '#60a5fa', borderRadius: '2px' }}
                                    initial={{ width: '0%' }}
                                    animate={{ width: `${scanProgress}%` }}
                                    transition={{ ease: "linear", duration: 0.3 }}
                                />
                            </div>
                        </div>
                    </motion.div>
                )}

                {uploadState === 'result' && resultData && (
                    <motion.div
                        key="result-state"
                        className="dashboard-card result-card"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: 'spring', damping: 20 }}
                    >
                        <h2 className="result-status-title">Analysis Complete</h2>
                        <p className="welcome-subtitle" style={{ marginBottom: '32px' }}>
                            Based on your {imageType} scan, here is your estimated hemoglobin level.
                        </p>

                        <div className="result-gauge-container">
                            <div className="liquid-gauge">
                                {/* Liquid Fill height is calculated based on Hb. (e.g. 10g/dL = 50%, 15g/dL = 100%) */}
                                <div
                                    className={`liquid-fill ${resultData.colorClass}`}
                                    style={{ height: `${Math.min(100, Math.max(0, (resultData.hb - 6) * 10))}%` }}
                                ></div>
                                <div className="gauge-value-overlay">
                                    <span className="gauge-num">{resultData.hb}</span>
                                    <span className="gauge-unit">g/dL</span>
                                </div>
                            </div>
                        </div>

                        <h3 className={`text-gradient ${resultData.status === 'Severe Anemia' ? 'text-gradient-red' : ''}`} style={{ fontSize: '28px', margin: '0 0 8px 0' }}>
                            {resultData.status}
                        </h3>

                        <div className="result-confidence">
                            <span>CNN Confidence Score: {resultData.confidence}%</span>
                            <div className="confidence-bar-bg">
                                <div className="confidence-bar-fill" style={{ width: `${resultData.confidence}%` }}></div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '16px', marginTop: '40px', justifyContent: 'center' }}>
                            <button className="btn-upload" style={{ background: 'rgba(255,255,255,0.05)', boxShadow: 'none' }} onClick={resetUpload}>
                                <RefreshCcw size={18} /> Scan Another
                            </button>
                            <button className="btn-upload" onClick={handleSaveToDashboard}>
                                Save to Dashboard
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Upload;
