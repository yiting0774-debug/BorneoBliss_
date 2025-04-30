import React, { useState } from 'react';
import axios from 'axios';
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
            const data = new FormData();
            Object.keys(formData).forEach((key) => {
                if (formData[key]) data.append(key, formData[key]);
            });
            data.append('personal_registration', '1');

            const response = await axios.post('http://localhost:5174/register_personal', data, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            setMessage({ type: 'success', content: response.data.message });
            setShowGuide(true);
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
                <p className={`mb-4 ${message.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>{message.content}</p>
                )}

                {showGuide ? (
                <p className="text-green-600">
                    ✅ Registration successful! <a href="/login" className="text-blue-500 underline">Click here to login now</a>.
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
                                {/* Name */}
                                <div>
                                    <label className="block mb-1">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your name"
                                        className="w-full p-2 border border-black rounded-md"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block mb-1">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your email"
                                        className="w-full p-2 border border-black rounded-md"
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="block mb-1">Phone</label>
                                    <PhoneInput
                                        international
                                        defaultCountry="MY"
                                        value={formData.phone}
                                        onChange={handlePhoneChange}
                                        required
                                        className="w-full p-2 border border-black rounded-md"
                                    />
                                </div>

                                {/* Country */}
                                <div>
                                    <label className="block mb-1">Country</label>
                                    <input
                                        type="text"
                                        name="country"
                                        value={formData.country}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your country"
                                        className="w-full p-2 border border-black rounded-md"
                                    />
                                </div>

                                {/* Date of Birth */}
                                <div>
                                    <label className="block mb-1">Date of Birth</label>
                                    <input
                                        type="date"
                                        name="dob"
                                        value={formData.dob}
                                        onChange={handleChange}
                                        required
                                        max={new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0]} // Prevent select today or anything after yesterday
                                        className="w-full p-2 border border-black rounded-md"
                                    />
                                </div>

                                {/* Travel Interests */}
                                <div>
                                    <label className="block mb-1">Travel Interests</label>
                                    <div className="flex gap-2">
                                        {['Adventure', 'Culture', 'Nature'].map((interest) => (
                                        <button
                                            key={interest}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, travel_interest: interest })}
                                            className={`px-3 py-1 border rounded-full transition ${formData.travel_interest === interest ? 'bg-black text-white' : 'border-black hover:bg-gray-200'}`}
                                        >
                                            {interest}
                                        </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Profile Picture */}
                                <div>
                                    <label className="block mb-1">Profile Picture</label>
                                    <input
                                        type="file"
                                        name="profile_picture"
                                        accept="image/*"
                                        onChange={handleChange}
                                        className="w-full p-2 border border-black rounded-md"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Choose an image to personalize your account</p>
                                </div>

                                <button type="submit" className="w-full bg-black text-white py-2 rounded-md">Next</button>
                            </>
                            ) : (
                            <>
                                {/* Username, Password, Confirm Password */}
                                {['username', 'password', 'confirmPassword'].map((field, idx) => (
                                <div key={idx}>
                                    <label className="block mb-1 capitalize">{field === 'confirmPassword' ? 'Confirm Password' : field}</label>
                                    <input
                                    type={field.includes('password') ? 'password' : 'text'}
                                    name={field}
                                    value={formData[field]}
                                    onChange={handleChange}
                                    required
                                    placeholder={`Enter your ${field === 'confirmPassword' ? 'confirm password' : field}`}
                                    className="w-full p-2 border border-black rounded-md"
                                    />
                                </div>
                                ))}

                                {/* Security Question */}
                                <div>
                                    <label className="block mb-1">Security Question</label>
                                    <select
                                        name="security_question"
                                        value={formData.security_question}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-2 border border-black rounded-md"
                                    >
                                        <option value="">Choose a question</option>
                                        <option value="favorite_destination">Which is your favorite travel destination?</option>
                                        <option value="address_memory">Which area did you admire most?</option>
                                    </select>
                                </div>

                                {/* Security Answer */}
                                <div>
                                    <label className="block mb-1">Security Answer</label>
                                    <input
                                        type="text"
                                        name="security_answer"
                                        value={formData.security_answer}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your security answer"
                                        className="w-full p-2 border border-black rounded-md"
                                    />
                                </div>

                                <div className="flex justify-between gap-4 mt-6">
                                    <button type="button" onClick={handleBack} className="w-1/2 border border-black py-2 rounded-md">Back</button>
                                    <button type="submit" className="w-1/2 bg-black text-white py-2 rounded-md">Create Account</button>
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
}
