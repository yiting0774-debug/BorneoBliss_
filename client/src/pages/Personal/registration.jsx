// import React, { useState } from 'react';
// import axios from 'axios';
// import Header from '../../components/header';
// import 'react-phone-number-input/style.css';
// import PhoneInput from 'react-phone-number-input';

// export default function PersonalRegister() {
//     const [step, setStep] = useState(1);
//     const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         phone: '',
//         country: '',
//         dob: '',
//         travel_interest: '',
//         profile_picture: null,
//         username: '',
//         password: '',
//         confirmPassword: '',
//         security_question: '',
//         security_answer: '',
//     });

//     const [message, setMessage] = useState({ type: '', content: '' });
//     const [showGuide, setShowGuide] = useState(false);

//     const handleChange = (e) => {
//         const { name, value, files } = e.target;
//         if (name === 'profile_picture') {
//             setFormData({ ...formData, profile_picture: files[0] });
//         } else {
//             setFormData({ ...formData, [name]: value });
//         }
//     };

//     const handlePhoneChange = (value) => {
//         setFormData({ ...formData, phone: value });
//     };

//     const handleNext = (e) => {
//         e.preventDefault();
//         setStep(2);
//     };

//     const handleBack = () => {
//         setStep(1);
//     };
//     const handleSubmit = async (e) => {
//       e.preventDefault();

//       if (formData.password !== formData.confirmPassword) {
//           setMessage({ type: 'error', content: 'Passwords do not match.' });
//           return;
//       }

//       try {
//           // Make sure you're sending JSON
//           const response = await axios.post('http://localhost:5174/personal/registration', formData);

//           if (response.data.success) {
//               setMessage({ content: 'Registration successful', type: 'success' });
//               setShowGuide(true);
//           } else {
//               throw new Error(response.data.message || 'Unknown error occurred');
//           }
//       } catch (error) {
//           setMessage({ type: 'error', content: error.message || 'Something went wrong.' });
//           setShowGuide(false);
//       }
//   };

//   return (
//     <>
//       <Header variant="register" />

//       <div className="sticky top-0 z-10 bg-blue-200 text-white flex items-center justify-center py-6 px-6">
//         <div className="flex items-center gap-6 max-w-5xl w-full">
//           <div className="w-24 h-24 rounded-full bg-gray-400 shrink-0" />
//           <div>
//             <h1 className="text-2xl font-bold">Welcome to Borneo Bliss</h1>
//             <p className="mt-2 text-sm">Personalized Travel Experience</p>
//             <p className="text-sm">Create your account to enhance your journey</p>
//           </div>
//         </div>
//       </div>

//       <div className="max-h-[calc(120vh-25rem)] overflow-y-auto">
//         <div className="max-w-5xl mx-auto p-6">
//           {message.content && (
//             <p className={mb-4 ${message.type === 'success' ? 'text-green-600' : 'text-red-600'}}>
//               {message.content}
//             </p>
//           )}

//           {showGuide ? (
//             <p className="text-green-600">
//               ✅ Registration successful!{' '}
//               <a href="/login" className="text-blue-500 underline">Click here to login now</a>.
//             </p>
//           ) : (
//             <form method="POST" encType="multipart/form-data" onSubmit={step === 1 ? handleNext : handleSubmit} className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 <div className="col-span-1 flex flex-col justify-center">
//                   {step === 1 ? (
//                     <>
//                       <h2 className="text-2xl font-bold mb-2">Personal Information</h2>
//                       <p className="text-sm">Tell us a bit about yourself</p>
//                     </>
//                   ) : (
//                     <>
//                       <h2 className="text-2xl font-bold mb-2">Security Information</h2>
//                       <p className="text-sm">Keep your account secure</p>
//                     </>
//                   )}
//                 </div>

//                 <div className="col-span-2 space-y-4">
//                   {step === 1 ? (
//                     <>
//                       <div>
//                         <label htmlFor="name" className="block mb-1">Name</label>
//                         <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full p-2 border border-black rounded-md" />
//                       </div>

//                       <div>
//                         <label htmlFor="email" className="block mb-1">Email</label>
//                         <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full p-2 border border-black rounded-md" />
//                       </div>

