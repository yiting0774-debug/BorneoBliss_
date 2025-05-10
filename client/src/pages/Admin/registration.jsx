import React, { useState } from "react";
import axios from "axios";

const AdminRegister = () => {
  const [formData, setFormData] = useState({
    admin_name: "",
    admin_phone: "",
    admin_email: "",
    admin_password: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    try {
      const response = await axios.post("http://localhost:5174/admin/registration", formData);
      setSuccess(response.data.message);
      setFormData({
        admin_name: "",
        admin_phone: "",
        admin_email: "",
        admin_password: "",
      });
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed.");
    }
  };

  return (
    <div>
      <h2>Register New Admin</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="admin_name" value={formData.admin_name} onChange={handleChange} required /><br /><br />

        <label>Phone:</label>
        <input type="text" name="admin_phone" value={formData.admin_phone} onChange={handleChange} required /><br /><br />

        <label>Email:</label>
        <input type="email" name="admin_email" value={formData.admin_email} onChange={handleChange} required /><br /><br />

        <label>Password:</label>
        <input type="password" name="admin_password" value={formData.admin_password} onChange={handleChange} required /><br /><br />

        <button type="submit">Register Admin</button>
      </form>
    </div>
  );
};

export default AdminRegister;
