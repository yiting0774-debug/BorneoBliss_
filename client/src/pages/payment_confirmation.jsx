// import React, { useEffect, useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import axios from "axios";
// import {
//   TbHexagonNumber1,
//   TbHexagonNumber2,
//   TbHexagonNumber3,
// } from "react-icons/tb";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";

// const MALAYSIAN_BANKS = [
//   {
//     name: "Maybank",
//     code: "MBB",
//     pattern: /^(\d{2})(\d{4})(\d{7})(\d{1})$/,
//     format: "$1-$2-$3-$4",
//   },
//   {
//     name: "CIMB Bank",
//     code: "CIMB",
//     pattern: /^(\d{3})(\d{4})(\d{4})$/,
//     format: "$1-$2-$3",
//   },
//   {
//     name: "Public Bank",
//     code: "PBB",
//     pattern: /^(\d{4})(\d{2})(\d{5})$/,
//     format: "$1-$2-$3",
//   },
//   {
//     name: "RHB Bank",
//     code: "RHB",
//     pattern: /^(\d{3})(\d{4})(\d{4})$/,
//     format: "$1-$2-$3",
//   },
//   {
//     name: "Hong Leong Bank",
//     code: "HLB",
//     pattern: /^(\d{3})(\d{4})(\d{4})$/,
//     format: "$1-$2-$3",
//   },
//   {
//     name: "AmBank",
//     code: "AMB",
//     pattern: /^(\d{3})(\d{4})(\d{4})$/,
//     format: "$1-$2-$3",
//   },
//   {
//     name: "Bank Rakyat",
//     code: "BKR",
//     pattern: /^(\d{4})(\d{4})(\d{4})$/,
//     format: "$1 $2 $3",
//   },
//   {
//     name: "Bank Islam",
//     code: "BIMB",
//     pattern: /^(\d{3})(\d{4})(\d{4})$/,
//     format: "$1-$2-$3",
//   },
//   {
//     name: "OCBC Bank",
//     code: "OCBC",
//     pattern: /^(\d{3})(\d{4})(\d{4})$/,
//     format: "$1-$2-$3",
//   },
//   {
//     name: "HSBC Bank",
//     code: "HSBC",
//     pattern: /^(\d{3})(\d{4})(\d{4})$/,
//     format: "$1-$2-$3",
//   },
// ];

// export default function PaymentConfirmation() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const booking_id =
//     location?.state?.booking_id ||
//     new URLSearchParams(window.location.search).get("booking_id");
//   const bookable_type = location?.state?.bookable_type || "tour";
//   const ticket_count = location?.state?.ticket_count || 1;
//   const name = location?.state?.name || "-";
//   const check_in_date = location?.state?.check_in_date || "-";
//   const check_out_date = location?.state?.check_out_date || "-";
//   const totalCost = location?.state?.totalCost || 0;

//   const [tourData, setTourData] = useState(null);
//   const [currentStep, setCurrentStep] = useState(1);
//   const [error, setError] = useState("");
//   const [fetchError, setFetchError] = useState("");
//   const [uploadError, setUploadError] = useState("");
//   const [bankValidationError, setBankValidationError] = useState("");

//   const [contact, setContact] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//   });
//   const [activity, setActivity] = useState({
//     travelerFirst: "",
//     travelerLast: "",
//     meetingOption: "",
//     pickupLocation: "",
//     tourLanguage: "English",
//     specialRequest: "",
//   });

//   const [paymentMethod, setPaymentMethod] = useState("bank");
//   const [bankInfo, setBankInfo] = useState({
//     bankName: "",
//     bankCode: "",
//     accountNumber: "",
//     formattedAccountNumber: "",
//     remarks: "",
//   });
//   const [cardDetails, setCardDetails] = useState({
//     cardNumber: "",
//     formattedCardNumber: "",
//     expiryDate: "",
//     cvv: "",
//     nameOnCard: "",
//   });

//   const [showUploadModal, setShowUploadModal] = useState(false);
//   const [paymentProof, setPaymentProof] = useState(null);
//   const [uploading, setUploading] = useState(false);

//   useEffect(() => {
//     if (!booking_id) {
//       setFetchError("Missing booking ID.");
//       return;
//     }

//     axios
//       .get(
//         `http://localhost:5174/payment_confirmation?booking_id=${booking_id}&bookable_type=${bookable_type}`,
//         {
//           withCredentials: true,
//         }
//       )
//       .then((res) => {
//         if (res.data.success) setTourData(res.data.booking);
//         else setFetchError(res.data.message || "Booking not found.");
//       })
//       .catch((err) => {
//         console.error("Fetch error:", err);
//         setFetchError("Failed to fetch payment info.");
//       });
//   }, [booking_id, bookable_type]);

//   const isContactValid = () =>
//     contact.firstName &&
//     contact.lastName &&
//     contact.email.includes("@") &&
//     contact.phone;
//   const isActivityValid = () =>
//     activity.travelerFirst &&
//     activity.travelerLast &&
//     (activity.meetingOption === "later" || activity.pickupLocation);
//   const isBankInfoValid = () =>
//     bankInfo.bankName &&
//     bankInfo.accountNumber &&
//     bankInfo.remarks &&
//     !bankValidationError;
//   const isCardInfoValid = () =>
//     cardDetails.cardNumber &&
//     cardDetails.expiryDate &&
//     cardDetails.cvv &&
//     cardDetails.nameOnCard;

//   const handleNext = (checkFn, nextStep) => {
//     if (checkFn()) {
//       setError("");
//       setCurrentStep(nextStep);
//     } else {
//       setError("Please complete all required fields.");
//     }
//   };

//   const handleBankChange = (e) => {
//     const selectedBank = MALAYSIAN_BANKS.find(
//       (bank) => bank.name === e.target.value
//     );
//     setBankInfo({
//       ...bankInfo,
//       bankName: e.target.value,
//       bankCode: selectedBank?.code || "",
//       accountNumber: "",
//       formattedAccountNumber: "",
//     });
//     setBankValidationError("");
//   };

