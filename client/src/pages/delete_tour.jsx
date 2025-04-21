import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function DeleteTour({tourId, onDeleteSuccess}) {
    const handleDelete = async () => {

    try {
        const response = await axios.get(`http://localhost:5174/delete_tour?id=${tourId}`);
        alert (response.data);
        
        if (onDeleteSuccess){
            onDeleteSuccess();
        }
    }catch (error) {
            console.error ( 'Tour upload error!',error);
            alert('Failed to delete tour.');
        }
    };

    return (
        <button onClick={handleDelete} style = {{color: 'white', backgroundColor:'red'}}>
        Delete Tour </button>
    );
}

export default DeleteTour;