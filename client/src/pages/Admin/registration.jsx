// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Link } from "react-router-dom";

// // Define your fields once
// const fields = [
//   { name: "name",     placeholder: "Enter your name",        type: "text",     required: true },
//   { name: "email",    placeholder: "Enter your email",       type: "email",    required: true },
//   { name: "phone",    placeholder: "Enter your phone",       type: "text",     required: true },
//   { name: "password", placeholder: "Enter your password",    type: "password", required: true },
//   { name: "confirm",  placeholder: "Confirm your password",  type: "password", required: true }
// ];

// export default function AdminRegister() {
//   const [form, setForm] = useState(Object.fromEntries(fields.map(f => [f.name, ""])));
//   const [message, setMessage] = useState({ text: "", type: "" });
//   const [confirmError, setConfirmError] = useState("");

//   // Live confirm‐password check
//   useEffect(() => {
//     if (form.confirm && form.password !== form.confirm) {
//       setConfirmError("Passwords do not match.");
//     } else {
//       setConfirmError("");
//     }
//   }, [form.password, form.confirm]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm(f => ({ ...f, [name]: value }));
//   };

//   const handleBlur = (e) => {
//     if (e.target.name === "email") {
//       const { validity, value } = e.target;
//       if (validity.valueMissing) {
//         e.target.setCustomValidity("Please enter your email.");
//       } else if (validity.typeMismatch) {
//         e.target.setCustomValidity(
//           `Please include an '@' in the email address. '${value}' is missing an '@'.`
//         );
//       } else {
//         e.target.setCustomValidity("");
//       }
//     }
//   };

//   const handleInput = (e) => {
//     if (e.target.name === "email") {
//       e.target.setCustomValidity("");
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage({ text: "", type: "" });

//     // Front‐end blanks check
//     for (let f of fields) {
//       if (f.required && !form[f.name].trim()) {
//         return setMessage({ text: "Please fill out all fields.", type: "danger" });
//       }
//     }
//     if (confirmError) {
//       return setMessage({ text: confirmError, type: "danger" });
//     }

//     try {
//       const res = await axios.post(
//         "http://localhost:5174/admin/registration",
//         {
//           admin_name: form.name,
//           admin_phone: form.phone,
//           admin_email: form.email,
//           admin_password: form.password,
//         },
//         { withCredentials: true }
//       );
//       setMessage({ text: res.data.message || "Registered successfully!", type: "success" });
//       setForm(Object.fromEntries(fields.map(f => [f.name, ""])));
//     } catch (err) {
//       setMessage({
//         text: err.response?.data?.error || "Registration failed.",
//         type: "danger",
//       });
//     }
//   };

//   // Auto‐dismiss server alert
//   useEffect(() => {
//     if (message.text) {
//       const t = setTimeout(() => setMessage({ text: "", type: "" }), 3000);
//       return () => clearTimeout(t);
//     }
//   }, [message]);

//    return (
//     <div style={{
//       display: "flex", alignItems: "center", justifyContent: "center",
//       minHeight: "100vh", backgroundColor: "#d0e6f9", padding: 16
//     }}>
//       {/* Alert with icon */}
//       {message.text && (
//         <div style={{
//           position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)",
//           zIndex: 1050, maxWidth: 600, width: "calc(100% - 40px)"
//         }}>
//           <div style={{
//             backgroundColor: message.type === "success" ? "#d1f7ea" : "#fddede",
//             color: message.type === "success" ? "#0f5132" : "#842029",
//             border: message.type === "success" ? "1px solid #badbcc" : "1px solid #f5c2c7",
//             borderRadius: 4, padding: "12px 16px",
//             fontSize: 16, fontWeight: 500, boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
//             display: "flex", alignItems: "center", gap: 10
//           }}>
//             <svg width="20" height="20" fill="currentColor" aria-hidden="true">
//               <use xlinkHref={message.type === "success" ? "#check-circle-fill" : "#exclamation-triangle-fill"} />
//             </svg>
//             <span>{message.text}</span>
//           </div>
//         </div>
//       )}