//   const handleAccountNumberChange = (e) => {
//     const rawValue = e.target.value.replace(/\D/g, "");
//     const selectedBank = MALAYSIAN_BANKS.find(
//       (bank) => bank.name === bankInfo.bankName
//     );

//     let formattedValue = rawValue;
//     let validationError = "";

//     if (selectedBank) {
//       if (!selectedBank.pattern.test(rawValue)) {
//         validationError = `Invalid account number format for ${selectedBank.name}`;
//       } else {
//         formattedValue = rawValue.replace(
//           selectedBank.pattern,
//           selectedBank.format
//         );
//       }
//     }

//     setBankInfo({
//       ...bankInfo,
//       accountNumber: rawValue,
//       formattedAccountNumber: formattedValue,
//     });
//     setBankValidationError(validationError);
//   };

//   const handleCardNumberChange = (e) => {
//     const value = e.target.value.replace(/\D/g, "");
//     let formattedValue = value.match(/.{1,4}/g)?.join(" ") || value;
//     setCardDetails({
//       ...cardDetails,
//       cardNumber: value,
//       formattedCardNumber: formattedValue,
//     });
//   };

//   const handleExpiryDateChange = (e) => {
//     let value = e.target.value.replace(/\D/g, "");
//     if (value.length > 2)
//       value = value.substring(0, 2) + "/" + value.substring(2, 4);
//     setCardDetails({ ...cardDetails, expiryDate: value });
//   };

//   const handleFinalSubmit = async () => {
//     if (paymentMethod === "bank" && !isBankInfoValid()) {
//       setError("Please complete all bank payment details.");
//       return;
//     }

//     if (paymentMethod === "card" && !isCardInfoValid()) {
//       setError("Please complete all card details.");
//       return;
//     }

//     if (!booking_id || !totalCost) {
//       setError("Missing booking or payment details.");
//       return;
//     }

//     try {
//       const res = await axios.post(
//         "http://localhost:5174/payment_confirmation",
//         {
//           booking_id,
//           amount: totalCost,
//           method: paymentMethod,
//           ...(paymentMethod === "bank"
//             ? {
//                 bank_name: bankInfo.bankName,
//                 bank_code: bankInfo.bankCode,
//                 account_number: bankInfo.accountNumber,
//                 remarks: bankInfo.remarks,
//               }
//             : cardDetails),
//         },
//         { withCredentials: true }
//       );

//       if (res.data.success) {
//         const contactPayload = {
//           booking_id,
//           contact_name: `${contact.firstName} ${contact.lastName}`,
//           contact_email: contact.email,
//           contact_phone: contact.phone,
//         };

//         if (paymentMethod === "bank") {
//           setShowUploadModal(true);
//         } else {
//           navigate("/summary", { state: contactPayload });
//         }
//       } else {
//         setError(res.data.message || "Payment failed.");
//       }
//     } catch (err) {
//       console.error("POST error:", err);
//       setError("Server error during payment.");
//     }
//   };

//   const handleUpload = async () => {
//     setUploadError("");

//     if (!paymentProof) {
//       setUploadError("Please select a file.");
//       return;
//     }

//     const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
//     const maxSizeMB = 5;

//     if (!allowedTypes.includes(paymentProof.type)) {
//       setUploadError("Only JPG, PNG or PDF files are allowed.");
//       return;
//     }

//     if (paymentProof.size > maxSizeMB * 1024 * 1024) {
//       setUploadError("File size exceeds 5MB.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("proof", paymentProof);
//     formData.append("booking_id", booking_id);

