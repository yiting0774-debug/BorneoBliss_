// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const EditTour = () => {
//   const [tour, setTour] = useState(null);
//   const [name, setName] = useState('');
//   const [description, setDescription] = useState('');
//   const [price, setPrice] = useState('');
//   const [placeType, setPlaceType] = useState('culture');
//   const [image, setImage] = useState(null);
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     const storedId = localStorage.getItem('edit_tour_id');
//     if (!storedId) {
//       setMessage('Invalid tour ID.');
//       return;
//     }

//     const fetchTour = async () => {
//       try {
//         const response = await axios.get(`http://localhost:5174/edit_tour?tour_id=${storedId}`);
//         if (response.data) {
//           setTour(response.data);
//           setName(response.data.name || '');
//           setDescription(response.data.description || '');
//           setPrice(response.data.price || '');
//           setPlaceType(response.data.place_type || 'culture');
//         }
//       } catch (error) {
//         console.error('Error fetching tour:', error);
//         setMessage('Failed to load tour data.');
//       }
//     };

//     fetchTour();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const storedId = localStorage.getItem('edit_tour_id');

//     if (!storedId || !name || !description || !price || !placeType) {
//       setMessage("Please fill in all required fields.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append('tour_id', storedId);
//     formData.append('name', name);
//     formData.append('description', description);
//     formData.append('price', price);
//     formData.append('place_type', placeType);
//     if (image) {
//       formData.append('tour_image', image);
//     }

//     try {
//       const response = await axios.post(`http://localhost:5174/edit_tour`, formData, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       });
//       setMessage(response.data.message || 'Tour updated!');
//     } catch (error) {
//       setMessage('Error updating tour.');
//     }
//   };

//   return (
//     <div>
//       <h2>Edit Tour</h2>
//       {message && <p>{message}</p>}
//       {tour ? (
//         <form onSubmit={handleSubmit}>
//           <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
//           <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
//           <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
//           <select value={placeType} onChange={(e) => setPlaceType(e.target.value)}>
//             <option value="culture">Culture</option>
//             <option value="nature">Nature</option>
//             <option value="adventure">Adventure</option>
//           </select>
//           {tour.image_path && <img src={`http://localhost:5174${tour.image_path}`} width={200} />}
//           <input type="file" onChange={(e) => setImage(e.target.files[0])} />
//           <button type="submit">Update</button>
//         </form>
//       ) : (
//         <p>Loading tour...</p>
//       )}
//     </div>
//   );
// };

// export default EditTour;

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true
});

