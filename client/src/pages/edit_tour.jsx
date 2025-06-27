// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const api = axios.create({
//   baseURL: "http://localhost:5174",
//   withCredentials: true
// });

// const EditTour = () => {
//   const tour_id = localStorage.getItem('edit_tour_id');
//   const [tour, setTour] = useState(null);
//   const [name, setName] = useState('');
//   const [description, setDescription] = useState('');
//   const [price, setPrice] = useState('');
//   const [placeType, setPlaceType] = useState('culture');
//   const [image, setImage] = useState(null);
//   const [message, setMessage] = useState({ type: '', text: '' });

//   useEffect(() => {
//     if (!tour_id) {
//       setMessage({ type: 'error', text: 'Invalid tour ID.' });
//       return;
//     }

//     const fetchTour = async () => {
//       try {
//         const response = await axios.get(`http://localhost:5174/edit_tour?tour_id=${tour_id}`);
//         if (response.data) {
//           setTour(response.data);
//           setName(response.data.name || '');
//           setDescription(response.data.description || '');
//           setPrice(response.data.price || '');
//           setPlaceType(response.data.place_type || 'culture');
//         }
//       } catch (error) {
//         console.error('Error fetching tour:', error);
//         setMessage({ type: 'error', text: 'Error fetching tour.' });
//       }
//     };

//     fetchTour();
//   }, [tour_id]);

//   // Auto-hide the message after 3 seconds
//   useEffect(() => {
//     if (message.text) {
//       const timer = setTimeout(() => {
//         setMessage({ type: '', text: '' });
//       }, 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [message]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!name || !description || !price || !placeType) {
//       setMessage({ type: 'error', text: 'Please fill in all required fields.' });
//       return;
//     }

//     const formData = new FormData();
//     formData.append('tour_id', tour_id);
//     formData.append('name', name);
//     formData.append('description', description);
//     formData.append('price', parseInt(price, 10));
//     formData.append('place_type', placeType);
//     if (image) {
//       formData.append('tour_image', image);
//     }

//     try {
//       const response = await api.post(`/edit_tour`, formData, {
//         headers: { 'Content-Type': 'multipart/form-data' }
//       });

//       if (response.data.success) {
//         setMessage({ type: 'success', text: 'Tour updated successfully.' });
//       } else {
//         setMessage({ type: 'error', text: 'Tour update failed. Please recheck.' });
//       }
//     } catch (error) {
//       console.error('Error:', error.response?.data || error.message);
//       setMessage({ type: 'error', text: 'Error updating tour.' });
//     }
//   };
//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         padding: 40,
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//         backgroundColor: "white",
//       }}
//     >
//       {/* Floating alert */}
//       {message.text && (
//         <div
//           style={{
//             position: "fixed",
//             top: "20px",
//             left: "50%",
//             transform: "translateX(-50%)",
//             zIndex: 1050,
//             maxWidth: "600px",
//             width: "calc(100% - 40px)",
//           }}
//         >
//           <div
//             className={`alert ${
//               message.type === "success" ? "alert-success" : "alert-danger"
//             } d-flex align-items-center`}
//             role="alert"
//             style={{
//               borderRadius: "8px",
//               padding: "12px 16px",
//               fontSize: "16px",
//               fontWeight: "500",
//               boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
//             }}
//           >
//             <svg
//               className="bi flex-shrink-0 me-2"
//               width="24"
//               height="24"
//               role="img"
//               aria-label="icon"
//               style={{ marginRight: "12px" }}
//             >
//               <use
//                 xlinkHref={
//                   message.type === "success"
//                     ? "#check-circle-fill"
//                     : "#exclamation-triangle-fill"
//                 }
//               />
//             </svg>
//             <div>{message.text}</div>
//           </div>
//         </div>
//       )}

//       <div
//         style={{
//           maxWidth: 480,
//           width: "100%",
//           background: "white",
//           borderRadius: 12,
//           boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
//           padding: 32,
//           boxSizing: "border-box",
//           border: "1px solid #d0e6f9",
//         }}
//       >
//         <h2
//           style={{
//             marginBottom: 16,
//             color: "#0b3d91",
//             fontWeight: "700",
//             fontSize: 28,
//             textAlign: "center",
//             letterSpacing: "0.03em",
//             userSelect: "none",
//           }}
//         >
//           Edit Tour
//         </h2>

//         {tour ? (
//           <form
//             onSubmit={handleSubmit}
//             encType="multipart/form-data"
//             style={{ display: "flex", flexDirection: "column", gap: 18 }}
//           >
//             <label htmlFor="name" style={{ fontWeight: 600, color: "#164d9e" }}>
//               Tour Name:
//             </label>
//             <input
//               id="name"
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//               style={{
//                 padding: "12px 14px",
//                 borderRadius: 6,
//                 border: "1.5px solid #b9d4fc",
//                 fontSize: 16,
//                 outlineColor: "#164d9e",
//               }}
//             />

