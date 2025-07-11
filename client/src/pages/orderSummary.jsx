// import React, { useEffect, useRef, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { QRCodeCanvas } from "qrcode.react";
// import { FiShare2 } from "react-icons/fi";
// import Header from "../components/header";
// import Footer from "../components/footer";
// import Imgplaceholder from "../assets/empty.webp";
// import Logo from "../assets/Logo.png";

// export default function OrderSummaryPage() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const summaryRef = useRef(null);
//   const [imageUrl, setImageUrl] = useState(Imgplaceholder);

//   const booking_id =
//     location?.state?.booking_id ||
//     new URLSearchParams(window.location.search).get("booking_id");

//   const bookable_type =
//     location?.state?.bookable_type ||
//     new URLSearchParams(window.location.search).get("bookable_type") ||
//     "tour";

//   const contact_name =
//     location?.state?.contact_name || localStorage.getItem("contact_name") || "N/A";
//   const contact_email =
//     location?.state?.contact_email || localStorage.getItem("contact_email") || "N/A";
//   const contact_phone =
//     location?.state?.contact_phone || localStorage.getItem("contact_phone") || "N/A";

//   const [order, setOrder] = useState(null);
//   const [error, setError] = useState("");
//   const [showQR, setShowQR] = useState(false);
//   const [showSharePopup, setShowSharePopup] = useState(false);

//   const shareLink = `${window.location.origin}/order_summary?booking_id=${booking_id}&bookable_type=${bookable_type}`;

//   useEffect(() => {
//     if (!booking_id) {
//       setError("Missing booking ID.");
//       return;
//     }

//     if (location?.state?.contact_name) {
//       localStorage.setItem("contact_name", location.state.contact_name);
//       localStorage.setItem("contact_email", location.state.contact_email);
//       localStorage.setItem("contact_phone", location.state.contact_phone);
//     }

//     axios
//       .get(
//         `http://localhost:5174/payment_confirmation?booking_id=${booking_id}&bookable_type=${bookable_type}`,
//         { withCredentials: true }
//       )
//       .then((res) => {
//         if (res.data.success) {
//           setOrder(res.data.booking);
//         } else {
//           setError(res.data.message || "Order not found.");
//         }
//       })
//       .catch(() => setError("Failed to load order details."));
//   }, [booking_id, bookable_type, location?.state]);

//   useEffect(() => {
//     document.body.style.overflow = showQR || showSharePopup ? "hidden" : "auto";
//     return () => (document.body.style.overflow = "auto");
//   }, [showQR, showSharePopup]);

//   useEffect(() => {
//     const fetchImageFromBackend = async () => {
//       if (!order) return;

//       try {
//         if (bookable_type === "tour" && order.tour_id) {
//           const res = await axios.get(`http://localhost:5174/tours/${order.tour_id}`);
//           if (res.data?.image_path) {
//             setImageUrl(`http://localhost:5174/assets/uploads/${res.data.image_path}`);
//           }
//         } else if (bookable_type === "package" && order.package_id) {
//           const res = await axios.get(`http://localhost:5174/packages/${order.package_id}`);
//           if (res.data?.image_path) {
//             setImageUrl(`http://localhost:5174/assets/uploads/${res.data.image_path}`);
//           }
//         }
//       } catch (error) {
//         console.error("Failed to fetch image:", error);
//       }
//     };

//     fetchImageFromBackend();
//   }, [order, bookable_type]);

//   const getImageUrl = () => {
//     if (order?.image_path) {
//       return `http://localhost:5174/assets/uploads/${order.image_path}`;
//     } else if (order?.image) {
//       return order.image.startsWith("http")
//         ? order.image
//         : `http://localhost:5174${order.image}`;
//     } else {
//       return imageUrl;
//     }
//   };

//   const copyLinkToClipboard = async () => {
//     try {
//       await navigator.clipboard.writeText(shareLink);
//       alert("Link copied to clipboard!");
//     } catch {
//       alert("Failed to copy link.");
//     }
//   };

//   const printOrderSummary = () => {
//     if (!order) return;

//     const total = order.total_cost ?? order.ticket_count * (order.tour_price || order.package_price);
//     const title = order.tour_name || order.package_name;
//     const logoUrl = Logo;

//     const printWindow = window.open("", "_blank");
//     const htmlContent = `
//       <html>
//         <head>
//           <title>Order Summary</title>
//           <style>
//             :root {
//               --color-primary: #243D67;
//               --color-secondary: #FF9746;
//               --color-tertiary: #E2E1E7;
//               --color-quaternary: #FFFFF7;
//               --color-accent: #4F4716;
//               --color-royal: #4347AE;
//             }

