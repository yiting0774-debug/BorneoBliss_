import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

const api = axios.create({
  baseURL: 'http://localhost:5174',
  withCredentials: true,
});

const BusinessManagement = () => {
  const [accounts, setAccounts] = useState([]);
  const [editAccount, setEditAccount] = useState(null);
  const [formData, setFormData] = useState({
    user_id: "",
    company_name: "",
    business_reg_number: "",
    email: "",
    phone: "",
    account_manager: ""
  });
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: "", type: "" });
  const [deleteLoadingId, setDeleteLoadingId] = useState(null);

  const fetchBusiness = async () => {
    try {
      const response = await api.get('/business/management');
      setAccounts(response.data);
    } catch {
      setMessage({ text: "Failed to fetch business accounts.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusiness();
  }, []);

  const handleEditClick = (acc) => {
    setEditAccount(acc);
    setFormData({
      user_id: acc.user_id,
      company_name: acc.company_name,
      business_reg_number: acc.business_reg_number,
      email: acc.email,
      phone: acc.phone,
      account_manager: acc.account_manager || ""
    });
    setMessage({ text: "", type: "" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };


  const handlePhoneChange = (value) => {
    setFormData(prev => ({ ...prev, phone: value }));
    setFormData(prev => ({ ...prev, phone: value }));
  };

  
  const handleSubmit = async (e) => {
      e.preventDefault();

      const { company_name, business_reg_number, email, phone } = formData;

      // Basic empty field validation
      if (!company_name.trim() || !business_reg_number.trim() || !email.trim() || !phone.trim()) {
        alert("All fields (Company Name, Business Reg. No., Email, Phone) are required.");
        return;
      }

    // Check valid email structure
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|org|my|co\.uk|edu|gov)$/i;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address (e.g. name@gmail.com).");
      return;
    }
    
    const allowedDomains = ['gmail.com', 'hotmail.com', 'yahoo.com'];
    const emailDomain = email.split('@')[1]?.toLowerCase();
    // Check valid email structure
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|org|my|co\.uk|edu|gov)$/i;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address (e.g. name@gmail.com).");
      return;
    }
    
    const allowedDomains = ['gmail.com', 'hotmail.com', 'yahoo.com'];
    const emailDomain = email.split('@')[1]?.toLowerCase();

      if (!allowedDomains.includes(emailDomain)) {
        alert("Only Gmail, Hotmail, or Yahoo email addresses are allowed.");
        return;
      }

      // Validate phone digits (between 10 and 11)
      const digits = phone.replace(/^\+?60/, '').replace(/\D/g, '');
      if (digits.length < 9 || digits.length > 10) {
        alert("Phone number must be between 10 and 11 digits.");
        return;
      }

      // Duplicate company check
      const isDuplicateCompany = accounts.some(acc =>
        acc.company_name.toLowerCase() === company_name.toLowerCase() &&
        acc.user_id !== formData.user_id);
      if (isDuplicateCompany) {
        alert("This company name already exists. Please use a different one.");
        return;
      }

      // Duplicate email check
      const isDuplicateEmail = accounts.some(acc =>
        acc.email.toLowerCase() === email.toLowerCase() &&
        acc.user_id !== formData.user_id);
      if (isDuplicateEmail) {
        alert("This email already exists. Please use a different one.");
        return;
      }

      try {
        const res = await api.post('/business/management', formData);
<<<<<<< Updated upstream
      setMessage({ text: res.data.message, type: res.data.success ? 'success' : 'error' });

      if (res.data.success) {
        await fetchBusiness();
        setEditAccount(null);
      }
    } catch {
      setMessage({ text: 'Failed to update account.', type: 'error' });
=======
        setMessage({ text: res.data.message, type: res.data.success ? "success" : "error" });

        if (res.data.success) {
          await fetchBusiness(); // refresh data
          setEditAccount(null);
        }
      } catch {
        setMessage({ text: "Failed to update account.", type: "error" });
>>>>>>> Stashed changes
      }
    };

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => setMessage({ text: '', type: '' }), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="p-8 font-sans">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">🏢 Business Account Management</h2>
    <div className="p-8 font-sans">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">🏢 Business Account Management</h2>

      {message.text && (
        <div className={`fixed top-5 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-xl rounded-lg px-4 py-3 text-sm font-medium shadow-md 
          ${message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-300' : 'bg-red-100 text-red-800 border border-red-300'}`}>
          {message.text}
      {message.text && (
        <div className={`fixed top-5 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-xl rounded-lg px-4 py-3 text-sm font-medium shadow-md 
          ${message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-300' : 'bg-red-100 text-red-800 border border-red-300'}`}>
          {message.text}
        </div>
      )}

      <div className="overflow-x-auto shadow-lg rounded-lg bg-white">
        <table className="w-full text-sm text-left">
          <thead className="bg-blue-800 text-white">
            <tr>
              {['#', 'Company Name', 'Business Reg. No.', 'Email', 'Phone', 'Account Manager', 'Edited by', 'Action'].map((col) => (
                <th key={col} className="px-4 py-3 font-medium">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="text-center px-4 py-5 text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : accounts.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center px-4 py-5 text-gray-500">
                  No accounts found.
                </td>
              </tr>
            ) : (
              accounts.map((acc, index) => (
                <tr key={acc.user_id} className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition">
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{acc.company_name}</td>
                  <td className="px-4 py-3">{acc.business_reg_number}</td>
                  <td className="px-4 py-3">{acc.email}</td>
                  <td className="px-4 py-3">{acc.phone}</td>
                  <td className="px-4 py-3">{acc.account_manager || '-'}</td>
                  <td className="px-4 py-3">{acc.admin_name || '-'}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleEditClick(acc)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="overflow-x-auto shadow-lg rounded-lg bg-white">
        <table className="w-full text-sm text-left">
          <thead className="bg-blue-800 text-white">
            <tr>
              {['#', 'Company Name', 'Business Reg. No.', 'Email', 'Phone', 'Account Manager', 'Edited by', 'Action'].map((col) => (
                <th key={col} className="px-4 py-3 font-medium">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="text-center px-4 py-5 text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : accounts.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center px-4 py-5 text-gray-500">
                  No accounts found.
                </td>
              </tr>
            ) : (
              accounts.map((acc, index) => (
                <tr key={acc.user_id} className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition">
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{acc.company_name}</td>
                  <td className="px-4 py-3">{acc.business_reg_number}</td>
                  <td className="px-4 py-3">{acc.email}</td>
                  <td className="px-4 py-3">{acc.phone}</td>
                  <td className="px-4 py-3">{acc.account_manager || '-'}</td>
                  <td className="px-4 py-3">{acc.admin_name || '-'}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleEditClick(acc)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editAccount && (
        <div
          onClick={(e) => e.target.id === 'overlay' && setEditAccount(null)}
          onClick={(e) => e.target.id === 'overlay' && setEditAccount(null)}
          id="overlay"
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
        >
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md relative">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md relative">
            <button
              onClick={() => setEditAccount(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
            >
              &times;
            </button>

            <h3 className="text-lg font-semibold mb-4" className="text-lg font-semibold mb-4">Edit Business Account: {editAccount.company_name}: {editAccount.company_name}</h3>


            <form onSubmit={handleSubmit} className="space-y-4" className="space-y-4">
              <input type="hidden" name="user_id" value={formData.user_id} />

              <div>
                <label className="block font-medium mb-1">Company Name</label>
                <input
                  type="text"
                  name="company_name"
                  value={formData.company_name}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Company Name</label>
                <input
                  type="text"
                  name="company_name"
                  value={formData.company_name}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Business Registration Number</label>
                <input
                  type="text"
                  name="business_reg_number"
                  value={formData.business_reg_number}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Business Registration Number</label>
                <input
                  type="text"
                  name="business_reg_number"
                  value={formData.business_reg_number}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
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
                <label className="block font-medium mb-1">Account Manager</label>
                <input
                  type="text"
                  name="account_manager"
                  value={formData.account_manager}
                  onChange={handleChange}
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditAccount(null)}
                  className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition"
                >
                  Save Changes
                </button>
              <div>
                <label className="block font-medium mb-1">Account Manager</label>
                <input
                  type="text"
                  name="account_manager"
                  value={formData.account_manager}
                  onChange={handleChange}
                  autoComplete="off"
                  className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-200"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditAccount(null)}
                  className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusinessManagement;