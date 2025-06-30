// // import React, { useState, useEffect } from 'react';
// // import axios from "axios";
// // import 'react-phone-number-input/style.css';
// // import PhoneInput from 'react-phone-number-input';
// // import { CountrySelect, StateSelect, CitySelect } from "react-country-state-city";import "react-country-state-city/dist/react-country-state-city.css";

// // const api = axios.create({
// //   baseURL: "http://localhost:5174",
// //   withCredentials: true,
// // });

// // const ManageUser = () => {
// //   const [users, setUsers] = useState([]);
// //   const [editUser, setEditUser] = useState(null);
// //   const [formData, setFormData] = useState({
// //     user_id: "",
// //     name: "",
// //     phone: "",
// //     email: "",
// //     country: ""
// //   });
// //   const [errors, setErrors] = useState({});
// //   const [message, setMessage] = useState({ text: '', type: '' });
// //   const [loading, setLoading] = useState(false);
// //   const [deleteLoadingId, setDeleteLoadingId] = useState(null);

// //   useEffect(() => {
// //     fetchUsers();
// //   }, []);

// //   const fetchUsers = () => {
// //     api.get("/user_management")
// //       .then(response => setUsers(response.data))
// //       .catch(() => setMessage({ text: "Failed to fetch users.", type: "error" }));
// //   };

// //   const handleEditClick = (user) => {
// //     setEditUser(user);
// //     setFormData({
// //       user_id: user.user_id,
// //       name: user.name,
// //       phone: user.phone,
// //       email: user.email,
// //       country: user.country
// //     });
// //     setErrors({});
// //     setMessage({ text: '', type: '' });
// //   };

// //   const handleChange = (e) => {
// //     e.target.setCustomValidity("");
// //     const { name, value } = e.target;
// //     setFormData(prev => ({ ...prev, [name]: value }));
// //     setErrors(prev => ({ ...prev, [name]: '' }));
// //   };

// //   const handleBlur = (e) => {
// //     if (e.target.name === "email") {
// //       const { validity, value } = e.target;
// //       if (validity.valueMissing) {
// //         e.target.setCustomValidity("Please enter your email.");
// //       } else if (validity.typeMismatch) {
// //         e.target.setCustomValidity(
// //           `Please include an '@' in the email address. '${value}' is missing an '@'.`
// //         );
// //       } else {
// //         e.target.setCustomValidity("");
// //       }
// //     }
// //   };

// //   const handlePhoneChange = (value) => {
// //     setFormData(prev => ({ ...prev, phone: value }));
// //   };

// //   const handleDelete = (userId) => {
// //     if (window.confirm("Are you sure you want to delete this user?")) {
// //       setDeleteLoadingId(userId);

// //       api.delete(`/user_management/${userId}`)
// //         .then(response => {
// //           setMessage({
// //             text: response.data.message || "User deleted successfully",
// //             type: "success"
// //           });
// //           setUsers(prevUsers => prevUsers.filter(user => user.user_id !== userId));
// //         })
// //         .catch(error => {
// //           console.error("Delete error:", error);
// //           setMessage({
// //             text: error.response?.data?.message || "Failed to delete user",
// //             type: "error"
// //           });
// //         })
// //         .finally(() => setDeleteLoadingId(null));
// //     }
// //   };

// //   const validateForm = () => {
// //     const newErrors = {};
// //     const allowedDomains = ['gmail.com', 'hotmail.com', 'yahoo.com'];
// //     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// //     // Required field checks
// //     if (!formData.name.trim()) newErrors.name = "Name is required.";
// //     if (!formData.phone.trim()) newErrors.phone = "Phone is required.";
// //     if (!formData.email.trim()) newErrors.email = "Email is required.";
// //     if (!formData.country.trim()) newErrors.country = "Country is required.";

// //     // Phone validation
// //     const digits = formData.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
// //     if (digits.length < 9 || digits.length > 10) {
// //       newErrors.phone = "Phone number must be between 10 and 11 digits.";
// //     }

// //     // Email validation
// //     if (!emailPattern.test(formData.email)) {
// //       newErrors.email = "Please enter a valid email address.";
// //       return newErrors;
// //     }

// //     const emailDomain = formData.email.split('@')[1]?.toLowerCase();
// //     if (!allowedDomains.includes(emailDomain)) {
// //       newErrors.email = "Only Gmail, Hotmail, or Yahoo email addresses are allowed.";
// //     }

// //     return newErrors;
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     const newErrors = validateForm();

// //     // Check for validation errors
// //     if (Object.keys(newErrors).length > 0) {
// //       setErrors(newErrors);
// //       return;
// //     }

// //     // Check duplicate name
// //     const nameExists = users.some(
// //       user =>
// //         user.name.trim().toLowerCase() === formData.name.trim().toLowerCase() &&
// //         user.user_id !== formData.user_id
// //     );

// //     if (nameExists) {
// //       setErrors({ name: "This name already exists. Please choose another name." });
// //       document.querySelector('[name="name"]')?.focus();
// //       return;
// //     }

// //     // Check duplicate email
// //     const emailExists = users.some(
// //       user =>
// //         user.email.trim().toLowerCase() === formData.email.trim().toLowerCase() &&
// //         user.user_id !== formData.user_id
// //     );

// //     if (emailExists) {
// //       setErrors({ email: "This email already exists. Please use another email." });
// //       document.querySelector('[name="email"]')?.focus();
// //       return;
// //     }

// //     // Proceed to submit
// //     setLoading(true);
// //     api.post("/user_management", formData)
// //       .then(response => {
// //         setMessage({
// //           text: response.data.message,
// //           type: response.data.success ? "success" : "error"
// //         });

// //         if (response.data.success) {
// //           setUsers(prev =>
// //             prev.map(user =>
// //               user.user_id === formData.user_id ? { ...user, ...formData } : user
// //             )
// //           );
// //           setEditUser(null);
// //         }
// //       })
// //       .catch(() => setMessage({ text: "Failed to update user.", type: "error" }))
// //       .finally(() => setLoading(false));
// //   };

// //   useEffect(() => {
// //     if (message.text) {
// //       const timer = setTimeout(() => {
// //         setMessage({ text: '', type: '' });
// //       }, 3000);
// //       return () => clearTimeout(timer);
// //     }
// //   }, [message]);

// //   return (
// //     <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif' }}>
// //       <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>
// //         👤 Manage Users
// //       </h2>

