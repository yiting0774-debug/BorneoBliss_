import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AddDiscount() {
  const [packages, setPackages] = useState([]);
  const [formData, setFormData] = useState({
    package_id: '',
    discount_type: 'percentage',
    discount_value: '',
    valid_until: '',
    code_required: true, // Always true
  });
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await axios.get('http://localhost:5174/packages', {
        withCredentials: true,
      });
      if (response.data.success) {
        setPackages(response.data.packages);
      } else {
        setError('Failed to load packages.');
      }
    } catch (err) {
      setError('Error loading packages.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const { package_id, discount_type, discount_value, valid_until } = formData;

    // Validate required fields
    if (!package_id || !discount_value || !valid_until) {
      setError('All fields are required.');
      return;
    }

    // Validate date
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(valid_until);
    if (selectedDate < today) {
      setError('Valid until date cannot be in the past.');
      return;
    }

    // Validate discount value
    const value = parseFloat(discount_value);
    if (discount_type === 'percentage') {
      if (value <= 0 || value > 100) {
        setError('Percentage discount must be between 1 and 100.');
        return;
      }
    } else if (discount_type === 'fixed') {
      if (value <= 0) {
        setError('Fixed discount must be greater than 0.');
        return;
      }
    }

    try {
      const response = await axios.post('http://localhost:5174/discounts', formData, {
        withCredentials: true,
      });

      if (response.data.success) {
        const promoCode = response.data.promo_code;
        setSuccessMsg(`Discount added successfully! Promo Code: ${promoCode}`);
        setFormData({
          package_id: '',
          discount_type: 'percentage',
          discount_value: '',
          valid_until: '',
          code_required: true,
        });
      } else {
        setError('Failed to add discount.');
      }
    } catch (err) {
      setError('Server error. Please try again.');
    }
  };

  return (
    <div className="min-h-screen px-6 py-8 bg-white text-gray-800">
      <h1 className="text-2xl font-bold mb-6">Add New Discount</h1>

      {error && <p className="text-red-600 mb-4 text-sm">{error}</p>}
      {successMsg && <p className="text-green-600 mb-4 text-sm">{successMsg}</p>}

      <form onSubmit={handleSubmit} className="max-w-xl bg-gray-50 p-6 rounded-xl shadow space-y-5">
        {/* Package Selection */}
        <div>
          <label className="block mb-1 text-sm font-medium">Select Package</label>
          <select
            name="package_id"
            value={formData.package_id}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          >
            <option value="">-- Choose a Package --</option>
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.package_name}
              </option>
            ))}
          </select>
        </div>

        {/* Discount Type */}
        <div>
          <label className="block mb-1 text-sm font-medium">Discount Type</label>
          <select
            name="discount_type"
            value={formData.discount_type}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          >
            <option value="percentage">Percentage (%)</option>
            <option value="fixed">Fixed Amount (RM)</option>
          </select>
        </div>

        {/* Discount Value */}
        <div>
          <label className="block mb-1 text-sm font-medium">Discount Value</label>
          <input
            type="number"
            name="discount_value"
            value={formData.discount_value}
            onChange={handleChange}
            placeholder={formData.discount_type === 'fixed' ? 'e.g. 20' : 'e.g. 10'}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
            min="0"
          />
        </div>

        {/* Valid Until */}
        <div>
          <label className="block mb-1 text-sm font-medium">Valid Until</label>
          <input
            type="date"
            name="valid_until"
            value={formData.valid_until}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
            min={new Date().toISOString().split('T')[0]} // prevent past dates
          />
        </div>

        {/* Promo code field is always required – UI removed, value set in formData */}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Add Discount
        </button>
      </form>
    </div>
  );
}
