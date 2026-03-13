import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Activity, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Auth.css';

const Navigation = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { path: '/dashboard', label: 'Dashboard' },
        { path: '/upload', label: 'Upload Test' },
        { path: '/history', label: 'Prediction History' },
        { path: '/profile', label: 'Profile' }
    ];

    return (
        <>
            {/* Desktop Horizontal Navigation (Hidden on Mobile via CSS) */}
            <nav className="desktop-nav">
                <div className="nav-logo">
                    <Activity className="nav-logo-icon" size={24} />
                    <span>HemoAI</span>
                </div>

                <div className="desktop-links">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`desktop-link ${location.pathname === link.path ? 'active' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <Link to="/" className="desktop-logout">
                    <LogOut size={18} /> Logout
                </Link>
            </nav>

            {/* Mobile Navigation (Hidden on Desktop via CSS) */}
            <nav className="mobile-nav">
                <div className="nav-logo">
                    <Activity className="nav-logo-icon" size={24} />
                    <span>HemoAI</span>
                </div>
                <button className="menu-toggle" onClick={() => setIsOpen(true)}>
                    <Menu size={24} />
                </button>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                    >
                        <button
                            className="menu-toggle"
                            style={{ position: 'absolute', top: 16, right: 24 }}
                            onClick={() => setIsOpen(false)}
                        >
                            <X size={24} />
                        </button>

                        {navLinks.map((link, index) => (
                            <motion.div
                                key={link.path}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * (index + 1) }}
                            >
                                <Link
                                    to={link.path}
                                    className="mobile-menu-link"
                                    style={{
                                        color: location.pathname === link.path ? 'var(--accent-color)' : 'white'
                                    }}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            </motion.div>
                        ))}

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            style={{ marginTop: 'auto', marginBottom: '40px' }}
                        >
                            <Link
                                to="/"
                                className="mobile-menu-link"
                                style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fb7185' }}
                                onClick={() => setIsOpen(false)}
                            >
                                <LogOut size={20} /> Logout
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navigation;
