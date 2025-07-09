// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const api = axios.create({
//   baseURL: "http://localhost:5174",
//   withCredentials: true,
// });

// export default function AddDiscount() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     discount_name: "",
//     discount_type: "fixed",
//     discount_value: "",
//     promo_code: "",
//     package_id: "",
//     valid_from: "",
//     valid_to: "",
//     is_active: true,
//     code_required: false,
//   });

//   const [packages, setPackages] = useState([]);
//   const [message, setMessage] = useState({ text: "", type: "" });

//   useEffect(() => {
//     fetchPackages();
//   }, []);

//   useEffect(() => {
//     let timer;
//     if (message.text) {
//       timer = setTimeout(() => {
//         setMessage({ text: "", type: "" });
//       }, 3000);
//     }
//     return () => clearTimeout(timer);
//   }, [message.text]);

//   const fetchPackages = async () => {
//     try {
//       const response = await api.get("/get_packages_for_discount");
//       if (response.data.success) {
//         setPackages(response.data.packages);
//       } else {
//         setMessage({ text: "❌ Failed to load packages.", type: "error" });
//       }
//     } catch (err) {
//       console.error("Fetch Packages Error:", err);
//       setMessage({
//         text: "❌ Error loading packages. Check console for details.",
//         type: "error",
//       });
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//     if (message.text) setMessage({ text: "", type: "" });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage({ text: "", type: "" });

//     const {
//       discount_name,
//       discount_type,
//       discount_value,
//       promo_code,
//       package_id,
//       valid_from,
//       valid_to,
//       code_required,
//     } = formData;

//     if (
//       !discount_name ||
//       !discount_type ||
//       !discount_value ||
//       !valid_from ||
//       !valid_to
//     ) {
//       setMessage({ text: "❌ All fields are required.", type: "error" });
//       return;
//     }

//     if (code_required && !promo_code) {
//       setMessage({
//         text: "❌ Promo code is required when 'Code Required' is checked.",
//         type: "error",
//       });
//       return;
//     }

//     const fromDate = new Date(valid_from);
//     const toDate = new Date(valid_to);
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);

//     if (fromDate < today) {
//       setMessage({
//         text: "❌ Valid from date cannot be in the past.",
//         type: "error",
//       });
//       return;
//     }

//     if (toDate < fromDate) {
//       setMessage({
//         text: "❌ Valid to date cannot be before valid from date.",
//         type: "error",
//       });
//       return;
//     }

//     const numericValue = parseFloat(discount_value);
//     if (numericValue <= 0) {
//       setMessage({
//         text: "❌ Discount value must be greater than 0.",
//         type: "error",
//       });
//       return;
//     }

//     if (
//       discount_type === "percentage" &&
//       (numericValue < 0 || numericValue > 100)
//     ) {
//       setMessage({
//         text: "❌ Percentage discount must be between 0 and 100.",
//         type: "error",
//       });
//       return;
//     }

//     try {
//       const response = await api.post("/add_discount", {
//         discount_name,
//         discount_type,
//         discount_value: numericValue,
//         promo_code: code_required ? promo_code : null,
//         package_id: package_id || null,
//         valid_from,
//         valid_to,
//         is_active: formData.is_active ? 1 : 0,
//         code_required: formData.code_required ? 1 : 0,
//       });

//       setMessage({
//         text: `✅ ${response.data.message || "Discount added successfully!"}`,
//         type: "success",
//       });

//       setFormData({
//         discount_name: "",
//         discount_type: "fixed",
//         discount_value: "",
//         promo_code: "",
//         package_id: "",
//         valid_from: "",
//         valid_to: "",
//         is_active: true,
//         code_required: false,
//       });

//       setTimeout(() => navigate("/ManageDiscount"), 1500);
//     } catch (err) {
//       setMessage({
//         text: `❌ ${
//           err.response?.data?.message || "Server error. Please try again."
//         }`,
//         type: "error",
//       });
//     }
//   };

//   return (
//     <div style={containerStyle}>
//       <h2 style={headerStyle}>Add New Discount</h2>

//       {message.text && (
//         <div style={messageContainerStyle}>
//           <div
//             style={{
//               ...messageStyle,
//               backgroundColor:
//                 message.type === "success" ? "#d1e7dd" : "#f8d7da",
//               color: message.type === "success" ? "#0f5132" : "#842029",
//             }}
//           >
//             <svg width="24" height="24" style={{ flexShrink: 0 }}>
//               <use
//                 xlinkHref={
//                   message.type === "success"
//                     ? "#check-circle-fill"
//                     : "#exclamation-triangle-fill"
//                 }
//               />
//             </svg>
//             <span>{message.text}</span>
//           </div>
//         </div>
//       )}