//             <label
//               htmlFor="description"
//               style={{ fontWeight: 600, color: "#164d9e" }}
//             >
//               Description:
//             </label>
//             <textarea
//               id="description"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               required
//               rows={4}
//               style={{
//                 padding: "12px 14px",
//                 borderRadius: 6,
//                 border: "1.5px solid #b9d4fc",
//                 fontSize: 16,
//                 resize: "vertical",
//                 fontFamily:
//                   "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//               }}
//             />

//             <label htmlFor="price" style={{ fontWeight: 600, color: "#164d9e" }}>
//               Price:
//             </label>
//             <input
//               id="price"
//               type="number"
//               min="0"
//               step="0.01"
//               value={price}
//               onChange={(e) => setPrice(e.target.value)}
//               required
//               style={{
//                 padding: "12px 14px",
//                 borderRadius: 6,
//                 border: "1.5px solid #b9d4fc",
//                 fontSize: 16,
//                 outlineColor: "#164d9e",
//               }}
//             />

//             <label
//               htmlFor="place_type"
//               style={{ fontWeight: 600, color: "#164d9e" }}
//             >
//               Place Type:
//             </label>
//             <select
//               id="place_type"
//               value={placeType}
//               onChange={(e) => setPlaceType(e.target.value)}
//               style={{
//                 padding: "12px 14px",
//                 borderRadius: 6,
//                 border: "1.5px solid #b9d4fc",
//                 fontSize: 16,
//                 backgroundColor: "#fff",
//                 cursor: "pointer",
//               }}
//             >
//               <option value="culture">Culture</option>
//               <option value="nature">Nature</option>
//               <option value="adventure">Adventure</option>
//             </select>

//             {tour.image_path && (
//               <div style={{ textAlign: "center", marginTop: 12 }}>
//                 <p
//                   style={{
//                     fontWeight: 600,
//                     color: "#164d9e",
//                     marginBottom: 8,
//                   }}
//                 >
//                   Current Image:
//                 </p>
//                 <img
//                   src={`http://localhost:5174/uploads/${tour.image_path}`}
//                   alt="Current Tour"
//                   style={{
//                     width: 400,
//                     borderRadius: 8,
//                     boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
//                     objectFit: "cover",
//                     maxHeight: 400,
//                   }}
//                 />
//               </div>
//             )}

//             <label htmlFor="image" style={{ fontWeight: 600, color: "#164d9e" }}>
//               Tour Image:
//             </label>
//             <input
//               id="image"
//               type="file"
//               accept="image/*"
//               onChange={(e) => setImage(e.target.files[0])}
//               style={{
//                 fontSize: 16,
//                 cursor: "pointer",
//                 borderRadius: 6,
//                 border: "1.5px solid #b9d4fc",
//                 padding: "8px",
//               }}
//             />

//             <button
//               type="submit"
//               style={{
//                 marginTop: 28,
//                 padding: "14px 0",
//                 borderRadius: 8,
//                 border: "none",
//                 backgroundColor: "#0b3d91",
//                 color: "white",
//                 fontSize: 18,
//                 fontWeight: "700",
//                 cursor: "pointer",
//                 boxShadow: "0 6px 15px rgba(11, 61, 145, 0.3)",
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.backgroundColor = "#08407e";
//                 e.currentTarget.style.boxShadow =
//                   "0 8px 20px rgba(8, 64, 126, 0.5)";
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.backgroundColor = "#0b3d91";
//                 e.currentTarget.style.boxShadow =
//                   "0 6px 15px rgba(11, 61, 145, 0.3)";
//               }}
//             >
//               Update Tour
//             </button>
//           </form>
//         ) : (
//           <p
//             style={{
//               textAlign: "center",
//               color: "#164d9e",
//               fontWeight: 600,
//             }}
//           >
//             Loading tour details...
//           </p>
//         )}
//       </div>

//       {/* SVG icons */}
//       <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
//         <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
//             0 0 0-1.08.022L7.477 9.417 5.384 
//             7.323a.75.75 0 0 0-1.06 
//             1.06L6.97 11.03a.75.75 0 0 0 
//             1.079-.02l3.992-4.99a.75.75 0 0 
//             0-.01-1.05z" />
//         </symbol>
//         <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
//             0L.165 13.233c-.457.778.091 
//             1.767.98 1.767h13.713c.889 0 
//             1.438-.99.98-1.767L8.982 
//             1.566zM8 5c.535 0 .954.462.9.995l-.35 
//             3.507a.552.552 0 0 1-1.1 
//             0L7.1 5.995A.905.905 0 0 1 8 
//             5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
//         </symbol>
//       </svg>

//       {/* ✅ ALERT STYLE FIX */}
//       <style>{`
//         .alert.d-flex.align-items-center {
//           display: flex;
//           flex-direction: row;
//           align-items: center;
//           gap: 12px;
//         }

