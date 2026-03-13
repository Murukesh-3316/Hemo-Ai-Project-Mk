import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Shield, ChevronLeft, Camera, Activity, Save, Mail, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import '../styles/Profile.css';

const Profile = () => {
    const navigate = useNavigate();

    // Mock initial state
    const [profileData, setProfileData] = useState({
        firstName: 'Varun',
        lastName: 'Developer',
        email: 'varun@hemoai.medical',
        age: '32',
        gender: 'male',
        weight: '75',
        baselineHb: '14.5'
    });

    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setProfileData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = () => {
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsEditing(false);

            Swal.fire({
                title: 'Profile Updated',
                text: 'Your biometric and account details have been securely saved.',
                icon: 'success',
                background: '#0f172a',
                color: '#fff',
                confirmButtonColor: '#3b82f6',
                customClass: {
                    popup: 'glass-popup'
                }
            });
        }, 1500);
    };

    return (
        <div className="profile-container">
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                <button
                    onClick={() => navigate('/dashboard')}
                    style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: 'white', padding: '12px', borderRadius: '12px', cursor: 'pointer' }}
                >
                    <ChevronLeft size={20} />
                </button>
                <div>
                    <h1 className="welcome-title text-gradient" style={{ margin: 0 }}>Account Settings</h1>
                    <p className="welcome-subtitle">Manage your personal demographics and security settings.</p>
                </div>
            </div>

            <motion.div
                className="profile-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                {/* Identity Header */}
                <div className="profile-header">
                    <div className="avatar-wrapper">
                        <div className="avatar-inner">
                            {profileData.firstName.charAt(0)}{profileData.lastName.charAt(0)}
                        </div>
                        <label className="avatar-upload-btn">
                            <input type="file" style={{ display: 'none' }} accept="image/*" />
                            <Camera size={14} />
                        </label>
                    </div>
                    <div className="profile-identity">
                        <h2>{profileData.firstName} {profileData.lastName}</h2>
                        <p><Mail size={16} /> {profileData.email}</p>
                    </div>
                </div>

                {/* Biometrics Section */}
                <h3 className="section-title">
                    <Activity className="text-gradient" size={24} />
                    Biometric Baseline Data
                </h3>
                <p className="welcome-subtitle" style={{ marginBottom: '24px', fontSize: '14px' }}>
                    Providing accurate demographics helps the CNN model calibrate Hemoglobin predictions more accurately based on gender and age norms.
                </p>

                <div className="settings-grid" style={{ marginBottom: '40px' }}>
                    <div className="form-group">
                        <label className="form-label">First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            className="form-input"
                            value={profileData.firstName}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            className="form-input"
                            value={profileData.lastName}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Age</label>
                        <input
                            type="number"
                            name="age"
                            className="form-input"
                            value={profileData.age}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Biological Sex</label>
                        <select
                            name="gender"
                            className="form-input"
                            value={profileData.gender}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                        >
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Weight (kg)</label>
                        <input
                            type="number"
                            name="weight"
                            className="form-input"
                            value={profileData.weight}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Known Baseline Hb (g/dL)</label>
                        <input
                            type="number"
                            step="0.1"
                            name="baselineHb"
                            className="form-input"
                            value={profileData.baselineHb}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                        />
                    </div>
                </div>

                {/* Security Section (Read-Only Demo) */}
                <h3 className="section-title" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '32px' }}>
                    <Shield className="text-gradient" size={24} />
                    Account Security
                </h3>
                <div className="settings-grid">
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            className="form-input"
                            value={profileData.email}
                            disabled
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <input
                                type="password"
                                className="form-input"
                                value="********"
                                disabled
                                style={{ flex: 1 }}
                            />
                            <button className="btn-secondary" disabled>Change</button>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="profile-actions">
                    {!isEditing ? (
                        <button className="btn-secondary" onClick={() => setIsEditing(true)}>
                            Edit Profile
                        </button>
                    ) : (
                        <>
                            <button
                                className="btn-secondary"
                                onClick={() => setIsEditing(false)}
                                disabled={isLoading}
                            >
                                Cancel
                            </button>
                            <button
                                className="btn-primary"
                                onClick={handleSave}
                                disabled={isLoading}
                            >
                                {isLoading ? 'Saving...' : <><Save size={18} /> Save Changes</>}
                            </button>
                        </>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default Profile;
