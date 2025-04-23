import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [formData, setFormData] = useState({
    user_id: "",
    name: "",
    phone: "",
    email: "",
    country: "",
    is_admin: false
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Fetch the users when the component is mounted
    axios.get("http://localhost:5174/users")
      .then(response => {
        setUsers(response.data);
      })
      .catch(error => console.error("Error fetching users:", error));
  }, []);

  const handleEditClick = (user) => {
    setEditUser(user);
    setFormData({
      user_id: user.user_id,
      name: user.name,
      phone: user.phone,
      email: user.email,
      country: user.country,
      is_admin: user.is_admin
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckboxChange = (e) => {
    setFormData({
      ...formData,
      is_admin: e.target.checked,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5174/user_management", formData)
      .then(response => {
        setMessage(response.data.message);
        if (response.data.success) {
          setUsers(users.map(user => user.user_id === formData.user_id ? formData : user));
        }
      })
      .catch(error => {
        console.error("Error updating user:", error);
        setMessage("Failed to update user.");
      });
  };

  return (
    <div>
      <h2>User List</h2>

      {message && <p>{message}</p>}

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Phone</th><th>Email</th><th>Country</th><th>Admin</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.user_id}>
              <td>{user.user_id}</td>
              <td>{user.name}</td>
              <td>{user.phone}</td>
              <td>{user.email}</td>
              <td>{user.country}</td>
              <td>{user.is_admin ? "Yes" : "No"}</td>
              <td>
                <button onClick={() => handleEditClick(user)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editUser && (
        <div>
          <h3>Edit User: {editUser.name}</h3>
          <form onSubmit={handleSubmit}>
            <input type="hidden" name="user_id" value={formData.user_id} />

            <label>Name:</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />

            <label>Phone:</label>
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} />

            <label>Email:</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />

            <label>Country:</label>
            <input type="text" name="country" value={formData.country} onChange={handleChange} />

            <label>
              <input type="checkbox" name="is_admin" checked={formData.is_admin} onChange={handleCheckboxChange} />
              Is Admin
            </label>

            <button type="submit">Save Changes</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
