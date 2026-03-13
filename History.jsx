import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, Download, FileX, ChevronLeft, Eye, Hand } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import '../styles/History.css';
import '../styles/Dashboard.css'; // Reuse table and status badge styles

// Extended Mock Data for History
const initialHistory = [
    { id: 'SCN-8092', date: 'Nov 5, 2026', time: '09:41 AM', type: 'Palpebral Conjunctiva', hb: 14.1, conf: 96, status: 'Normal' },
    { id: 'SCN-8088', date: 'Oct 29, 2026', time: '10:15 AM', type: 'Fingertip', hb: 13.2, conf: 92, status: 'Normal' },
    { id: 'SCN-8071', date: 'Oct 15, 2026', time: '14:30 PM', type: 'Palpebral Conjunctiva', hb: 13.0, conf: 89, status: 'Mild Anemia' },
    { id: 'SCN-8055', date: 'Oct 1, 2026', time: '08:20 AM', type: 'Fingertip', hb: 12.1, conf: 94, status: 'Severe Anemia' },
    { id: 'SCN-8032', date: 'Sep 18, 2026', time: '11:05 AM', type: 'Palpebral Conjunctiva', hb: 12.4, conf: 88, status: 'Severe Anemia' },
    { id: 'SCN-8011', date: 'Sep 4, 2026', time: '16:45 PM', type: 'Palpebral Conjunctiva', hb: 13.5, conf: 95, status: 'Normal' },
];

const History = () => {
    const navigate = useNavigate();
    const reportRef = useRef(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const [isExporting, setIsExporting] = useState(false);

    const filters = ['All', 'Conjunctiva', 'Fingertip', 'Anemia Only'];

    const getStatusClass = (status) => {
        if (status === 'Normal') return 'status-normal';
        if (status === 'Mild Anemia') return 'status-mild';
        return 'status-severe';
    };

    const getTypeIcon = (type) => {
        return type.includes('Conjunctiva') ? <Eye size={16} /> : <Hand size={16} />;
    };

    // Filter Logic
    const filteredHistory = initialHistory.filter(item => {
        // 1. Apply Search
        const matchesSearch =
            item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.date.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.status.toLowerCase().includes(searchTerm.toLowerCase());

        // 2. Apply Tabs
        let matchesTab = true;
        if (activeFilter === 'Conjunctiva') matchesTab = item.type.includes('Conjunctiva');
        if (activeFilter === 'Fingertip') matchesTab = item.type.includes('Fingertip');
        if (activeFilter === 'Anemia Only') matchesTab = item.status.includes('Anemia');

        return matchesSearch && matchesTab;
    });

    // PDF Export Logic
    const downloadPDF = async () => {
        if (!reportRef.current) return;
        setIsExporting(true);

        try {
            // Give UI a moment to show exporting state before freezing to capture
            await new Promise(resolve => setTimeout(resolve, 100));

            const canvas = await html2canvas(reportRef.current, {
                scale: 2, // Higher resolution
                backgroundColor: '#0f172a', // Dark theme background
                windowWidth: 1200 // Force desktop layout width
            });

            const imgData = canvas.toDataURL('image/jpeg', 1.0);

            // Calculate PDF dimensions (A4 size: 210 x 297 mm)
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`HemoAI_Report_${new Date().toISOString().split('T')[0]}.pdf`);
        } catch (error) {
            console.error("Failed to generate PDF", error);
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div className="history-container">
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                <button
                    onClick={() => navigate('/dashboard')}
                    style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: 'white', padding: '12px', borderRadius: '12px', cursor: 'pointer' }}
                >
                    <ChevronLeft size={20} />
                </button>
                <div>
                    <h1 className="welcome-title text-gradient" style={{ margin: 0 }}>Prediction History</h1>
                    <p className="welcome-subtitle">Review, search, and export your past hemoglobin analyses.</p>
                </div>
            </div>

            {/* Controls */}
            <motion.div
                className="history-controls"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <div className="search-bar">
                    <Search className="search-icon" size={20} />
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search by ID, Date, or Status..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-tabs">
                    {filters.map(filter => (
                        <button
                            key={filter}
                            className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <button
                    className="btn-export"
                    onClick={downloadPDF}
                    disabled={isExporting || filteredHistory.length === 0}
                >
                    <Download size={18} />
                    {isExporting ? 'Generating PDF...' : 'Download Report'}
                </button>
            </motion.div>

            {/* Main Table Area (Target for PDF) */}
            <motion.div
                className="history-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <div className="report-wrapper" ref={reportRef} style={{ padding: '24px' }}>
                    {/* PDF Header (Only visible in PDF or if we want to brand the table) */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'flex-end' }}>
                        <h3 className="card-title" style={{ color: 'white' }}>Scan Log</h3>
                        <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                            Generated: {new Date().toLocaleDateString()}
                        </span>
                    </div>

                    {filteredHistory.length > 0 ? (
                        <div className="history-table-container">
                            <table className="history-table">
                                <thead>
                                    <tr>
                                        <th>Scan ID</th>
                                        <th>Date & Time</th>
                                        <th>Image Source</th>
                                        <th>AI Conf.</th>
                                        <th>Hb Result</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredHistory.map((row) => (
                                        <tr key={row.id}>
                                            <td style={{ color: 'var(--text-secondary)', fontFamily: 'monospace' }}>{row.id}</td>
                                            <td>
                                                <div style={{ display: 'flex', flexDirection: 'column' }}>
                                                    <span>{row.date}</span>
                                                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{row.time}</span>
                                                </div>
                                            </td>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    {getTypeIcon(row.type)} {row.type}
                                                </div>
                                            </td>
                                            <td style={{ color: 'var(--text-secondary)' }}>{row.conf}%</td>
                                            <td style={{ fontWeight: 600, fontSize: '16px' }}>{row.hb} <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>g/dL</span></td>
                                            <td>
                                                <span className={`status-badge ${getStatusClass(row.status)}`}>
                                                    {row.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-icon">
                                <FileX size={32} />
                            </div>
                            <div>
                                <h3 style={{ margin: '0 0 8px 0', color: 'white' }}>No Records Found</h3>
                                <p style={{ margin: 0 }}>Try adjusting your search terms or filters.</p>
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default History;
