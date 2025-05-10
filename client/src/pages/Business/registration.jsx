import React, { useState } from 'react';
import axios from 'axios';
import Header from '../../components/header';
import Footer from '../../components/footer';
import { useTranslation } from 'react-i18next';

export default function BusinessRegister() {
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

    // Client-side validations
    if (formData.password.length < 8) {
      setMessage({ type: 'error', content: 'Password must be at least 8 characters.' });
      return;
    }
    if (formData.password !== formData.confirm_password) {
      setMessage({ type: 'error', content: 'Passwords do not match.' });
      return;
    }

    try {
      // Send to backend; backend should hash the password
      const res = await axios.post('http://localhost:5174/business/registration', formData);
      setMessage({ type: 'success', content: res.data.message });
      // Reset everything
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

  return (
    <>
      <Header variant="register" />

      <div className="max-w-6xl mx-auto px-4 py-10 border-b">
        <div className="flex flex-col md:flex-row items-start gap-6">
          <div className="w-full md:w-1/2">
            <h1 className="text-3xl font-bold mb-2">{t('Create Your Business Account')}</h1>
            <p className="text-sm text-gray-600">{t('Join Borneo Bliss to showcase your services')}</p>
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
              <h2 className="text-2xl font-semibold">{t('Company Information')}</h2>
              <p className="text-sm text-gray-600 mb-4">{t('Provide details about your company')}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="company_name" className="block text-sm mb-1">{t('Company Name')}</label>
                  <input id="company_name" value={formData.company_name} onChange={updateField('company_name')} className="w-full border px-3 py-2 rounded" required />
                </div>
                <div>
                  <label htmlFor="business_reg_number" className="block text-sm mb-1">{t('Registration Number')}</label>
                  <input id="business_reg_number" value={formData.business_reg_number} onChange={updateField('business_reg_number')} className="w-full border px-3 py-2 rounded" required />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm mb-1">{t('Company Email')}</label>
                  <input id="email" type="email" value={formData.email} onChange={updateField('email')} className="w-full border px-3 py-2 rounded" required />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm mb-1">{t('Phone Number')}</label>
                  <input id="phone" value={formData.phone} onChange={updateField('phone')} className="w-full border px-3 py-2 rounded" required />
                </div>
                <div>
                  <label htmlFor="description" className="block text-sm mb-1">{t('Description of Services')}</label>
                  <input id="description" value={formData.description} onChange={updateField('description')} className="w-full border px-3 py-2 rounded" />
                </div>
                <div>
                  <span className="block text-sm mb-1">{t('Business Type')}</span>
                  <div className="flex gap-2">
                    {['Tour Operator', 'Travel Agency', 'Hotel'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, business_type: type }))}
                        className={`px-3 py-1 border rounded ${formData.business_type === type ? 'bg-black text-white' : 'bg-gray-100'}`}
                      >
                        {t(type)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <StepActions step={step} setStep={setStep} />
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="py-10 border-b">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-2xl font-semibold">{t('Address')}</h2>
              <p className="text-sm text-gray-600 mb-4">{t('Enter company’s address details')}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['street','city','state','postal_code','country','maps_link'].map((field) => (
                  <div key={field}>
                    <label htmlFor={field} className="block text-sm mb-1">{t(field.replace('_', ' ').toUpperCase())}</label>
                    <input
                      id={field}
                      placeholder={t(field.replace('_', ' ').toUpperCase())}
                      value={formData[field]}
                      onChange={updateField(field)}
                      className="w-full border px-3 py-2 rounded"
                    />
                  </div>
                ))}
              </div>
              <StepActions step={step} setStep={setStep} />
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="py-10 border-b">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-2xl font-semibold">{t('Personal Information')}</h2>
              <p className="text-sm text-gray-600 mb-4">{t('Account manager details')}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['full_name','role','contact_email','contact_phone','account_manager'].map((field) => (
                  <div key={field}>
                    <label htmlFor={field} className="block text-sm mb-1">{t(field.replace('_', ' ').toUpperCase())}</label>
                    <input
                      id={field}
                      placeholder={t(field.replace('_', ' ').toUpperCase())}
                      type={field === 'contact_email' ? 'email' : 'text'}
                      value={formData[field]}
                      onChange={updateField(field)}
                      className="w-full border px-3 py-2 rounded"
                    />
                  </div>
                ))}
              </div>
              <StepActions step={step} setStep={setStep} />
            </div>
          </section>
        )}

        {step === 4 && (
          <section className="py-10">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-2xl font-semibold">{t('Security Information')}</h2>
              <p className="text-sm text-gray-600 mb-4">{t('Ensure your account is secure')}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="password" className="block text-sm mb-1">{t('Create Password')}</label>
                  <input id="password" type="password" value={formData.password} onChange={updateField('password')} className="w-full border px-3 py-2 rounded" />
                </div>
                <div>
                  <label htmlFor="confirm_password" className="block text-sm mb-1">{t('Confirm Password')}</label>
                  <input id="confirm_password" type="password" value={formData.confirm_password} onChange={updateField('confirm_password')} className="w-full border px-3 py-2 rounded" />
                </div>
                <div>
                  <label htmlFor="security_question" className="block text-sm mb-1">{t('Security Question')}</label>
                  <input id="security_question" value={formData.security_question} onChange={updateField('security_question')} className="w-full border px-3 py-2 rounded" />
                </div>
                <div>
                  <label htmlFor="security_answer" className="block text-sm mb-1">{t('Security Answer')}</label>
                  <input id="security_answer" value={formData.security_answer} onChange={updateField('security_answer')} className="w-full border px-3 py-2 rounded" />
                </div>
              </div>
              <StepActions step={step} setStep={setStep} isFinal />
            </div>
          </section>
        )}

      </form>

      <Footer bare />
    </>
  );
}

// StepActions Component
function StepActions({ step, setStep, isFinal = false }) {
  return (
    <div className="mt-6 flex justify-between">
      {step > 1 && (
        <button
          type="button"
          onClick={() => setStep(step - 1)}
          className="px-4 py-2 border rounded bg-gray-200 hover:bg-gray-300"
        >
          Back
        </button>
      )}
      <div className="flex-1" />
      {!isFinal ? (
        <button
          type="button"
          onClick={() => setStep(step + 1)}
          className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
        >
          Next
        </button>
      ) : (
        <button
          type="submit"
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Submit
        </button>
      )}
    </div>
  );
}