//       {/* Registration Form */}
//       <div style={{
//         width: "100%", maxWidth: 360, backgroundColor: "white",
//         borderRadius: 8, padding: 24, boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
//       }}>
//         <h2 style={{
//           fontSize: 20, fontWeight: 700, textAlign: "center",
//           marginBottom: 24, color: "#333"
//         }}>
//           REGISTER NOW
//         </h2>

//         <form onSubmit={handleSubmit} style={{
//           display: "flex", flexDirection: "column", gap: 16
//         }}>
//           {fields.map(f => (
//             <input
//               key={f.name}
//               name={f.name}
//               type={f.type}
//               placeholder={f.placeholder}
//               value={form[f.name]}
//               onChange={handleChange}
//               onBlur={handleBlur}
//               onInput={handleInput}
//               required={f.required}
//               style={{
//                 width: "100%", padding: "12px", borderRadius: 4,
//                 border: "1px solid #ccc", backgroundColor: "#eee",
//                 fontSize: 14, outline: "none", boxSizing: "border-box"
//               }}
//             />
//           ))}

//           {confirmError && (
//             <div style={{ color: "#d32f2f", fontSize: 14 }}>
//               {confirmError}
//             </div>
//           )}

//           <button type="submit" style={{
//             backgroundColor: "#c1faf4", color: "#333", border: "none",
//             borderRadius: 4, padding: "12px 0", fontWeight: 600,
//             fontSize: 16, cursor: "pointer"
//           }}>
//             Register Now
//           </button>
//         </form>

//         {/* Icon definitions */}
//         <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
//           <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
//             <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
//               0 0 0-1.08.022L7.477 9.417 5.384 
//               7.323a.75.75 0 0 0-1.06 
//               1.06L6.97 11.03a.75.75 0 0 0 
//               1.079-.02l3.992-4.99a.75.75 0 0 
//               0-.01-1.05z" />
//           </symbol>
//           <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
//             <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
//               0L.165 13.233c-.457.778.091 
//               1.767.98 1.767h13.713c.889 0 
//               1.438-.99.98-1.767L8.982 
//               1.566zM8 5c.535 0 .954.462.9.995l-.35 
//               3.507a.552.552 0 0 1-1.1 
//               0L7.1 5.995A.905.905 0 0 1 8 
//               5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
//           </symbol>
//         </svg>

//         <p style={{ textAlign: "center", marginTop: 20, color: "#555" }}>
//           Do you have an account?{" "}
//           <Link to="/login" style={{ color: "#0066cc", textDecoration: "underline" }}>
//             Login now
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const fields = [
  { name: "name", label: "Username", placeholder: "Enter Username", type: "text", required: true },
  { name: "email", label: "Email", placeholder: "Enter Email", type: "email", required: true },
  { name: "phone", label: "Phone", placeholder: "Enter Phone", type: "text", required: true },
  { name: "password", label: "Password", placeholder: "Enter Password", type: "password", required: true },
  { name: "confirm", label: "Confirm Password", placeholder: "Confirm Password", type: "password", required: true }
];

