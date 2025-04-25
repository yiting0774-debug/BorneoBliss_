import React, { useState } from 'react';
import axios from 'axios';
import CryptoJS from 'crypto-js';
import { FaChartColumn } from 'react-icons/fa6';

export default function AdminRegister() {
    const [admin_name, setAdminname] = useState('');
    const [admin_phone, setAdminphone] = useState('');
    const [admin_email, setAdminemail] = useState('');
    const [admin_password, setAdminpassword] = useState('');
    const [message, setMessage] = useState({type:'',content:''});

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "admin_name") {
            setAdminname(value);
        } else if (name === "admin_phone") {
            setAdminphone(value);
        } else if (name === "admin_email") {
            setAdminemail(value);
        } else if (name === "admin_password") {
            setAdminpassword(value);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        // Decrypted the message
        const secretKey = 'my-super-secret-key';
        const encryptedPassword = CryptoJS.AES.encrypt(admin_password,secretKey).toString();

        const formData = {
            admin_name,
            admin_phone,
            admin_email,
            admin_password: encryptedPassword
        };

        try {
            const response = await axios.post('http://localhost:5174/register_admin', formData);
            setMessage({ type: 'success', content: response.data.message });

            // Optionally reset fields after successful submission
            setAdminname('');
            setAdminphone('');
            setAdminemail('');
            setAdminpassword('');
        } catch (error) {
            setMessage({
                type: 'error',
                content: error.response?.data?.message || 'Invalid data'
            });
        }
    };

    return (
        <div>
            <h2>Register New Admin</h2>

            {message.content && (
                <p style={{ color: message.type === 'success' ? 'green' : 'red' }}>
                    {message.content}
                </p>
            )}

            <form onSubmit={handleRegister}>
                <label htmlFor="admin_name">Name:</label>
                <input
                    type="text"
                    id="admin_name"
                    name="admin_name"
                    value={admin_name}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <label htmlFor="admin_phone">Phone:</label>
                <input
                    type="text"
                    id="admin_phone"
                    name="admin_phone"
                    value={admin_phone}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <label htmlFor="admin_email">Email:</label>
                <input
                    type="email"
                    id="admin_email"
                    name="admin_email"
                    value={admin_email}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <label htmlFor="admin_password">Password:</label>
                <input
                    type="password"
                    id="admin_password"
                    name="admin_password"
                    value={admin_password}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <button type="submit">Register Admin</button>
            </form>
        </div>
    );
}
