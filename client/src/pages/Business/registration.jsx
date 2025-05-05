import React, { useState } from 'react';
import axios from 'axios';
import Header from '../../components/header';
import Footer from '../../components/footer';

export default function RegisterBusiness() {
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

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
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
      const res = await axios.post('http://localhost:5174/business/registration', formData);
      setMessage({ type: 'success', content: res.data.message });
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
      setStep(1);
    } catch (error) {
      setMessage({
        type: 'error',
        content: error.response?.data?.message || 'Business registration failed.'
      });
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const Section = ({ title, description, children, imagePosition = 'left' }) => (
    <section className="py-10 border-b">
      <div className="max-w-4xl mx-auto px-4">
        <div className={`flex ${imagePosition === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} flex-col items-start gap-6`}>
          <div className="w-24 h-24 bg-gray-200 rounded" />
          <div className="flex-1">
            <h2 className="text-2xl font-semibold mb-1">{title}</h2>
            <p className="mb-6 text-sm text-gray-600">{description}</p>
          </div>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );

  const Input = ({ label, name, type = 'text' }) => (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        type={type}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        className="w-full border px-3 py-2 rounded"
        required
      />
    </div>
  );

  const StepActions = () => (
    <div className="flex justify-center mt-6">
      {step > 1 && (
        <button type="button" onClick={prevStep} className="bg-gray-300 text-black px-6 py-2 rounded mr-4">
          Back
        </button>
      )}
      {step < 4 ? (
        <button type="button" onClick={nextStep} className="bg-black text-white px-6 py-2 rounded">
          Next
        </button>
      ) : (
        <button type="submit" className="bg-black text-white px-6 py-2 rounded">
          Submit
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
          <Section title="Company Information" description="Provide details about your company">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Company Name" name="company_name" />
              <Input label="Registration Number" name="business_reg_number" />
              <Input label="Company Email" name="email" type="email" />
              <Input label="Phone Number" name="phone" />
              <Input label="Description of Services" name="description" />
              <div>
                <label className="block text-sm font-medium mb-1">Business Type</label>
                <div className="flex gap-2">
                  {['Tour Operator', 'Travel Agency', 'Hotel'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({ ...formData, business_type: type })}
                      className={`px-3 py-1 border rounded ${formData.business_type === type ? 'bg-black text-white' : 'bg-gray-100'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <StepActions />
          </Section>
        )}

        {step === 2 && (
          <Section title="Address" description="Enter company's address details" imagePosition="right">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Street Address" name="street" />
              <Input label="City" name="city" />
              <Input label="State/Province" name="state" />
              <Input label="Postal Code" name="postal_code" />
              <Input label="Country" name="country" />
              <Input label="Google Maps Link" name="maps_link" />
            </div>
            <StepActions />
          </Section>
        )}

        {step === 3 && (
          <Section title="Personal Information" description="Provide personal details of the account manager">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Full Name" name="full_name" />
              <Input label="Role/Position" name="role" />
              <Input label="Contact Email" name="contact_email" type="email" />
              <Input label="Phone Number" name="contact_phone" />
              <Input label="Account Manager" name="account_manager" />
            </div>
            <StepActions />
          </Section>
        )}

        {step === 4 && (
          <Section title="Security Information" description="Ensure your account security" imagePosition="right">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Create Password" name="password" type="password" />
              <Input label="Confirm Password" name="confirm_password" type="password" />
              <Input label="Security Question" name="security_question" />
              <Input label="Security Answer" name="security_answer" />
            </div>
            <StepActions />
          </Section>
        )}
      </form>

      <Footer bare />
    </>
  );
}