//                       <div>
//                         <label htmlFor="phone" className="block mb-1">Phone</label>
//                         <PhoneInput id="phone" name="phone" international defaultCountry="MY" value={formData.phone} onChange={handlePhoneChange} required className="w-full p-2 border border-black rounded-md" />
//                       </div>

//                       <div>
//                         <label htmlFor="country" className="block mb-1">Country</label>
//                         <input id="country" type="text" name="country" value={formData.country} onChange={handleChange} required className="w-full p-2 border border-black rounded-md" />
//                       </div>

//                       <div>
//                         <label htmlFor="dob" className="block mb-1">Date of Birth</label>
//                         <input id="dob" type="date" name="dob" value={formData.dob} onChange={handleChange} required max={new Date(Date.now() - 86400000).toISOString().split('T')[0]} className="w-full p-2 border border-black rounded-md" />
//                       </div>

//                       <div>
//                         <label htmlFor="travel_interest" className="block mb-1">Travel Interests</label>
//                         <div className="flex gap-2">
//                           {['Adventure', 'Culture', 'Nature'].map((interest) => (
//                             <button key={interest} type="button" onClick={() => setFormData((prev) => ({ ...prev, travel_interest: interest }))} className={px-3 py-1 border rounded-full transition ${formData.travel_interest === interest ? 'bg-black text-white' : 'border-black hover:bg-gray-200'}}>
//                               {interest}
//                             </button>
//                           ))}
//                         </div>
//                       </div>

//                       <div>
//                         <label htmlFor="profile_picture" className="block mb-1">Profile Picture</label>
//                         <input id="profile_picture" type="file" name="profile_picture" accept="image/*" onChange={handleChange} className="w-full p-2 border border-black rounded-md" />
//                         <p className="text-xs text-gray-500 mt-1">Choose an image to personalize your account</p>
//                       </div>

//                       <button type="submit" className="w-full bg-black text-white py-2 rounded-md">Next</button>
//                     </>
//                   ) : (
//                     <>
//                       <div>
//                         <label htmlFor="username" className="block mb-1">Username</label>
//                         <input id="username" type="text" name="username" value={formData.username} onChange={handleChange} required className="w-full p-2 border border-black rounded-md" />
//                       </div>

//                       <div>
//                         <label htmlFor="password" className="block mb-1">Password</label>
//                         <input id="password" type="password" name="password" value={formData.password} onChange={handleChange} required className="w-full p-2 border border-black rounded-md" />
//                       </div>

//                       <div>
//                         <label htmlFor="confirmPassword" className="block mb-1">Confirm Password</label>
//                         <input id="confirmPassword" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required className="w-full p-2 border border-black rounded-md" />
//                       </div>

//                       <div>
//                         <label htmlFor="security_question" className="block mb-1">Security Question</label>
//                         <input id="security_question" type="text" name="security_question" value={formData.security_question} onChange={handleChange} required className="w-full p-2 border border-black rounded-md" />
//                       </div>

//                       <div>
//                         <label htmlFor="security_answer" className="block mb-1">Security Answer</label>
//                         <input id="security_answer" type="text" name="security_answer" value={formData.security_answer} onChange={handleChange} required className="w-full p-2 border border-black rounded-md" />
//                       </div>

//                       <div className="flex gap-4">
//                         <button type="button" onClick={handleBack} className="flex-1 bg-gray-300 text-black py-2 rounded-md">Back</button>
//                         <button type="submit" className="flex-1 bg-black text-white py-2 rounded-md">Register</button>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               </div>
//             </form>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }

import React, { useState } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import {
  CountrySelect,
  StateSelect,
  CitySelect,
} from "react-country-state-city";
import Header from "../../components/header";
import Footer from "../../components/footer";

const SvgIcons = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="hidden">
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
);

const Notification = ({ message }) =>
  message.text && (
    <div
      className={`fixed top-5 left-1/2 transform -translate-x-1/2 z-50 max-w-xl w-[calc(100%-40px)]
      px-4 py-3 rounded-md shadow-lg font-medium text-base flex items-center gap-2
      ${
        message.type === "success"
          ? "bg-green-100 text-green-900 border border-green-300"
          : "bg-red-100 text-red-900 border border-red-300"
      }`}
    >
      <svg className="w-5 h-5" fill="currentColor">
        <use
          xlinkHref={`#${
            message.type === "success"
              ? "check-circle-fill"
              : "exclamation-triangle-fill"
          }`}
        />
      </svg>
      <span>{message.text}</span>
    </div>
  );