//         .alert-success {
//           background-color: #d1e7dd;
//           color: #0f5132;
//           border: 1px solid #badbcc;
//         }

//         .alert-danger {
//           background-color: #f8d7da;
//           color: #842029;
//           border: 1px solid #f5c2c7;
//         }

//         .alert svg {
//           flex-shrink: 0;
//         }
//       `}</style>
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
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (!tour_id) {
      setMessage({ type: 'error', text: 'Invalid tour ID.' });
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
        setMessage({ type: 'error', text: 'Error fetching tour.' });
      }
    };

    fetchTour();
  }, [tour_id]);

  // Auto-hide the message after 3 seconds
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !description || !price || !placeType) {
      setMessage({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }

    const formData = new FormData();
    formData.append('tour_id', tour_id);
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', parseInt(price, 10));
    formData.append('place_type', placeType);
    if (image) formData.append('tour_image', image); 

    try {
      const response = await api.post(`/edit_tour`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.success) {
        setMessage({ type: 'success', text: 'Tour updated successfully.' });
      } else {
        setMessage({ type: 'error', text: 'Tour update failed. Please recheck.' });
      }
    } catch (error) {
      console.error('Error:', error.response?.data || error.message);
      setMessage({ type: 'error', text: 'Error updating tour.' });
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
      {/* Floating alert */}
      {message.text && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1050,
            maxWidth: "600px",
            width: "calc(100% - 40px)",
          }}
        >
          <div
            className={`alert ${
              message.type === "success" ? "alert-success" : "alert-danger"
            } d-flex align-items-center`}
            role="alert"
            style={{
              borderRadius: "8px",
              padding: "12px 16px",
              fontSize: "16px",
              fontWeight: "500",
              boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
            }}
          >
            <svg
              className="bi flex-shrink-0 me-2"
              width="24"
              height="24"
              role="img"
              aria-label="icon"
              style={{ marginRight: "12px" }}
            >
              <use
                xlinkHref={
                  message.type === "success"
                    ? "#check-circle-fill"
                    : "#exclamation-triangle-fill"
                }
              />
            </svg>
            <div>{message.text}</div>
          </div>
        </div>
      )}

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
            userSelect: "none",
          }}
        >
          Edit Tour
        </h2>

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
              }}
            />

            <label
              htmlFor="description"
              style={{ fontWeight: 600, color: "#164d9e" }}
            >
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
                fontFamily:
                  "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              }}
            />

            <label htmlFor="price" style={{ fontWeight: 600, color: "#164d9e" }}>
              Price:
            </label>
            <input
              id="price"
              type="number"
              min="0"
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

            <label
              htmlFor="place_type"
              style={{ fontWeight: 600, color: "#164d9e" }}
            >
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
                <p
                  style={{
                    fontWeight: 600,
                    color: "#164d9e",
                    marginBottom: 8,
                  }}
                >
                  Current Image:
                </p>
                <img
                  src={`http://localhost:5174/uploads/${tour.image_path}`}
                  alt="Current Tour"
                  style={{
                    width: 400,
                    borderRadius: 8,
                    boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
                    objectFit: "cover",
                    maxHeight: 400,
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
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(8, 64, 126, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#0b3d91";
                e.currentTarget.style.boxShadow =
                  "0 6px 15px rgba(11, 61, 145, 0.3)";
              }}
            >
              Update Tour
            </button>
          </form>
        ) : (
          <p
            style={{
              textAlign: "center",
              color: "#164d9e",
              fontWeight: 600,
            }}
          >
            Loading tour details...
          </p>
        )}
      </div>

      {/* SVG icons */}
      <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
        <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
          <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
            0 0 0-1.08.022L7.477 9.417 5.384 
            7.323a.75.75 0 0 0-1.06 
            1.06L6.97 11.03a.75.75 0 0 0 
            1.079-.02l3.992-4.99a.75.75 0 0 
            0-.01-1.05z" />
        </symbol>
        <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
          <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
            0L.165 13.233c-.457.778.091 
            1.767.98 1.767h13.713c.889 0 
            1.438-.99.98-1.767L8.982 
            1.566zM8 5c.535 0 .954.462.9.995l-.35 
            3.507a.552.552 0 0 1-1.1 
            0L7.1 5.995A.905.905 0 0 1 8 
            5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
        </symbol>
      </svg>

      {/* ✅ ALERT STYLE FIX */}
      <style>{`
        .alert.d-flex.align-items-center {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 12px;
        }

        .alert-success {
          background-color: #d1e7dd;
          color: #0f5132;
          border: 1px solid #badbcc;
        }

        .alert-danger {
          background-color: #f8d7da;
          color: #842029;
          border: 1px solid #f5c2c7;
        }

        .alert svg {
          flex-shrink: 0;
        }
      `}</style>
    </div>
  );
};

export default EditTour;