// //       {message.text && (
// //         <div
// //           style={{
// //             position: 'fixed',
// //             top: '20px',
// //             left: '50%',
// //             transform: 'translateX(-50%)',
// //             zIndex: 1050,
// //             maxWidth: '600px',
// //             width: 'calc(100% - 40px)',
// //           }}
// //         >
// //           <div
// //             style={{
// //               display: 'flex',
// //               alignItems: 'center',
// //               gap: '10px',
// //               borderRadius: '8px',
// //               padding: '12px 16px',
// //               fontSize: '16px',
// //               fontWeight: '500',
// //               boxShadow: '0 6px 15px rgba(0, 0, 0, 0.1)',
// //               backgroundColor: message.type === 'success' ? '#d1e7dd' : '#f8d7da',
// //               color: message.type === 'success' ? '#0f5132' : '#842029',
// //               border: `1px solid ${message.type === 'success' ? '#badbcc' : '#f5c2c7'}`,
// //             }}
// //           >
// //             <svg width="20" height="20" role="img" aria-label="icon">
// //               <use xlinkHref={`#${message.type === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill'}`} />
// //             </svg>
// //             <span>{message.text}</span>
// //           </div>
// //         </div>
// //       )}

// //       <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
// //         <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
// //           <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
// //             0 0 0-1.08.022L7.477 9.417 5.384 
// //             7.323a.75.75 0 0 0-1.06 
// //             1.06L6.97 11.03a.75.75 0 0 0 
// //             1.079-.02l3.992-4.99a.75.75 0 0 
// //             0-.01-1.05z" />
// //         </symbol>
// //         <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
// //           <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
// //             0L.165 13.233c-.457.778.091 
// //             1.767.98 1.767h13.713c.889 0 
// //             1.438-.99.98-1.767L8.982 
// //             1.566zM8 5c.535 0 .954.462.9.995l-.35 
// //             3.507a.552.552 0 0 1-1.1 
// //             0L7.1 5.995A.905.905 0 0 1 8 
// //             5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
// //         </symbol>
// //       </svg>

