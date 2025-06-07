// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useParams } from 'react-router-dom';

// const EditTour = () => {
//   const { id } = useParams();
//   const [tour, setTour] = useState(null);
//   const [name, setName] = useState('');
//   const [description, setDescription] = useState('');
//   const [price, setPrice] = useState('');
//   const [image, setImage] = useState(null);
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     if (!id) {
//       setMessage('Invalid tour ID.');
//       return;
//     }

//     const fetchTour = async () => {
//       try {
//         const response = await axios.get(`http://localhost:5174/edit_tour/${id}`);
//         if (response.data) {
//           setTour(response.data);
//           setName(response.data.name || '');
//           setDescription(response.data.description || '');
//           setPrice(response.data.price || '');
//         }
//       } catch (error) {
//         console.error('Error fetching tour:', error);
//         setMessage('Failed to load tour data.');
//       }
//     };

//     fetchTour();
//   }, [id]);

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();

//     const formData = new FormData();
//     formData.append('name', name);
//     formData.append('description', description);
//     formData.append('price', price);

//     if (image) {
//       formData.append('tour_image', image);  // <---- Make sure field name matches multer .single()
//     }

//     try {
//       const response = await axios.post(`http://localhost:5174/edit_tour/${id}`, formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });
//       setMessage(response.data.message || 'Tour updated!');
//     } catch (error) {
//       console.error('Submit error:', error);
//       setMessage('Error updating tour.');
//     }
//   };

//   return (
//     <div>
//       <h2>Edit Tour</h2>
//       {message && <p>{message}</p>}

//       {tour ? (
//         <form onSubmit={handleFormSubmit} encType="multipart/form-data">
//           <label>Tour Name:</label>
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//           />
//           <br /><br />

//           <label>Tour Description:</label>
//           <textarea
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             required
//           />
//           <br /><br />

//           <label>Price:</label>
//           <input
//             type="text"
//             value={price}
//             onChange={(e) => setPrice(e.target.value)}
//             required
//           />
//           <br /><br />

//           {tour.image_path && (
//             <div>
//               <p>Current Image:</p>
//               <img src={`http://localhost:5174${tour.image_path}`} alt="Current Tour" width="200" />
//             </div>
//           )}

//           <label>Tour Image:</label>
//           <input
//             type="file"
//             accept="image/*"
//             onChange={(e) => setImage(e.target.files[0])}
//           />
//           <br /><br />

//           <button type="submit">Update Tour</button>
//         </form>
//       ) : (
//         <p>Loading tour details...</p>
//       )}
//     </div>
//   );
// };
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const EditTour = () => {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [placeType, setPlaceType] = useState('culture');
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
          setPlaceType(response.data.place_type || 'culture');
        }
      } catch (error) {
        console.error('Error fetching tour:', error);
        setMessage('Failed to load tour data.');
      }
    };

    fetchTour();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !description || !price || !placeType) {
      setMessage("Please fill in all required fields.");
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('place_type', placeType);
    if (image) {
      formData.append('tour_image', image);
    }

    try {
      const response = await axios.post(`http://localhost:5174/edit_tour/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage(response.data.message || 'Tour updated!');
    } catch (error) {
      console.error('Submit error:', error);
      setMessage('Error updating tour.');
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

        // Light blue background with subtle diagonal stripes pattern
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
          transition: "box-shadow 0.3s ease",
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
            <label htmlFor="name" style={{ fontWeight: 600, color: "#164d9e" }}>
              Tour Name:
            </label>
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
                transition: "border-color 0.3s ease",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#0b3d91")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#b9d4fc")}
            />

            <label htmlFor="description" style={{ fontWeight: 600, color: "#164d9e" }}>
              Description:
            </label>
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
                outlineColor: "#164d9e",
                transition: "border-color 0.3s ease",
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#0b3d91")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#b9d4fc")}
            />

            <label htmlFor="price" style={{ fontWeight: 600, color: "#164d9e" }}>
              Price:
            </label>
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
                transition: "border-color 0.3s ease",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#0b3d91")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#b9d4fc")}
            />

            <label htmlFor="place_type" style={{ fontWeight: 600, color: "#164d9e" }}>
              Place Type:
            </label>
            <select
              id="place_type"
              value={placeType}
              onChange={(e) => setPlaceType(e.target.value)}
              style={{
                padding: "12px 14px",
                borderRadius: 6,
                border: "1.5px solid #b9d4fc",
                fontSize: 16,
                outlineColor: "#164d9e",
                backgroundColor: "#fff",
                cursor: "pointer",
                transition: "border-color 0.3s ease",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#0b3d91")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#b9d4fc")}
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

            <label htmlFor="image" style={{ fontWeight: 600, color: "#164d9e" }}>
              Tour Image:
            </label>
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
                transition: "border-color 0.3s ease",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#0b3d91")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#b9d4fc")}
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
                transition: "background-color 0.3s ease, box-shadow 0.3s ease",
                userSelect: "none",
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