const EditTour = () => {
  const tour_id = localStorage.getItem('edit_tour_id');
  const [tour, setTour] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [placeType, setPlaceType] = useState('culture');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!tour_id) {
      setMessage('Invalid tour ID.');
      return;
    }

    const fetchTour = async () => {
      try {
        const response = await axios.get(`http://localhost:5174/edit_tour?tour_id=${tour_id}`);
        if (response.data) {
          setTour(response.data);
          setName(response.data.name || '');
          setDescription(response.data.description || '');
          setPrice(response.data.price || '');
          setPlaceType(response.data.place_type || 'culture');
        }
      } catch (error) {
        console.error('Error fetching tour:', error);
        setMessage('Error fetching tour.');
      }
    };

    fetchTour();
  }, [tour_id]);

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!name || !description || !price || !placeType) {
    setMessage("Please fill in all required fields.");
    return;
  }

  const formData = new FormData();
  formData.append('tour_id', tour_id);
  formData.append('name', name);
  formData.append('description', description);
  formData.append('price', price);
  formData.append('place_type', placeType);
  if (image) {
    formData.append('tour_image', image);
  }

  try {
    const response = await api.post(`/edit_tour`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    setMessage(response.data.message || 'Tour updated!');
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
    setMessage(error.response?.data?.message || 'Error updating tour.');
  }
};

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 40,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "white",
      }}
    >
      <div
        style={{
          maxWidth: 480,
          width: "100%",
          background: "white",
          borderRadius: 12,
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          padding: 32,
          boxSizing: "border-box",
          border: "1px solid #d0e6f9",
        }}
      >
        <h2
          style={{
            marginBottom: 16,
            color: "#0b3d91",
            fontWeight: "700",
            fontSize: 28,
            textAlign: "center",
            letterSpacing: "0.03em",
            userSelect: "none"
          }}
        >
          Edit Tour
        </h2>

        {message && (
          <p
            style={{
              backgroundColor: "#d9eaff",
              borderLeft: "5px solid #0b3d91",
              padding: "12px 18px",
              color: "#0a2540",
              marginBottom: 24,
              borderRadius: 6,
              fontWeight: 600,
              textAlign: "center",
              userSelect: "text",
            }}
          >
            {message}
          </p>
        )}

        {tour ? (
          <form
            onSubmit={handleSubmit}
            encType="multipart/form-data"
            style={{ display: "flex", flexDirection: "column", gap: 18 }}
          >
            <label htmlFor="name" style={{ fontWeight: 600, color: "#164d9e" }}>Tour Name:</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                padding: "12px 14px",
                borderRadius: 6,
                border: "1.5px solid #b9d4fc",
                fontSize: 16,
                outlineColor: "#164d9e",
              }}
            />

            <label htmlFor="description" style={{ fontWeight: 600, color: "#164d9e" }}>Description:</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              style={{
                padding: "12px 14px",
                borderRadius: 6,
                border: "1.5px solid #b9d4fc",
                fontSize: 16,
                resize: "vertical",
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              }}
            />

            <label htmlFor="price" style={{ fontWeight: 600, color: "#164d9e" }}>Price:</label>
            <input
              id="price"
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              style={{
                padding: "12px 14px",
                borderRadius: 6,
                border: "1.5px solid #b9d4fc",
                fontSize: 16,
                outlineColor: "#164d9e",
              }}
            />

            <label htmlFor="place_type" style={{ fontWeight: 600, color: "#164d9e" }}>Place Type:</label>
            <select
              id="place_type"
              value={placeType}
              onChange={(e) => setPlaceType(e.target.value)}
              style={{
                padding: "12px 14px",
                borderRadius: 6,
                border: "1.5px solid #b9d4fc",
                fontSize: 16,
                backgroundColor: "#fff",
                cursor: "pointer",
              }}
            >
              <option value="culture">Culture</option>
              <option value="nature">Nature</option>
              <option value="adventure">Adventure</option>
            </select>

            {tour.image_path && (
              <div style={{ textAlign: "center", marginTop: 12 }}>
                <p style={{ fontWeight: 600, color: "#164d9e", marginBottom: 8 }}>Current Image:</p>
                <img
                  src={`http://localhost:5174${tour.image_path}`}
                  alt="Current Tour"
                  style={{
                    width: 200,
                    borderRadius: 8,
                    boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
                    objectFit: "cover",
                    maxHeight: 140,
                  }}
                />
              </div>
            )}

            <label htmlFor="image" style={{ fontWeight: 600, color: "#164d9e" }}>Tour Image:</label>
            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              style={{
                fontSize: 16,
                cursor: "pointer",
                borderRadius: 6,
                border: "1.5px solid #b9d4fc",
                padding: "8px",
              }}
            />

            <button
              type="submit"
              style={{
                marginTop: 28,
                padding: "14px 0",
                borderRadius: 8,
                border: "none",
                backgroundColor: "#0b3d91",
                color: "white",
                fontSize: 18,
                fontWeight: "700",
                cursor: "pointer",
                boxShadow: "0 6px 15px rgba(11, 61, 145, 0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#08407e";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(8, 64, 126, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#0b3d91";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(11, 61, 145, 0.3)";
              }}
            >
              Update Tour
            </button>
          </form>
        ) : (
          <p style={{ textAlign: "center", color: "#164d9e", fontWeight: 600 }}>Loading tour details...</p>
        )}
      </div>
    </div>
  );
};

export default EditTour;