//       <form onSubmit={handleSubmit} style={formStyle}>
//         <label htmlFor="discount_name" style={labelStyle}>
//           Discount Name:
//         </label>
//         <input
//           id="discount_name"
//           type="text"
//           name="discount_name"
//           value={formData.discount_name}
//           onChange={handleChange}
//           required
//           style={inputStyle}
//         />

//         <div style={{ marginBottom: 16 }}>
//           <label style={labelStyle}>Discount Type:</label>
//           <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
//             <label style={radioLabelStyle}>
//               <input
//                 type="radio"
//                 name="discount_type"
//                 value="fixed"
//                 checked={formData.discount_type === "fixed"}
//                 onChange={handleChange}
//                 style={radioInputStyle}
//               />
//               Fixed Amount (RM)
//             </label>
//             <label style={radioLabelStyle}>
//               <input
//                 type="radio"
//                 name="discount_type"
//                 value="percentage"
//                 checked={formData.discount_type === "percentage"}
//                 onChange={handleChange}
//                 style={radioInputStyle}
//               />
//               Percentage (%)
//             </label>
//           </div>
//         </div>

//         <label htmlFor="discount_value" style={labelStyle}>
//           {formData.discount_type === "percentage"
//             ? "Discount Percentage"
//             : "Discount Amount (RM)"}
//         </label>
//         <input
//           id="discount_value"
//           type="number"
//           name="discount_value"
//           value={formData.discount_value}
//           onChange={handleChange}
//           placeholder={
//             formData.discount_type === "percentage"
//               ? "e.g. 20 for 20%"
//               : "e.g. 50 for RM50"
//           }
//           required
//           style={inputStyle}
//           min="0"
//           step={formData.discount_type === "percentage" ? "1" : "0.01"}
//         />

//         <label style={checkboxLabelStyle}>
//           <input
//             type="checkbox"
//             name="code_required"
//             checked={formData.code_required}
//             onChange={handleChange}
//             style={checkboxInputStyle}
//           />
//           Code Required
//         </label>

//         {formData.code_required && (
//           <>
//             <label htmlFor="promo_code" style={labelStyle}>
//               Promo Code:
//             </label>
//             <input
//               id="promo_code"
//               type="text"
//               name="promo_code"
//               value={formData.promo_code}
//               onChange={handleChange}
//               style={inputStyle}
//               placeholder="e.g. SUMMER20"
//             />
//           </>
//         )}

//         <label htmlFor="package_id" style={labelStyle}>
//           Select Package:
//         </label>
//         <select
//           id="package_id"
//           name="package_id"
//           value={formData.package_id}
//           onChange={handleChange}
//           style={inputStyle}
//         >
//           <option value="">-- Choose a Package --</option>
//           {packages.map((pkg) => (
//             <option key={pkg.package_id} value={pkg.package_id}>
//               {pkg.name}
//             </option>
//           ))}
//         </select>

//         <label htmlFor="valid_from" style={labelStyle}>
//           Valid From:
//         </label>
//         <input
//           id="valid_from"
//           type="date"
//           name="valid_from"
//           value={formData.valid_from}
//           onChange={handleChange}
//           required
//           style={inputStyle}
//           min={new Date().toISOString().split("T")[0]}
//         />

//         <label htmlFor="valid_to" style={labelStyle}>
//           Valid To:
//         </label>
//         <input
//           id="valid_to"
//           type="date"
//           name="valid_to"
//           value={formData.valid_to}
//           onChange={handleChange}
//           required
//           style={inputStyle}
//           min={formData.valid_from || new Date().toISOString().split("T")[0]}
//         />

//         <label style={checkboxLabelStyle}>
//           <input
//             type="checkbox"
//             name="is_active"
//             checked={formData.is_active}
//             onChange={handleChange}
//             style={checkboxInputStyle}
//           />
//           Active Discount
//         </label>

//         <div style={buttonGroupStyle}>
//           <button type="submit" style={submitButtonStyle}>
//             Add Discount
//           </button>
//           <button
//             type="button"
//             onClick={() => navigate("/manage_discounts")}
//             style={cancelButtonStyle}
//           >
//             Cancel
//           </button>
//         </div>
//       </form>

