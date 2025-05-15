import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom'; // for accessing the tour ID from the URL

const EditTour = () => {
  const { id } = useParams(); // Using React Router to get the tour ID from URL
  const [tour, setTour] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!id) {
      setMessage({ type: 'error', content: 'Invalid tour ID.' });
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
        setMessage({ type: 'error', content: 'Failed to load tour data.' });
      }
    };

    fetchTour();
  }, [id]);

  // Handle form submission to update the tour
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', price);
    if (image) {
      formData.append('image', image); // Append the selected file
    }

    try {
      const response = await axios.post(`http://localhost:5174/edit_tour/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data', // Ensure correct header for file upload
        },
      });
      setMessage({ type: 'success', content: response.data.message || 'Tour updated!' });
    } catch (error) {
      console.error('Submit error:', error);
      setMessage({ type: 'error', content: 'Error updating tour.' });
    }
  };

  return (
    <div>
      <h2>Edit Tour</h2>
      {message && (
        <p className={message.type === 'error' ? 'error-class' : 'success-class'}>
          {message.content}
        </p>
      )}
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

          {tour.image && (
            <div>
              <p>Current Image:</p>
              <img src={`http://localhost:5174${tour.image}`} alt="Current Tour" width="200" />
            </div>
          )}

          <label>Tour Image:</label>
          <input
            type="file"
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