export default function AdminRegister() {
  const [form, setForm] = useState(Object.fromEntries(fields.map(f => [f.name, ""])));
  const [message, setMessage] = useState({ text: "", type: "" });
  const [confirmError, setConfirmError] = useState("");

  useEffect(() => {
    if (form.confirm && form.password !== form.confirm) {
      setConfirmError("Passwords do not match.");
    } else {
      setConfirmError("");
    }
  }, [form.password, form.confirm]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleBlur = (e) => {
    if (e.target.name === "email") {
      const { validity, value } = e.target;
      if (validity.valueMissing) {
        e.target.setCustomValidity("Please enter your email.");
      } else if (validity.typeMismatch) {
        e.target.setCustomValidity("Please include an '@' in the email address.");
      } else {
        e.target.setCustomValidity("");
      }
    }
  };

  const handleInput = (e) => {
    if (e.target.name === "email") {
      e.target.setCustomValidity("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    for (let f of fields) {
      if (f.required && !form[f.name].trim()) {
        return setMessage({ text: "Please fill out all fields.", type: "danger" });
      }
    }
    if (confirmError) {
      return setMessage({ text: confirmError, type: "danger" });
    }

    try {
      const res = await axios.post(
        "http://localhost:5174/admin/registration",
        {
          admin_name: form.name,
          admin_phone: form.phone,
          admin_email: form.email,
          admin_password: form.password,
        },
        { withCredentials: true }
      );
      setMessage({ text: res.data.message || "Admin added successfully!", type: "success" });
      setForm(Object.fromEntries(fields.map(f => [f.name, ""])));
    } catch (err) {
      setMessage({
        text: err.response?.data?.error || "Registration failed.",
        type: "danger",
      });
    }
  };

  useEffect(() => {
    if (message.text) {
      const t = setTimeout(() => setMessage({ text: "", type: "" }), 3000);
      return () => clearTimeout(t);
    }
  }, [message]);

  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      minHeight: "100vh", padding: 16
    }}>
          {/* Alert with icon */}
      {message.text && (
        <div style={{
          position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)",
          zIndex: 1050, maxWidth: 600, width: "calc(100% - 40px)"
        }}>
          <div style={{
            backgroundColor: message.type === "success" ? "#d1f7ea" : "#fddede",
            color: message.type === "success" ? "#0f5132" : "#842029",
            border: message.type === "success" ? "1px solid #badbcc" : "1px solid #f5c2c7",
            borderRadius: 4, padding: "12px 16px",
            fontSize: 16, fontWeight: 500, boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
            display: "flex", alignItems: "center", gap: 10
          }}>
            <svg width="20" height="20" fill="currentColor" aria-hidden="true">
              <use xlinkHref={message.type === "success" ? "#check-circle-fill" : "#exclamation-triangle-fill"} />
            </svg>
            <span>{message.text}</span>
          </div>
        </div>
      )}

      <div style={{
        width: "100%", maxWidth: 500, backgroundColor: "white",
        borderRadius: 8, padding: 24, border: "1px solid #ddd"
      }}>
        <h2 style={{
          fontSize: 20, fontWeight: 700, textAlign: "center",
          marginBottom: 24, color: "#000"
        }}>
          Add Admin Data
        </h2>

        <form onSubmit={handleSubmit} style={{
          display: "flex", flexDirection: "column", gap: 16
        }}>
          {fields.map(f => (
            <div key={f.name} style={{ display: "flex", flexDirection: "column" }}>
              <label htmlFor={f.name} style={{ marginBottom: 4, fontWeight: "bold" }}>
                {f.label}:
              </label>
              <input
                id={f.name}
                name={f.name}
                type={f.type}
                placeholder={f.placeholder}
                value={form[f.name]}
                onChange={handleChange}
                onBlur={handleBlur}
                onInput={handleInput}
                required={f.required}
                style={{
                  width: "100%", padding: "10px", borderRadius: 4,
                  border: "1px solid #ccc", fontSize: 14, boxSizing: "border-box"
                }}
              />
            </div>
          ))}

          {confirmError && (
            <div style={{ color: "red", fontSize: 14 }}>
              {confirmError}
            </div>
          )}

          {/* BUTTON GROUP */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
            <button
              type="button"
              onClick={() => setForm(Object.fromEntries(fields.map(f => [f.name, ""])))}
              style={{
                backgroundColor: "#e0e0e0",
                color: "#000",
                border: "1px solid #ccc",
                borderRadius: 4,
                padding: "10px 20px",
                fontWeight: 500,
                fontSize: 14,
                cursor: "pointer"
              }}
            >
              Close
            </button>
            <button
              type="submit"
              style={{
                backgroundColor: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: 4,
                padding: "10px 20px",
                fontWeight: 600,
                fontSize: 14,
                cursor: "pointer"
              }}
            >
              Save
            </button>
          </div>
        </form>
                {/* Icon definitions */}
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
      </div>
    </div>
  );
}
