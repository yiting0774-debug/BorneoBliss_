import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AddTour() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState(null);

    const handleForm = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name',name);
        formData.append('description',description);
        formData.append('price',price);
        formData.append('image',image);

      try {
        const response = await axios.post('http://localhost:5174/add_tour',formData, {
            headers:{
                'Content-Type': 'multipart/form-data',
            },
        });

        if (response.data.success) {
            setMessage({type: 'success', content:'Tour upload successfully!'});
        } else {
            setMessage({type: 'error', content:'Tour upload fails!'});
        } 
    }catch (error) {
            setMessage({type: 'error', content:'Tour upload error!'});
        }
    };

  return (

    <div>
      <h2>Add New Tour</h2>

      {message && (
            <p style={{color: message.type === 'success' ? 'green' : 'red' }}>
                {message.content}
            </p>
        )}

      <form onSubmit={handleForm} encType ="multipart/form-data">
      <label>Tour Name:</label><br/>
      <input
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
            required
            />
        <br/><br/>

        <label>Description:</label><br/>
      <input
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={styles.input}
            required
            />
        <br/><br/>

        <label>Price:</label><br/>
      <input
            type="number"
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
      onClick={handleForm}
      style={styles.button}
      />
      <br></br>

    </form>
   </div>
  );
}

const styles = {
    input: {
    border:'1px solid black',
    },
    button: {
    border: '1px solid black',
    }
};