//             * {
//               box-sizing: border-box;
//             }

//             body {
//               font-family: Arial, sans-serif;
//               margin: 0;
//               padding: 40px;
//               background: var(--color-quaternary) url('${logoUrl}') no-repeat center center;
//               background-size: 300px;
//             }

//             .overlay {
//               background-color: rgba(255, 255, 255, 0.85);
//               padding: 40px;
//               position: relative;
//               z-index: 1;
//             }

//             .barcode-top {
//               position: absolute;
//               top: 30px;
//               right: 30px;
//             }

//             .barcode-top img {
//               width: 140px;
//               height: auto;
//             }

//             .summary-heading {
//               text-align: center;
//               color: var(--color-primary);
//               font-size: 24px;
//               margin-top: 100px;
//               margin-bottom: 20px;
//               position: relative;
//               z-index: 2;
//             }

//             .logo {
//               text-align: center;
//               margin-bottom: 10px;
//             }

//             .logo img {
//               height: 60px;
//             }

//             h1 {
//               text-align: center;
//               color: var(--color-primary);
//               font-size: 24px;
//               margin-bottom: 20px;
//             }

//             h2 {
//               font-size: 18px;
//               margin-top: 30px;
//               color: var(--color-royal);
//             }

//             .section {
//               margin-top: 20px;
//             }

//             .details {
//               display: flex;
//               align-items: center;
//               gap: 20px;
//               margin-top: 10px;
//             }

//             img.preview {
//               width: 100px;
//               height: 100px;
//               object-fit: cover;
//               border-radius: 8px;
//               border: 2px solid var(--color-tertiary);
//             }

//             .label {
//               font-weight: bold;
//               color: var(--color-accent);
//             }

//             .footer {
//               text-align: center;
//               margin-top: 50px;
//               color: var(--color-secondary);
//             }

//             @media print {
//               .no-print {
//                 display: none !important;
//               }
//               body {
//                 -webkit-print-color-adjust: exact !important;
//                 print-color-adjust: exact !important;
//               }
//             }
//           </style>
//         </head>
//         <body>
//           <div class="overlay">
//             <div class="barcode-top">
//               <img
//                 src="https://barcode.tec-it.com/barcode.ashx?data=${booking_id}&code=Code128&translate-esc=false"
//                 alt="Booking Barcode"
//               />
//             </div>

//             <h1 class="summary-heading">Order Summary</h1>

//             <h2>Booking Information</h2>
//             <p><span class="label">Booking ID:</span> ${String(booking_id).padStart(4, "0")}</p>

//             <div class="section">
//               <h2>Order Details</h2>
//               <div class="details">
//                 <img src="${getImageUrl()}" class="preview" alt="Preview" />
//                 <div>
//                   <p><span class="label">Title:</span> ${title}</p>
//                   <p><span class="label">Tickets:</span> ${order.ticket_count} ${order.ticket_count > 1 ? "Adults" : "Adult"}</p>
//                   <p><span class="label">Check-in:</span> ${new Date(order.check_in_date).toLocaleDateString()}</p>
//                   <p><span class="label">Check-out:</span> ${new Date(order.check_out_date).toLocaleDateString()}</p>
//                   <p><span class="label">Total:</span> RM ${Number(total).toFixed(2)}</p>
//                 </div>
//               </div>
//             </div>

//             <div class="section">
//               <h2>Contact Information</h2>
//               <p><span class="label">Name:</span> ${contact_name}</p>
//               <p><span class="label">Email:</span> ${contact_email}</p>
//               <p><span class="label">Phone:</span> ${contact_phone}</p>
//             </div>

//             <div class="footer">
//               <p>Thank you for booking with us!</p>
//             </div>
//           </div>

//           <script>
//             window.onload = function () {
//               setTimeout(() => {
//                 window.print();
//                 setTimeout(() => window.close(), 500);
//               }, 300);
//             };
//           </script>
//         </body>
//       </html>
//     `;

//     printWindow.document.open();
//     printWindow.document.write(htmlContent);
//     printWindow.document.close();
//   };

//   if (error) {
//     return (
//       <>
//         <Header variant="register" />
//         <div className="p-6 max-w-4xl mx-auto text-red-600 text-center">
//           <p className="text-lg font-semibold">{error}</p>
//           <button
//             className="mt-4 bg-black text-white px-4 py-2 rounded"
//             onClick={() => navigate("/")}
//           >
//             Go Back to Home
//           </button>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   if (!order) {
//     return (
//       <>
//         <Header variant="register" />
//         <div className="p-6 max-w-4xl mx-auto text-center text-gray-600">
//           Loading order summary...
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   const total = order.total_cost ?? order.ticket_count * (order.tour_price || order.package_price);
//   const title = order.tour_name || order.package_name;

//   return (
//     <>
//       <Header variant="register" />
//       <div className="min-h-screen bg-[#f8fbff] px-6 py-10 text-gray-800" ref={summaryRef}>
//         {/* Share Button */}
//         <div className="flex justify-end mb-4">
//           <button
//             className="text-gray-500 hover:text-gray-800"
//             onClick={() => setShowSharePopup(true)}
//             title="Share"
//           >
//             <FiShare2 size={20} />
//           </button>
//         </div>

//         {/* Confirmation Icon and Heading */}
//         <div className="flex flex-col items-center mb-6">
//           <div className="bg-green-100 p-3 rounded-full mb-3">
//             <svg
//               className="h-6 w-6 text-green-600"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               viewBox="0 0 24 24"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
//             </svg>
//           </div>
//           <h1 className="text-2xl font-semibold text-gray-900 mb-1">Thank you for your purchase</h1>
//           <p className="text-sm text-gray-600 text-center">
//             We’ve received your order. <br />
//             Your order number is <span className="font-semibold text-black">#{String(booking_id).padStart(4, "0")}</span>.
//           </p>
//         </div>

//         {/* Order Summary */}
//         <div className="max-w-4xl mx-auto mb-8">
//           <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
//           <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white rounded-lg shadow-sm p-4">
//             <img
//               src={getImageUrl()}
//               alt={title}
//               className="w-28 h-20 object-cover rounded"
//             />
//             <div className="flex-1">
//               <p className="font-medium text-gray-900 text-lg">{title}</p>
//               <div className="text-sm text-gray-600 mt-1 flex items-center gap-1">
//                 <span className="text-purple-700">👤</span>
//                 {order.ticket_count} {order.ticket_count > 1 ? "Adults" : "Adult"}
//               </div>
//               <div className="text-sm text-gray-600 flex items-center gap-1">
//                 <span className="text-purple-700">📅</span>
//                 {new Date(order.check_in_date).toLocaleDateString()} – {new Date(order.check_out_date).toLocaleDateString()}
//               </div>
//             </div>
//             <div className="text-sm font-semibold text-gray-800 whitespace-nowrap">
//               RM {Number(total).toFixed(2)}
//             </div>
//           </div>

//           <div className="flex justify-between mt-4 text-base font-semibold text-gray-900 border-t pt-4">
//             <span>Total</span>
//             <span>RM {Number(total).toFixed(2)}</span>
//           </div>
//         </div>

//         {/* Back to Home */}
//         <div className="flex justify-center">
//           <button
//             className="border border-gray-700 text-gray-700 px-6 py-2 rounded hover:bg-gray-100 transition"
//             onClick={() => {
//               localStorage.removeItem("contact_name");
//               localStorage.removeItem("contact_email");
//               localStorage.removeItem("contact_phone");
//               navigate("/");
//             }}
//           >
//             Back to Home
//           </button>
//         </div>
//       </div>
//       <Footer bare />

//       {/* QR Code Modal */}
//       {showQR && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center">
//           <div
//             className="absolute inset-0 bg-black/30 backdrop-blur-sm"
//             onClick={() => setShowQR(false)}
//           />
//           <div className="bg-white p-6 rounded-md shadow-md relative w-[320px] text-center z-10">
//             <button
//               className="absolute top-2 right-2 text-gray-500 hover:text-black"
//               onClick={() => setShowQR(false)}
//             >
//               ✕
//             </button>
//             <h3 className="text-lg font-semibold mb-4">Scan QR Code</h3>
//             <QRCodeCanvas value={shareLink} size={180} className="mx-auto" />
//           </div>
//         </div>
//       )}