//     try {
//       setUploading(true);
//       const res = await axios.post("http://localhost:5174/upload", formData, {
//         withCredentials: true,
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       if (res.data.success) {
//         setShowUploadModal(false);
//         setPaymentProof(null);
//         setUploadError("");

//         navigate("/summary", {
//           state: {
//             booking_id,
//             contact_name: `${contact.firstName} ${contact.lastName}`,
//             contact_email: contact.email,
//             contact_phone: contact.phone,
//           },
//         });
//       } else {
//         setUploadError(res.data.message || "Upload failed.");
//       }
//     } catch (err) {
//       console.error("Upload error:", err);
//       setUploadError("Server error during file upload.");
//     } finally {
//       setUploading(false);
//     }
//   };

//   const labelType = bookable_type === "package" ? "Package" : "Tour";
//   const tourName = tourData?.tour_name || tourData?.package_name || name;
//   const price = tourData?.tour_price || tourData?.package_price || totalCost;

//   return (
//     <>
//       <div
//         className={`min-h-screen bg-gray-100 flex flex-col md:flex-row gap-6 px-4 md:px-10 py-8 transition-all duration-300 ${
//           showUploadModal ? "blur-sm pointer-events-none select-none" : ""
//         }`}
//       >
//         <div className="flex-1 space-y-6">
//           <section className="border rounded-lg p-5 bg-white shadow-sm">
//             <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
//               <TbHexagonNumber1 /> Contact Details
//             </h2>
//             {error && (
//               <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
//                 {error}
//               </div>
//             )}
//             <div className="grid grid-cols-2 gap-4 mb-4">
//               <input
//                 className="border p-2 rounded"
//                 placeholder="First Name"
//                 value={contact.firstName}
//                 onChange={(e) =>
//                   setContact({ ...contact, firstName: e.target.value })
//                 }
//               />
//               <input
//                 className="border p-2 rounded"
//                 placeholder="Last Name"
//                 value={contact.lastName}
//                 onChange={(e) =>
//                   setContact({ ...contact, lastName: e.target.value })
//                 }
//               />
//             </div>
//             <input
//               className="border p-2 rounded w-full mb-4"
//               placeholder="Email"
//               value={contact.email}
//               onChange={(e) =>
//                 setContact({ ...contact, email: e.target.value })
//               }
//             />
//             <PhoneInput
//               country="my"
//               value={contact.phone}
//               onChange={(phone) => setContact({ ...contact, phone })}
//               inputClass="!w-full"
//               containerClass="mb-4"
//             />
//             <button
//               onClick={() => handleNext(isContactValid, 2)}
//               disabled={!isContactValid()}
//               className={`mt-2 px-6 py-2 rounded ${
//                 isContactValid()
//                   ? "bg-black text-white hover:bg-gray-800"
//                   : "bg-gray-300 text-gray-600 cursor-not-allowed"
//               }`}
//             >
//               Next
//             </button>
//           </section>

//           <section className="border rounded-lg p-5 bg-white shadow-sm">
//             <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
//               <TbHexagonNumber2 /> Activity Details
//             </h2>
//             {currentStep >= 2 ? (
//               <>
//                 <div className="mb-4 text-sm text-gray-700">
//                   <p>
//                     <strong>{labelType}:</strong> {tourName}
//                   </p>
//                   <p>
//                     <strong>Guests:</strong> {ticket_count} Adult(s)
//                   </p>
//                   <p>
//                     <strong>Dates:</strong> {check_in_date?.slice(0, 10)} to{" "}
//                     {check_out_date?.slice(0, 10)}
//                   </p>
//                 </div>
//                 <div className="grid grid-cols-2 gap-4 mb-4">
//                   <input
//                     className="border p-2 rounded"
//                     placeholder="Traveler First Name"
//                     value={activity.travelerFirst}
//                     onChange={(e) =>
//                       setActivity({
//                         ...activity,
//                         travelerFirst: e.target.value,
//                       })
//                     }
//                   />
//                   <input
//                     className="border p-2 rounded"
//                     placeholder="Traveler Last Name"
//                     value={activity.travelerLast}
//                     onChange={(e) =>
//                       setActivity({ ...activity, travelerLast: e.target.value })
//                     }
//                   />
//                 </div>
//                 <label className="block text-sm font-semibold mb-2">
//                   Meeting Option
//                 </label>
//                 <div className="space-y-2 mb-4">
//                   {["pickup", "own", "later"].map((option) => (
//                     <label
//                       key={option}
//                       className="flex items-start gap-2 border p-2 rounded cursor-pointer"
//                     >
//                       <input
//                         type="radio"
//                         name="meetingOption"
//                         value={option}
//                         checked={activity.meetingOption === option}
//                         onChange={() =>
//                           setActivity({ ...activity, meetingOption: option })
//                         }
//                       />
//                       <span>
//                         {option === "pickup"
//                           ? "I'd like to be picked up"
//                           : option === "own"
//                           ? "I'll make my own way"
//                           : "I'll decide later"}
//                       </span>
//                     </label>
//                   ))}
//                   {(activity.meetingOption === "pickup" ||
//                     activity.meetingOption === "own") && (
//                     <input
//                       className="border p-2 rounded w-full mt-2"
//                       placeholder="Pick-up Location"
//                       value={activity.pickupLocation}
//                       onChange={(e) =>
//                         setActivity({
//                           ...activity,
//                           pickupLocation: e.target.value,
//                         })
//                       }
//                     />
//                   )}
//                 </div>
//                 <div className="grid grid-cols-2 gap-4 mb-6">
//                   <select
//                     className="border p-2 rounded"
//                     value={activity.tourLanguage}
//                     onChange={(e) =>
//                       setActivity({ ...activity, tourLanguage: e.target.value })
//                     }
//                   >
//                     <option>English</option>
//                     <option>Mandarin</option>
//                   </select>
//                   <input
//                     className="border p-2 rounded"
//                     placeholder="Special Requests"
//                     value={activity.specialRequest}
//                     onChange={(e) =>
//                       setActivity({
//                         ...activity,
//                         specialRequest: e.target.value,
//                       })
//                     }
//                   />
//                 </div>
//                 <button
//                   onClick={() => handleNext(isActivityValid, 3)}
//                   disabled={!isActivityValid()}
//                   className={`px-6 py-2 rounded ${
//                     isActivityValid()
//                       ? "bg-black text-white hover:bg-gray-800"
//                       : "bg-gray-300 text-gray-600 cursor-not-allowed"
//                   }`}
//                 >
//                   Next
//                 </button>
//               </>
//             ) : (
//               <p className="text-sm text-gray-500">
//                 Please complete Step ① first.
//               </p>
//             )}
//           </section>

//           <section className="border rounded-lg p-5 bg-white shadow-sm">
//             <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
//               <TbHexagonNumber3 /> Payment
//             </h2>
//             {currentStep >= 3 ? (
//               <>
//                 {fetchError && (
//                   <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
//                     {fetchError}
//                   </div>
//                 )}
//                 <div className="flex justify-between items-center border p-3 rounded mb-4">
//                   <span className="text-sm font-semibold">Payment Amount</span>
//                   <span className="font-bold">RM {price}</span>
//                 </div>
//                 <div className="flex gap-4 mb-6">
//                   {["bank", "card"].map((method) => (
//                     <label
//                       key={method}
//                       className={`flex-1 border rounded p-3 text-center cursor-pointer ${
//                         paymentMethod === method
//                           ? "bg-black text-white"
//                           : "bg-white"
//                       }`}
//                     >
//                       <input
//                         type="radio"
//                         name="paymentMethod"
//                         value={method}
//                         checked={paymentMethod === method}
//                         onChange={() => setPaymentMethod(method)}
//                         className="hidden"
//                       />
//                       {method === "bank"
//                         ? "Bank Transfer"
//                         : "Debit / Credit Card"}
//                     </label>
//                   ))}
//                 </div>
//                 {paymentMethod === "bank" ? (
//                   <div className="space-y-4 mb-6">
//                     <select
//                       className="w-full p-2 border rounded"
//                       value={bankInfo.bankName}
//                       onChange={handleBankChange}
//                       required
//                     >
//                       <option value="">Select Bank</option>
//                       {MALAYSIAN_BANKS.map((bank) => (
//                         <option key={bank.code} value={bank.name}>
//                           {bank.name}
//                         </option>
//                       ))}
//                     </select>

//                     <div className="relative">
//                       <input
//                         type="text"
//                         placeholder="Account Number"
//                         value={
//                           bankInfo.formattedAccountNumber ||
//                           bankInfo.accountNumber
//                         }
//                         onChange={handleAccountNumberChange}
//                         className="w-full p-2 border rounded"
//                         disabled={!bankInfo.bankName}
//                       />
//                       {bankInfo.bankName && !bankInfo.accountNumber && (
//                         <div className="absolute text-xs text-gray-500 mt-1 pl-2 italic">
//                           Enter account number for{" "}
//                           <span className="font-semibold">
//                             {bankInfo.bankName}
//                           </span>
//                         </div>
//                       )}
//                     </div>

//                     {bankValidationError && (
//                       <div className="text-red-500 text-sm">
//                         {bankValidationError}
//                       </div>
//                     )}

//                     {bankInfo.formattedAccountNumber &&
//                       !bankValidationError && <></>}

//                     <input
//                       type="text"
//                       placeholder="Remarks (e.g., Booking Reference)"
//                       value={bankInfo.remarks}
//                       onChange={(e) =>
//                         setBankInfo({ ...bankInfo, remarks: e.target.value })
//                       }
//                       className="w-full p-2 border rounded mt-2"
//                     />
//                   </div>
//                 ) : (
//                   <div className="space-y-4 mb-6">
//                     {/* Card Number with credit card icon */}
//                     <div className="relative">
//                       <input
//                         type="text"
//                         placeholder="1234 5678 9012 3456"
//                         value={
//                           cardDetails.formattedCardNumber ||
//                           cardDetails.cardNumber
//                         }
//                         onChange={handleCardNumberChange}
//                         className="w-full p-4 pl-12 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                       />
//                       <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           className="h-6 w-6 text-gray-400"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                           stroke="currentColor"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
//                           />
//                         </svg>
//                       </div>
//                     </div>

//                     {/* Expiry and CVV in one row */}
//                     <div className="grid grid-cols-2 gap-4">
//                       {/* Expiry Date */}
//                       <div className="relative">
//                         <input
//                           type="text"
//                           placeholder="MM/YY"
//                           value={cardDetails.expiryDate}
//                           onChange={handleExpiryDateChange}
//                           className="w-full p-4 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                         />
//                         <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="h-5 w-5 text-gray-400"
//                             fill="none"
//                             viewBox="0 0 24 24"
//                             stroke="currentColor"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth={2}
//                               d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
//                             />
//                           </svg>
//                         </div>
//                       </div>

//                       {/* CVV with help icon */}
//                       <div className="relative">
//                         <input
//                           type="text"
//                           placeholder="CVV"
//                           value={cardDetails.cvv}
//                           onChange={(e) =>
//                             setCardDetails({
//                               ...cardDetails,
//                               cvv: e.target.value.replace(/\D/g, ""),
//                             })
//                           }
//                           className="w-full p-4 pr-12 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                           maxLength="3"
//                         />
//                         <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="h-5 w-5 text-gray-400"
//                             fill="none"
//                             viewBox="0 0 24 24"
//                             stroke="currentColor"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth={2}
//                               d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//                             />
//                           </svg>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Cardholder Name */}
//                     <div className="relative">
//                       <input
//                         type="text"
//                         placeholder="Cardholder Name"
//                         value={cardDetails.nameOnCard}
//                         onChange={(e) =>
//                           setCardDetails({
//                             ...cardDetails,
//                             nameOnCard: e.target.value,
//                           })
//                         }
//                         className="w-full p-4 pl-12 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                       />
//                       <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           className="h-6 w-6 text-gray-400"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                           stroke="currentColor"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
//                           />
//                         </svg>
//                       </div>
//                     </div>

//                     {/* Card Type Indicators (optional) */}
//                     <div className="flex gap-2 justify-end">
//                       <div className="h-8 w-12 bg-gray-100 rounded flex items-center justify-center">
//                         <span className="text-xs text-gray-500">VISA</span>
//                       </div>
//                       <div className="h-8 w-12 bg-gray-100 rounded flex items-center justify-center">
//                         <span className="text-xs text-gray-500">MC</span>
//                       </div>
//                       <div className="h-8 w-12 bg-gray-100 rounded flex items-center justify-center">
//                         <span className="text-xs text-gray-500">AMEX</span>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//                 <button
//                   onClick={handleFinalSubmit}
//                   disabled={
//                     (paymentMethod === "bank" && !isBankInfoValid()) ||
//                     (paymentMethod === "card" && !isCardInfoValid())
//                   }
//                   className={`w-full px-6 py-3 rounded ${
//                     (paymentMethod === "bank" && isBankInfoValid()) ||
//                     (paymentMethod === "card" && isCardInfoValid())
//                       ? "bg-black text-white hover:bg-gray-800"
//                       : "bg-gray-300 text-gray-600 cursor-not-allowed"
//                   }`}
//                 >
//                   {paymentMethod === "bank"
//                     ? "Upload Payment Proof"
//                     : "Submit Payment"}
//                 </button>

//                 <div className="mt-6 text-center text-sm text-gray-600">
//                   <p>
//                     By proceeding, you agree to our{" "}
//                     <a
//                       href="/cancellation-policy"
//                       className="text-blue-700 font-semibold underline hover:text-blue-900"
//                     >
//                       Cancellation & Refund Policy
//                     </a>
//                     .
//                   </p>
//                 </div>
//               </>
//             ) : (
//               <p className="text-sm text-gray-500">
//                 Please complete Step ② first.
//               </p>
//             )}
//           </section>
//         </div>

//         <aside className="w-full md:w-[350px] bg-white border rounded-lg shadow-sm h-fit p-6">
//           <h3 className="font-semibold text-lg mb-4">📝 Booking Summary</h3>
//           <div className="space-y-3 text-sm text-gray-700">
//             <div className="flex justify-between">
//               <span>{labelType}</span>
//               <span>{tourName}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Guests</span>
//               <span>{ticket_count} Adult</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Check-In</span>
//               <span>{check_in_date?.slice(0, 10)}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Check-Out</span>
//               <span>{check_out_date?.slice(0, 10)}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Language</span>
//               <span>{activity.tourLanguage}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Contact</span>
//               <span>{contact.email || "-"}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Method</span>
//               <span>{paymentMethod === "card" ? "Card" : "Bank"}</span>
//             </div>
//             <div className="border-t pt-3 flex justify-between font-semibold text-base">
//               <span>Total</span>
//               <span>RM {price}</span>
//             </div>
//           </div>
//         </aside>
//       </div>

//       {showUploadModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-50 backdrop-blur-sm">
//           <div className="bg-white p-6 rounded-lg w-[90%] max-w-md shadow-lg relative">
//             <h2 className="text-lg font-semibold mb-4">
//               📤 Upload Payment Proof
//             </h2>
//             {uploadError && (
//               <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
//                 {uploadError}
//               </div>
//             )}
//             <input
//               type="file"
//               accept="image/*,application/pdf"
//               onChange={(e) => {
//                 setPaymentProof(e.target.files[0]);
//                 setUploadError("");
//               }}
//               className="mb-4 w-full"
//             />
//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={() => {
//                   setShowUploadModal(false);
//                   setPaymentProof(null);
//                   setUploadError("");
//                 }}
//                 className="px-4 py-2 border border-gray-300 rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleUpload}
//                 disabled={uploading}
//                 className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
//               >
//                 {uploading ? "Uploading. . ." : "Submit Payment"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import {
  TbHexagonNumber1,
  TbHexagonNumber2,
  TbHexagonNumber3,
} from "react-icons/tb";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const MALAYSIAN_BANKS = [
  {
    name: "Maybank",
    code: "MBB",
    pattern: /^(\d{2})(\d{4})(\d{7})(\d{1})$/,
    format: "$1-$2-$3-$4",
  },
  {
    name: "CIMB Bank",
    code: "CIMB",
    pattern: /^(\d{3})(\d{4})(\d{4})$/,
    format: "$1-$2-$3",
  },
  {
    name: "Public Bank",
    code: "PBB",
    pattern: /^(\d{4})(\d{2})(\d{5})$/,
    format: "$1-$2-$3",
  },
  {
    name: "RHB Bank",
    code: "RHB",
    pattern: /^(\d{3})(\d{4})(\d{4})$/,
    format: "$1-$2-$3",
  },
  {
    name: "Hong Leong Bank",
    code: "HLB",
    pattern: /^(\d{3})(\d{4})(\d{4})$/,
    format: "$1-$2-$3",
  },
  {
    name: "AmBank",
    code: "AMB",
    pattern: /^(\d{3})(\d{4})(\d{4})$/,
    format: "$1-$2-$3",
  },
  {
    name: "Bank Rakyat",
    code: "BKR",
    pattern: /^(\d{4})(\d{4})(\d{4})$/,
    format: "$1 $2 $3",
  },
  {
    name: "Bank Islam",
    code: "BIMB",
    pattern: /^(\d{3})(\d{4})(\d{4})$/,
    format: "$1-$2-$3",
  },
  {
    name: "OCBC Bank",
    code: "OCBC",
    pattern: /^(\d{3})(\d{4})(\d{4})$/,
    format: "$1-$2-$3",
  },
  {
    name: "HSBC Bank",
    code: "HSBC",
    pattern: /^(\d{3})(\d{4})(\d{4})$/,
    format: "$1-$2-$3",
  },
];