// //       <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
// //         <table className="w-full text-sm text-left table-auto">
// //           <thead className="bg-blue-800 text-white">
// //             <tr>
// //               {['#','User_ID', 'Name', 'Phone', 'Email', 'Country', 'Managed By', 'Action'].map((col) => (
// //                 <th key={col} className="px-4 py-3 font-medium">{col}</th>
// //               ))}
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {users.length === 0 ? (
// //               <tr>
// //                 <td colSpan="7" className="text-center px-4 py-5 text-gray-500">
// //                   No users found.
// //                 </td>
// //               </tr>
// //             ) : (
// //               users.map((user, index) => (
// //                 <tr key={user.user_id} className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition">
// //                   <td className="px-4 py-3">{index + 1}</td>
// //                   <td className="px-4 py-3">{user.user_id}</td>
// //                   <td className="px-4 py-3">{user.name}</td>
// //                   <td className="px-4 py-3">{user.phone}</td>
// //                   <td className="px-4 py-3">{user.email}</td>
// //                   <td className="px-4 py-3">{user.country}</td>
// //                   <td className="px-4 py-3">{user.admin_name || '-'}</td>
// //                   <td className="px-4 py-3">
// //                     <div className="flex flex-wrap items-center gap-2">
// //                       <button
// //                         onClick={() => handleEditClick(user)}
// //                         className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition"
// //                       >
// //                         Edit
// //                       </button>
// //                       <button
// //                         onClick={() => handleDelete(user.user_id)}
// //                         disabled={deleteLoadingId === user.user_id}
// //                         className={`px-3 py-1.5 rounded-md text-white transition ${
// //                           deleteLoadingId === user.user_id
// //                             ? 'bg-gray-400 cursor-not-allowed'
// //                             : 'bg-red-600 hover:bg-red-700'
// //                         }`}
// //                       >
// //                         {deleteLoadingId === user.user_id ? 'Deleting...' : 'Delete'}
// //                       </button>
// //                     </div>
// //                   </td>
// //                 </tr>
// //               ))
// //             )}
// //           </tbody>
// //         </table>
// //       </div>

// //       {editUser && (
// //         <div
// //           onClick={(e) => e.target.id === "overlay" && setEditUser(null)}
// //           id="overlay"
// //           style={{
// //             position: "fixed",
// //             top: 0,
// //             left: 0,
// //             width: "100vw",
// //             height: "100vh",
// //             backgroundColor: "rgba(0,0,0,0.5)",
// //             display: "flex",
// //             alignItems: "center",
// //             justifyContent: "center",
// //             zIndex: 9999
// //           }}
// //         >
// //           <div
// //             style={{
// //               backgroundColor: "#fff",
// //               padding: 24,
// //               borderRadius: 8,
// //               maxWidth: 500,
// //               width: "100%",
// //               position: "relative"
// //             }}
// //           >
// //             <button
// //               onClick={() => setEditUser(null)}
// //               style={{
// //                 position: "absolute",
// //                 top: 10,
// //                 right: 10,
// //                 background: "none",
// //                 border: "none",
// //                 fontSize: 22,
// //                 color: "#888",
// //                 cursor: "pointer"
// //               }}
// //               title="Close"
// //             >
// //               &times;
// //             </button>

// //             <h3 style={{ fontSize: '22px',  fontWeight: '600', textAlign: 'center', marginBottom: '16px' }}>Edit User: {editUser.name}</h3>
// //             <form onSubmit={handleSubmit} style={{ maxWidth: '100%' }}>
// //               <input type="hidden" name="user_id" value={formData.user_id} />

// //               <div style={{ marginBottom: '12px' }}>
// //                 <label>Name:</label>
// //                 <input
// //                   type="text"
// //                   name="name"
// //                   value={formData.name}
// //                   onChange={handleChange}
// //                   required
// //                   autoComplete="off"
// //                   style={inputStyle}
// //                 />
// //                 {errors.name && <div style={{ color: "red", fontSize: "12px" }}>{errors.name}</div>}
// //               </div>

// //               <div style={{ marginBottom: '12px' }}>
// //                 <label>Phone:</label>
// //                 <PhoneInput
// //                   id="phone"
// //                   name="phone"
// //                   international
// //                   defaultCountry="MY"
// //                   value={formData.phone}
// //                   onChange={(value) => {
// //                     const digits = value?.replace(/^\+?60/, '').replace(/\D/g, '');
// //                     setFormData(prev => ({ ...prev, phone: value }));

// //                     if (digits.length < 9 || digits.length > 10) {
// //                       setErrors(prev => ({
// //                         ...prev,
// //                         phone: "Phone number must be between 10 and 11 digits."
// //                       }));
// //                     } else {
// //                       setErrors(prev => ({ ...prev, phone: "" }));
// //                     }
// //                   }}
// //                   onKeyDown={(e) => {
// //                     const digits = formData.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
// //                     const isDigit = /^[0-9]$/.test(e.key);
// //                     const selection = window.getSelection().toString();

// //                     if (isDigit && digits.length >= 10 && !selection) {
// //                       e.preventDefault();
// //                     }
// //                   }}
// //                   onPaste={(e) => {
// //                     const pasted = e.clipboardData.getData("text");
// //                     const digits = pasted.replace(/^\+?60/, '').replace(/\D/g, '');
// //                     if (digits.length > 10) {
// //                       e.preventDefault();
// //                     }
// //                   }}
// //                   required
// //                   className="w-full p-2 border border-black rounded-md"
// //                 />
// //                 {errors.phone && <div style={{ color: "red", fontSize: "12px" }}>{errors.phone}</div>}
// //               </div>

// //               <div style={{ marginBottom: '12px' }}>
// //                 <label>Email:</label>
// //                 <input
// //                   type="email"
// //                   name="email"
// //                   value={formData.email}
// //                   onChange={handleChange}
// //                   onBlur={handleBlur}
// //                   required
// //                   autoComplete="off"
// //                   style={inputStyle}
// //                 />
// //                 {errors.email && <div style={{ color: "red", fontSize: "12px" }}>{errors.email}</div>}
// //               </div>

// //               <div style={{ marginBottom: '12px' }}>
// //                 <label>Country:</label>
// //                   <CountrySelect
// //                     onChange={(e) => {
// //                       setFormData(prev => ({
// //                         ...prev,
// //                         country: e.name
// //                       }));
// //                       setErrors(prev => ({ ...prev, country: '' }));
// //                     }}
// //                     placeHolder="Select Country"
// //                     style={{
// //                       container: { position: 'relative', width: '100%' },
// //                       input: { 
// //                         width: '100%',
// //                         padding: '10px 12px',
// //                         border: '1px solid #d1d5db',
// //                         borderRadius: '6px',
// //                         backgroundColor: 'white',
// //                         cursor: 'pointer',
// //                         transition: 'border-color 0.2s'
// //                       },
// //                       dropdown: {
// //                         position: 'absolute',
// //                         width: '100%',
// //                         maxHeight: '300px',
// //                         overflowY: 'auto',
// //                         marginTop: '4px',
// //                         background: 'white',
// //                         border: '1px solid #e5e7eb',
// //                         borderRadius: '6px',
// //                         boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
// //                         zIndex: 10
// //                       }
// //                     }}
// //                   />
// //                 {errors.country && <div style={{ color: "red", fontSize: "12px" }}>{errors.country}</div>}
// //               </div>

// //               <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 12 }}>
// //                 <button type="submit" disabled={loading} style={saveBtnStyle}>
// //                   {loading ? "Saving..." : "Save Changes"}
// //                 </button>
// //                 <button type="button" onClick={() => setEditUser(null)} style={cancelBtnStyle}>
// //                   Cancel
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // // Style constants
// // const thStyle = {
// //   padding: '12px',
// //   textAlign: 'left',
// //   fontWeight: '600'
// // };

// // const tdStyle = {
// //   padding: '10px',
// //   borderBottom: '1px solid #ddd'
// // };

// // const inputStyle = {
// //   width: '100%',
// //   padding: '8px',
// //   margin: '6px 0 8px',
// //   borderRadius: '5px',
// //   border: '1px solid #ccc'
// // };

// // const saveBtnStyle = {
// //   padding: '8px 16px',
// //   backgroundColor: '#28a745',
// //   color: '#fff',
// //   border: 'none',
// //   borderRadius: '5px',
// //   cursor: 'pointer',
// //   marginRight: '10px'
// // };

// // const cancelBtnStyle = {
// //   padding: '8px 16px',
// //   backgroundColor: '#6c757d',
// //   color: '#fff',
// //   border: 'none',
// //   borderRadius: '5px',
// //   cursor: 'pointer'
// // };

// // export default ManageUser;

// import React, { useState, useEffect } from 'react';
// import axios from "axios";
// import 'react-phone-number-input/style.css';
// import PhoneInput from 'react-phone-number-input';
// import { CountrySelect, StateSelect, CitySelect } from "react-country-state-city";import "react-country-state-city/dist/react-country-state-city.css";

// const api = axios.create({
//   baseURL: "http://localhost:5174",
//   withCredentials: true,
// });

// const ManageUser = () => {
//   const [users, setUsers] = useState([]);
//   const [editUser, setEditUser] = useState(null);
//   const [formData, setFormData] = useState({
//     user_id: "",
//     name: "",
//     phone: "",
//     email: "",
//     country: ""
//   });
//   const [errors, setErrors] = useState({});
//   const [message, setMessage] = useState({ text: '', type: '' });
//   const [loading, setLoading] = useState(false);
//   const [deleteLoadingId, setDeleteLoadingId] = useState(null);
//   const [exportLoading, setExportLoading] = useState({
//     excel: false,
//     pdf: false,
//     print: false
//   });
//   const tableRef = useRef(null);

//   // Helper function to load scripts dynamically
//   const loadScript = (src) => {
//     return new Promise((resolve, reject) => {
//       if (document.querySelector(`script[src="${src}"]`)) {
//         resolve();
//         return;
//       }
//       const script = document.createElement('script');
//       script.src = src;
//       script.onload = resolve;
//       script.onerror = reject;
//       document.head.appendChild(script);
//     });
//   };

//   // Export to Excel function
//   const exportToExcel = async () => {
//     if (!users.length) {
//       setMessage({ text: 'No data to export', type: 'error' });
//       return;
//     }

//     setExportLoading(prev => ({ ...prev, excel: true }));

//     try {
//       await loadScript('https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js');
      
//       const worksheet = window.XLSX.utils.json_to_sheet(
//         users.map((user, index) => ({
//           '#': index + 1,
//           'User ID': user.user_id,
//           'Name': user.name,
//           'Phone': user.phone,
//           'Email': user.email,
//           'Country': user.country,
//           'Managed By': user.admin_name || '-',
//           'Status': user.status || 'active'
//         }))
//       );
      
//       const workbook = window.XLSX.utils.book_new();
//       window.XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
//       window.XLSX.writeFile(workbook, "User_Records.xlsx", { compression: true });
//     } catch (err) {
//       console.error("Excel export error:", err);
//       setMessage({ text: 'Failed to export to Excel', type: 'error' });
//     } finally {
//       setExportLoading(prev => ({ ...prev, excel: false }));
//     }
//   };

//   // Export to PDF function
//   const exportToPDF = async () => {
//     if (!users.length) {
//       setMessage({ text: 'No data to export', type: 'error' });
//       return;
//     }

//     setExportLoading(prev => ({ ...prev, pdf: true }));

//     try {
//       await Promise.all([
//         loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'),
//         loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js')
//       ]);

//       const { jsPDF } = window.jspdf;
//       const doc = new jsPDF();
//       const title = "User Records";
//       const headers = [
//         '#',
//         'User ID',
//         'Name',
//         'Phone',
//         'Email',
//         'Country',
//         'Managed By',
//         'Status'
//       ];
      
//       const data = users.map((user, index) => [
//         index + 1,
//         user.user_id,
//         user.name,
//         user.phone,
//         user.email,
//         user.country,
//         user.admin_name || '-',
//         user.status || 'active'
//       ]);

//       doc.text(title, 14, 15);
//       doc.autoTable({
//         head: [headers],
//         body: data,
//         startY: 20,
//         theme: 'grid',
//         headStyles: {
//           fillColor: [41, 128, 185],
//           textColor: 255,
//           fontStyle: 'bold'
//         },
//         alternateRowStyles: {
//           fillColor: [245, 245, 245]
//         },
//         margin: { top: 20 },
//         styles: {
//           fontSize: 8,
//           cellPadding: 2
//         }
//       });

//       doc.save('User_Records.pdf');
//     } catch (err) {
//       console.error("PDF export error:", err);
//       setMessage({ text: 'Failed to export to PDF', type: 'error' });
//     } finally {
//       setExportLoading(prev => ({ ...prev, pdf: false }));
//     }
//   };

//   // Print function
//   const printTable = () => {
//     if (!users.length) {
//       setMessage({ text: 'No data to print', type: 'error' });
//       return;
//     }

//     setExportLoading(prev => ({ ...prev, print: true }));

//     try {
//       const printWindow = window.open('', '_blank');
//       const title = "User Records";
      
//       const htmlContent = `
//         <html>
//           <head>
//             <title>${title}</title>
//             <style>
//               body { font-family: Arial, sans-serif; margin: 20px; }
//               h1 { color: #333; text-align: center; margin-bottom: 20px; }
//               table { width: 100%; border-collapse: collapse; margin-top: 10px; }
//               th { background-color: #2980b9; color: white; padding: 10px; text-align: left; }
//               td { padding: 8px 10px; border: 1px solid #ddd; }
//               tr:nth-child(even) { background-color: #f8f9fa; }
//               @media print {
//                 @page { size: landscape; margin: 10mm; }
//                 body { margin: 0; font-size: 12px; }
//                 .no-print { display: none !important; }
//                 table { width: 100% !important; }
//                 th, td { padding: 6px 8px; }
//               }
//             </style>
//           </head>
//           <body>
//             <h1>${title}</h1>
//             <table>
//               <thead>
//                 <tr>
//                   <th>#</th>
//                   <th>User ID</th>
//                   <th>Name</th>
//                   <th>Phone</th>
//                   <th>Email</th>
//                   <th>Country</th>
//                   <th>Managed By</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 ${users.map((user, index) => `
//                   <tr>
//                     <td>${index + 1}</td>
//                     <td>${user.user_id}</td>
//                     <td>${user.name}</td>
//                     <td>${user.phone}</td>
//                     <td>${user.email}</td>
//                     <td>${user.country}</td>
//                     <td>${user.admin_name || '-'}</td>
//                     <td>${user.status || 'active'}</td>
//                   </tr>
//                 `).join('')}
//               </tbody>
//             </table>
//             <div class="no-print" style="margin-top: 30px; text-align: center;">
//               <button onclick="window.print()" style="
//                 padding: 8px 20px;
//                 background: #2980b9;
//                 color: white;
//                 border: none;
//                 border-radius: 4px;
//                 cursor: pointer;
//                 font-size: 14px;
//                 transition: background 0.2s;
//               ">
//                 Print
//               </button>
//               <button onclick="window.close()" style="
//                 padding: 8px 20px;
//                 background: #dc3545;
//                 color: white;
//                 border: none;
//                 border-radius: 4px;
//                 cursor: pointer;
//                 font-size: 14px;
//                 margin-left: 15px;
//                 transition: background 0.2s;
//               ">
//                 Close
//               </button>
//             </div>
//             <script>
//               window.onload = function() {
//                 setTimeout(() => {
//                   window.print();
//                 }, 300);
//               };
//             </script>
//           </body>
//         </html>
//       `;

//       printWindow.document.open();
//       printWindow.document.write(htmlContent);
//       printWindow.document.close();
//     } catch (err) {
//       console.error("Print error:", err);
//       setMessage({ text: 'Failed to open print window', type: 'error' });
//     } finally {
//       setExportLoading(prev => ({ ...prev, print: false }));
//     }
//   };
//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     api.get("/user_management")
//       .then(response => setUsers(response.data))
//       .catch(() => setMessage({ text: "Failed to fetch users.", type: "error" }));
//   };

//   const handleEditClick = (user) => {
//     setEditUser(user);
//     setFormData({
//       user_id: user.user_id,
//       name: user.name,
//       phone: user.phone,
//       email: user.email,
//       country: user.country
//     });
//     setErrors({});
//     setMessage({ text: '', type: '' });
//   };

//   const handleChange = (e) => {
//     e.target.setCustomValidity("");
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     setErrors(prev => ({ ...prev, [name]: '' }));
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

//   const handlePhoneChange = (value) => {
//     setFormData(prev => ({ ...prev, phone: value }));
//   };

//   const handleDelete = (userId) => {
//     if (window.confirm("Are you sure you want to delete this user?")) {
//       setDeleteLoadingId(userId);

//       api.delete(`/user_management/${userId}`)
//         .then(response => {
//           setMessage({
//             text: response.data.message || "User deleted successfully",
//             type: "success"
//           });
//           setUsers(prevUsers => prevUsers.filter(user => user.user_id !== userId));
//         })
//         .catch(error => {
//           console.error("Delete error:", error);
//           setMessage({
//             text: error.response?.data?.message || "Failed to delete user",
//             type: "error"
//           });
//         })
//         .finally(() => setDeleteLoadingId(null));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     const allowedDomains = ['gmail.com', 'hotmail.com', 'yahoo.com'];
//     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     // Required field checks
//     if (!formData.name.trim()) newErrors.name = "Name is required.";
//     if (!formData.phone.trim()) newErrors.phone = "Phone is required.";
//     if (!formData.email.trim()) newErrors.email = "Email is required.";
//     if (!formData.country.trim()) newErrors.country = "Country is required.";

//     // Phone validation
//     const digits = formData.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
//     if (digits.length < 9 || digits.length > 10) {
//       newErrors.phone = "Phone number must be between 10 and 11 digits.";
//     }

//     // Email validation
//     if (!emailPattern.test(formData.email)) {
//       newErrors.email = "Please enter a valid email address.";
//       return newErrors;
//     }

//     const emailDomain = formData.email.split('@')[1]?.toLowerCase();
//     if (!allowedDomains.includes(emailDomain)) {
//       newErrors.email = "Only Gmail, Hotmail, or Yahoo email addresses are allowed.";
//     }

//     return newErrors;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const newErrors = validateForm();

//     // Check for validation errors
//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     // Check duplicate name
//     const nameExists = users.some(
//       user =>
//         user.name.trim().toLowerCase() === formData.name.trim().toLowerCase() &&
//         user.user_id !== formData.user_id
//     );

//     if (nameExists) {
//       setErrors({ name: "This name already exists. Please choose another name." });
//       document.querySelector('[name="name"]')?.focus();
//       return;
//     }

//     // Check duplicate email
//     const emailExists = users.some(
//       user =>
//         user.email.trim().toLowerCase() === formData.email.trim().toLowerCase() &&
//         user.user_id !== formData.user_id
//     );

//     if (emailExists) {
//       setErrors({ email: "This email already exists. Please use another email." });
//       document.querySelector('[name="email"]')?.focus();
//       return;
//     }

//     // Proceed to submit
//     setLoading(true);
//     api.post("/user_management", formData)
//       .then(response => {
//         setMessage({
//           text: response.data.message,
//           type: response.data.success ? "success" : "error"
//         });

//         if (response.data.success) {
//           setUsers(prev =>
//             prev.map(user =>
//               user.user_id === formData.user_id ? { ...user, ...formData } : user
//             )
//           );
//           setEditUser(null);
//         }
//       })
//       .catch(() => setMessage({ text: "Failed to update user.", type: "error" }))
//       .finally(() => setLoading(false));
//   };

//   useEffect(() => {
//     if (message.text) {
//       const timer = setTimeout(() => {
//         setMessage({ text: '', type: '' });
//       }, 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [message]);
//  return (
//     <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif' }}>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
//         <h2 style={{ fontSize: "24px", margin: 0, color: "#333" }}>
//           👤 Manage Users
//         </h2>
//         <div style={{ display: 'flex', gap: '10px' }}>
//           <button 
//             onClick={exportToExcel} 
//             style={{
//               padding: '8px 16px',
//               backgroundColor: '#2c3e50',
//               color: '#fff',
//               border: 'none',
//               borderRadius: '5px',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               fontSize: '14px',
//               transition: 'background-color 0.2s',
//               opacity: users.length === 0 || exportLoading.excel ? 0.7 : 1,
//               pointerEvents: users.length === 0 || exportLoading.excel ? 'none' : 'auto'
//             }}
//           >
//             {exportLoading.excel ? 'Exporting...' : 'Export to Excel'}
//           </button>
//           <button 
//             onClick={exportToPDF} 
//             style={{
//               padding: '8px 16px',
//               backgroundColor: '#2c3e50',
//               color: '#fff',
//               border: 'none',
//               borderRadius: '5px',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               fontSize: '14px',
//               transition: 'background-color 0.2s',
//               opacity: users.length === 0 || exportLoading.pdf ? 0.7 : 1,
//               pointerEvents: users.length === 0 || exportLoading.pdf ? 'none' : 'auto'
//             }}
//           >
//             {exportLoading.pdf ? 'Exporting...' : 'Export to PDF'}
//           </button>
//           <button 
//             onClick={printTable} 
//             style={{
//               padding: '8px 16px',
//               backgroundColor: '#2c3e50',
//               color: '#fff',
//               border: 'none',
//               borderRadius: '5px',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               fontSize: '14px',
//               transition: 'background-color 0.2s',
//               opacity: users.length === 0 || exportLoading.print ? 0.7 : 1,
//               pointerEvents: users.length === 0 || exportLoading.print ? 'none' : 'auto'
//             }}
//           >
//             {exportLoading.print ? 'Preparing...' : 'Print'}
//           </button>
//         </div>
//       </div>
//        {message.text && (
//         <div
//           style={{
//             position: 'fixed',
//             top: '20px',
//             left: '50%',
//             transform: 'translateX(-50%)',
//             zIndex: 1050,
//             maxWidth: '600px',
//             width: 'calc(100% - 40px)',
//           }}
//         >
//           <div
//             style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: '10px',
//               borderRadius: '8px',
//               padding: '12px 16px',
//               fontSize: '16px',
//               fontWeight: '500',
//               boxShadow: '0 6px 15px rgba(0, 0, 0, 0.1)',
//               backgroundColor: message.type === 'success' ? '#d1e7dd' : '#f8d7da',
//               color: message.type === 'success' ? '#0f5132' : '#842029',
//               border: `1px solid ${message.type === 'success' ? '#badbcc' : '#f5c2c7'}`,
//             }}
//           >
//             <svg width="20" height="20" role="img" aria-label="icon">
//               <use xlinkHref={`#${message.type === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill'}`} />
//             </svg>
//             <span>{message.text}</span>
//           </div>
//         </div>
//       )}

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

//       <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
//         <table className="w-full text-sm text-left table-auto">
//           <thead className="bg-blue-800 text-white">
//             <tr>
//               {['#','User_ID', 'Name', 'Phone', 'Email', 'Country', 'Managed By', 'Action'].map((col) => (
//                 <th key={col} className="px-4 py-3 font-medium">{col}</th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {users.length === 0 ? (
//               <tr>
//                 <td colSpan="7" className="text-center px-4 py-5 text-gray-500">
//                   No users found.
//                 </td>
//               </tr>
//             ) : (
//               users.map((user, index) => (
//                 <tr key={user.user_id} className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition">
//                   <td className="px-4 py-3">{index + 1}</td>
//                   <td className="px-4 py-3">{user.user_id}</td>
//                   <td className="px-4 py-3">{user.name}</td>
//                   <td className="px-4 py-3">{user.phone}</td>
//                   <td className="px-4 py-3">{user.email}</td>
//                   <td className="px-4 py-3">{user.country}</td>
//                   <td className="px-4 py-3">{user.admin_name || '-'}</td>
//                   <td className="px-4 py-3">
//                     <div className="flex flex-wrap items-center gap-2">
//                       <button
//                         onClick={() => handleEditClick(user)}
//                         className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => handleDelete(user.user_id)}
//                         disabled={deleteLoadingId === user.user_id}
//                         className={`px-3 py-1.5 rounded-md text-white transition ${
//                           deleteLoadingId === user.user_id
//                             ? 'bg-gray-400 cursor-not-allowed'
//                             : 'bg-red-600 hover:bg-red-700'
//                         }`}
//                       >
//                         {deleteLoadingId === user.user_id ? 'Deleting...' : 'Delete'}
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {editUser && (
//         <div
//           onClick={(e) => e.target.id === "overlay" && setEditUser(null)}
//           id="overlay"
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100vw",
//             height: "100vh",
//             backgroundColor: "rgba(0,0,0,0.5)",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             zIndex: 9999
//           }}
//         >
//           <div
//             style={{
//               backgroundColor: "#fff",
//               padding: 24,
//               borderRadius: 8,
//               maxWidth: 500,
//               width: "100%",
//               position: "relative"
//             }}
//           >
//             <button
//               onClick={() => setEditUser(null)}
//               style={{
//                 position: "absolute",
//                 top: 10,
//                 right: 10,
//                 background: "none",
//                 border: "none",
//                 fontSize: 22,
//                 color: "#888",
//                 cursor: "pointer"
//               }}
//               title="Close"
//             >
//               &times;
//             </button>

//             <h3 style={{ fontSize: '22px',  fontWeight: '600', textAlign: 'center', marginBottom: '16px' }}>Edit User: {editUser.name}</h3>
//             <form onSubmit={handleSubmit} style={{ maxWidth: '100%' }}>
//               <input type="hidden" name="user_id" value={formData.user_id} />

//               <div style={{ marginBottom: '12px' }}>
//                 <label>Name:</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                   autoComplete="off"
//                   style={inputStyle}
//                 />
//                 {errors.name && <div style={{ color: "red", fontSize: "12px" }}>{errors.name}</div>}
//               </div>

//               <div style={{ marginBottom: '12px' }}>
//                 <label>Phone:</label>
//                 <PhoneInput
//                   id="phone"
//                   name="phone"
//                   international
//                   defaultCountry="MY"
//                   value={formData.phone}
//                   onChange={(value) => {
//                     const digits = value?.replace(/^\+?60/, '').replace(/\D/g, '');
//                     setFormData(prev => ({ ...prev, phone: value }));

//                     if (digits.length < 9 || digits.length > 10) {
//                       setErrors(prev => ({
//                         ...prev,
//                         phone: "Phone number must be between 10 and 11 digits."
//                       }));
//                     } else {
//                       setErrors(prev => ({ ...prev, phone: "" }));
//                     }
//                   }}
//                   onKeyDown={(e) => {
//                     const digits = formData.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
//                     const isDigit = /^[0-9]$/.test(e.key);
//                     const selection = window.getSelection().toString();

//                     if (isDigit && digits.length >= 10 && !selection) {
//                       e.preventDefault();
//                     }
//                   }}
//                   onPaste={(e) => {
//                     const pasted = e.clipboardData.getData("text");
//                     const digits = pasted.replace(/^\+?60/, '').replace(/\D/g, '');
//                     if (digits.length > 10) {
//                       e.preventDefault();
//                     }
//                   }}
//                   required
//                   className="w-full p-2 border border-black rounded-md"
//                 />
//                 {errors.phone && <div style={{ color: "red", fontSize: "12px" }}>{errors.phone}</div>}
//               </div>

//               <div style={{ marginBottom: '12px' }}>
//                 <label>Email:</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   onBlur={handleBlur}
//                   required
//                   autoComplete="off"
//                   style={inputStyle}
//                 />
//                 {errors.email && <div style={{ color: "red", fontSize: "12px" }}>{errors.email}</div>}
//               </div>

//               <div style={{ marginBottom: '12px' }}>
//                 <label>Country:</label>
//                   <CountrySelect
//                     onChange={(e) => {
//                       setFormData(prev => ({
//                         ...prev,
//                         country: e.name
//                       }));
//                       setErrors(prev => ({ ...prev, country: '' }));
//                     }}
//                     placeHolder="Select Country"
//                     style={{
//                       container: { position: 'relative', width: '100%' },
//                       input: { 
//                         width: '100%',
//                         padding: '10px 12px',
//                         border: '1px solid #d1d5db',
//                         borderRadius: '6px',
//                         backgroundColor: 'white',
//                         cursor: 'pointer',
//                         transition: 'border-color 0.2s'
//                       },
//                       dropdown: {
//                         position: 'absolute',
//                         width: '100%',
//                         maxHeight: '300px',
//                         overflowY: 'auto',
//                         marginTop: '4px',
//                         background: 'white',
//                         border: '1px solid #e5e7eb',
//                         borderRadius: '6px',
//                         boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
//                         zIndex: 10
//                       }
//                     }}
//                   />
//                 {errors.country && <div style={{ color: "red", fontSize: "12px" }}>{errors.country}</div>}
//               </div>

//               <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 12 }}>
//                 <button type="submit" disabled={loading} style={saveBtnStyle}>
//                   {loading ? "Saving..." : "Save Changes"}
//                 </button>
//                 <button type="button" onClick={() => setEditUser(null)} style={cancelBtnStyle}>
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// // Style constants
// const thStyle = {
//   padding: '12px',
//   textAlign: 'left',
//   fontWeight: '600'
// };

// const tdStyle = {
//   padding: '10px',
//   borderBottom: '1px solid #ddd'
// };

// const inputStyle = {
//   width: '100%',
//   padding: '8px',
//   margin: '6px 0 8px',
//   borderRadius: '5px',
//   border: '1px solid #ccc'
// };

// const saveBtnStyle = {
//   padding: '8px 16px',
//   backgroundColor: '#28a745',
//   color: '#fff',
//   border: 'none',
//   borderRadius: '5px',
//   cursor: 'pointer',
//   marginRight: '10px'
// };

// const cancelBtnStyle = {
//   padding: '8px 16px',
//   backgroundColor: '#6c757d',
//   color: '#fff',
//   border: 'none',
//   borderRadius: '5px',
//   cursor: 'pointer'
// };

import React, { useState, useEffect, useRef } from 'react';
import axios from "axios";
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import { CountrySelect } from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";

const api = axios.create({
  baseURL: 'http://localhost:5174',
  withCredentials: true,
});

const ManageUser = () => {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [formData, setFormData] = useState({
    user_id: '',
    name: '',
    phone: '',
    email: '',
    country: '',
    user_id: '',
    name: '',
    phone: '',
    email: '',
    country: '',
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);
  const [deleteLoadingId, setDeleteLoadingId] = useState(null);
  const [exportLoading, setExportLoading] = useState({
    excel: false,
    pdf: false,
    print: false
  });
  const tableRef = useRef(null);

  // Helper function to load scripts dynamically
  const loadScript = (src) => {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  };

  // Export to Excel function
  const exportToExcel = async () => {
    if (!users.length) {
      setMessage({ text: 'No data to export', type: 'error' });
      return;
    }

    setExportLoading(prev => ({ ...prev, excel: true }));

    try {
      await loadScript('https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js');
      
      const worksheet = window.XLSX.utils.json_to_sheet(
        users.map((user, index) => ({
          '#': index + 1,
          'User ID': user.user_id,
          'Name': user.name,
          'Phone': user.phone,
          'Email': user.email,
          'Country': user.country,
          'Managed By': user.admin_name || '-',
          'Status': user.status || 'active'
        }))
      );
      
      const workbook = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
      window.XLSX.writeFile(workbook, "User_Records.xlsx", { compression: true });
    } catch (err) {
      console.error("Excel export error:", err);
      setMessage({ text: 'Failed to export to Excel', type: 'error' });
    } finally {
      setExportLoading(prev => ({ ...prev, excel: false }));
    }
  };

  // Export to PDF function
  const exportToPDF = async () => {
    if (!users.length) {
      setMessage({ text: 'No data to export', type: 'error' });
      return;
    }

    setExportLoading(prev => ({ ...prev, pdf: true }));

    try {
      await Promise.all([
        loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'),
        loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js')
      ]);

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      const title = "User Records";
      const headers = [
        '#',
        'User ID',
        'Name',
        'Phone',
        'Email',
        'Country',
        'Managed By',
        'Status'
      ];
      
      const data = users.map((user, index) => [
        index + 1,
        user.user_id,
        user.name,
        user.phone,
        user.email,
        user.country,
        user.admin_name || '-',
        user.status || 'active'
      ]);

      doc.text(title, 14, 15);
      doc.autoTable({
        head: [headers],
        body: data,
        startY: 20,
        theme: 'grid',
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: 'bold'
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245]
        },
        margin: { top: 20 },
        styles: {
          fontSize: 8,
          cellPadding: 2
        }
      });

      doc.save('User_Records.pdf');
    } catch (err) {
      console.error("PDF export error:", err);
      setMessage({ text: 'Failed to export to PDF', type: 'error' });
    } finally {
      setExportLoading(prev => ({ ...prev, pdf: false }));
    }
  };

  // Print function
  const printTable = () => {
    if (!users.length) {
      setMessage({ text: 'No data to print', type: 'error' });
      return;
    }

    setExportLoading(prev => ({ ...prev, print: true }));

    try {
      const printWindow = window.open('', '_blank');
      const title = "User Records";
      
      const htmlContent = `
        <html>
          <head>
            <title>${title}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              h1 { color: #333; text-align: center; margin-bottom: 20px; }
              table { width: 100%; border-collapse: collapse; margin-top: 10px; }
              th { background-color: #2980b9; color: white; padding: 10px; text-align: left; }
              td { padding: 8px 10px; border: 1px solid #ddd; }
              tr:nth-child(even) { background-color: #f8f9fa; }
              @media print {
                @page { size: landscape; margin: 10mm; }
                body { margin: 0; font-size: 12px; }
                .no-print { display: none !important; }
                table { width: 100% !important; }
                th, td { padding: 6px 8px; }
              }
            </style>
          </head>
          <body>
            <h1>${title}</h1>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>User ID</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Country</th>
                  <th>Managed By</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${users.map((user, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${user.user_id}</td>
                    <td>${user.name}</td>
                    <td>${user.phone}</td>
                    <td>${user.email}</td>
                    <td>${user.country}</td>
                    <td>${user.admin_name || '-'}</td>
                    <td>${user.status || 'active'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            <div class="no-print" style="margin-top: 30px; text-align: center;">
              <button onclick="window.print()" style="
                padding: 8px 20px;
                background: #2980b9;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                transition: background 0.2s;
              ">
                Print
              </button>
              <button onclick="window.close()" style="
                padding: 8px 20px;
                background: #dc3545;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                margin-left: 15px;
                transition: background 0.2s;
              ">
                Close
              </button>
            </div>
            <script>
              window.onload = function() {
                setTimeout(() => {
                  window.print();
                }, 300);
              };
            </script>
          </body>
        </html>
      `;

      printWindow.document.open();
      printWindow.document.write(htmlContent);
      printWindow.document.close();
    } catch (err) {
      console.error("Print error:", err);
      setMessage({ text: 'Failed to open print window', type: 'error' });
    } finally {
      setExportLoading(prev => ({ ...prev, print: false }));
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    api.get('/user_management')
      .then((response) => setUsers(response.data))
      .catch(() => setMessage({ text: 'Failed to fetch users.', type: 'error' }));
    api.get('/user_management')
      .then((response) => setUsers(response.data))
      .catch(() => setMessage({ text: 'Failed to fetch users.', type: 'error' }));
  };

  const handleEditClick = (user) => {
    setEditUser(user);
    setFormData({
      user_id: user.user_id,
      name: user.name,
      phone: user.phone,
      email: user.email,
      country: user.country,
      country: user.country,
    });
    setErrors({});
    setMessage({ text: '', type: '' });
  };

  const handleChange = (e) => {
    e.target.setCustomValidity('');
    e.target.setCustomValidity('');
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleBlur = (e) => {
    if (e.target.name === 'email') {
    if (e.target.name === 'email') {
      const { validity, value } = e.target;
      if (validity.valueMissing) {
        e.target.setCustomValidity('Please enter your email.');
        e.target.setCustomValidity('Please enter your email.');
      } else if (validity.typeMismatch) {
        e.target.setCustomValidity(
          `Please include an '@' in the email address. '${value}' is missing an '@'.`
        );
      } else {
        e.target.setCustomValidity('');
        e.target.setCustomValidity('');
      }
    }
  };

  const handlePhoneChange = (value) => {
    setFormData((prev) => ({ ...prev, phone: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.phone?.trim()) newErrors.phone = 'Phone is required.';
    if (!formData.email.trim()) newErrors.email = 'Email is required.';
    if (!formData.country.trim()) newErrors.country = 'Country is required.';

    const digits = formData.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
    if (digits.length < 10 || digits.length > 11) {
      newErrors.phone = 'Phone number must be between 10 and 11 digits.';
    }

    const allowedDomains = ['gmail.com', 'hotmail.com', 'yahoo.com'];
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Required field checks
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    if (!formData.country.trim()) newErrors.country = "Country is required.";

    // Phone validation
    const digits = formData.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
    if (digits.length < 9 || digits.length > 10) {
      newErrors.phone = "Phone number must be between 10 and 11 digits.";
    }

    // Email validation
    if (!emailPattern.test(formData.email)) {
      alert('Please enter a valid email address using Gmail, Hotmail, or Yahoo (e.g., name@gmail.com).');
      alert('Please enter a valid email address using Gmail, Hotmail, or Yahoo (e.g., name@gmail.com).');
      return;
    }

    const emailDomain = formData.email.split('@')[1]?.toLowerCase();
    if (!allowedDomains.includes(emailDomain)) {
      alert('Only Gmail, Hotmail, or Yahoo email addresses are allowed.');
      alert('Only Gmail, Hotmail, or Yahoo email addresses are allowed.');
      return;
    }

    const nameExists = users.some(
      (user) =>
        user.name.trim().toLowerCase() === formData.name.trim().toLowerCase() &&
        user.user_id !== formData.user_id
    );

    if (nameExists) {
      alert('The name already exists. Please choose another name.');
      setErrors({ name: 'Duplicate name' });
      document.querySelector('[name="name"]')?.focus();
      return;
    }

    const emailExists = users.some(
      (user) =>
        user.email.trim().toLowerCase() === formData.email.trim().toLowerCase() &&
        user.user_id !== formData.user_id
    );

    if (emailExists) {
      alert('The email already exists. Please use another email.');
      setErrors({ email: 'Duplicate email' });
      document.querySelector('[name="email"]')?.focus();
      return;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      alert('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    api.post('/user_management', formData)
      .then((response) => {
        setMessage({
          text: response.data.message,
          type: response.data.success ? 'success' : 'error',
        });

        if (response.data.success) {
          setUsers((prev) =>
            prev.map((user) =>
              user.user_id === formData.user_id ? { ...user, ...formData } : user
            )
          );
          setEditUser(null);
        }
      })
      .catch(() => setMessage({ text: 'Failed to update user.', type: 'error' }))
      .finally(() => setLoading(false));
  };
        if (response.data.success) {
          setUsers((prev) =>
            prev.map((user) =>
              user.user_id === formData.user_id ? { ...user, ...formData } : user
            )
          );
          setEditUser(null);
        }
      })
      .catch(() => setMessage({ text: 'Failed to update user.', type: 'error' }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif' }}>
    <div style={{ marginBottom: '10px' }}>
      <h2 style={{ fontSize: "24px", margin: 0, color: "#333" }}>
        👤 Manage Users
      </h2>
    </div>
      <div style={{ display: 'flex', gap: '5px', marginBottom: '10px', marginTop: '20px' }}>
      {[
        {
          label: exportLoading.excel ? 'Exporting...' : 'Export to Excel',
          onClick: exportToExcel,
          disabled: users.length === 0 || exportLoading.excel
        },
        {
          label: exportLoading.pdf ? 'Exporting...' : 'Export to PDF',
          onClick: exportToPDF,
          disabled: users.length === 0 || exportLoading.pdf
        },
        {
          label: exportLoading.print ? 'Preparing...' : 'Print',
          onClick: printTable,
          disabled: users.length === 0 || exportLoading.print
        }
      ].map((btn, idx) => (
        <button
          key={idx}
          onClick={btn.onClick}
          style={{
            padding: '8px 16px',
            backgroundColor: '#2c3e50',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: btn.disabled ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            transition: 'background-color 0.2s',
            opacity: btn.disabled ? 0.7 : 1,
            pointerEvents: btn.disabled ? 'none' : 'auto'
          }}
        >
          {btn.label}
        </button>
      ))}
    </div>
      {message.text && (
        <div className={`fixed top-5 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-xl rounded-lg px-4 py-3 text-sm font-medium shadow-md 
          ${message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-300' : 'bg-red-100 text-red-800 border border-red-300'}`}>
          {message.text}
        <div className={`fixed top-5 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-xl rounded-lg px-4 py-3 text-sm font-medium shadow-md 
          ${message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-300' : 'bg-red-100 text-red-800 border border-red-300'}`}>
          {message.text}
        </div>
      )}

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

      <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
        <table className="w-full text-sm text-left table-auto">
          <thead className="bg-blue-800 text-white">
            <tr>
              {['#','User_ID', 'Name', 'Phone', 'Email', 'Country', 'Managed By', 'Action'].map((col) => (
                <th key={col} className="px-4 py-3 font-medium">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center px-4 py-5 text-gray-500">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={user.user_id} className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition">
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{user.user_id}</td>
                  <td className="px-4 py-3">{user.name}</td>
                  <td className="px-4 py-3">{user.phone}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{user.country}</td>
                  <td className="px-4 py-3">{user.admin_name || '-'}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => handleEditClick(user)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(user.user_id)}
                        disabled={deleteLoadingId === user.user_id}
                        className={`px-3 py-1.5 rounded-md text-white transition ${
                          deleteLoadingId === user.user_id
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-red-600 hover:bg-red-700'
                        }`}
                      >
                        {deleteLoadingId === user.user_id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editUser && (
        <div
          onClick={(e) => e.target.id === 'overlay' && setEditUser(null)}
          id="overlay"
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
        >
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md relative">
            <button
              onClick={() => setEditUser(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
            >
              &times;
            </button>

            <h3 className="text-lg font-semibold mb-4">Edit User: {editUser.name}</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="user_id" value={formData.user_id} />

              <div>
                <label className="block font-medium mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block font-medium mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block font-medium mb-1">Phone</label>
                <PhoneInput
                  id="phone"
                  name="phone"
                  international
                  defaultCountry="MY"
                  value={formData.phone}
                  onChange={(value) => {
                    const digits = value?.replace(/^\+?60/, '').replace(/\D/g, '');
                    setFormData(prev => ({ ...prev, phone: value }));

                    if (digits.length < 9 || digits.length > 10) {
                      setErrors(prev => ({
                        ...prev,
                        phone: "Phone number must be between 10 and 11 digits."
                      }));
                    } else {
                      setErrors(prev => ({ ...prev, phone: "" }));
                    }
                  }}
                  onKeyDown={(e) => {
                    const digits = formData.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
                    const isDigit = /^[0-9]$/.test(e.key);
                    const selection = window.getSelection().toString();

                    if (isDigit && digits.length >= 10 && !selection) {
                      e.preventDefault();
                    }
                  }}
                  onPaste={(e) => {
                    const pasted = e.clipboardData.getData("text");
                    const digits = pasted.replace(/^\+?60/, '').replace(/\D/g, '');
                    if (digits.length > 10) {
                      e.preventDefault();
                    }
                  }}
                  required
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="block font-medium mb-1">Phone</label>
                <PhoneInput
                  id="phone"
                  name="phone"
                  international
                  defaultCountry="MY"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block font-medium mb-1">Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
                {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
              <div>
                <label className="block font-medium mb-1">Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
                {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2 px-4 rounded-md text-white font-medium ${
                  loading ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                {loading ? 'Updating...' : 'Update User'}
              </button>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2 px-4 rounded-md text-white font-medium ${
                  loading ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                {loading ? 'Updating...' : 'Update User'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Style constants
const inputStyle = {
  width: '100%',
  padding: '8px',
  margin: '6px 0 8px',
  borderRadius: '5px',
  border: '1px solid #ccc'
};

const saveBtnStyle = {
  padding: '8px 16px',
  backgroundColor: '#28a745',
  color: '#fff',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  marginRight: '10px'
};

const cancelBtnStyle = {
  padding: '8px 16px',
  backgroundColor: '#6c757d',
  color: '#fff',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer'
};

export default ManageUser;