//       {/* Share Modal Popup */}
//       {showSharePopup && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center">
//           <div
//             className="absolute inset-0 bg-black/30 backdrop-blur-sm"
//             onClick={() => setShowSharePopup(false)}
//           />
//           <div className="bg-white w-80 p-6 rounded-lg shadow-md relative z-10">
//             <button
//               className="absolute top-2 right-2 text-gray-500 hover:text-black"
//               onClick={() => setShowSharePopup(false)}
//             >
//               ✕
//             </button>
//             <h3 className="text-lg font-semibold mb-4">Share your Order</h3>
//             <div className="space-y-3">
//               <button
//                 className="w-full bg-blue-100 text-blue-700 font-medium py-2 rounded hover:bg-blue-200"
//                 onClick={() => {
//                   setShowQR(true);
//                   setShowSharePopup(false);
//                 }}
//               >
//                 Show QR Code
//               </button>
//               <button
//                 className="w-full bg-green-100 text-green-700 font-medium py-2 rounded hover:bg-green-200"
//                 onClick={copyLinkToClipboard}
//               >
//                 Copy Share Link
//               </button>
//               <button
//                 className="w-full bg-red-100 text-red-700 font-medium py-2 rounded hover:bg-red-200"
//                 onClick={printOrderSummary}
//               >
//                 Print
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }
import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";
import { FiShare2 } from "react-icons/fi";
import Header from "../components/header";
import Footer from "../components/footer";
import Imgplaceholder from "../assets/empty.webp";
import Logo from "../assets/Logo.png";

