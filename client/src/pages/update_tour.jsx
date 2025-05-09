import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const UpdateTour = () => {
  const { id } = useParams(); // tour ID from URL
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    tour_id: "",
    name: "",
    description: "",
    price: "",
    image_path: "",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    // Fetch tour data from backend
    const fetchTour = async () => {
      try {
        const res = await axios.get(`http://localhost:5174/api/book_comfirmation/${id}`);
        const tour = res.data;
        setFormData({
          tour_id: tour.tour_id,
          name: tour.name,
          description: tour.description,
          price: tour.price,
          image_path: tour.image_path,
        });
      } catch (err) {
        console.error("Failed to load tour data", err);
        setMessage("Error loading tour data.");
      }
    };

    fetchTour();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3001/api/update_tour", formData);
      setMessage("Tour updated successfully!");
      setTimeout(() => navigate("/manage_tour"), 2000); // Redirect after success
    } catch (err) {
      console.error(err);
      setMessage("Failed to update tour.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Update Tour</h2>
      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <label>Name:</label><br />
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        /><br /><br />

        <label>Description:</label><br />
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        /><br /><br />

        <label>Price:</label><br />
        <input
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
        /><br /><br />

        <label>Image Path (URL or relative path):</label><br />
        <input
          name="image_path"
          value={formData.image_path}
          onChange={handleChange}
        /><br /><br />

        {formData.image_path && (
          <img
            src={formData.image_path}
            alt="Tour"
            style={{ width: "200px", marginBottom: "20px" }}
          />
        )}

        <button type="submit">Update Tour</button>
      </form>
    </div>
  );
};

export default UpdateTour;