//       <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
//         <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
//         </symbol>
//         <symbol
//           id="exclamation-triangle-fill"
//           fill="currentColor"
//           viewBox="0 0 16 16"
//         >
//           <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
//         </symbol>
//       </svg>
//     </div>
//   );
// }

// const containerStyle = {
//   maxWidth: 480,
//   margin: "40px auto",
//   padding: 20,
//   fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//   background: "#fff",
//   borderRadius: 8,
//   boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
// };

// const headerStyle = {
//   marginBottom: 16,
//   fontSize: 28,
//   fontWeight: "700",
//   color: "#0b3d91",
//   textAlign: "center",
// };

// const formStyle = {
//   display: "flex",
//   flexDirection: "column",
//   gap: 16,
// };

// const labelStyle = {
//   fontWeight: 600,
//   color: "#164d9e",
//   fontSize: 14,
// };

// const inputStyle = {
//   padding: "10px 12px",
//   borderRadius: 4,
//   border: "1.5px solid #b9d4fc",
//   fontSize: 16,
//   outlineColor: "#007bff",
//   width: "100%",
//   boxSizing: "border-box",
// };

// const radioLabelStyle = {
//   display: "flex",
//   alignItems: "center",
//   gap: 8,
//   fontSize: 14,
//   cursor: "pointer",
// };

// const radioInputStyle = {
//   margin: 0,
//   cursor: "pointer",
// };

// const checkboxLabelStyle = {
//   display: "flex",
//   alignItems: "center",
//   gap: 8,
//   fontSize: 14,
//   cursor: "pointer",
//   fontWeight: 600,
//   color: "#164d9e",
// };

// const checkboxInputStyle = {
//   margin: 0,
//   cursor: "pointer",
//   width: 16,
//   height: 16,
// };

// const buttonGroupStyle = {
//   display: "flex",
//   gap: 16,
//   marginTop: 20,
// };

// const submitButtonStyle = {
//   flex: 1,
//   padding: "12px 0",
//   borderRadius: 6,
//   border: "none",
//   backgroundColor: "#0b3d91",
//   color: "white",
//   fontSize: 16,
//   fontWeight: "700",
//   cursor: "pointer",
//   boxShadow: "0 6px 15px rgba(11, 61, 145, 0.3)",
//   transition: "background-color 0.3s ease, box-shadow 0.3s ease",
// };

// const cancelButtonStyle = {
//   flex: 1,
//   padding: "12px 0",
//   borderRadius: 6,
//   border: "none",
//   backgroundColor: "#6c757d",
//   color: "white",
//   fontSize: 16,
//   fontWeight: "700",
//   cursor: "pointer",
//   transition: "background-color 0.3s ease",
// };

// const messageContainerStyle = {
//   position: "fixed",
//   top: "20px",
//   left: "50%",
//   transform: "translateX(-50%)",
//   zIndex: 1050,
//   maxWidth: "600px",
//   width: "calc(100% - 40px)",
// };

// const messageStyle = {
//   borderRadius: "8px",
//   padding: "12px 16px",
//   fontSize: "16px",
//   fontWeight: "500",
//   display: "flex",
//   alignItems: "center",
//   gap: "12px",
//   boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
// };

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

