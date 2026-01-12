import React from 'react';
import { Link } from 'react-router-dom';
// import { FaHome, FaUser, FashoppingCart, FaCog } from 'react-icons/fa';
import { FaHome, FaUser, FaShoppingCart, FaCog } from 'react-icons/fa';

const Sidebar = () => {
    return (
        <div style={{ width: '250px', height: '100vh', background: '#2c3e50', color: '#fff', padding: '20px' }}>
            <h2>Admin Panel</h2>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
                <li style={{ margin: '20px 0' }}>
                    <Link to="/" style={{ color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FaHome /> Dashboard
                    </Link>
                </li>
                <li style={{ margin: '20px 0' }}>
                    <Link to="/products" style={{ color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FaShoppingCart /> Products
                    </Link>
                </li>
                <li style={{ margin: '20px 0' }}>
                    <Link to="/users" style={{ color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FaUser /> Users
                    </Link>
                </li>
                <li style={{ margin: '20px 0' }}>
                    <Link to="/settings" style={{ color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FaCog /> Settings
                    </Link>
                </li>
            </ul>
        </div>
    );
};

export default Sidebar;