import React, { useEffect, useState } from "react";
import axios from "axios";

const ViewTour = () => {
  const [tours, setTours] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5174/api/view_tours")
      .then((res) => {
        setTours(res.data);
      })
      .catch((err) => {
        console.error("Error fetching tours:", err);
      });
  }, []);

  return (
    <div>
      <h2>Tour Listings</h2>
      {tours.map((tour, index) => (
        <div key={index} style={{ border: "1px solid #ccc", marginBottom: "20px", padding: "10px" }}>
          <h3>{tour.name}</h3>
          <p>{tour.description}</p>
          <p>Price: RM{tour.price}</p>
          <img src={tour.image_path} alt="Tour" style={{ width: "300px" }} />
        </div>
      ))}
    </div>
  );
};

export default ViewTour;