export default function AddDiscount() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    discount_name: "",
    discount_type: "fixed",
    discount_value: "",
    promo_code: "",
    package_id: "",
    valid_from: "",
    valid_to: "",
    is_active: true,
    code_required: false,
  });

  const [packages, setPackages] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    fetchPackages();
  }, []);

  useEffect(() => {
    let timer;
    if (message.text) {
      timer = setTimeout(() => {
        setMessage({ text: "", type: "" });
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [message.text]);

  const fetchPackages = async () => {
    try {
      const response = await api.get("/get_packages_for_discount");
      if (response.data.success) {
        setPackages(response.data.packages);
      } else {
        setMessage({ text: " Failed to load packages.", type: "error" });
      }
    } catch (err) {
      console.error("Fetch Packages Error:", err);
      setMessage({
        text: " Error loading packages. Check console for details.",
        type: "error",
      });
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (message.text) setMessage({ text: "", type: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    const {
      discount_name,
      discount_type,
      discount_value,
      promo_code,
      package_id,
      valid_from,
      valid_to,
      code_required,
    } = formData;

    if (
      !discount_name ||
      !discount_type ||
      !discount_value ||
      !valid_from ||
      !valid_to
    ) {
      setMessage({ text: "All fields are required.", type: "error" });
      return;
    }

    if (code_required && !promo_code) {
      setMessage({
        text: "Promo code is required when 'Code Required' is checked.",
        type: "error",
      });
      return;
    }

    const fromDate = new Date(valid_from);
    const toDate = new Date(valid_to);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (fromDate < today) {
      setMessage({
        text: "Valid from date cannot be in the past.",
        type: "error",
      });
      return;
    }

    if (toDate < fromDate) {
      setMessage({
        text: "Valid to date cannot be before valid from date.",
        type: "error",
      });
      return;
    }

    const numericValue = parseFloat(discount_value);
    if (numericValue <= 0) {
      setMessage({
        text: "Discount value must be greater than 0.",
        type: "error",
      });
      return;
    }

    if (
      discount_type === "percentage" &&
      (numericValue < 0 || numericValue > 100)
    ) {
      setMessage({
        text: "Percentage discount must be between 0 and 100.",
        type: "error",
      });
      return;
    }

    try {
      const response = await api.post("/add_discount", {
        discount_name,
        discount_type,
        discount_value: numericValue,
        promo_code: code_required ? promo_code : null,
        package_id: package_id || null,
        valid_from,
        valid_to,
        is_active: formData.is_active ? 1 : 0,
        code_required: formData.code_required ? 1 : 0,
      });

      setMessage({
        text: `${response.data.message || "Discount added successfully!"}`,
        type: "success",
      });

      setFormData({
        discount_name: "",
        discount_type: "fixed",
        discount_value: "",
        promo_code: "",
        package_id: "",
        valid_from: "",
        valid_to: "",
        is_active: true,
        code_required: false,
      });

      setTimeout(() => navigate("/ManageDiscount"), 1500);
    } catch (err) {
      setMessage({
        text: ` ${
          err.response?.data?.message || "Server error. Please try again."
        }`,
        type: "error",
      });
    }
  };

  // Styles
  const containerStyle = {
    maxWidth: 480,
    margin: "40px auto",
    padding: 20,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background: "#fff",
    borderRadius: 8,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    position: "relative", // Added for absolute positioning
  };

  const headerStyle = {
    marginBottom: 16,
    fontSize: 28,
    fontWeight: "700",
    color: "#0b3d91",
    textAlign: "center",
    paddingRight: 32, // Added space for close button
  };

  const closeButtonStyle = {
    position: "absolute",
    top: 12,
    right: 12,
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 6,
    borderRadius: "50%",
    width: 32,
    height: 32,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s ease",
    ":hover": {
      backgroundColor: "#f0f0f0",
    },
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  };

  const labelStyle = {
    fontWeight: 600,
    color: "#164d9e",
    fontSize: 14,
  };

  const inputStyle = {
    padding: "10px 12px",
    borderRadius: 4,
    border: "1.5px solid #b9d4fc",
    fontSize: 16,
    outlineColor: "#007bff",
    width: "100%",
    boxSizing: "border-box",
  };

  const radioLabelStyle = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 14,
    cursor: "pointer",
  };

  const radioInputStyle = {
    margin: 0,
    cursor: "pointer",
  };

  const checkboxLabelStyle = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 14,
    cursor: "pointer",
    fontWeight: 600,
    color: "#164d9e",
  };

  const checkboxInputStyle = {
    margin: 0,
    cursor: "pointer",
    width: 16,
    height: 16,
  };

  const buttonGroupStyle = {
    display: "flex",
    gap: 16,
    marginTop: 20,
  };

  const submitButtonStyle = {
    flex: 1,
    padding: "12px 0",
    borderRadius: 6,
    border: "none",
    backgroundColor: "#0b3d91",
    color: "white",
    fontSize: 16,
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 6px 15px rgba(11, 61, 145, 0.3)",
    transition: "background-color 0.3s ease, box-shadow 0.3s ease",
  };

  const cancelButtonStyle = {
    flex: 1,
    padding: "12px 0",
    borderRadius: 6,
    border: "none",
    backgroundColor: "#6c757d",
    color: "white",
    fontSize: 16,
    fontWeight: "700",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  };

  const messageContainerStyle = {
    position: "fixed",
    top: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 1050,
    maxWidth: "600px",
    width: "calc(100% - 40px)",
  };

  const messageStyle = {
    borderRadius: "8px",
    padding: "12px 16px",
    fontSize: "16px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
  };

  return (
    <div style={containerStyle}>
      {/* Close (X) Button */}
      <button
        onClick={() => navigate(-1)}
        style={closeButtonStyle}
        aria-label="Close"
      >
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#666"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <h2 style={headerStyle}>Add New Discount</h2>

      {message.text && (
        <div style={messageContainerStyle}>
          <div
            style={{
              ...messageStyle,
              backgroundColor:
                message.type === "success" ? "#d1e7dd" : "#f8d7da",
              color: message.type === "success" ? "#0f5132" : "#842029",
            }}
          >
            <svg width="24" height="24" style={{ flexShrink: 0 }}>
              <use
                xlinkHref={
                  message.type === "success"
                    ? "#check-circle-fill"
                    : "#exclamation-triangle-fill"
                }
              />
            </svg>
            <span>{message.text}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} style={formStyle}>
        <label htmlFor="discount_name" style={labelStyle}>
          Discount Name:
        </label>
        <input
          id="discount_name"
          type="text"
          name="discount_name"
          value={formData.discount_name}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Discount Type:</label>
          <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
            <label style={radioLabelStyle}>
              <input
                type="radio"
                name="discount_type"
                value="fixed"
                checked={formData.discount_type === "fixed"}
                onChange={handleChange}
                style={radioInputStyle}
              />
              Fixed Amount (RM)
            </label>
            <label style={radioLabelStyle}>
              <input
                type="radio"
                name="discount_type"
                value="percentage"
                checked={formData.discount_type === "percentage"}
                onChange={handleChange}
                style={radioInputStyle}
              />
              Percentage (%)
            </label>
          </div>
        </div>

        <label htmlFor="discount_value" style={labelStyle}>
          {formData.discount_type === "percentage"
            ? "Discount Percentage"
            : "Discount Amount (RM)"}
        </label>
        <input
          id="discount_value"
          type="number"
          name="discount_value"
          value={formData.discount_value}
          onChange={handleChange}
          placeholder={
            formData.discount_type === "percentage"
              ? "e.g. 20 for 20%"
              : "e.g. 50 for RM50"
          }
          required
          style={inputStyle}
          min="0"
          step={formData.discount_type === "percentage" ? "1" : "0.01"}
        />

        <label style={checkboxLabelStyle}>
          <input
            type="checkbox"
            name="code_required"
            checked={formData.code_required}
            onChange={handleChange}
            style={checkboxInputStyle}
          />
          Code Required
        </label>

        {formData.code_required && (
          <>
            <label htmlFor="promo_code" style={labelStyle}>
              Promo Code:
            </label>
            <input
              id="promo_code"
              type="text"
              name="promo_code"
              value={formData.promo_code}
              onChange={handleChange}
              style={inputStyle}
              placeholder="e.g. SUMMER20"
            />
          </>
        )}

        <label htmlFor="package_id" style={labelStyle}>
          Select Package:
        </label>
        <select
          id="package_id"
          name="package_id"
          value={formData.package_id}
          onChange={handleChange}
          style={inputStyle}
        >
          <option value="">-- Choose a Package --</option>
          {packages.map((pkg) => (
            <option key={pkg.package_id} value={pkg.package_id}>
              {pkg.name}
            </option>
          ))}
        </select>

        <label htmlFor="valid_from" style={labelStyle}>
          Valid From:
        </label>
        <input
          id="valid_from"
          type="date"
          name="valid_from"
          value={formData.valid_from}
          onChange={handleChange}
          required
          style={inputStyle}
          min={new Date().toISOString().split("T")[0]}
        />

        <label htmlFor="valid_to" style={labelStyle}>
          Valid To:
        </label>
        <input
          id="valid_to"
          type="date"
          name="valid_to"
          value={formData.valid_to}
          onChange={handleChange}
          required
          style={inputStyle}
          min={formData.valid_from || new Date().toISOString().split("T")[0]}
        />

        <label style={checkboxLabelStyle}>
          <input
            type="checkbox"
            name="is_active"
            checked={formData.is_active}
            onChange={handleChange}
            style={checkboxInputStyle}
          />
          Active Discount
        </label>

        <div style={buttonGroupStyle}>
          <button type="submit" style={submitButtonStyle}>
            Add Discount
          </button>
          <button
            type="button"
            onClick={() => navigate("/ManageDiscount")}
            style={cancelButtonStyle}
          >
            Cancel
          </button>
        </div>
      </form>

      <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
        <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
          <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
        </symbol>
        <symbol
          id="exclamation-triangle-fill"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
        </symbol>
      </svg>
    </div>
  );
}
