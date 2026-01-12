import React from 'react';
import { FaSave, FaBell, FaLock } from 'react-icons/fa';

const Settings = () => {
    return (
        <div>
            <h1 style={{ color: '#333' }}>Settings</h1>

            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>

                {/* --- Card 1: Profile Settings --- */}
                <div style={{ flex: 1, background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', minWidth: '300px' }}>
                    <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Profile Settings</h3>

                    <div style={{ marginTop: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Full Name</label>
                        <input type="text" placeholder="Admin User" style={{ width: '90%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
                    </div>

                    <div style={{ marginTop: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Email Address</label>
                        <input type="email" placeholder="admin@example.com" style={{ width: '90%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
                    </div>

                    <button style={{ marginTop: '20px', background: '#20bf6b', color: '#fff', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <FaSave /> Save Changes
                    </button>
                </div>

                {/* --- Card 2: Notifications & Security --- */}
                <div style={{ flex: 1, background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', minWidth: '300px' }}>
                    <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Preferences</h3>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <FaBell style={{ color: '#f39c12' }} />
                            <span>Email Notifications</span>
                        </div>
                        <input type="checkbox" defaultChecked style={{ transform: 'scale(1.5)' }} />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <FaLock style={{ color: '#e74c3c' }} />
                            <span>Two-Factor Auth</span>
                        </div>
                        <input type="checkbox" style={{ transform: 'scale(1.5)' }} />
                    </div>

                    <div style={{ marginTop: '30px', padding: '10px', background: '#fef3c7', borderRadius: '5px', color: '#b45309', fontSize: '14px' }}>
                        <strong>Note:</strong> Changes will be reflected on next login.
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Settings;