export default function PersonalRegister() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    state: "",
    city: "",
    postal_code: "",
    dob: "",
    travel_interest: "",
    profile_picture: null,
    username: "",
    password: "",
    confirmPassword: "",
    security_question: "",
    security_answer: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [message, setMessage] = useState({ type: "", text: "" });
  const [countryid, setCountryid] = useState(0);
  const [stateid, setStateid] = useState(0);
  const [postalCodeError, setPostalCodeError] = useState("");
  const [isDetectingPostalCode, setIsDetectingPostalCode] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [profilePreview, setProfilePreview] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const securityQuestions = [
    "What was your first pet's name?",
    "What city were you born in?",
    "What is your mother's maiden name?",
    "What was your first car?",
    "What elementary school did you attend?",
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profile_picture") {
      setFormData({ ...formData, profile_picture: files[0] });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const updateField = (name) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name, formData[name]);
  };

  const handlePhoneChange = (value) => {
    const digits = value?.replace(/^\+?60/, "").replace(/\D/g, "") || "";
    const formattedValue = digits ? `+60${digits}` : "";
    setFormData((prev) => ({ ...prev, phone: formattedValue }));
    if (touched.phone) {
      if (digits.length < 9 || digits.length > 10) {
        setErrors((prev) => ({
          ...prev,
          phone: "Phone number must be exactly 9-10 digits.",
        }));
      } else {
        setErrors((prev) => ({ ...prev, phone: "" }));
      }
    }
  };

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "name":
        if (!value.trim()) error = "Name is required";
        break;
      case "email":
        if (!value.trim()) error = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          error = "Invalid email format";
        break;
      case "phone":
        if (!value) {
          error = "Phone is required";
        } else {
          const digits = value.replace(/^\+?60/, "").replace(/\D/g, "");
          if (digits.length < 9 || digits.length > 10) {
            error = "Phone number must be 9-10 digits";
          }
        }
        break;
      case "country":
        if (!value) error = "Country is required";
        break;
      case "state":
        if (!value) error = "State is required";
        break;
      case "city":
        // if (!value) error = 'City is required';
        break;
      case "postal_code":
        if (!value) error = "Postal code is required";
        break;
      case "dob":
        if (!value) error = "Date of birth is required";
        else {
          const dobDate = new Date(value);
          const today = new Date();
          if (dobDate >= today) error = "Date must be in the past";
        }
        break;
      case "travel_interest":
        if (!value) error = "Please select an interest";
        break;
      case "username":
        if (!value.trim()) error = "Username is required";
        break;
      case "password":
        if (!value) error = "Password is required";
        else if (value.length < 8)
          error = "Password must be at least 8 characters";
        break;
      case "confirmPassword":
        if (!value) error = "Please confirm your password";
        else if (value !== formData.password) error = "Passwords do not match";
        break;
      case "security_question":
        if (!value) error = "Security question is required";
        break;
      case "security_answer":
        if (!value.trim()) error = "Security answer is required";
        break;
      default:
        break;
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
    return !error;
  };

  const validateStep = (step) => {
    const fieldsToValidate =
      step === 1
        ? [
            "name",
            "email",
            "phone",
            "dob",
            "travel_interest",
            "profile_picture",
          ]
        : step === 2
        ? ["country", "state", "city", "postal_code"]
        : [
            "username",
            "password",
            "confirmPassword",
            "security_question",
            "security_answer",
          ];

    let isValid = true;
    const newTouched = { ...touched };

    fieldsToValidate.forEach((field) => {
      newTouched[field] = true;
      const fieldValid = validateField(field, formData[field]);
      if (!fieldValid) isValid = false;
    });

    setTouched(newTouched);
    return isValid;
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const fetchPostalCode = async (country, city) => {
    if (!country || !city) {
      setPostalCodeError("Please select both country and city first");
      return null;
    }

    setIsDetectingPostalCode(true);
    setPostalCodeError("");

    try {
      const searchResponse = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
          params: {
            q: `${city}, ${country}`,
            format: "json",
            addressdetails: 1,
            limit: 1,
          },
        }
      );

      if (!searchResponse.data || searchResponse.data.length === 0) {
        throw new Error("Location not found");
      }

      const { lat, lon } = searchResponse.data[0];
      const reverseResponse = await axios.get(
        "https://nominatim.openstreetmap.org/reverse",
        {
          params: {
            lat,
            lon,
            format: "json",
            addressdetails: 1,
          },
        }
      );

      const postalCode = reverseResponse.data?.address?.postcode;
      if (!postalCode) {
        throw new Error("Postal code not available for this location");
      }

      return postalCode;
    } catch (error) {
      setPostalCodeError(`Could not detect postal code: ${error.message}`);
      return null;
    } finally {
      setIsDetectingPostalCode(false);
    }
  };

  const handleCitySelect = async (selectedCity) => {
    setFormData((prev) => ({ ...prev, city: selectedCity }));
    if (formData.country && selectedCity) {
      const postalCode = await fetchPostalCode(formData.country, selectedCity);
      if (postalCode) {
        setFormData((prev) => ({ ...prev, postal_code: postalCode }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields for current step
    if (!validateStep(3)) return;

    try {
      setIsSubmitting(true);

      // Create FormData object to handle file upload
      const formPayload = new FormData();

      // Append all form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          // Handle file upload separately
          if (key === "profile_picture" && value instanceof File) {
            formPayload.append(key, value, value.name);
          } else {
            formPayload.append(key, value);
          }
        }
      });

      // Add account type (1 for personal)
      formPayload.append("account_type", "1");

      // Make API call
      const response = await axios.post(
        "http://localhost:5174/personal/registration",
        formPayload,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.success) {
        // Store authentication data
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userRole", "personal");
        localStorage.setItem("userId", response.data.user_id);

        // Store user data in session storage
        sessionStorage.setItem(
          "user",
          JSON.stringify({
            name: formData.name,
            email: formData.email,
            role: "personal",
            profilePicture: response.data.profile_url,
          })
        );

        // Show success message
        setMessage({
          type: "success",
          text: "Registration successful! You will be redirected shortly...",
        });

        // Redirect after delay
        setTimeout(() => {
          // Check for redirect URL or default to home
          const redirectUrl =
            sessionStorage.getItem("redirect_after_login") || "/";
          sessionStorage.removeItem("redirect_after_login");

          // Force full reload to update all components
          window.location.href = redirectUrl;
        }, 2000);
      } else {
        throw new Error(response.data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);

      // Handle different error cases
      let errorMessage = "Registration failed. Please try again.";
      if (error.response) {
        if (error.response.status === 409) {
          errorMessage = "An account with this email already exists";
        } else if (error.response.data?.message) {
          errorMessage = error.response.data.message;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }

      setMessage({
        type: "error",
        text: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SvgIcons />
      <Notification message={message} />
      <Header variant="register" />

      {/* Sticky Top Banner */}
      <div className="sticky top-0 z-10 bg-blue-200 text-white flex items-center justify-center py-6 px-6">
        <div className="flex items-center gap-6 max-w-5xl w-full">
          {/* <div className="w-24 h-24 rounded-full bg-gray-400 shrink-0" /> */}
          <div>
            <h1 className="text-2xl font-bold">Welcome to Borneo Bliss</h1>
            <p className="mt-2 text-sm">Personalized Travel Experience</p>
            <p className="text-sm">
              Create your account to enhance your journey
            </p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-h-[calc(120vh-25rem)] overflow-y-auto">
        <div className="max-w-5xl mx-auto p-6">
          {message.content && (
            <div
              className={`mb-4 p-3 rounded ${
                message.type === "success"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {message.content}
            </div>
          )}
          <form
            method="POST"
            encType="multipart/form-data"
            onSubmit={step < 3 ? handleNext : handleSubmit}
            className="space-y-6"
          >
            {/* Progress Indicator */}
            <div className="flex mb-6">
              {[1, 2, 3].map((stepNumber) => (
                <div
                  key={stepNumber}
                  className={`flex-1 text-center border-b-2 ${
                    step >= stepNumber ? "border-blue-500" : "border-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block rounded-full w-8 h-8 ${
                      step >= stepNumber
                        ? "bg-blue-500 text-white"
                        : "bg-gray-300"
                    }`}
                  >
                    {stepNumber}
                  </span>
                  <p className="text-sm mt-1">
                    {stepNumber === 1
                      ? "Personal"
                      : stepNumber === 2
                      ? "Location"
                      : "Security"}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-1 flex flex-col justify-center">
                {step === 1 ? (
                  <>
                    <h2 className="text-2xl font-bold mb-2">
                      Personal Information
                    </h2>
                    <p className="text-sm text-gray-600">
                      Tell us a bit about yourself
                    </p>
                  </>
                ) : step === 2 ? (
                  <>
                    <h2 className="text-2xl font-bold mb-2">
                      Location Information
                    </h2>
                    <p className="text-sm text-gray-600">Where are you from?</p>
                  </>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold mb-2">
                      Security Information
                    </h2>
                    <p className="text-sm text-gray-600">
                      Keep your account secure
                    </p>
                  </>
                )}
              </div>

              <div className="col-span-2 space-y-4">
                {step === 1 ? (
                  <>
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block mb-1 font-medium text-gray-700"
                      >
                        Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={() => handleBlur("name")}
                        className={`w-full p-2 border rounded-md ${
                          touched.name && errors.name
                            ? "border-red-500"
                            : "border-gray-300"
                        } focus:ring-blue-500 focus:border-blue-500`}
                        placeholder="Enter full name"
                        aria-invalid={!!errors.name}
                        aria-describedby="name-error"
                      />
                      {touched.name && errors.name && (
                        <p
                          id="name-error"
                          className="mt-1 text-sm text-red-600"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block mb-1 font-medium text-gray-700"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={() => handleBlur("email")}
                        className={`w-full p-2 border rounded-md ${
                          touched.email && errors.email
                            ? "border-red-500"
                            : "border-gray-300"
                        } focus:ring-blue-500 focus:border-blue-500`}
                        placeholder="Enter email"
                        aria-invalid={!!errors.email}
                        aria-describedby="email-error"
                      />
                      {touched.email && errors.email && (
                        <p
                          id="email-error"
                          className="mt-1 text-sm text-red-600"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block mb-1 font-medium text-gray-700"
                      >
                        Phone *
                      </label>
                      <PhoneInput
                        id="phone"
                        name="phone"
                        international
                        defaultCountry="MY"
                        countries={["MY"]}
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        limitMaxLength
                        onBlur={() => {
                          setTouched((prev) => ({ ...prev, phone: true }));
                          validateField("phone", formData.phone);
                        }}
                        className={`w-full p-2 border rounded-md ${
                          touched.phone && errors.phone
                            ? "border-red-500"
                            : "border-gray-300"
                        } focus:ring-blue-500 focus:border-blue-500`}
                        aria-invalid={!!errors.phone}
                        aria-describedby="phone-error"
                      />
                      {touched.phone && errors.phone && (
                        <p
                          id="phone-error"
                          className="mt-1 text-sm text-red-600"
                        >
                          {errors.phone}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-gray-500"></p>
                    </div>

                    {/* Date of Birth */}
                    <div>
                      <label
                        htmlFor="dob"
                        className="block mb-1 font-medium text-gray-700"
                      >
                        Date of Birth *
                      </label>
                      <input
                        id="dob"
                        name="dob"
                        type="date"
                        value={formData.dob}
                        onChange={handleChange}
                        onBlur={() => handleBlur("dob")}
                        max={
                          new Date(Date.now() - 86400000)
                            .toISOString()
                            .split("T")[0]
                        }
                        className={`w-full p-2 border rounded-md ${
                          touched.dob && errors.dob
                            ? "border-red-500"
                            : "border-gray-300"
                        } focus:ring-blue-500 focus:border-blue-500`}
                        aria-invalid={!!errors.dob}
                        aria-describedby="dob-error"
                      />
                      {touched.dob && errors.dob && (
                        <p id="dob-error" className="mt-1 text-sm text-red-600">
                          {errors.dob}
                        </p>
                      )}
                    </div>

                    {/* Travel Interests */}
                    <div>
                      <label className="block mb-1 font-medium text-gray-700">
                        Travel Interests *
                      </label>
                      <div className="flex gap-2">
                        {["Adventure", "Culture", "Nature"].map((interest) => (
                          <button
                            key={interest}
                            type="button"
                            onClick={() => {
                              setFormData((prev) => ({
                                ...prev,
                                travel_interest: interest,
                              }));
                              setTouched((prev) => ({
                                ...prev,
                                travel_interest: true,
                              }));
                              validateField("travel_interest", interest);
                            }}
                            className={`px-3 py-1 border rounded-full transition ${
                              formData.travel_interest === interest
                                ? "bg-blue-600 text-white border-blue-600"
                                : "border-gray-300 hover:bg-gray-100"
                            } ${
                              touched.travel_interest && errors.travel_interest
                                ? "border-red-500"
                                : ""
                            }`}
                          >
                            {interest}
                          </button>
                        ))}
                      </div>
                      {touched.travel_interest && errors.travel_interest && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.travel_interest}
                        </p>
                      )}
                    </div>

                    {/* Profile Picture */}
                    <div>
                      <label
                        htmlFor="profile_picture"
                        className="block mb-1 font-medium text-gray-700"
                      >
                        Profile Picture <span className="text-red-500">*</span>
                      </label>

                      {/* Show preview if image exists in formData */}
                      {formData.profile_picture && (
                        <div className="mb-2">
                          <img
                            src={
                              profilePreview ||
                              (typeof formData.profile_picture === "string"
                                ? formData.profile_picture
                                : URL.createObjectURL(formData.profile_picture))
                            }
                            alt="Profile preview"
                            className="h-20 w-20 rounded-full object-cover border"
                          />
                        </div>
                      )}

                      <input
                        id="profile_picture"
                        name="profile_picture"
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            // Create preview URL
                            const previewUrl = URL.createObjectURL(file);
                            setProfilePreview(previewUrl);

                            // Update form data
                            setFormData((prev) => ({
                              ...prev,
                              profile_picture: file,
                            }));
                          }
                          setTouched((prev) => ({
                            ...prev,
                            profile_picture: true,
                          }));
                          validateField("profile_picture", file);
                        }}
                        className={`w-full p-2 border rounded-md ${
                          touched.profile_picture && errors.profile_picture
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                        aria-invalid={!!errors.profile_picture}
                        aria-describedby="profile-picture-error"
                      />
                      {touched.profile_picture && errors.profile_picture && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.profile_picture}
                        </p>
                      )}
                    </div>

                    {/* Next Button */}
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition duration-200"
                    >
                      Next
                    </button>
                  </>
                ) : step === 2 ? (
                  <>
                    {/* Location Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Country */}
                      <div>
                        <label className="block text-sm mb-1 font-medium text-gray-700">
                          Country *
                        </label>
                        <CountrySelect
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              country: e.name,
                              state: "",
                              city: "",
                              postal_code: "",
                            }));
                            setCountryid(e.id);
                            setErrors((prev) => ({ ...prev, country: "" }));
                          }}
                          placeHolder="Select Country"
                          className={`w-full px-3 py-2 border ${
                            errors.country
                              ? "border-red-500"
                              : "border-gray-300"
                          } rounded-md bg-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500`}
                          dropdownClassName="absolute z-30 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto"
                          optionClassName="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                        />
                        {touched.country && errors.country && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors.country}
                          </p>
                        )}
                      </div>

                      {/* State */}
                      <div>
                        <label className="block text-sm mb-1 font-medium text-gray-700">
                          State *
                        </label>
                        <StateSelect
                          countryid={countryid}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              state: e.name,
                              city: "",
                              postal_code: "",
                            }));
                            setStateid(e.id);
                            setErrors((prev) => ({ ...prev, state: "" }));
                          }}
                          placeHolder="Select State"
                          disabled={!countryid}
                          className={`w-full px-3 py-2 border ${
                            errors.state ? "border-red-500" : "border-gray-300"
                          } rounded-md ${
                            !countryid
                              ? "bg-gray-100 cursor-not-allowed"
                              : "bg-white cursor-pointer"
                          } focus:outline-none focus:ring-1 focus:ring-blue-500`}
                          dropdownClassName="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto"
                          optionClassName="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                        />
                        {touched.state && errors.state && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors.state}
                          </p>
                        )}
                        {!countryid && (
                          <p className="mt-1 text-xs text-gray-500">
                            Please select a country first
                          </p>
                        )}
                      </div>

                      {/* City */}
                      <div>
                        <label className="block text-sm mb-1 font-medium text-gray-700">
                          City *
                        </label>
                        <CitySelect
                          countryid={countryid}
                          stateid={stateid}
                          onChange={(e) => handleCitySelect(e.name)}
                          placeHolder="Select City"
                          disabled={!stateid}
                          className={`w-full px-3 py-2 border ${
                            errors.city ? "border-red-500" : "border-gray-300"
                          } rounded-md ${
                            !stateid
                              ? "bg-gray-100 cursor-not-allowed"
                              : "bg-white cursor-pointer"
                          } focus:outline-none focus:ring-1 focus:ring-blue-500`}
                          dropdownClassName="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto"
                          optionClassName="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                        />
                        {touched.city && errors.city && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors.city}
                          </p>
                        )}
                        {!stateid && (
                          <p className="mt-1 text-xs text-gray-500">
                            Please select a state first
                          </p>
                        )}
                        <p className="mt-1 text-xs text-gray-500"></p>
                      </div>

                      {/* Postal Code */}
                      <div>
                        <label className="block text-sm mb-1 font-medium text-gray-700">
                          Postal Code *
                        </label>
                        <div className="relative">
                          <input
                            name="postal_code"
                            value={formData.postal_code}
                            onChange={(e) => {
                              setFormData((prev) => ({
                                ...prev,
                                postal_code: e.target.value,
                              }));
                              setErrors((prev) => ({
                                ...prev,
                                postal_code: "",
                              }));
                              setPostalCodeError("");
                            }}
                            onBlur={() => handleBlur("postal_code")}
                            className={`w-full border ${
                              (touched.postal_code && errors.postal_code) ||
                              postalCodeError
                                ? "border-red-500"
                                : "border-gray-300"
                            } rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500`}
                            placeholder="Enter or detect postal code"
                            aria-invalid={
                              !!errors.postal_code || !!postalCodeError
                            }
                            aria-describedby="postal-code-error"
                          />

                          <div className="flex items-center gap-2 mt-2">
                            <button
                              type="button"
                              onClick={async () => {
                                if (!formData.country || !formData.city) {
                                  setPostalCodeError(
                                    "Please select country and city first"
                                  );
                                  return;
                                }
                                setIsDetectingPostalCode(true);
                                setPostalCodeError("");
                                try {
                                  const postalCode = await fetchPostalCode(
                                    formData.country,
                                    formData.city
                                  );
                                  if (postalCode) {
                                    setFormData((prev) => ({
                                      ...prev,
                                      postal_code: postalCode,
                                    }));
                                  }
                                } catch {
                                  setPostalCodeError(
                                    "Failed to detect postal code"
                                  );
                                } finally {
                                  setIsDetectingPostalCode(false);
                                }
                              }}
                              disabled={isDetectingPostalCode || !formData.city}
                              className={`text-sm ${
                                isDetectingPostalCode || !formData.city
                                  ? "text-gray-400 cursor-not-allowed"
                                  : "text-blue-600 hover:text-blue-800 underline"
                              }`}
                            >
                              {isDetectingPostalCode
                                ? "Detecting..."
                                : "Auto-detect Postal Code"}
                            </button>
                            {isDetectingPostalCode && (
                              <svg
                                className="animate-spin h-4 w-4 text-blue-600"
                                viewBox="0 0 24 24"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                ></circle>
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                ></path>
                              </svg>
                            )}
                          </div>

                          {touched.postal_code && errors.postal_code && (
                            <p
                              id="postal-code-error"
                              className="mt-1 text-sm text-red-600"
                            >
                              {errors.postal_code}
                            </p>
                          )}
                          {postalCodeError && (
                            <p
                              id="postal-code-error"
                              className="mt-1 text-sm text-red-600"
                            >
                              {postalCodeError}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Form Actions */}
                    <div className="flex gap-4 pt-2">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-md transition duration-200"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition duration-200"
                      >
                        Next
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Username */}
                    <div>
                      <label
                        htmlFor="username"
                        className="block mb-1 font-medium text-gray-700"
                      >
                        Username *
                      </label>
                      <input
                        id="username"
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        onBlur={() => handleBlur("username")}
                        className={`w-full p-2 border rounded-md ${
                          touched.username && errors.username
                            ? "border-red-500"
                            : "border-gray-300"
                        } focus:ring-blue-500 focus:border-blue-500`}
                        placeholder="Enter username"
                        aria-invalid={!!errors.username}
                        aria-describedby="username-error"
                      />
                      {touched.username && errors.username && (
                        <p
                          id="username-error"
                          className="mt-1 text-sm text-red-600"
                        >
                          {errors.username}
                        </p>
                      )}
                    </div>

                    {/* Password */}
                    <div className="relative">
                      <label
                        htmlFor="password"
                        className="block mb-1 font-medium text-gray-700"
                      >
                        Password *
                      </label>
                      <div className="relative">
                        <input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          onBlur={() => handleBlur("password")}
                          className={`w-full p-2 pr-10 border rounded-md ${
                            touched.password && errors.password
                              ? "border-red-500"
                              : "border-gray-300"
                          } focus:ring-blue-500 focus:border-blue-500`}
                          placeholder="Enter password"
                          aria-invalid={!!errors.password}
                          aria-describedby="password-error"
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-800"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                        >
                          {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                      {touched.password && errors.password && (
                        <p
                          id="password-error"
                          className="mt-1 text-sm text-red-600"
                        >
                          {errors.password}
                        </p>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div className="relative">
                      <label
                        htmlFor="confirmPassword"
                        className="block mb-1 font-medium text-gray-700"
                      >
                        Confirm Password *
                      </label>

                      <div className="relative">
                        <input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          onBlur={() => handleBlur("confirmPassword")}
                          className={`w-full p-2 pr-10 border rounded-md ${
                            touched.confirmPassword && errors.confirmPassword
                              ? "border-red-500"
                              : "border-gray-300"
                          } focus:ring-blue-500 focus:border-blue-500`}
                          placeholder="Confirm password"
                          aria-invalid={!!errors.confirmPassword}
                          aria-describedby="confirmPassword-error"
                        />

                        {/* Toggle Icon Button - Centered Vertically */}
                        <button
                          type="button"
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-800"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          aria-label={
                            showConfirmPassword
                              ? "Hide password"
                              : "Show password"
                          }
                        >
                          {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>

                      {touched.confirmPassword && errors.confirmPassword && (
                        <p
                          id="confirmPassword-error"
                          className="mt-1 text-sm text-red-600"
                        >
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Security Question */}
                    <div>
                      <label className="block mb-1 font-medium text-gray-700">
                        Security Question *
                      </label>
                      <select
                        value={formData.security_question}
                        onChange={updateField("security_question")}
                        onBlur={() => handleBlur("security_question")}
                        className={`w-full p-2 border rounded-md ${
                          touched.security_question && errors.security_question
                            ? "border-red-500"
                            : "border-gray-300"
                        } focus:ring-blue-500 focus:border-blue-500`}
                        aria-invalid={!!errors.security_question}
                        aria-describedby="security-question-error"
                      >
                        <option value="">Select a security question</option>
                        {securityQuestions.map((question) => (
                          <option key={question} value={question}>
                            {question}
                          </option>
                        ))}
                      </select>
                      {touched.security_question &&
                        errors.security_question && (
                          <p
                            id="security-question-error"
                            className="mt-1 text-sm text-red-600"
                          >
                            {errors.security_question}
                          </p>
                        )}
                    </div>

                    {/* Security Answer */}
                    <div>
                      <label
                        htmlFor="security_answer"
                        className="block mb-1 font-medium text-gray-700"
                      >
                        Security Answer *
                      </label>
                      <input
                        id="security_answer"
                        type="text"
                        name="security_answer"
                        value={formData.security_answer}
                        onChange={handleChange}
                        onBlur={() => handleBlur("security_answer")}
                        className={`w-full p-2 border rounded-md ${
                          touched.security_answer && errors.security_answer
                            ? "border-red-500"
                            : "border-gray-300"
                        } focus:ring-blue-500 focus:border-blue-500`}
                        placeholder="Your answer"
                        aria-invalid={!!errors.security_answer}
                        aria-describedby="security-answer-error"
                      />
                      {touched.security_answer && errors.security_answer && (
                        <p
                          id="security-answer-error"
                          className="mt-1 text-sm text-red-600"
                        >
                          {errors.security_answer}
                        </p>
                      )}
                    </div>

                    {/* Form Actions */}
                    <div className="flex gap-4 pt-2">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-md transition duration-200"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition duration-200 disabled:opacity-50"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <svg
                              className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Processing...
                          </>
                        ) : (
                          "Register"
                        )}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
