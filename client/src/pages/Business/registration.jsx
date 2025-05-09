import React, { useState } from 'react';
import axios from 'axios';
import CryptoJS from 'crypto-js';
import Header from '../../components/header';
import Footer from '../../components/footer';
import { useTranslation } from 'react-i18next';

export default function RegisterBusiness() {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState({ type: '', content: '' });

  const [formData, setFormData] = useState({
    company_name: '',
    business_reg_number: '',
    phone: '',
    email: '',
    business_type: '',
    description: '',
    street: '',
    city: '',
    state: '',
    postal_code: '',
    country: '',
    maps_link: '',
    full_name: '',
    role: '',
    contact_email: '',
    contact_phone: '',
    password: '',
    confirm_password: '',
    security_question: '',
    security_answer: '',
    account_manager: '',
    account_type: 2
  });

  const updateField = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (formData.password.length < 8) {
      setMessage({ type: 'error', content: 'Password must be at least 8 characters.' });
      return;
    }
  
    if (formData.password !== formData.confirm_password) {
      setMessage({ type: 'error', content: 'Passwords do not match.' });
      return;
    }
  
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(formData.email)) {
      setMessage({ type: 'error', content: 'Invalid email format.' });
      return;
    }
  
    try {
      const secretKey = 'my-super-secret-key';
      // Encrypt the password
      const encryptedPassword = CryptoJS.AES.encrypt(formData.password, secretKey).toString();
      
      // Make sure you send the encrypted password instead of the plain password
      const dataToSubmit = {
        ...formData,
        password: encryptedPassword,
        confirm_password: encryptedPassword,  // Ensure confirm_password is also encrypted
      };
  
      // Send the encrypted data to the backend
      const res = await axios.post('http://localhost:5174/business/registration', dataToSubmit);
      
      setMessage({ type: 'success', content: res.data.message });
      
      // Clear the form after successful registration
      setFormData({
        company_name: '',
        business_reg_number: '',
        phone: '',
        email: '',
        business_type: '',
        description: '',
        street: '',
        city: '',
        state: '',
        postal_code: '',
        country: '',
        maps_link: '',
        full_name: '',
        role: '',
        contact_email: '',
        contact_phone: '',
        password: '',
        confirm_password: '',
        security_question: '',
        security_answer: '',
        account_manager: '',
        account_type: 2
      });
  
      setStep(1); // Reset the step to the first step
    } catch (error) {
      setMessage({
        type: 'error',
        content: error.response?.data?.message || 'Business registration failed.'
      });
    }
  };
  
  const StepActions = () => (
    <div className="flex justify-center mt-6">
      {step > 1 && (
        <button type="button" onClick={() => setStep(step - 1)} className="bg-gray-300 text-black px-6 py-2 rounded mr-4">
          {t('back')}
        </button>
      )}
      {step < 4 ? (
        <button type="button" onClick={() => setStep(step + 1)} className="bg-black text-white px-6 py-2 rounded">
          {t('next')}
        </button>
      ) : (
        <button type="submit" className="bg-black text-white px-6 py-2 rounded">
          {t('submit')}
        </button>
      )}
    </div>
  );

  return (
    <>
      <Header variant="register" />

      <div className="max-w-6xl mx-auto px-4 py-10 border-b">
        <div className="flex flex-col md:flex-row items-start gap-6">
          <div className="w-full md:w-1/2">
            <h1 className="text-3xl font-bold mb-2">Create Your Business Account</h1>
            <p className="text-sm text-gray-600">Join Borneo Bliss to showcase your services</p>
          </div>
          <div className="w-56 h-40 bg-gray-200 rounded" />
        </div>
      </div>

      {message.content && (
        <p className={`text-center my-4 ${message.type === 'error' ? 'text-red-500' : 'text-green-500'}`}>
          {message.content}
        </p>
      )}

<form onSubmit={handleSubmit}>
  {step === 1 && (
    <section className="py-10 border-b">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-semibold">Company Information</h2>
        <p className="text-sm text-gray-600 mb-4">Provide details about your company</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="company_name" className="block text-sm mb-1">Company Name</label>
            <input id="company_name" value={formData.company_name} onChange={updateField('company_name')} className="w-full border px-3 py-2 rounded" required />
          </div>
          <div>
            <label htmlFor="business_reg_number" className="block text-sm mb-1">Registration Number</label>
            <input id="business_reg_number" value={formData.business_reg_number} onChange={updateField('business_reg_number')} className="w-full border px-3 py-2 rounded" required />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm mb-1">Company Email</label>
            <input id="email" type="email" value={formData.email} onChange={updateField('email')} className="w-full border px-3 py-2 rounded" required />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm mb-1">Phone Number</label>
            <input id="phone" value={formData.phone} onChange={updateField('phone')} className="w-full border px-3 py-2 rounded" required />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm mb-1">Description of Services</label>
            <input id="description" value={formData.description} onChange={updateField('description')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <span className="block text-sm mb-1">Business Type</span>
            <div className="flex gap-2">
              {['Tour Operator', 'Travel Agency', 'Hotel'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, business_type: type }))}
                  className={`px-3 py-1 border rounded ${formData.business_type === type ? 'bg-black text-white' : 'bg-gray-100'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
        <StepActions />
      </div>
    </section>
  )}

  {step === 2 && (
    <section className="py-10 border-b">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-semibold">Address</h2>
        <p className="text-sm text-gray-600 mb-4">Enter company's address details</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="street" className="block text-sm mb-1">Street</label>
            <input id="street" placeholder="Street" value={formData.street} onChange={updateField('street')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label htmlFor="city" className="block text-sm mb-1">City</label>
            <input id="city" placeholder="City" value={formData.city} onChange={updateField('city')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label htmlFor="state" className="block text-sm mb-1">State/Province</label>
            <input id="state" placeholder="State/Province" value={formData.state} onChange={updateField('state')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label htmlFor="postal_code" className="block text-sm mb-1">Postal Code</label>
            <input id="postal_code" placeholder="Postal Code" value={formData.postal_code} onChange={updateField('postal_code')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label htmlFor="country" className="block text-sm mb-1">Country</label>
            <input id="country" placeholder="Country" value={formData.country} onChange={updateField('country')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label htmlFor="maps_link" className="block text-sm mb-1">Google Maps Link</label>
            <input id="maps_link" placeholder="Google Maps Link" value={formData.maps_link} onChange={updateField('maps_link')} className="w-full border px-3 py-2 rounded" />
          </div>
        </div>
        <StepActions />
      </div>
    </section>
  )}

  {step === 3 && (
    <section className="py-10 border-b">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-semibold">Personal Information</h2>
        <p className="text-sm text-gray-600 mb-4">Account manager details</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="full_name" className="block text-sm mb-1">Full Name</label>
            <input id="full_name" placeholder="Full Name" value={formData.full_name} onChange={updateField('full_name')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label htmlFor="role" className="block text-sm mb-1">Role/Position</label>
            <input id="role" placeholder="Role/Position" value={formData.role} onChange={updateField('role')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label htmlFor="contact_email" className="block text-sm mb-1">Contact Email</label>
            <input id="contact_email" placeholder="Contact Email" type="email" value={formData.contact_email} onChange={updateField('contact_email')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label htmlFor="contact_phone" className="block text-sm mb-1">Phone Number</label>
            <input id="contact_phone" placeholder="Phone Number" value={formData.contact_phone} onChange={updateField('contact_phone')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label htmlFor="account_manager" className="block text-sm mb-1">Account Manager</label>
            <input id="account_manager" placeholder="Account Manager" value={formData.account_manager} onChange={updateField('account_manager')} className="w-full border px-3 py-2 rounded" />
          </div>
        </div>
        <StepActions />
      </div>
    </section>
  )}

  {step === 4 && (
    <section className="py-10 border-b">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-semibold">Security Information</h2>
        <p className="text-sm text-gray-600 mb-4">Ensure your account is secure</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="password" className="block text-sm mb-1">Create Password</label>
            <input id="password" placeholder="Create Password" type="password" value={formData.password} onChange={updateField('password')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label htmlFor="confirm_password" className="block text-sm mb-1">Confirm Password</label>
            <input id="confirm_password" placeholder="Confirm Password" type="password" value={formData.confirm_password} onChange={updateField('confirm_password')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label htmlFor="security_question" className="block text-sm mb-1">Security Question</label>
            <input id="security_question" placeholder="Security Question" value={formData.security_question} onChange={updateField('security_question')} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label htmlFor="security_answer" className="block text-sm mb-1">Security Answer</label>
            <input id="security_answer" placeholder="Security Answer" value={formData.security_answer} onChange={updateField('security_answer')} className="w-full border px-3 py-2 rounded" />
          </div>
        </div>
        <StepActions />
      </div>
    </section>
  )}
</form>

      <Footer bare />
    </>
  );
}