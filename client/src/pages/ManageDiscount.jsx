import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ManageDiscount() {
  const [discounts, setDiscounts] = useState([]);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editedDiscount, setEditedDiscount] = useState({});

  useEffect(() => {
    fetchDiscounts();
  }, []);

  const fetchDiscounts = async () => {
    try {
      const response = await axios.get('http://localhost:5174/discounts', {
        withCredentials: true,
      });
      if (response.data.success) {
        setDiscounts(response.data.discounts);
        setError('');
      } else {
        setError('Failed to fetch discounts.');
      }
    } catch (err) {
      setError('Error fetching discounts.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this discount?')) return;
    try {
      const res = await axios.delete(`http://localhost:5174/admin/discounts/${id}`, {
        withCredentials: true,
      });
      if (res.data.success) fetchDiscounts();
    } catch (err) {
      alert('Failed to delete discount.');
    }
  };

  const handleSave = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5174/discounts/${id}`,
        editedDiscount,
        { withCredentials: true }
      );
      if (res.data.success) {
        setEditingId(null);
        fetchDiscounts();
      } else {
        alert('Update failed.');
      }
    } catch (err) {
      alert('Error saving changes.');
    }
  };

  return (
    <div className="min-h-screen bg-white px-6 py-8 text-gray-800">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Manage Package Discounts</h1>
        <a
          href="/AddDiscount"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
        >
          + Add Discount
        </a>
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      {discounts.length === 0 ? (
        <p className="text-gray-500">No discounts available.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl shadow">
          <table className="w-full table-auto text-left border-collapse bg-white">
            <thead className="bg-gray-100 text-sm uppercase text-gray-600">
<tr>
  <th className="p-4">Package</th>
  <th className="p-4">Type</th>
  <th className="p-4">Value</th>
  <th className="p-4">Valid Until</th>
  <th className="p-4">Promo Code</th> 
  <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700 divide-y">
              {discounts.map((discount) => (
                <tr key={discount.id}>
                  <td className="p-4">{discount.package_name || '—'}</td>

                  <td className="p-4">
                    {editingId === discount.id ? (
                      <select
                        value={editedDiscount.discount_type}
                        onChange={(e) =>
                          setEditedDiscount({ ...editedDiscount, discount_type: e.target.value })
                        }
                        className="border p-1 rounded"
                      >
                        <option value="percentage">Percentage</option>
                        <option value="fixed">Fixed</option>
                      </select>
                    ) : (
                      discount.discount_type
                    )}
                  </td>

                  <td className="p-4">
                    {editingId === discount.id ? (
                      <input
                        type="number"
                        value={editedDiscount.discount_value}
                        onChange={(e) =>
                          setEditedDiscount({ ...editedDiscount, discount_value: e.target.value })
                        }
                        className="border p-1 rounded"
                      />
                    ) : discount.discount_type === 'percentage' ? (
                      `${discount.discount_value}%`
                    ) : (
                      `RM${discount.discount_value}`
                    )}
                  </td>

                  <td className="p-4">
                    {editingId === discount.id ? (
                      <input
                        type="date"
                        value={editedDiscount.valid_until?.slice(0, 10)}
                        onChange={(e) =>
                          setEditedDiscount({ ...editedDiscount, valid_until: e.target.value })
                        }
                        className="border p-1 rounded"
                      />
                    ) : discount.valid_until ? (
                      new Date(discount.valid_until).toLocaleDateString()
                    ) : (
                      '—'
                    )}
                  </td>
<td className="p-4">
  {discount.code_required ? (
    <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
      {discount.promo_code}
    </span>
  ) : (
    '—'
  )}
</td>
                  <td className="p-4 space-x-2">
                    {editingId === discount.id ? (
                      <>
                        <button
                          onClick={() => handleSave(discount.id)}
                          className="text-green-600 hover:underline"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="text-gray-600 hover:underline"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingId(discount.id);
                            setEditedDiscount({
                              discount_type: discount.discount_type,
                              discount_value: discount.discount_value,
                              valid_until: discount.valid_until?.slice(0, 10),
                            });
                          }}
                          className="text-blue-600 hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(discount.id)}
                          className="text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