export default function PaymentConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();

  const booking_id =
    location?.state?.booking_id ||
    new URLSearchParams(window.location.search).get("booking_id");
  const bookable_type = location?.state?.bookable_type || "tour";
  const ticket_count = location?.state?.ticket_count || 1;
  const name = location?.state?.name || "-";
  const check_in_date = location?.state?.check_in_date || "-";
  const check_out_date = location?.state?.check_out_date || "-";
  const totalCost = location?.state?.totalCost || 0;

  const [tourData, setTourData] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState("");
  const [fetchError, setFetchError] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [bankValidationError, setBankValidationError] = useState("");

  const [contact, setContact] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [activity, setActivity] = useState({
    travelerFirst: "",
    travelerLast: "",
    meetingOption: "",
    pickupLocation: "",
    tourLanguage: "English",
    specialRequest: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [bankInfo, setBankInfo] = useState({
    bankName: "",
    bankCode: "",
    accountNumber: "",
    formattedAccountNumber: "",
    remarks: "",
  });
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    formattedCardNumber: "",
    expiryDate: "",
    cvv: "",
    nameOnCard: "",
  });

  useEffect(() => {
    const paymentData = {
      contact,
      activity,
      paymentMethod,
      bankInfo,
      cardDetails,
    };
  }, [contact, activity, paymentMethod, bankInfo, cardDetails]);

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [paymentProof, setPaymentProof] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!booking_id) {
      setFetchError("Missing booking ID.");
      return;
    }

    axios
      .get(
        `http://localhost:5174/payment_confirmation?booking_id=${booking_id}&bookable_type=${bookable_type}`,
        {
          withCredentials: true,
        }
      )
      .then((res) => {
        if (res.data.success) setTourData(res.data.booking);
        else setFetchError(res.data.message || "Booking not found.");
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setFetchError("Failed to fetch payment info.");
      });
  }, [booking_id, bookable_type]);

  const isContactValid = () =>
    contact.firstName &&
    contact.lastName &&
    contact.email.includes("@") &&
    contact.phone;
  const isActivityValid = () =>
    activity.travelerFirst &&
    activity.travelerLast &&
    (activity.meetingOption === "later" || activity.pickupLocation);
  const isBankInfoValid = () =>
    bankInfo.bankName &&
    bankInfo.accountNumber &&
    bankInfo.remarks &&
    !bankValidationError;
  const isCardInfoValid = () =>
    cardDetails.cardNumber &&
    cardDetails.expiryDate &&
    cardDetails.cvv &&
    cardDetails.nameOnCard;

  const handleNext = (checkFn, nextStep) => {
    if (checkFn()) {
      setError("");
      setCurrentStep(nextStep);
    } else {
      setError("Please complete all required fields.");
    }
  };

  const handleBankChange = (e) => {
    const selectedBank = MALAYSIAN_BANKS.find(
      (bank) => bank.name === e.target.value
    );
    setBankInfo({
      ...bankInfo,
      bankName: e.target.value,
      bankCode: selectedBank?.code || "",
      accountNumber: "",
      formattedAccountNumber: "",
    });
    setBankValidationError("");
  };

  const handleAccountNumberChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    const selectedBank = MALAYSIAN_BANKS.find(
      (bank) => bank.name === bankInfo.bankName
    );

    let formattedValue = rawValue;
    let validationError = "";

    if (selectedBank) {
      if (!selectedBank.pattern.test(rawValue)) {
        validationError = `Invalid account number format for ${selectedBank.name}`;
      } else {
        formattedValue = rawValue.replace(
          selectedBank.pattern,
          selectedBank.format
        );
      }
    }

    setBankInfo({
      ...bankInfo,
      accountNumber: rawValue,
      formattedAccountNumber: formattedValue,
    });
    setBankValidationError(validationError);
  };

  const handleCardNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    let formattedValue = value.match(/.{1,4}/g)?.join(" ") || value;
    setCardDetails({
      ...cardDetails,
      cardNumber: value,
      formattedCardNumber: formattedValue,
    });
  };

  const handleExpiryDateChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 2)
      value = value.substring(0, 2) + "/" + value.substring(2, 4);
    setCardDetails({ ...cardDetails, expiryDate: value });
  };

  const handleFinalSubmit = async () => {
    // 1. Validate all required fields
    if (paymentMethod === "bank" && !isBankInfoValid()) {
      setError("Please complete all bank payment details.");
      return;
    }

    if (paymentMethod === "card" && !isCardInfoValid()) {
      setError("Please complete all card details.");
      return;
    }

    if (!booking_id || !totalCost) {
      setError("Missing booking or payment details.");
      return;
    }

    const paymentData = {
      contact,
      activity,
      paymentMethod,
      bankInfo,
      cardDetails,
    };

    try {
      // Change this in your handleFinalSubmit:
      localStorage.setItem(
        `payment_${booking_id}_data`, // This should match what VerifyPayment expects
        JSON.stringify(paymentData)
      );
    } catch (error) {
      console.error("Failed to save payment data:", error);
    }

    // 4. Submit to backend
    try {
      const payload = {
        booking_id,
        amount: totalCost,
        method: paymentMethod,
        ...(paymentMethod === "bank"
          ? {
              bank_name: bankInfo.bankName,
              bank_code: bankInfo.bankCode,
              account_number: bankInfo.accountNumber,
              remarks: bankInfo.remarks,
            }
          : {
              card_number: cardDetails.cardNumber,
              expiry_date: cardDetails.expiryDate,
              cvv: cardDetails.cvv,
              name_on_card: cardDetails.nameOnCard,
            }),
      };

      const res = await axios.post(
        "http://localhost:5174/payment_confirmation",
        payload,
        { withCredentials: true }
      );

      if (!res.data.success) {
        throw new Error(res.data.message || "Payment failed.");
      }

      // 5. Handle success (bank transfer vs card)
      const contactPayload = {
        booking_id,
        contact_name: `${contact.firstName} ${contact.lastName}`,
        contact_email: contact.email,
        contact_phone: contact.phone,
      };

      if (paymentMethod === "bank") {
        setShowUploadModal(true); // Show payment proof upload
      } else {
        navigate("/summary", { state: contactPayload });
      }
    } catch (error) {
      console.error("Payment submission error:", error);
      setError(error.message || "Server error during payment.");
    }
  };
  const handleUpload = async () => {
    setUploadError("");

    if (!paymentProof) {
      setUploadError("Please select a file.");
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    const maxSizeMB = 5;

    if (!allowedTypes.includes(paymentProof.type)) {
      setUploadError("Only JPG, PNG or PDF files are allowed.");
      return;
    }

    if (paymentProof.size > maxSizeMB * 1024 * 1024) {
      setUploadError("File size exceeds 5MB.");
      return;
    }

    const formData = new FormData();
    formData.append("proof", paymentProof);
    formData.append("booking_id", booking_id);

    try {
      setUploading(true);
      const res = await axios.post("http://localhost:5174/upload", formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        setShowUploadModal(false);
        setPaymentProof(null);
        setUploadError("");

        navigate("/summary", {
          state: {
            booking_id,
            contact_name: `${contact.firstName} ${contact.lastName}`,
            contact_email: contact.email,
            contact_phone: contact.phone,
          },
        });
      } else {
        setUploadError(res.data.message || "Upload failed.");
      }
    } catch (err) {
      console.error("Upload error:", err);
      setUploadError("Server error during file upload.");
    } finally {
      setUploading(false);
    }
  };

  const labelType = bookable_type === "package" ? "Package" : "Tour";
  const tourName = tourData?.tour_name || tourData?.package_name || name;
  const price = tourData?.tour_price || tourData?.package_price || totalCost;

  return (
    <>
      <div
        className={`min-h-screen bg-gray-100 flex flex-col md:flex-row gap-6 px-4 md:px-10 py-8 transition-all duration-300 ${
          showUploadModal ? "blur-sm pointer-events-none select-none" : ""
        }`}
      >
        <div className="flex-1 space-y-6">
          <section className="border rounded-lg p-5 bg-white shadow-sm">
            <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
              <TbHexagonNumber1 /> Contact Details
            </h2>
            {error && (
              <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
                {error}
              </div>
            )}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input
                className="border p-2 rounded"
                placeholder="First Name"
                value={contact.firstName}
                onChange={(e) =>
                  setContact({ ...contact, firstName: e.target.value })
                }
              />
              <input
                className="border p-2 rounded"
                placeholder="Last Name"
                value={contact.lastName}
                onChange={(e) =>
                  setContact({ ...contact, lastName: e.target.value })
                }
              />
            </div>
            <input
              className="border p-2 rounded w-full mb-4"
              placeholder="Email"
              value={contact.email}
              onChange={(e) =>
                setContact({ ...contact, email: e.target.value })
              }
            />
            <PhoneInput
              country="my"
              value={contact.phone}
              onChange={(phone) => setContact({ ...contact, phone })}
              inputClass="!w-full"
              containerClass="mb-4"
            />
            <button
              onClick={() => handleNext(isContactValid, 2)}
              disabled={!isContactValid()}
              className={`mt-2 px-6 py-2 rounded ${
                isContactValid()
                  ? "bg-black text-white hover:bg-gray-800"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
            >
              Next
            </button>
          </section>

          <section className="border rounded-lg p-5 bg-white shadow-sm">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <TbHexagonNumber2 /> Activity Details
            </h2>
            {currentStep >= 2 ? (
              <>
                <div className="mb-4 text-sm text-gray-700">
                  <p>
                    <strong>{labelType}:</strong> {tourName}
                  </p>
                  <p>
                    <strong>Guests:</strong> {ticket_count} Adult(s)
                  </p>
                  <p>
                    <strong>Dates:</strong> {check_in_date?.slice(0, 10)} to{" "}
                    {check_out_date?.slice(0, 10)}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input
                    className="border p-2 rounded"
                    placeholder="Traveler First Name"
                    value={activity.travelerFirst}
                    onChange={(e) =>
                      setActivity({
                        ...activity,
                        travelerFirst: e.target.value,
                      })
                    }
                  />
                  <input
                    className="border p-2 rounded"
                    placeholder="Traveler Last Name"
                    value={activity.travelerLast}
                    onChange={(e) =>
                      setActivity({ ...activity, travelerLast: e.target.value })
                    }
                  />
                </div>
                <label className="block text-sm font-semibold mb-2">
                  Meeting Option
                </label>
                <div className="space-y-2 mb-4">
                  {["pickup", "own", "later"].map((option) => (
                    <label
                      key={option}
                      className="flex items-start gap-2 border p-2 rounded cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="meetingOption"
                        value={option}
                        checked={activity.meetingOption === option}
                        onChange={() =>
                          setActivity({ ...activity, meetingOption: option })
                        }
                      />
                      <span>
                        {option === "pickup"
                          ? "I'd like to be picked up"
                          : option === "own"
                          ? "I'll make my own way"
                          : "I'll decide later"}
                      </span>
                    </label>
                  ))}
                  {(activity.meetingOption === "pickup" ||
                    activity.meetingOption === "own") && (
                    <input
                      className="border p-2 rounded w-full mt-2"
                      placeholder="Pick-up Location"
                      value={activity.pickupLocation}
                      onChange={(e) =>
                        setActivity({
                          ...activity,
                          pickupLocation: e.target.value,
                        })
                      }
                    />
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <select
                    className="border p-2 rounded"
                    value={activity.tourLanguage}
                    onChange={(e) =>
                      setActivity({ ...activity, tourLanguage: e.target.value })
                    }
                  >
                    <option>English</option>
                    <option>Mandarin</option>
                  </select>
                  <input
                    className="border p-2 rounded"
                    placeholder="Special Requests"
                    value={activity.specialRequest}
                    onChange={(e) =>
                      setActivity({
                        ...activity,
                        specialRequest: e.target.value,
                      })
                    }
                  />
                </div>
                <button
                  onClick={() => handleNext(isActivityValid, 3)}
                  disabled={!isActivityValid()}
                  className={`px-6 py-2 rounded ${
                    isActivityValid()
                      ? "bg-black text-white hover:bg-gray-800"
                      : "bg-gray-300 text-gray-600 cursor-not-allowed"
                  }`}
                >
                  Next
                </button>
              </>
            ) : (
              <p className="text-sm text-gray-500">
                Please complete Step ① first.
              </p>
            )}
          </section>

          <section className="border rounded-lg p-5 bg-white shadow-sm">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <TbHexagonNumber3 /> Payment
            </h2>
            {currentStep >= 3 ? (
              <>
                {fetchError && (
                  <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
                    {fetchError}
                  </div>
                )}
                <div className="flex justify-between items-center border p-3 rounded mb-4">
                  <span className="text-sm font-semibold">Payment Amount</span>
                  <span className="font-bold">RM {price}</span>
                </div>
                <div className="flex gap-4 mb-6">
                  {["bank", "card"].map((method) => (
                    <label
                      key={method}
                      className={`flex-1 border rounded p-3 text-center cursor-pointer ${
                        paymentMethod === method
                          ? "bg-black text-white"
                          : "bg-white"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={paymentMethod === method}
                        onChange={() => setPaymentMethod(method)}
                        className="hidden"
                      />
                      {method === "bank"
                        ? "Bank Transfer"
                        : "Debit / Credit Card"}
                    </label>
                  ))}
                </div>
                {paymentMethod === "bank" ? (
                  <div className="space-y-4 mb-6">
                    <select
                      className="w-full p-2 border rounded"
                      value={bankInfo.bankName}
                      onChange={handleBankChange}
                      required
                    >
                      <option value="">Select Bank</option>
                      {MALAYSIAN_BANKS.map((bank) => (
                        <option key={bank.code} value={bank.name}>
                          {bank.name}
                        </option>
                      ))}
                    </select>

                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Account Number"
                        value={
                          bankInfo.formattedAccountNumber ||
                          bankInfo.accountNumber
                        }
                        onChange={handleAccountNumberChange}
                        className="w-full p-2 border rounded"
                        disabled={!bankInfo.bankName}
                      />
                      {bankInfo.bankName && !bankInfo.accountNumber && (
                        <div className="absolute text-xs text-gray-500 mt-1 pl-2 italic">
                          Enter account number for{" "}
                          <span className="font-semibold">
                            {bankInfo.bankName}
                          </span>
                        </div>
                      )}
                    </div>

                    {bankValidationError && (
                      <div className="text-red-500 text-sm">
                        {bankValidationError}
                      </div>
                    )}

                    {bankInfo.formattedAccountNumber &&
                      !bankValidationError && <></>}

                    <input
                      type="text"
                      placeholder="Remarks (e.g., Booking Reference)"
                      value={bankInfo.remarks}
                      onChange={(e) =>
                        setBankInfo({ ...bankInfo, remarks: e.target.value })
                      }
                      className="w-full p-2 border rounded mt-2"
                    />
                  </div>
                ) : (
                  <div className="space-y-4 mb-6">
                    {/* Card Number with credit card icon */}
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        value={
                          cardDetails.formattedCardNumber ||
                          cardDetails.cardNumber
                        }
                        onChange={handleCardNumberChange}
                        className="w-full p-4 pl-12 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 text-gray-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Expiry and CVV in one row */}
                    <div className="grid grid-cols-2 gap-4">
                      {/* Expiry Date */}
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardDetails.expiryDate}
                          onChange={handleExpiryDateChange}
                          className="w-full p-4 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 text-gray-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                      </div>

                      {/* CVV with help icon */}
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="CVV"
                          value={cardDetails.cvv}
                          onChange={(e) =>
                            setCardDetails({
                              ...cardDetails,
                              cvv: e.target.value.replace(/\D/g, ""),
                            })
                          }
                          className="w-full p-4 pr-12 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          maxLength="3"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 text-gray-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Cardholder Name */}
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Cardholder Name"
                        value={cardDetails.nameOnCard}
                        onChange={(e) =>
                          setCardDetails({
                            ...cardDetails,
                            nameOnCard: e.target.value,
                          })
                        }
                        className="w-full p-4 pl-12 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 text-gray-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Card Type Indicators (optional) */}
                    <div className="flex gap-2 justify-end">
                      <div className="h-8 w-12 bg-gray-100 rounded flex items-center justify-center">
                        <span className="text-xs text-gray-500">VISA</span>
                      </div>
                      <div className="h-8 w-12 bg-gray-100 rounded flex items-center justify-center">
                        <span className="text-xs text-gray-500">MC</span>
                      </div>
                      <div className="h-8 w-12 bg-gray-100 rounded flex items-center justify-center">
                        <span className="text-xs text-gray-500">AMEX</span>
                      </div>
                    </div>
                  </div>
                )}
                <button
                  onClick={handleFinalSubmit}
                  disabled={
                    (paymentMethod === "bank" && !isBankInfoValid()) ||
                    (paymentMethod === "card" && !isCardInfoValid())
                  }
                  className={`w-full px-6 py-3 rounded ${
                    (paymentMethod === "bank" && isBankInfoValid()) ||
                    (paymentMethod === "card" && isCardInfoValid())
                      ? "bg-black text-white hover:bg-gray-800"
                      : "bg-gray-300 text-gray-600 cursor-not-allowed"
                  }`}
                >
                  {paymentMethod === "bank"
                    ? "Upload Payment Proof"
                    : "Submit Payment"}
                </button>

                <div className="mt-6 text-center text-sm text-gray-600">
                  <p>
                    By proceeding, you agree to our{" "}
                    <a
                      href="/cancellation-policy"
                      className="text-blue-700 font-semibold underline hover:text-blue-900"
                    >
                      Cancellation & Refund Policy
                    </a>
                    .
                  </p>
                </div>
              </>
            ) : (
              <p className="text-sm text-gray-500">
                Please complete Step ② first.
              </p>
            )}
          </section>
        </div>

        <aside className="w-full md:w-[350px] bg-white border rounded-lg shadow-sm h-fit p-6">
          <h3 className="font-semibold text-lg mb-4">📝 Booking Summary</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex justify-between">
              <span>{labelType}</span>
              <span>{tourName}</span>
            </div>
            <div className="flex justify-between">
              <span>Guests</span>
              <span>{ticket_count} Adult</span>
            </div>
            <div className="flex justify-between">
              <span>Check-In</span>
              <span>{check_in_date?.slice(0, 10)}</span>
            </div>
            <div className="flex justify-between">
              <span>Check-Out</span>
              <span>{check_out_date?.slice(0, 10)}</span>
            </div>
            <div className="flex justify-between">
              <span>Language</span>
              <span>{activity.tourLanguage}</span>
            </div>
            <div className="flex justify-between">
              <span>Contact</span>
              <span>{contact.email || "-"}</span>
            </div>
            <div className="flex justify-between">
              <span>Method</span>
              <span>{paymentMethod === "card" ? "Card" : "Bank"}</span>
            </div>
            <div className="border-t pt-3 flex justify-between font-semibold text-base">
              <span>Total</span>
              <span>RM {price}</span>
            </div>
          </div>
        </aside>
      </div>

      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-50 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-lg w-[90%] max-w-md shadow-lg relative">
            <h2 className="text-lg font-semibold mb-4">
              📤 Upload Payment Proof
            </h2>
            {uploadError && (
              <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
                {uploadError}
              </div>
            )}
            <input
              type="file"
              accept="image/*,application/pdf"
              onChange={(e) => {
                setPaymentProof(e.target.files[0]);
                setUploadError("");
              }}
              className="mb-4 w-full"
            />
            <div className="flex justify-end gap-4">
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setPaymentProof(null);
                  setUploadError("");
                }}
                className="px-4 py-2 border border-gray-300 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
              >
                {uploading ? "Uploading. . ." : "Submit Payment"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
