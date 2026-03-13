import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { UploadCloud, Activity, Droplet, Clock, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../styles/Dashboard.css';

// Mock Data for the Hemoglobin Trend Chart
const trendData = [
    { date: 'Oct 1', hb: 12.1 },
    { date: 'Oct 8', hb: 12.4 },
    { date: 'Oct 15', hb: 13.0 },
    { date: 'Oct 22', hb: 13.5 },
    { date: 'Oct 29', hb: 13.2 },
    { date: 'Nov 5', hb: 14.1 },
];

// Mock Data for Recent History Table
const recentHistory = [
    { id: 1, date: 'Nov 5, 2026', type: 'Palpebral Conjunctiva', result: '14.1 g/dL', status: 'Normal' },
    { id: 2, date: 'Oct 29, 2026', type: 'Fingertip', result: '13.2 g/dL', status: 'Normal' },
    { id: 3, date: 'Oct 15, 2026', type: 'Palpebral Conjunctiva', result: '13.0 g/dL', status: 'Mild Anemia' },
    { id: 4, date: 'Oct 1, 2026', type: 'Fingertip', result: '12.1 g/dL', status: 'Severe Anemia' },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="custom-tooltip">
                <p className="label">{`Date: ${label}`}</p>
                <p className="value" style={{ color: '#f43f5e' }}>
                    {`Hb Level: ${payload[0].value} g/dL`}
                </p>
            </div>
        );
    }
    return null;
};

const Dashboard = () => {
    const navigate = useNavigate();

    const getStatusClass = (status) => {
        if (status === 'Normal') return 'status-normal';
        if (status === 'Mild Anemia') return 'status-mild';
        return 'status-severe';
    };

    return (
        <div className="dashboard-container">
            {/* Background Effects */}
            <div className="bg-orb orb-1" style={{ top: '10%', left: '0%', opacity: 0.5 }}></div>
            <div className="bg-orb orb-2" style={{ top: '50%', right: '10%', opacity: 0.5 }}></div>

            {/* Welcome Section */}
            <motion.div
                className="welcome-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="welcome-title">Good Morning, <span className="text-gradient">Dr. Varun</span></h1>
                <p className="welcome-subtitle">
                    Here is your non-invasive AI hemoglobin prediction overview for today.
                </p>
            </motion.div>

            {/* Stats Grid */}
            <div className="stats-grid">
                {/* Upload Action Card */}
                <motion.div
                    className="dashboard-card primary-action"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <div className="card-header">
                        <h3 className="card-title text-gradient">New Prediction</h3>
                        <div className="card-icon blue"><UploadCloud size={24} /></div>
                    </div>
                    <p className="card-value" style={{ fontSize: '24px', marginBottom: '16px' }}>Upload Image</p>
                    <button
                        className="btn-upload"
                        onClick={() => navigate('/upload')}
                    >
                        Scan Now <ChevronRight size={18} />
                    </button>
                </motion.div>

                <motion.div
                    className="dashboard-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className="card-header">
                        <h3 className="card-title">Latest Result</h3>
                        <div className="card-icon red"><Droplet size={24} /></div>
                    </div>
                    <h2 className="card-value">14.1 <span style={{ fontSize: '18px', color: 'var(--text-secondary)' }}>g/dL</span></h2>
                    <div className="card-trend trend-up">
                        <Activity size={14} /> +0.9 from last test (Normal)
                    </div>
                </motion.div>

                <motion.div
                    className="dashboard-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <div className="card-header">
                        <h3 className="card-title">Total Tests</h3>
                        <div className="card-icon purple"><Activity size={24} /></div>
                    </div>
                    <h2 className="card-value">128</h2>
                    <div className="card-trend trend-neutral">
                        <Clock size={14} /> Last updated 2 hrs ago
                    </div>
                </motion.div>
            </div>

            {/* Main Content Grid (Chart & Table) */}
            <div className="main-grid">
                <motion.div
                    className="dashboard-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <div className="card-header">
                        <h3 className="card-title">Hemoglobin Trend (Past 6 Weeks)</h3>
                    </div>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer>
                            <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorHb" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="date" axisLine={false} tickLine={false} dy={10} />
                                <YAxis axisLine={false} tickLine={false} domain={['dataMin - 1', 'dataMax + 1']} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area
                                    type="monotone"
                                    dataKey="hb"
                                    stroke="#f43f5e"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorHb)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div
                    className="dashboard-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    <div className="card-header">
                        <h3 className="card-title">Recent History</h3>
                    </div>
                    <div className="history-table-container">
                        <table className="history-table">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Image Source</th>
                                    <th>Result</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentHistory.map((row) => (
                                    <tr key={row.id}>
                                        <td>{row.date}</td>
                                        <td>{row.type}</td>
                                        <td style={{ fontWeight: 600 }}>{row.result}</td>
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
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
