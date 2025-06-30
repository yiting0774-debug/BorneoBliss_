import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';

const api = axios.create({
  baseURL: 'http://localhost:5174',
  withCredentials: true,
});

const ManageUser = () => {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [formData, setFormData] = useState({
    user_id: '',
    name: '',
    phone: '',
    email: '',
    country: '',
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);
  const [deleteLoadingId, setDeleteLoadingId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    api.get('/user_management')
      .then((response) => setUsers(response.data))
      .catch(() => setMessage({ text: 'Failed to fetch users.', type: 'error' }));
  };

  const handleEditClick = (user) => {
    setEditUser(user);
    setFormData({
      user_id: user.user_id,
      name: user.name,
      phone: user.phone,
      email: user.email,
      country: user.country,
    });
    setErrors({});
    setMessage({ text: '', type: '' });
  };

  const handleDeleteUser = (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    setDeleteLoadingId(userId);
    api.delete(`/user_management/${userId}`)
      .then(() => {
        setUsers((prevUsers) => prevUsers.filter((u) => u.user_id !== userId));
        setMessage({ text: 'User deleted successfully.', type: 'success' });
      })
      .catch(() => {
        setMessage({ text: 'Failed to delete user.', type: 'error' });
      })
      .finally(() => setDeleteLoadingId(null));
  };

  const handleChange = (e) => {
    e.target.setCustomValidity('');
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleBlur = (e) => {
    if (e.target.name === 'email') {
      const { validity, value } = e.target;
      if (validity.valueMissing) {
        e.target.setCustomValidity('Please enter your email.');
      } else if (validity.typeMismatch) {
        e.target.setCustomValidity(`Please include an '@' in the email address. '${value}' is missing an '@'.`);
      } else {
        e.target.setCustomValidity('');
      }
    }
  };

  const handlePhoneChange = (value) => {
    setFormData((prev) => ({ ...prev, phone: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.phone?.trim()) newErrors.phone = 'Phone is required.';
    if (!formData.email.trim()) newErrors.email = 'Email is required.';
    if (!formData.country.trim()) newErrors.country = 'Country is required.';

    const digits = formData.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
    if (digits.length < 10 || digits.length > 11) {
      newErrors.phone = 'Phone number must be between 10 and 11 digits.';
    }

    const allowedDomains = ['gmail.com', 'hotmail.com', 'yahoo.com'];
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      alert('Please enter a valid email address using Gmail, Hotmail, or Yahoo (e.g., name@gmail.com).');
      return;
    }

    const emailDomain = formData.email.split('@')[1]?.toLowerCase();
    if (!allowedDomains.includes(emailDomain)) {
      alert('Only Gmail, Hotmail, or Yahoo email addresses are allowed.');
      return;
    }

    const nameExists = users.some(
      (user) =>
        user.name.trim().toLowerCase() === formData.name.trim().toLowerCase() &&
        user.user_id !== formData.user_id
    );

    if (nameExists) {
      alert('The name already exists. Please choose another name.');
      setErrors({ name: 'Duplicate name' });
      return;
    }

    const emailExists = users.some(
      (user) =>
        user.email.trim().toLowerCase() === formData.email.trim().toLowerCase() &&
        user.user_id !== formData.user_id
    );

    if (emailExists) {
      alert('The email already exists. Please use another email.');
      setErrors({ email: 'Duplicate email' });
      return;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      alert('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    api.post('/user_management', formData)
      .then((response) => {
        setMessage({
          text: response.data.message,
          type: response.data.success ? 'success' : 'error',
        });

        if (response.data.success) {
          setUsers((prev) =>
            prev.map((user) =>
              user.user_id === formData.user_id ? { ...user, ...formData } : user
            )
          );
          setEditUser(null);
        }
      })
      .catch(() => setMessage({ text: 'Failed to update user.', type: 'error' }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="p-8 font-sans">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">👤 Manage Users</h2>

      {message.text && (
        <div
          className={`fixed top-5 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-xl rounded-lg px-4 py-3 text-sm font-medium shadow-md 
          ${message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-300' : 'bg-red-100 text-red-800 border border-red-300'}`}
        >
          {message.text}
        </div>
      )}

      <div className="overflow-x-auto shadow-lg rounded-lg bg-white">
        <table className="w-full text-sm text-left">
          <thead className="bg-blue-800 text-white">
            <tr>
              {['ID', 'Name', 'Phone', 'Email', 'Country', 'Managed By', 'Action'].map((col) => (
                <th key={col} className="px-4 py-3 font-medium">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center px-4 py-5 text-gray-500">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.user_id} className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition">
                  <td className="px-4 py-3">{user.user_id}</td>
                  <td className="px-4 py-3">{user.name}</td>
                  <td className="px-4 py-3">{user.phone}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{user.country}</td>
                  <td className="px-4 py-3">{user.admin_name || '-'}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleEditClick(user)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteUser(user.user_id)}
                      disabled={deleteLoadingId === user.user_id}
                      className={`ml-2 px-3 py-1.5 rounded-md transition ${
                        deleteLoadingId === user.user_id
                          ? 'bg-gray-400 text-white'
                          : 'bg-red-600 hover:bg-red-700 text-white'
                      }`}
                    >
                      {deleteLoadingId === user.user_id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editUser && (
        <div
          onClick={(e) => e.target.id === 'overlay' && setEditUser(null)}
          id="overlay"
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
        >
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md relative">
            <button
              onClick={() => setEditUser(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
            >
              &times;
            </button>

            <h3 className="text-lg font-semibold mb-4">Edit User: {editUser.name}</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="user_id" value={formData.user_id} />

              <div>
                <label className="block font-medium mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block font-medium mb-1">Phone</label>
                <PhoneInput
                  id="phone"
                  name="phone"
                  international
                  defaultCountry="MY"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block font-medium mb-1">Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
                {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2 px-4 rounded-md text-white font-medium ${
                  loading ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                {loading ? 'Updating...' : 'Update User'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUser;