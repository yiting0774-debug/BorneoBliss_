import React, { useState } from 'react';
import axios from 'axios';
import CryptoJS from 'crypto-js';
import Header from '../../components/header';
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';

export default function PersonalRegister() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        country: '',
        dob: '',
        travel_interest: '',
        profile_picture: null,
        username: '',
        password: '',
        confirmPassword: '',
        security_question: '',
        security_answer: '',
    });

    const [message, setMessage] = useState({ type: '', content: '' });
    const [showGuide, setShowGuide] = useState(false);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'profile_picture') {
            setFormData({ ...formData, profile_picture: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handlePhoneChange = (value) => {
        setFormData({ ...formData, phone: value });
    };

    const handleNext = (e) => {
        e.preventDefault();
        setStep(2);
    };

    const handleBack = () => {
        setStep(1);
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
  
      if (formData.password !== formData.confirmPassword) {
          setMessage({ type: 'error', content: 'Passwords do not match.' });
          return;
      }
  
      try {
          // Encrypt the password
          const secretKey = 'my-super-secret-key';
          const encryptedPassword = CryptoJS.AES.encrypt(formData.password, secretKey).toString();
  
          // Create FormData object and append all data
          const data = new FormData();
          Object.keys(formData).forEach((key) => {
              if (key !== 'password' && key !== 'confirmPassword') { // Skip password and confirmPassword fields
                  data.append(key, formData[key]);
              }
          });
  
          // Append encrypted password
          data.append('password', encryptedPassword);
  
          // Send the registration request
          const response = await axios.post('http://localhost:5174/personal/registration', data, {
              headers: { 'Content-Type': 'multipart/form-data' },
          });
  
          // Check the response structure from the backend
          if (response.data.success) {
              setMessage({ content: 'Registration successful', type: 'success' });
              setShowGuide(true);
          } else {
              setMessage({ content: response.data.message || 'Registration failed', type: 'error' });
          }
      } catch (error) {
          setMessage({
              type: 'error',
              content: error.response?.data?.message || 'Registration failed.',
          });
          setShowGuide(false);
      }
  };
  
    return (
        <>
<Header variant="register" />

<div className="sticky top-0 z-10 bg-blue-200 text-white flex items-center justify-center py-6 px-6">
  <div className="flex items-center gap-6 max-w-5xl w-full">
    <div className="w-24 h-24 rounded-full bg-gray-400 shrink-0" />
    <div>
      <h1 className="text-2xl font-bold">Welcome to Borneo Bliss</h1>
      <p className="mt-2 text-sm">Personalized Travel Experience</p>
      <p className="text-sm">Create your account to enhance your journey</p>
    </div>
  </div>
</div>

<div className="max-h-[calc(120vh-25rem)] overflow-y-auto">
  <div className="max-w-5xl mx-auto p-6">
    {message.content && (
      <p className={`mb-4 ${message.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
        {message.content}
      </p>
    )}

    {showGuide ? (
      <p className="text-green-600">
        ✅ Registration successful!{' '}
        <a href="/login" className="text-blue-500 underline">Click here to login now</a>.
      </p>
    ) : (
      <form method="POST" encType="multipart/form-data" onSubmit={step === 1 ? handleNext : handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="col-span-1 flex flex-col justify-center">
            {step === 1 ? (
              <>
                <h2 className="text-2xl font-bold mb-2">Personal Information</h2>
                <p className="text-sm">Tell us a bit about yourself</p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-2">Security Information</h2>
                <p className="text-sm">Keep your account secure</p>
              </>
            )}
          </div>

          <div className="col-span-2 space-y-4">
            {step === 1 ? (
              <>
                <div>
                  <label htmlFor="name" className="block mb-1">Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                    placeholder="Enter your name"
                    className="w-full p-2 border border-black rounded-md"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block mb-1">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    placeholder="Enter your email"
                    className="w-full p-2 border border-black rounded-md"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block mb-1">Phone</label>
                  <PhoneInput
                    id="phone"
                    name="phone"
                    international
                    defaultCountry="MY"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    required
                    className="w-full p-2 border border-black rounded-md"
                  />
                </div>

                <div>
                  <label htmlFor="country" className="block mb-1">Country</label>
                  <input
                    id="country"
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    autoComplete="country"
                    placeholder="Enter your country"
                    className="w-full p-2 border border-black rounded-md"
                  />
                </div>

                <div>
                  <label htmlFor="dob" className="block mb-1">Date of Birth</label>
                  <input
                    id="dob"
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    required
                    max={new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                    autoComplete="dob"
                    className="w-full p-2 border border-black rounded-md"
                  />
                </div>

                <div>
                  <label htmlFor="travel_interest" className="block mb-1">Travel Interests</label>
                  <div className="flex gap-2">
                    {['Adventure', 'Culture', 'Nature'].map((interest) => (
                      <button
                        id="travel_interest"
                        key={interest}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            travel_interest: interest
                          }))
                        }
                        className={`px-3 py-1 border rounded-full transition ${
                          formData.travel_interest === interest
                            ? 'bg-black text-white'
                            : 'border-black hover:bg-gray-200'
                        }`}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="profile_picture" className="block mb-1">Profile Picture</label>
                  <input
                    id="profile_picture"
                    type="file"
                    name="profile_picture"
                    accept="image/*"
                    onChange={handleChange}
                    className="w-full p-2 border border-black rounded-md"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Choose an image to personalize your account
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white py-2 rounded-md"
                >
                  Next
                </button>
              </>
            ) : (
              <>
                {['username', 'password', 'confirmPassword'].map((field, idx) => (
                  <div key={idx}>
                    <label htmlFor={field} className="block mb-1 capitalize">
                      {field === 'confirmPassword' ? 'Confirm Password' : field}
                    </label>
                    <input
                      id={field}
                      type={field.includes('password') ? 'password' : 'text'}
                      name={field}
                      value={formData[field]}
                      onChange={handleChange}
                      required
                      placeholder={`Enter your ${
                        field === 'confirmPassword' ? 'confirm password' : field
                      }`}
                      className="w-full p-2 border border-black rounded-md"
                    />
                  </div>
                ))}

                <div>
                  <label htmlFor="security_question" className="block mb-1">Security Question</label>
                  <select
                    id="security_question"
                    name="security_question"
                    value={formData.security_question}
                    onChange={handleChange}
                    required
                    autoComplete="off"
                    className="w-full p-2 border border-black rounded-md"
                  >
                    <option value="">Choose a question</option>
                    <option value="favorite_destination">Which is your favorite travel destination?</option>
                    <option value="address_memory">Which area did you admire most?</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="security_answer" className="block mb-1">Security Answer</label>
                  <input
                    id="security_answer"
                    type="text"
                    name="security_answer"
                    value={formData.security_answer}
                    onChange={handleChange}
                    required
                    autoComplete="off"
                    placeholder="Enter your security answer"
                    className="w-full p-2 border border-black rounded-md"
                  />
                </div>

                <div className="flex justify-between gap-4 mt-6">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="w-1/2 border border-black py-2 rounded-md"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 bg-black text-white py-2 rounded-md"
                  >
                    Create Account
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </form>
    )}
  </div>
</div>

        </>
    );
};
