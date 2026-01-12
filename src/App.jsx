import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import DashboardHome from './pages/DashboardHome';
// Products page import karein jab ban jaye
import Products from './pages/Products';
import Users from './pages/Users';
import Settings from './pages/Settings';

const App = () => {
  return (
    <Router>
      <div style={{ display: 'flex' }}>
        {/* Sidebar Hamesha Dikhega */}
        <Sidebar />

        {/* Main Content Area */}
        <div style={{ flex: 1, padding: '20px', background: '#fff' }}>
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/products" element={<Products />} />
            <Route path="/users" element={<Users/>} />
            <Route path="/settings" element={<Settings/>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;