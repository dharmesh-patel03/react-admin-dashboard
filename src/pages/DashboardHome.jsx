import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const DashboardHome = () => {
    // --- 1. Graph Data ---
    const data = [
        { name: 'Jan', Sales: 4000, Profit: 2400 },
        { name: 'Feb', Sales: 3000, Profit: 1398 },
        { name: 'Mar', Sales: 2000, Profit: 9800 },
        { name: 'Apr', Sales: 2780, Profit: 3908 },
        { name: 'May', Sales: 1890, Profit: 4800 },
        { name: 'Jun', Sales: 2390, Profit: 3800 },
    ];

    // --- 2. Table Data (Recent Orders) ---
    const recentOrders = [
        { id: '#1234', customer: 'Ravi Kumar', date: '2023-10-01', amount: '$120', status: 'Approved' },
        { id: '#1235', customer: 'Sita Sharma', date: '2023-10-02', amount: '$85', status: 'Pending' },
        { id: '#1236', customer: 'Amit Patel', date: '2023-10-03', amount: '$200', status: 'Rejected' },
        { id: '#1237', customer: 'Priya Singh', date: '2023-10-04', amount: '$45', status: 'Approved' },
    ];

    // --- 3. Helper Function for Status Colors ---
    const getStatusStyle = (status) => {
        switch (status) {
            case 'Approved': return { color: 'green', background: '#def7ec' };
            case 'Pending': return { color: '#b7791f', background: '#fef3c7' };
            case 'Rejected': return { color: 'red', background: '#fde8e8' };
            default: return { color: 'black', background: 'white' };
        }
    };

    return (
        <div>
            <h1 style={{ color: '#333' }}>Dashboard Overview</h1>

            {/* --- CARDS SECTION --- */}
            <div style={{ display: 'flex', gap: '20px', marginTop: '20px', marginBottom: '30px' }}>
                <div style={{ padding: '20px', background: '#4b7bec', color: 'white', borderRadius: '8px', width: '200px' }}>
                    <h3>Total Sales</h3> <p style={{ fontSize: '24px', fontWeight: 'bold' }}>$12,450</p>
                </div>
                <div style={{ padding: '20px', background: '#20bf6b', color: 'white', borderRadius: '8px', width: '200px' }}>
                    <h3>New Orders</h3> <p style={{ fontSize: '24px', fontWeight: 'bold' }}>45</p>
                </div>
                <div style={{ padding: '20px', background: '#f7b731', color: 'white', borderRadius: '8px', width: '200px' }}>
                    <h3>Pending</h3> <p style={{ fontSize: '24px', fontWeight: 'bold' }}>12</p>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>

                {/* --- CHART SECTION (Left Side) --- */}
                <div style={{ flex: 2, background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
                    <h3>Sales Analytics</h3>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="Sales" fill="#8884d8" />
                                <Bar dataKey="Profit" fill="#82ca9d" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* --- RECENT ORDERS TABLE (Right Side) --- */}
                <div style={{ flex: 1, background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
                    <h3>Recent Orders</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '1px solid #eee' }}>
                                <th style={{ padding: '10px' }}>Customer</th>
                                <th style={{ padding: '10px' }}>Amount</th>
                                <th style={{ padding: '10px' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((order) => (
                                <tr key={order.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '10px' }}>{order.customer}</td>
                                    <td style={{ padding: '10px', fontWeight: 'bold' }}>{order.amount}</td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{
                                            ...getStatusStyle(order.status),
                                            padding: '5px 10px',
                                            borderRadius: '15px',
                                            fontSize: '12px',
                                            fontWeight: 'bold'
                                        }}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
};

export default DashboardHome;