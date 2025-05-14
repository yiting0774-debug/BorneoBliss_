import React from 'react';
import axios from 'axios';

function DeleteTour({ tourId, onDeleteSuccess }) {
  const handleDelete = async () => {
    try {
      const response = await axios.get(`http://localhost:5174/delete_tour?id=${tourId}`);
      alert(response.data); // Show response from backend

      if (onDeleteSuccess) {
        onDeleteSuccess(); // Inform the parent to refresh the list or show success
      }
    } catch (error) {
      console.error('Tour deletion error!', error);
      alert('Failed to delete tour.');
    }
  };

  return (
    <button onClick={handleDelete} style={{ color: 'white', backgroundColor: 'red' }}>
      Delete Tour
    </button>
  );
}

export default DeleteTour;
