import React, { useState } from "react";
import axios from "axios";

const RegisterBusiness = () => {
  const [formData, setFormData] = useState({
    company_name: "",
    business_reg_number: "",
    phone: "",
    email: "",
    business_type: "",
    description: "",
    account_manager: "",
    password: ""
  });

  const [message, setMessage] = useState({ type: "", content: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5174/api/register_business", formData);
      setMessage({ type: "success", content: res.data.message });
    } catch (error) {
      setMessage({
        type: "error",
        content: error.response?.data?.message || "Business registration failed.",
      });
    }
  };

  return (
    <div>
      <h2>Register as Business Account</h2>
      {message.content && (
        <p style={{ color: message.type === "error" ? "red" : "green" }}>{message.content}</p>
      )}
      <form onSubmit={handleSubmit}>
        <label>Company Name:</label><br />
        <input type="text" name="company_name" required onChange={handleChange} /><br /><br />

        <label>Business Registration Number:</label><br />
        <input type="text" name="business_reg_number" required onChange={handleChange} /><br /><br />

        <label>Phone:</label><br />
        <input type="text" name="phone" required onChange={handleChange} /><br /><br />

        <label>Email:</label><br />
        <input type="email" name="email" required onChange={handleChange} /><br /><br />

        <label>Business Type:</label><br />
        <select name="business_type" required onChange={handleChange}>
          <option value="">--Select--</option>
          <option value="Retail">Retail</option>
          <option value="Services">Services</option>
          <option value="Manufacturing">Manufacturing</option>
          <option value="Other">Other</option>
        </select><br /><br />

        <label>Description of Services:</label><br />
        <textarea name="description" required onChange={handleChange} /><br /><br />

        <label>Account Manager:</label><br />
        <input type="text" name="account_manager" required onChange={handleChange} /><br /><br />

        <label>Password:</label><br />
        <input type="password" name="password" required onChange={handleChange} /><br /><br />

        <button type="submit">Register</button>
      </form>
      <p>Already have an account? <a href="/login">Login here</a></p>
    </div>
  );
};

export default RegisterBusiness;
