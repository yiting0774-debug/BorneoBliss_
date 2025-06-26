// import React, { useState } from "react";
// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5174",
//   withCredentials: true
// });

// const AddTour = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     price: '',
//     place_type: 'culture',
//     image: '', 
//   });

//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };
  
//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setFormData({ ...formData, image: file });
//     }
//   };
  
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const { name, description, price, place_type, image } = formData;

//     if (!name || !description || !price || !place_type || !image) {
//       setMessage("Please fill all fields including the image.");
//       return;
//     }

//     const data = new FormData();
//     data.append('name', name);
//     data.append('description', description);
//     data.append('price', price);
//     data.append('place_type', place_type);
//     data.append('tour_image', image);

//     try {
//       const res = await axios.post("http://localhost:5174/add_tour", data, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });
//       setMessage(res.data.message);
//     } catch (error) {
//       console.error(error);
//       setMessage("Upload failed.");
//     }
//   };

//   return (
//     <div style={{ maxWidth: 480, margin: "40px auto", padding: 20, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", background: "#fff", borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
//       <h2 style={{ marginBottom: 16, fontSize: 28, fontWeight: "700", color: "#0b3d91", textAlign: "center" }}>Add New Tour</h2>
      
//      {message && (
//         <div style={{
//           position: "fixed",
//           top: "20px",
//           left: "50%",
//           transform: "translateX(-50%)",
//           zIndex: 1050,
//           maxWidth: "600px",
//           width: "calc(100% - 40px)"
//         }}>
//           <div className={`alert ${message.toLowerCase().includes('successfully') ? 'alert-success' : 'alert-danger'} d-flex align-items-center`} role="alert">
//             <svg className="bi flex-shrink-0 me-2" width="24" height="24" role="img" aria-label="icon">
//               <use xlinkHref={message.toLowerCase().includes('successfully') ? "#check-circle-fill" : "#exclamation-triangle-fill"} />
//             </svg>
//             <div>
//               {message.toLowerCase().includes('successfully')
//                 ? "Tour added successfully."
//                 : "Tour added unsuccessfully. Please recheck."}
//             </div>
//           </div>
//         </div>
//       )}

//       <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        
//         <label htmlFor="name" style={{ fontWeight: 600, color: "#164d9e" }}>Tour Name:</label>
//         <input
//           id="name"
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//           style={{
//             padding: "10px 12px",
//             borderRadius: 4,
//             border: "1.5px solid #b9d4fc",
//             fontSize: 16,
//             outlineColor: "#007bff"
//           }}
//         />

//         <label htmlFor="description" style={{ fontWeight: 600, color: "#164d9e" }}>Description:</label>
//         <textarea
//           id="description"
//           name="description"
//           value={formData.description}
//           onChange={handleChange}
//           required
//           rows={4}
//           style={{
//             padding: "10px 12px",
//             borderRadius: 4,
//             border: "1.5px solid #b9d4fc",
//             fontSize: 16,
//             resize: "vertical",
//             outlineColor: "#007bff"
//           }}
//         />

//         <label htmlFor="price" style={{ fontWeight: 600, color: "#164d9e" }}>Price:</label>
//         <input
//           id="price"
//           type="number"
//           name="price"
//           min="0"
//           value={formData.price}
//           onChange={handleChange}
//           required
//           style={{
//             padding: "10px 12px",
//             borderRadius: 4,
//             border: "1.5px solid #b9d4fc",
//             fontSize: 16,
//             outlineColor: "#007bff"
//           }}
//         />

//         <label htmlFor="place_type" style={{ fontWeight: 600, color: "#164d9e" }}>Place Type:</label>
//         <select
//           id="place_type"
//           name="place_type"
//           value={formData.place_type}
//           onChange={handleChange}
//           style={{
//             padding: "10px 12px",
//             borderRadius: 4,
//             border: "1.5px solid #b9d4fc",
//             fontSize: 16,
//             outlineColor: "#007bff",
//             backgroundColor: "#fff",
//             cursor: "pointer"
//           }}
//         >
//           <option value="culture">Culture</option>
//           <option value="nature">Nature</option>
//           <option value="adventure">Adventure</option>
//         </select>

//         <label htmlFor="image" style={{ fontWeight: 600, color: "#164d9e" }}>Tour Image:</label>
//         <input
//           id="image"
//           type="file"
//           name="tour_image"
//           accept="image/*"
//           onChange={handleFileChange}
//           required
//           style={{
//             fontSize: 16,
//             cursor: "pointer",
//             borderRadius: 6,
//             border: "1.5px solid #b9d4fc",
//             padding: "8px",
//             transition: "border-color 0.3s ease",
//           }}
//             onFocus={(e) => (e.currentTarget.style.borderColor = "#0b3d91")}
//             onBlur={(e) => (e.currentTarget.style.borderColor = "#b9d4fc")}
//         />

