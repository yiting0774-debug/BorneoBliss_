import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function EditTour({tourId}) {
  const [tour, setTour] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState(null);


useEffect(() => {
    const fetchTour = async () => {
        try {
        const response = await axios.post('http://localhost:5174/edit_tour', { tour_id: tourId });

        if (response.data){
            setTour(response.data);
            setName(response.data.name);
            setDescription(response.data.description);
            setPrice(response.data.price);
        }
    } catch (error) {
       console.error('Error fetching tour:',error);
    }
};

fetchTour();
    },[tourId]);

    const handleFormSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('tour_id', tourId);
        formData.append('name',name);
        formData.append('description', description);
        formData.append('price',price);
        if (image){
            formData.append('image', image);
        }

        try {
            const response = await axios.post('http://localhost:5174/edit_tour',formData, {
                headers:{
                    'Content-Type': 'multipart/form-data',
                },
            });
    
            if (response.data.success) {
                setMessage({type: 'success', content:'Tour updated successfully!'});
            } else {
                setMessage({type: 'error', content:'Tour updated unsuccessfully!'});
            } 
        }
            catch (error) {
                setMessage({type: 'error', content:'Tour updated error!',error});
                alert('Error updating tour');
            }
        };

  return (

    <div>
      <h2>Edit Tour</h2>
      {message && (
            <p style={{color: message.type === 'success' ? 'green' : 'red' }}>
                {message.content}
            </p>
        )}

      {tour ? (
      <form onSubmit={handleFormSubmit} encType ="multipart/form-data">
        <input type="hidden" name="tour_id" value={tour.tour_id} />
      
      <label htmlFor="name">Tour Name:</label>
      <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
            required
            />
        <br/>

        <label htmlFor="description">Tour Description:</label>
        <input
            id="description"
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={styles.input}
            required
            />
        <br/><br/>

        <label>Price:</label><br/>
      <input
            type="text"
            id="price"
            name="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={styles.input}
            required
            />
        <br/><br/>

        <label>Tour Image:</label><br/>
      <input
            type="file"
            name="image"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            style={styles.input}
            />
        <br/><br/>
      
      <input 
      type="submit" 
      value="Upload Tour"
      style={styles.button}
      />

    </form>
  ) : (
    <p>Loading tour details</p>
 )}
 </div>
  );
}

const styles = {
    input: {
    border:'1px solid black',
    },

    button: {
    border: '1px solid black',
    },
};