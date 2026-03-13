import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Mail, Github, Droplet } from 'lucide-react';
import Swal from 'sweetalert2';
import '../styles/Auth.css';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const toggleAuthMode = () => setIsLogin(!isLogin);
    const togglePassword = () => setShowPassword(!showPassword);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Basic validation
        if (!formData.email || !formData.password || (!isLogin && !formData.name)) {
            Swal.fire({
                title: 'Error!',
                text: 'Please fill in all required fields.',
                icon: 'error',
                background: '#0b101e',
                color: '#ffffff',
                confirmButtonColor: '#f43f5e'
            });
            return;
        }

        // Processing Alert
        Swal.fire({
            title: 'Processing...',
            text: isLogin ? 'Logging you in...' : 'Creating your account...',
            background: '#0b101e',
            color: '#ffffff',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        // Simulate Network Request
        setTimeout(() => {
            // Random success/failure for demonstration purposes
            const isSuccess = Math.random() > 0.3;

            if (isSuccess) {
                Swal.fire({
                    title: isLogin ? 'Welcome Back!' : 'Account Created!',
                    text: isLogin ? 'Successfully logged into HemoAI.' : 'Registration was successful.',
                    icon: 'success',
                    background: '#0b101e',
                    color: '#ffffff',
                    confirmButtonColor: '#f43f5e'
                });
            } else {
                Swal.fire({
                    title: 'Authentication Failed',
                    text: isLogin ? 'Invalid credentials provided.' : 'Email already exists.',
                    icon: 'error',
                    background: '#0b101e',
                    color: '#ffffff',
                    confirmButtonColor: '#f43f5e'
                });
            }
        }, 1500);
    };

    const formVariants = {
        hidden: { opacity: 0, x: isLogin ? -30 : 30 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
        exit: { opacity: 0, x: isLogin ? 30 : -30, transition: { duration: 0.3, ease: 'easeIn' } }
    };

    return (
        <div className="auth-container">
            <div className="bg-orb orb-1"></div>
            <div className="bg-orb orb-2"></div>

            <motion.div
                className="auth-card glass-panel"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
            >
                <div className="auth-header">
                    <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}
                    >
                        <div style={{ padding: '12px', background: 'rgba(244, 63, 94, 0.1)', borderRadius: '16px', color: 'var(--accent-color)' }}>
                            <Droplet size={32} />
                        </div>
                    </motion.div>
                    <h2 className="auth-title">
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </h2>
                    <p className="auth-subtitle">
                        {isLogin
                            ? 'Enter your details to access your dashboard.'
                            : 'Start your non-invasive hemoglobin tracking today.'}
                    </p>
                </div>

                <AnimatePresence mode="wait">
                    <motion.form
                        key={isLogin ? 'login' : 'register'}
                        variants={formVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onSubmit={handleSubmit}
                    >
                        {!isLogin && (
                            <div className="auth-form-group">
                                <label className="auth-form-label">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="glass-input"
                                    placeholder="John Doe"
                                />
                            </div>
                        )}

                        <div className="auth-form-group">
                            <label className="auth-form-label">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="glass-input"
                                placeholder="name@example.com"
                            />
                        </div>

                        <div className="auth-form-group">
                            <label className="auth-form-label">Password</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className="glass-input"
                                    placeholder="••••••••"
                                    style={{ paddingRight: '40px' }}
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={togglePassword}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <motion.button
                            type="submit"
                            className="btn-primary"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {isLogin ? 'Sign In' : 'Sign Up'}
                        </motion.button>
                    </motion.form>
                </AnimatePresence>

                <div className="divider">or continue with</div>

                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn-social">
                        <Mail size={18} /> Google
                    </button>
                    <button className="btn-social">
                        <Github size={18} /> GitHub
                    </button>
                </div>

                <div className="auth-switch">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <span onClick={toggleAuthMode}>
                        {isLogin ? 'Sign up' : 'Log in'}
                    </span>
                </div>
            </motion.div>
        </div>
    );
};

export default Auth;