//         <button 
//           type="submit"
//           style={{
//             marginTop: 20,
//             padding: "12px 0",
//             borderRadius: 6,
//             border: "none",
//             backgroundColor: "#0b3d91",
//             color: "white",
//             fontSize: 18,
//             fontWeight: "700",
//             cursor: "pointer",
//             boxShadow: "0 6px 15px rgba(11, 61, 145, 0.3)",
//             transition: "background-color 0.3s ease, box-shadow 0.3s ease",
//           }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.backgroundColor = "#08407e";
//               e.currentTarget.style.boxShadow = "0 8px 20px rgba(8, 64, 126, 0.5)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.backgroundColor = "#0b3d91";
//               e.currentTarget.style.boxShadow = "0 6px 15px rgba(11, 61, 145, 0.3)";              }}
//         >
//           Upload Tour
//         </button>
//       </form>
//       <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
//         <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
//             0 0 0-1.08.022L7.477 9.417 5.384 
//             7.323a.75.75 0 0 0-1.06 
//             1.06L6.97 11.03a.75.75 0 0 0 
//             1.079-.02l3.992-4.99a.75.75 0 0 
//             0-.01-1.05z"/>
//         </symbol>
//         <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
//             0L.165 13.233c-.457.778.091 
//             1.767.98 1.767h13.713c.889 0 
//             1.438-.99.98-1.767L8.982 
//             1.566zM8 5c.535 0 .954.462.9.995l-.35 
//             3.507a.552.552 0 0 1-1.1 
//             0L7.1 5.995A.905.905 0 0 1 8 
//             5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
//         </symbol>
//       </svg>
//     </div>
//   );
// };

// export default AddTour;
import React, { useState } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true
});

const AddTour = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    place_type: 'culture',
    image: '', 
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (message) setMessage(""); // clear alert on input change
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
      if (message) setMessage(""); // clear alert on file input
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); // clear any previous message

    const { name, description, price, place_type, image } = formData;

    if (!name || !description || !price || !place_type || !image) {
      setMessage("❌ Please fill all fields including the image.");
      return;
    }

    const data = new FormData();
    data.append('name', name);
    data.append('description', description);
    data.append('price', price);
    data.append('place_type', place_type);
    data.append('tour_image', image);

    try {
      const res = await api.post("/add_tour", data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setMessage(res.data.message || "✅ Tour added successfully.");

      setFormData({
        name: '',
        description: '',
        price: '',
        place_type: 'culture',
        image: ''
      });
    } catch (error) {
      console.error(error);
      setMessage("❌ Upload failed.");
    }
  };

  return (
    <div
      style={{
        maxWidth: 480,
        margin: "40px auto",
        padding: 20,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          marginBottom: 16,
          fontSize: 28,
          fontWeight: "700",
          color: "#0b3d91",
          textAlign: "center",
        }}
      >
        Add New Tour
      </h2>

      {message && (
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
              message.toLowerCase().includes("successfully")
                ? "alert-success"
                : "alert-danger"
            } d-flex align-items-center`}
            role="alert"
          >
            <svg
              className="bi flex-shrink-0 me-2"
              width="24"
              height="24"
              role="img"
              aria-label="icon"
            >
              <use
                xlinkHref={
                  message.toLowerCase().includes("successfully")
                    ? "#check-circle-fill"
                    : "#exclamation-triangle-fill"
                }
              />
            </svg>
            <div>
              {message.toLowerCase().includes("successfully")
                ? "Tour added successfully."
                : "Tour added unsuccessfully. Please recheck."}
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 16 }}
      >
        <label htmlFor="name" style={{ fontWeight: 600, color: "#164d9e" }}>
          Tour Name:
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{
            padding: "10px 12px",
            borderRadius: 4,
            border: "1.5px solid #b9d4fc",
            fontSize: 16,
            outlineColor: "#007bff",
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
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows={4}
          style={{
            padding: "10px 12px",
            borderRadius: 4,
            border: "1.5px solid #b9d4fc",
            fontSize: 16,
            resize: "vertical",
            outlineColor: "#007bff",
          }}
        />

        <label htmlFor="price" style={{ fontWeight: 600, color: "#164d9e" }}>
          Price:
        </label>
        <input
          id="price"
          type="number"
          name="price"
          min="0"
          value={formData.price}
          onChange={handleChange}
          required
          style={{
            padding: "10px 12px",
            borderRadius: 4,
            border: "1.5px solid #b9d4fc",
            fontSize: 16,
            outlineColor: "#007bff",
          }}
        />

        <label htmlFor="place_type" style={{ fontWeight: 600, color: "#164d9e" }}>
          Place Type:
        </label>
        <select
          id="place_type"
          name="place_type"
          value={formData.place_type}
          onChange={handleChange}
          style={{
            padding: "10px 12px",
            borderRadius: 4,
            border: "1.5px solid #b9d4fc",
            fontSize: 16,
            outlineColor: "#007bff",
            backgroundColor: "#fff",
            cursor: "pointer",
          }}
        >
          <option value="culture">Culture</option>
          <option value="nature">Nature</option>
          <option value="adventure">Adventure</option>
        </select>

        <label htmlFor="image" style={{ fontWeight: 600, color: "#164d9e" }}>
          Tour Image:
        </label>
        <input
          id="image"
          type="file"
          name="tour_image"
          accept="image/*"
          onChange={handleFileChange}
          required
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
            marginTop: 20,
            padding: "12px 0",
            borderRadius: 6,
            border: "none",
            backgroundColor: "#0b3d91",
            color: "white",
            fontSize: 18,
            fontWeight: "700",
            cursor: "pointer",
            boxShadow: "0 6px 15px rgba(11, 61, 145, 0.3)",
            transition: "background-color 0.3s ease, box-shadow 0.3s ease",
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
          Upload Tour
        </button>
      </form>

      {/* SVG Icon Definitions */}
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

      {/* CSS Styling for Alert */}
      <style>{`
        .alert.d-flex.align-items-center {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 12px 16px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 500;
          box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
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

export default AddTour;