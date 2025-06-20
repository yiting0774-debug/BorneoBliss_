import React, { useState, useEffect } from 'react';
import { FaChartColumn } from 'react-icons/fa6'; // Optional icon
import axios from 'axios';

const ViewTour = () => {
  const [tours, setTours] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await fetch('http://localhost:5174/view_tours');
        const data = await response.json();
        setTours(data);
      } catch (error) {
        setMessage('❌ Error fetching tours.');
      }
    };

    fetchTours();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🌍 Tour Listings</h2>

      {message && (
        <div style={styles.alert}>{message}</div>
      )}

      {tours.length > 0 ? (
        <div style={styles.grid}>
          {tours.map((tour, index) => (
            <div key={index} style={styles.card}>
              <img
                src={tour.image_path}
                alt={tour.name}
                style={styles.image}
              />
              <div style={styles.cardContent}>
                <h3 style={styles.cardTitle}>{tour.name}</h3>
                <p style={styles.description}>{tour.description}</p>
                <p style={styles.price}>Price: RM {tour.price}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={styles.noTours}>No tours available.</p>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    fontFamily: 'Segoe UI, sans-serif',
    backgroundColor: '#f4f6f9',
    minHeight: '100vh'
  },
  title: {
    fontSize: '28px',
    marginBottom: '20px',
    color: '#2c3e50'
  },
  alert: {
    backgroundColor: '#f8d7da',
    color: '#842029',
    padding: '10px 15px',
    borderRadius: '6px',
    marginBottom: '20px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px'
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
    overflow: 'hidden',
    transition: 'transform 0.2s',
    cursor: 'pointer'
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover'
  },
  cardContent: {
    padding: '16px'
  },
  cardTitle: {
    margin: '0 0 10px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333'
  },
  description: {
    fontSize: '14px',
    color: '#555',
    marginBottom: '10px'
  },
  price: {
    fontWeight: '600',
    color: '#1e88e5'
  },
  noTours: {
    color: '#666',
    fontStyle: 'italic'
  }
};

export default ViewTour;