export default function OrderSummaryPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const summaryRef = useRef(null);
  const [imageUrl, setImageUrl] = useState(Imgplaceholder);

  const booking_id =
    location?.state?.booking_id ||
    new URLSearchParams(window.location.search).get("booking_id");

  const bookable_type =
    location?.state?.bookable_type ||
    new URLSearchParams(window.location.search).get("bookable_type") ||
    "tour";

  const contact_name =
    location?.state?.contact_name ||
    localStorage.getItem("contact_name") ||
    "N/A";
  const contact_email =
    location?.state?.contact_email ||
    localStorage.getItem("contact_email") ||
    "N/A";
  const contact_phone =
    location?.state?.contact_phone ||
    localStorage.getItem("contact_phone") ||
    "N/A";

  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [showQR, setShowQR] = useState(false);
  const [showSharePopup, setShowSharePopup] = useState(false);

  const shareLink = `${window.location.origin}/order_summary?booking_id=${booking_id}&bookable_type=${bookable_type}`;

  useEffect(() => {
    if (!booking_id) {
      setError("Missing booking ID.");
      return;
    }

    if (location?.state?.contact_name) {
      localStorage.setItem("contact_name", location.state.contact_name);
      localStorage.setItem("contact_email", location.state.contact_email);
      localStorage.setItem("contact_phone", location.state.contact_phone);
    }

    axios
      .get(
        `http://localhost:5174/payment_confirmation?booking_id=${booking_id}&bookable_type=${bookable_type}`,
        { withCredentials: true }
      )
      .then((res) => {
        if (res.data.success) {
          setOrder(res.data.booking);
        } else {
          setError(res.data.message || "Order not found.");
        }
      })
      .catch(() => setError("Failed to load order details."));
  }, [booking_id, bookable_type, location?.state]);

  useEffect(() => {
    document.body.style.overflow = showQR || showSharePopup ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showQR, showSharePopup]);

  useEffect(() => {
    const fetchImageFromBackend = async () => {
      if (!order) return;

      try {
        if (bookable_type === "tour" && order.tour_id) {
          const res = await axios.get(
            `http://localhost:5174/tours/${order.tour_id}`
          );
          if (res.data?.image_path) {
            setImageUrl(
              `http://localhost:5174/assets/uploads/${res.data.image_path}`
            );
          }
        } else if (bookable_type === "package" && order.package_id) {
          const res = await axios.get(
            `http://localhost:5174/packages/${order.package_id}`
          );
          if (res.data?.image_path) {
            setImageUrl(
              `http://localhost:5174/assets/uploads/${res.data.image_path}`
            );
          }
        }
      } catch (error) {
        console.error("Failed to fetch image:", error);
      }
    };

    fetchImageFromBackend();
  }, [order, bookable_type]);

  const getImageUrl = () => {
    if (order?.image_path) {
      return `http://localhost:5174/assets/uploads/${order.image_path}`;
    } else if (order?.image) {
      return order.image.startsWith("http")
        ? order.image
        : `http://localhost:5174${order.image}`;
    } else {
      return imageUrl;
    }
  };

  const copyLinkToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      alert("Link copied to clipboard!");
    } catch {
      alert("Failed to copy link.");
    }
  };

  const printOrderSummary = () => {
    if (!order) return;

    const total =
      order.total_cost ??
      order.ticket_count * (order.tour_price || order.package_price);
    const title = order.tour_name || order.package_name;
    const logoUrl = Logo;

    const printWindow = window.open("", "_blank");
    const htmlContent = `
      <html>
        <head>
          <title>Order Summary</title>
          <style>
            :root {
              --color-primary: #243D67;
              --color-secondary: #FF9746;
              --color-tertiary: #E2E1E7;
              --color-quaternary: #FFFFF7;
              --color-accent: #4F4716;
              --color-royal: #4347AE;
            }
            * { box-sizing: border-box; }
            body {
              font-family: Arial, sans-serif;
              margin: 0;
              padding: 40px;
              background: var(--color-quaternary) url('${logoUrl}') no-repeat center center;
              background-size: 300px;
            }
            .overlay {
              background-color: rgba(255, 255, 255, 0.85);
              padding: 40px;
              position: relative;
              z-index: 1;
            }
            .barcode-top {
              position: absolute;
              top: 30px;
              right: 30px;
            }
            .barcode-top img {
              width: 140px;
              height: auto;
            }
            .summary-heading {
              text-align: center;
              color: var(--color-primary);
              font-size: 24px;
              margin-top: 100px;
              margin-bottom: 20px;
              position: relative;
              z-index: 2;
            }
            .logo {
              text-align: center;
              margin-bottom: 10px;
            }
            .logo img {
              height: 60px;
            }
            h1 {
              text-align: center;
              color: var(--color-primary);
              font-size: 24px;
              margin-bottom: 20px;
            }
            h2 {
              font-size: 18px;
              margin-top: 30px;
              color: var(--color-royal);
            }
            .section {
              margin-top: 20px;
            }
            .details {
              display: flex;
              align-items: center;
              gap: 20px;
              margin-top: 10px;
            }
            img.preview {
              width: 100px;
              height: 100px;
              object-fit: cover;
              border-radius: 8px;
              border: 2px solid var(--color-tertiary);
            }
            .label {
              font-weight: bold;
              color: var(--color-accent);
            }
            .footer {
              text-align: center;
              margin-top: 50px;
              color: var(--color-secondary);
            }
            @media print {
              .no-print { display: none !important; }
              body {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
              }
            }
          </style>
        </head>
        <body>
          <div class="overlay">
            <div class="barcode-top">
              <img 
                src="https://barcode.tec-it.com/barcode.ashx?data=${booking_id}&code=Code128&translate-esc=false"
                alt="Booking Barcode"
              />
            </div>
            <h1 class="summary-heading">Order Summary</h1>
            <h2>Booking Information</h2>
            <p><span class="label">Booking ID:</span> ${String(
              booking_id
            ).padStart(4, "0")}</p>

            <div class="section">
              <h2>Order Details</h2>
              <div class="details">
                <img src="${getImageUrl()}" class="preview" alt="Preview" />
                <div>
                  <p><span class="label">Title:</span> ${title}</p>
                  <p><span class="label">Tickets:</span> ${
                    order.ticket_count
                  } ${order.ticket_count > 1 ? "Adults" : "Adult"}</p>
                  <p><span class="label">Check-in:</span> ${new Date(
                    order.check_in_date
                  ).toLocaleDateString()}</p>
                  <p><span class="label">Check-out:</span> ${new Date(
                    order.check_out_date
                  ).toLocaleDateString()}</p>
                  <p><span class="label">Total:</span> RM ${Number(
                    total
                  ).toFixed(2)}</p>
                </div>
              </div>
            </div>

            <div class="section">
              <h2>Contact Information</h2>
              <p><span class="label">Name:</span> ${contact_name}</p>
              <p><span class="label">Email:</span> ${contact_email}</p>
              <p><span class="label">Phone:</span> ${contact_phone}</p>
            </div>

            <div class="footer">
              <p>Thank you for booking with us!</p>
            </div>
          </div>
          <script>
            window.onload = function () {
              setTimeout(() => {
                window.print();
                setTimeout(() => window.close(), 500);
              }, 300);
            };
          </script>
        </body>
      </html>
    `;
    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };
  if (error) {
    return (
      <>
        <Header variant="register" />
        <div className="p-6 max-w-4xl mx-auto text-red-600 text-center">
          <p className="text-lg font-semibold">{error}</p>
          <button
            className="mt-4 bg-black text-white px-4 py-2 rounded"
            onClick={() => navigate("/")}
          >
            Go Back to Home
          </button>
        </div>
        <Footer />
      </>
    );
  }

  if (!order) {
    return (
      <>
        <Header variant="register" />
        <div className="p-6 max-w-4xl mx-auto text-center text-gray-600">
          Loading order summary...
        </div>
        <Footer />
      </>
    );
  }

  const total =
    order.total_cost ??
    order.ticket_count * (order.tour_price || order.package_price);
  const title = order.tour_name || order.package_name;

  return (
    <>
      <Header variant="register" />
      <div
        className="min-h-screen bg-[#f8fbff] px-6 py-10 text-gray-800"
        ref={summaryRef}
      >
        {/* Share Button */}
        <div className="flex justify-end mb-4">
          <button
            className="text-gray-500 hover:text-gray-800"
            onClick={() => setShowSharePopup(true)}
            title="Share"
          >
            <FiShare2 size={20} />
          </button>
        </div>

        {/* Confirmation Icon and Heading */}
        <div className="flex flex-col items-center mb-6">
          <div className="bg-green-100 p-3 rounded-full mb-3">
            <svg
              className="h-6 w-6 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">
            Thank you for your purchase
          </h1>
          <p className="text-sm text-gray-600 text-center">
            We’ve received your order. <br />
            Your order number is{" "}
            <span className="font-semibold text-black">
              #{String(booking_id).padStart(4, "0")}
            </span>
            .
          </p>
        </div>

        {/* Order Summary */}
        <div className="max-w-4xl mx-auto mb-8">
          <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white rounded-lg shadow-sm p-4">
            <img
              src={getImageUrl()}
              alt={title}
              className="w-28 h-20 object-cover rounded"
            />
            <div className="flex-1">
              <p className="font-medium text-gray-900 text-lg">{title}</p>
              <div className="text-sm text-gray-600 mt-1 flex items-center gap-1">
                <span className="text-purple-700">👤</span>
                {order.ticket_count}{" "}
                {order.ticket_count > 1 ? "Adults" : "Adult"}
              </div>
              <div className="text-sm text-gray-600 flex items-center gap-1">
                <span className="text-purple-700">📅</span>
                {new Date(order.check_in_date).toLocaleDateString()} –{" "}
                {new Date(order.check_out_date).toLocaleDateString()}
              </div>
            </div>
            <div className="text-sm font-semibold text-gray-800 whitespace-nowrap">
              RM {Number(total).toFixed(2)}
            </div>
          </div>

          <div className="flex justify-between mt-4 text-base font-semibold text-gray-900 border-t pt-4">
            <span>Total</span>
            <span>RM {Number(total).toFixed(2)}</span>
          </div>
        </div>

        {/* Back to Home */}
        <div className="flex justify-center">
          <button
            className="border border-gray-700 text-gray-700 px-6 py-2 rounded hover:bg-gray-100 transition"
            onClick={() => {
              localStorage.removeItem("contact_name");
              localStorage.removeItem("contact_email");
              localStorage.removeItem("contact_phone");
              navigate("/");
            }}
          >
            Back to Home
          </button>
        </div>
      </div>
      <Footer bare />

      {/* QR Code Modal */}
      {showQR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setShowQR(false)}
          />
          <div className="bg-white p-6 rounded-md shadow-md relative w-[320px] text-center z-10">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
              onClick={() => setShowQR(false)}
            >
              ✕
            </button>
            <h3 className="text-lg font-semibold mb-4">Scan QR Code</h3>
            <QRCodeCanvas value={shareLink} size={180} className="mx-auto" />
          </div>
        </div>
      )}

      {/* Share Modal Popup */}
      {showSharePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setShowSharePopup(false)}
          />
          <div className="bg-white w-80 p-6 rounded-lg shadow-md relative z-10">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
              onClick={() => setShowSharePopup(false)}
            >
              ✕
            </button>
            <h3 className="text-lg font-semibold mb-4">Share your Order</h3>
            <div className="space-y-3">
              <button
                className="w-full bg-blue-100 text-blue-700 font-medium py-2 rounded hover:bg-blue-200"
                onClick={() => {
                  setShowQR(true);
                  setShowSharePopup(false);
                }}
              >
                Show QR Code
              </button>
              <button
                className="w-full bg-green-100 text-green-700 font-medium py-2 rounded hover:bg-green-200"
                onClick={copyLinkToClipboard}
              >
                Copy Share Link
              </button>
              <button
                className="w-full bg-red-100 text-red-700 font-medium py-2 rounded hover:bg-red-200"
                onClick={printOrderSummary}
              >
                Print
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
