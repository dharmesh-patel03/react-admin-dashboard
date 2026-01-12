import React, { useState } from 'react';

const Users = () => {
    // Dummy Users Data
    const [users, setUsers] = useState([
        { id: 1, name: 'Rahul Sharma', email: 'rahul@gmail.com', role: 'Admin', status: 'Active' },
        { id: 2, name: 'Priya Verma', email: 'priya@test.com', role: 'Editor', status: 'Inactive' },
        { id: 3, name: 'Amit Singh', email: 'amit@web.com', role: 'Viewer', status: 'Active' },
        { id: 4, name: 'Sneha Patel', email: 'sneha@demo.com', role: 'Editor', status: 'Active' },
    ]);

    // Function to Toggle Status (Active <-> Inactive)
    const toggleStatus = (id) => {
        setUsers(users.map(user =>
            user.id === id
                ? { ...user, status: user.status === 'Active' ? 'Inactive' : 'Active' }
                : user
        ));
    };

    return (
        <div>
            <h1 style={{ color: '#333' }}>User Management</h1>

            <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginTop: '20px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#f4f4f4', textAlign: 'left' }}>
                            <th style={{ padding: '10px' }}>ID</th>
                            <th style={{ padding: '10px' }}>Name</th>
                            <th style={{ padding: '10px' }}>Email</th>
                            <th style={{ padding: '10px' }}>Role</th>
                            <th style={{ padding: '10px' }}>Status</th>
                            <th style={{ padding: '10px' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px' }}>#{user.id}</td>
                                <td style={{ padding: '10px', fontWeight: '500' }}>{user.name}</td>
                                <td style={{ padding: '10px', color: '#555' }}>{user.email}</td>
                                <td style={{ padding: '10px' }}>{user.role}</td>
                                <td style={{ padding: '10px' }}>
                                    <span style={{
                                        padding: '5px 10px', borderRadius: '15px', fontSize: '12px', fontWeight: 'bold',
                                        background: user.status === 'Active' ? '#def7ec' : '#fde8e8',
                                        color: user.status === 'Active' ? 'green' : 'red'
                                    }}>
                                        {user.status}
                                    </span>
                                </td>
                                <td style={{ padding: '10px' }}>
                                    <button
                                        onClick={() => toggleStatus(user.id)}
                                        style={{
                                            padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer',
                                            background: '#3498db', color: 'white', fontSize: '12px'
                                        }}>
                                        Change Status
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Users;