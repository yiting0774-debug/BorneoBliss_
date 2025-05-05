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
    password: "",
    account_type: 2
  });

  const [message, setMessage] = useState({ type: "", content: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation for password length
    if (formData.password.length < 8) {
      setMessage({ type: "error", content: "Password must be at least 8 characters." });
      return;
    }

    // Basic email validation
    const isValidEmail = /\S+@\S+\.\S+/;
    if (!isValidEmail.test(formData.email)) {
      setMessage({ type: "error", content: "Invalid email format." });
      return;
    }

    try {
      const res = await axios.post("http://localhost:5174/business/registration", formData);
      setMessage({ type: "success", content: res.data.message });

      // Reset form after successful registration
      setFormData({
        company_name: "",
        business_reg_number: "",
        phone: "",
        email: "",
        business_type: "",
        description: "",
        account_manager: "",
        password: "",
        account_type: 2,
      });
    } catch (error) {
      setMessage({
        type: "error",
        content: error.response ? error.response.data.message : "Business registration failed.",
      });
    }
  };

  return (
    <div>
      <h2>Register as Business Account</h2>
      {message.content && (
        <p style={{ color: message.type === "error" ? "red" : "green" }}>
          {message.content}
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <label htmlFor="company_name">Company Name:</label><br />
        <input
          type="text"
          id="company_name"
          name="company_name"
          required
          autoComplete="organization"
          onChange={handleChange}
        /><br /><br />

        <label htmlFor="business_reg_number">Business Registration Number:</label><br />
        <input
          type="text"
          id="business_reg_number"
          name="business_reg_number"
          required
          autoComplete="off"
          onChange={handleChange}
        /><br /><br />

        <label htmlFor="phone">Phone:</label><br />
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          autoComplete="tel"
          onChange={handleChange}
        /><br /><br />

        <label htmlFor="email">Email:</label><br />
        <input
          type="email"
          id="email"
          name="email"
          required
          autoComplete="email"
          onChange={handleChange}
        /><br /><br />

        <label htmlFor="business_type">Business Type:</label><br />
        <select
          id="business_type"
          name="business_type"
          required
          onChange={handleChange}
        >
          <option value="">--Select--</option>
          <option value="Retail">Retail</option>
          <option value="Services">Services</option>
          <option value="Manufacturing">Manufacturing</option>
          <option value="Other">Other</option>
        </select><br /><br />

        <label htmlFor="description">Description of Services:</label><br />
        <textarea
          id="description"
          name="description"
          required
          onChange={handleChange}
        /><br /><br />

        <label htmlFor="account_manager">Account Manager:</label><br />
        <input
          type="text"
          id="account_manager"
          name="account_manager"
          required
          autoComplete="name"
          onChange={handleChange}
        /><br /><br />

        <label htmlFor="password">Password:</label><br />
        <input
          type="password"
          id="password"
          name="password"
          required
          autoComplete="new-password"
          onChange={handleChange}
        /><br /><br />

        <button type="submit">Register</button>
      </form>
      <p>
        Already have an account? <a href="/login">Login here</a>
      </p>
    </div>
  );
};

export default RegisterBusiness;
