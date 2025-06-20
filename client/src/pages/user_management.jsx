import React, { useState, useEffect } from 'react';
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const ManageUser = () => {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [formData, setFormData] = useState({
    user_id: "",
    name: "",
    phone: "",
    email: "",
    country: "",
    admin: false
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    api.get("/user_management")
      .then(response => {
        setUsers(response.data);
      })
      .catch(() => {
        setMessage("Failed to fetch users.");
      });
  };

  const handleEditClick = (user) => {
    setEditUser(user);
    setFormData({
      user_id: user.user_id,
      name: user.name,
      phone: user.phone,
      email: user.email,
      country: user.country,
      admin: user.admin === 1 || user.admin === true
    });
    setMessage("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    setFormData(prev => ({ ...prev, admin: e.target.checked }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    api.post("/user_management", formData)
      .then(response => {
        setMessage(response.data.message);
        if (response.data.success) {
          setUsers(prevUsers =>
            prevUsers.map(user =>
              user.user_id === formData.user_id
                ? { ...user, ...formData }
                : user
            )
          );
          setEditUser(null);
        }
      })
      .catch(() => {
        setMessage("Failed to update user.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User List</h2>
      {message && <p>{message}</p>}

      <table border="1" cellPadding="10" cellSpacing="0" style={{ width: "100%", marginBottom: 20 }}>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Phone</th><th>Email</th><th>Country</th><th>Admin</th><th>Edited By</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr><td colSpan="8">No users found.</td></tr>
          ) : (
            users.map(user => (
              <tr key={user.user_id}>
                <td>{user.user_id}</td>
                <td>{user.name}</td>
                <td>{user.phone}</td>
                <td>{user.email}</td>
                <td>{user.country}</td>
                <td>{user.admin ? "Yes" : "No"}</td>
                <td>{user.admin_name || "-"}</td>
                <td><button onClick={() => handleEditClick(user)}>Edit</button></td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {editUser && (
        <div>
          <h3>Edit User: {editUser.name}</h3>
          <form onSubmit={handleSubmit}>
            <input type="hidden" name="user_id" value={formData.user_id} />

            <label>Name:</label><br />
            <input type="text" name="name" value={formData.name} onChange={handleChange} required /><br />

            <label>Phone:</label><br />
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} /><br />

            <label>Email:</label><br />
            <input type="email" name="email" value={formData.email} onChange={handleChange} required /><br />

            <label>Country:</label><br />
            <input type="text" name="country" value={formData.country} onChange={handleChange} /><br />

            <label>
              <input
                type="checkbox"
                name="admin"
                checked={formData.admin}
                onChange={handleCheckboxChange}
              />
              Is Admin
            </label><br /><br />

            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </button>
            <button type="button" onClick={() => setEditUser(null)} disabled={loading} style={{ marginLeft: 10 }}>
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ManageUser;
