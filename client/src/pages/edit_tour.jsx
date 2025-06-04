import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const EditTour = () => {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!id) {
      setMessage('Invalid tour ID.');
      return;
    }

    const fetchTour = async () => {
      try {
        const response = await axios.get(`http://localhost:5174/edit_tour/${id}`);
        if (response.data) {
          setTour(response.data);
          setName(response.data.name || '');
          setDescription(response.data.description || '');
          setPrice(response.data.price || '');
        }
      } catch (error) {
        console.error('Error fetching tour:', error);
        setMessage('Failed to load tour data.');
      }
    };

    fetchTour();
  }, [id]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', price);

    if (image) {
      formData.append('tour_image', image);  // <---- Make sure field name matches multer .single()
    }

    try {
      const response = await axios.post(`http://localhost:5174/edit_tour/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setMessage(response.data.message || 'Tour updated!');
    } catch (error) {
      console.error('Submit error:', error);
      setMessage('Error updating tour.');
    }
  };

  return (
    <div>
      <h2>Edit Tour</h2>
      {message && <p>{message}</p>}

      {tour ? (
        <form onSubmit={handleFormSubmit} encType="multipart/form-data">
          <label>Tour Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <br /><br />

          <label>Tour Description:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <br /><br />

          <label>Price:</label>
          <input
            type="text"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <br /><br />

          {tour.image_path && (
            <div>
              <p>Current Image:</p>
              <img src={`http://localhost:5174${tour.image_path}`} alt="Current Tour" width="200" />
            </div>
          )}

          <label>Tour Image:</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
          <br /><br />

          <button type="submit">Update Tour</button>
        </form>
      ) : (
        <p>Loading tour details...</p>
      )}
    </div>
  );
};

export default EditTour;
