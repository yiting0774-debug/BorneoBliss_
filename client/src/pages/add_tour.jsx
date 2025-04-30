import React, { useState } from "react";
import axios from "axios";

const AddTour = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    place_type: 'culture',
    image: '', 
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file.name }); // Save only the file name
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const { name, description, price, place_type, image } = formData;
  
    if (!name || !description || !price || !place_type || !image) {
      setMessage("Please fill all fields including the image.");
      return;
    }

      // Create FormData to send to the server
    const data = new FormData();
    data.append('name', name);
    data.append('description', description);
    data.append('price', price);
    data.append('place_type', place_type);
    data.append('image', image); 
  
    try {
      const res = await axios.post("http://localhost:5174/api/add_tour", data, {
      headers: {
        'Content-Type': 'multipart/form-data',  // Make sure this header is set for file uploads
      },
    });
      setMessage(res.data.message);
    } catch (error) {
      console.error(error);
      setMessage("Upload failed.");
    }
  };  

  return (
    <div>
      <h2>Add New Tour</h2>
      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Tour Name:</label><br />
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        /><br /><br />

        <label htmlFor="description">Description:</label><br />
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea><br /><br />

        <label htmlFor="price">Price:</label><br />
        <input
          id="price"
          type="number"
          name="price"
          step="0.01"
          value={formData.price}
          onChange={handleChange}
          required
        /><br /><br />

        <label htmlFor="place_type">Place Type:</label><br />
        <select
          id="place_type"
          name="place_type"
          value={formData.place_type}
          onChange={handleChange}
        >
          <option value="culture">Culture</option>
          <option value="nature">Nature</option>
          <option value="adventure">Adventure</option>
        </select><br /><br />

        <label htmlFor="image">Tour Image:</label><br />
        <input
          id="image"
          type="file"
          name="image"
          accept="image/*"
          onChange={handleFileChange}
          required
        /><br /><br />

        <input type="submit" value="Upload Tour" />
      </form>
    </div>
  );
};

export default AddTour;
