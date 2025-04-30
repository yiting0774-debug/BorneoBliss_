import React, { useState } from "react";
import axios from "axios";

const PersonalRegister = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    country: "",
    travel_interest: "",
    password: "",
  });

  const [message, setMessage] = useState({ type: "", content: "" });
  const [profilePicture, setProfilePicture] = useState(null);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleFileChange = (e) => {
    setProfilePicture(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("phone", formData.phone);
    data.append("email", formData.email);
    data.append("country", formData.country);
    data.append("travel_interest", formData.travel_interest);
    data.append("password", formData.password);
    if (profilePicture) {
      data.append("profile_picture", profilePicture);
    }

    try {
      const res = await axios.post("http://localhost:5174/api/register_personal", formData);
      setMessage({ type: "success", content: res.data.message });
    } catch (error) {
      console.error(error);
      setMessage({
        type:"error",      
        content: error.response?.data?.message ||  "Registration failed.", 
      });
    }
  };

  return (
    <div>
      <h2>Register as an Account</h2>
      {message.content && (
        <p style={{ color: message.type === "error" ? "red" : "green" }}>{message.content}</p>
      )}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>Name:</label><br />
        <input type="text" name="name" onChange={handleChange} required /><br /><br />

        <label>Phone:</label><br />
        <input type="text" name="phone" onChange={handleChange} required /><br /><br />

        <label>Email:</label><br />
        <input type="email" name="email" onChange={handleChange} required /><br /><br />

        <label>Country:</label><br />
        <input type="text" name="country" onChange={handleChange} required /><br /><br />

        <label>Profile Picture:</label><br />
        <input type="file" name="profile_picture" accept="image/*" onChange={handleFileChange} /><br /><br />

        <label>Travel Interest:</label><br />
        <select name="travel_interest" onChange={handleChange} required>
          <option value="">-- Select an option --</option>
          <option value="Adventure">Adventure</option>
          <option value="Culture">Culture</option>
          <option value="Nature">Nature</option>
        </select><br /><br />

        <label>Password:</label><br />
        <input type="password" name="password" onChange={handleChange} required /><br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default PersonalRegister;
