// import React, { useState } from "react";
// import axios from "axios";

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
// const handleFileChange = (e) => {
//   const file = e.target.files[0];
//   if (file) {
//     setFormData({ ...formData, image: file });
//   }
// };
// const handleSubmit = async (e) => {
//   e.preventDefault();

//   const { name, description, price, place_type, image } = formData;

//   if (!name || !description || !price || !place_type || !image) {
//     setMessage("Please fill all fields including the image.");
//     return;
//   }

//   const data = new FormData();
//   data.append('name', name);
//   data.append('description', description);
//   data.append('price', price);
//   data.append('place_type', place_type);
//   data.append('tour_image', image);  // <-- use image from state, NOT file

//   try {
//     const res = await axios.post("http://localhost:5174/add_tour", data, {
//       headers: {
//         'Content-Type': 'multipart/form-data',
//       },
//     });
//     setMessage(res.data.message);
//   } catch (error) {
//     console.error(error);
//     setMessage("Upload failed.");
//   }
// };

//   return (
//     <div>
//       <h2>Add New Tour</h2>
//       {message && <p>{message}</p>}

//       <form onSubmit={handleSubmit}>
//         <label htmlFor="name">Tour Name:</label><br />
//         <input
//           id="name"
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         /><br /><br />

//         <label htmlFor="description">Description:</label><br />
//         <textarea
//           id="description"
//           name="description"
//           value={formData.description}
//           onChange={handleChange}
//           required
//         ></textarea><br /><br />

//         <label htmlFor="price">Price:</label><br />
//         <input
//           id="price"
//           type="number"
//           name="price"
//           step="0.01"
//           value={formData.price}
//           onChange={handleChange}
//           required
//         /><br /><br />

//         <label htmlFor="place_type">Place Type:</label><br />
//         <select
//           id="place_type"
//           name="place_type"
//           value={formData.place_type}
//           onChange={handleChange}
//         >
//           <option value="culture">Culture</option>
//           <option value="nature">Nature</option>
//           <option value="adventure">Adventure</option>
//         </select><br /><br />

//         <label htmlFor="image">Tour Image:</label><br />
//         <input
//           id="image"
//           type="file"
//           name="tour_image"
//           accept="image/*"
//           onChange={handleFileChange}
//           required
//         /><br /><br />

//         <input type="submit" value="Upload Tour" />
//       </form>
//     </div>
//   );
// };

// export default AddTour;
import React, { useState } from "react";
import axios from "axios";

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
    setFormData({ ...formData, [name]: value });
  };
  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, description, price, place_type, image } = formData;

    if (!name || !description || !price || !place_type || !image) {
      setMessage("Please fill all fields including the image.");
      return;
    }

    const data = new FormData();
    data.append('name', name);
    data.append('description', description);
    data.append('price', price);
    data.append('place_type', place_type);
    data.append('tour_image', image);

    try {
      const res = await axios.post("http://localhost:5174/add_tour", data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setMessage(res.data.message);
    } catch (error) {
      console.error(error);
      setMessage("Upload failed.");
    }
  };

  return (
    <div style={{ maxWidth: 480, margin: "40px auto", padding: 20, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", background: "#fff", borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <h2 style={{ marginBottom: 16, fontSize: 28, fontWeight: "700", color: "#0b3d91", textAlign: "center" }}>Add New Tour</h2>
      
      {message && (
        <p style={{ 
          backgroundColor: "#f0f4f8", 
          borderLeft: "4px solid #007bff", 
          padding: "10px 16px", 
          color: "#164d9e",
          marginBottom: 20,
          borderRadius: 4,
          fontWeight: 500,
          textAlign: "center"
        }}>
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        
        <label htmlFor="name" style={{ fontWeight: 600, color: "#164d9e" }}>Tour Name:</label>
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
            outlineColor: "#007bff"
          }}
        />

        <label htmlFor="description" style={{ fontWeight: 600, color: "#164d9e" }}>Description:</label>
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
            outlineColor: "#007bff"
          }}
        />

        <label htmlFor="price" style={{ fontWeight: 600, color: "#164d9e" }}>Price:</label>
        <input
          id="price"
          type="number"
          name="price"
          step="0.01"
          value={formData.price}
          onChange={handleChange}
          required
          style={{
            padding: "10px 12px",
            borderRadius: 4,
            border: "1.5px solid #b9d4fc",
            fontSize: 16,
            outlineColor: "#007bff"
          }}
        />

        <label htmlFor="place_type" style={{ fontWeight: 600, color: "#164d9e" }}>Place Type:</label>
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
            cursor: "pointer"
          }}
        >
          <option value="culture">Culture</option>
          <option value="nature">Nature</option>
          <option value="adventure">Adventure</option>
        </select>

        <label htmlFor="image" style={{ fontWeight: 600, color: "#164d9e" }}>Tour Image:</label>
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
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(8, 64, 126, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#0b3d91";
              e.currentTarget.style.boxShadow = "0 6px 15px rgba(11, 61, 145, 0.3)";              }}
        >
          Upload Tour
        </button>
      </form>
    </div>
  );
};

export default AddTour;
