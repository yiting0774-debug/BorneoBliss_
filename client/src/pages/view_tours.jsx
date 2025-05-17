import React, { useState, useEffect } from 'react';
import { FaChartColumn } from 'react-icons/fa6';
import axios from "axios";

const ViewTour = () => {
  const [tours, setTours] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const ViewTour = async () => {
      try {
        const response = await fetch('http://localhost:5174/view_tours');
        const data = await response.json();
        setTours(data);
      } catch (error) {
        setMessage('Error fetching tours.');
      }
    };

    ViewTour();
  }, []);

  return (
    <div>
      <h2>Tour Listings</h2>

      {/* Display message if any */}
      {message && <p>{message}</p>}

      {tours.length > 0 ? (
        tours.map((tour, index) => (
          <div key={index} style={{ border: "1px solid #ccc", marginBottom: "20px", padding: "10px" }}>
            <h3>{tour.name}</h3>
            <p>{tour.description}</p>
            <p>Price: RM{tour.price}</p>
            <img src={tour.image_path} alt="Tour" style={{ width: "300px" }} />
          </div>
        ))
      ) : (
        <p>No tours available.</p>
      )}
    </div>
  );
};

export default ViewTour;
