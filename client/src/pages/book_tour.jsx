  import React, { useEffect, useState } from 'react';
  import axios from 'axios';
  import { useNavigate } from 'react-router-dom';
  
  export default function BookTour({ userId }) {
    const [tours, setTours] = useState([]);
    const [formData, setFormData] = useState({
      tour_id: '',
      ticket_count: '',
      check_in_date: '',
      check_out_date: '', 
      bulk_order: '',
    });
    const [registrationId, setRegistrationId] = useState(null);
    const [error, setError] = useState('');
    const [message, setMessage] = useState(null);
    const navigate = useNavigate();
  
    useEffect(() => {
        if (!userId) return;

        const fetchUserAndTours = async () => {
        try {
          const userRes = await axios.post(`http://localhost:5174/get_user_info?user_id=${userId}`);
          setRegistrationId(userRes.data.registration_id); // fixed typo: registrataion_id -> registration_id
        } catch (err) {
          setError("Failed to fetch user registration info");
        }

        try {
        const toursRes = await axios.get('http://localhost:5174/get_tours');
            setTours(res.data);
        } catch (err) {
            setError("Failed to fetch tours");
        }
    };
     fetchUserAndTours();
    }, [userId]);

    const handleChange = (e) => {
        const{name,value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(registrationId === 1 && parseInt(formData.ticket_count) > 15) {
            setError("You can only book a max of 15 ticket for personal accounts.");
            return;
        }

        try {
            const bookingData = {
                ...formData,
                user_id: userId,
                bulk_order: registrationId === 2 ? formData.bulk_order : 0,
            };

        await axios.post('http://localhost:5174/submit_booking',bookingData);
        navigate('booking_confirmation');
         } catch (err) {
            setError("Tour upload error!");
        }
    };

  return (

    <div>
      <h2>Book a Tour</h2>

      {message && (
            <p style={{color: message.type === 'success' ? 'green' : 'red' }}>
                {message.content}
            </p>
        )}

      <form onSubmit={handleSubmit}>
      <label htmlFor="tour_id">Select Tour:</label><br/>
    <select
        id="tour_id"
        name="tour_id"
        value={formData.tour_id}
        onChange={handleChange} 
        style={styles.input}
        required>
        <option value="">-- SELECT TOUR --</option>
        {tours.map(tour => (
            <option key={tour.tour_id} value={tour.tour_id}> 
                AaA {tour.name}
            </option>
        ))}
    </select><br/><br/>

        <label>Number of tickets:</label><br/>
        <input
            type="number"
            name="ticket_count"
            value={formData.ticket_count}
            onChange={handleChange}
            min="1"
            style={styles.input}
            required
            />
        <br/><br/>

        <label>Check-In Date:</label><br/>
        <input
            type="date"
            name="check_in_date"
            value={formData.check_in_date}
            onChange={handleChange}
            required
            />
        <br/><br/>

        <label>Check-Out Date:</label><br/>
        <input
            type="date"
            name="check_out_date"
            value={formData.check_out_date}
            onChange={handleChange}
            required
            />
        <br/><br/>
        
        {registrationId === 2 && (
         <>
         <label>Bulk Order Quantity</label>
         <input
         type="number"
         name="bulk_order"
         value={formData.bulk_order}
         onChange={handleChange}
         min="1"
         />
      <br></br>
      </>
      )}

      <button type="submit">Proceed to comfirmation</button>
    </form>
   </div>
  );
}

const styles ={
    input: {
        border:'1px solid black',
    }
}

