import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true
});

const EditPackages = () => {
  const navigate = useNavigate();
  const [package_id, setPackageId] = useState(null);
  const [pkg, setPkg] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [durationDays, setDurationDays] = useState('');
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const id = localStorage.getItem('edit_package_id');
    if (!id) {
      setMessage({ type: 'error', text: 'No package selected for editing. Please select a package first.' });
      setIsLoading(false);
      return;
    }
    setPackageId(id);
  }, []);

  useEffect(() => {
    if (!package_id) return;

    const fetchPackage = async () => {
      setIsLoading(true);
      try {
        const response = await api.get(`/edit_packages?package_id=${package_id}`);
        if (response.data.success) {
          const packageData = response.data.data;
          setPkg(packageData);
          setName(packageData.name || '');
          setDescription(packageData.description || '');
          setPrice(packageData.price || '');
          setDurationDays(packageData.duration_days || '');
        } else {
          setMessage({ type: 'error', text: response.data.message || 'Package not found' });
        }
      } catch (error) {
        console.error('Error fetching package:', error);
        setMessage({ type: 'error', text: 'Error fetching package details.' });
      } finally {
        setIsLoading(false);
      }
    };

    fetchPackage();
  }, [package_id]);

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !description || !price || !durationDays) {
      setMessage({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }

    const formData = new FormData();
    formData.append('package_id', package_id);
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', parseFloat(price));
    formData.append('duration_days', parseInt(durationDays));
    if (image) formData.append('package_image', image);

    try {
      setIsLoading(true);
      const response = await api.post(`/edit_package`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.success) {
        setMessage({ type: 'success', text: 'Package updated successfully!' });
        setTimeout(() => 2000);
      } else {
        setMessage({ type: 'error', text: response.data.message || 'Failed to update package.' });
      }
    } catch (error) {
      console.error('Error updating package:', error);
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error updating package.' });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
        <div>Loading package details...</div>
      </div>
    );
  }

  if (!package_id) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
        <div style={{ textAlign: 'center' }}>
          <h3>No Package Selected</h3>
          <p>Please select a package to edit first.</p>
          <button 
            style={{
              padding: '10px 20px',
              backgroundColor: '#0b3d91',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              marginTop: '20px'
            }}
          >
            Back to Packages
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      padding: "40px 20px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#f5f8fa",
    }}>
      {message.text && (
        <div style={{
          position: "fixed",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1050,
          maxWidth: "600px",
          width: "calc(100% - 40px)",
        }}>
          <div className={`alert ${message.type === "success" ? "alert-success" : "alert-danger"}`}
            role="alert"
            style={{
              borderRadius: "8px",
              padding: "12px 16px",
              fontSize: "16px",
              fontWeight: "500",
              boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
              backgroundColor: message.type === "success" ? "#d1e7dd" : "#f8d7da",
              color: message.type === "success" ? "#0f5132" : "#842029",
              border: `1px solid ${message.type === "success" ? "#badbcc" : "#f5c2c7"}`,
              display: "flex",
              alignItems: "center",
              gap: "12px"
            }}
          >
            <svg width="24" height="24" viewBox="0 0 16 16" style={{ flexShrink: 0 }}>
              {message.type === "success" ? (
                <path fill="currentColor" d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
              ) : (
                <path fill="currentColor" d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
              )}
            </svg>
            <div>{message.text}</div>
          </div>
        </div>
      )}

      <div style={{
        maxWidth: "600px",
        width: "100%",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        padding: "32px",
        border: "1px solid #e1e8ed",
      }}>
        <h2 style={{
          marginBottom: "24px",
          color: "#0b3d91",
          fontWeight: "700",
          fontSize: "28px",
          textAlign: "center",
        }}>
          Edit Travel Package
        </h2>

        <form onSubmit={handleSubmit} encType="multipart/form-data" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label htmlFor="name" style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#164d9e" }}>
              Package Name:
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: "6px",
                border: "1.5px solid #b9d4fc",
                fontSize: "16px",
                outlineColor: "#164d9e"
              }}
            />
          </div>

          <div>
            <label htmlFor="description" style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#164d9e" }}>
              Description:
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: "6px",
                border: "1.5px solid #b9d4fc",
                fontSize: "16px",
                resize: "vertical"
              }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div>
              <label htmlFor="price" style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#164d9e" }}>
                Price (RM):
              </label>
              <input
                id="price"
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "6px",
                  border: "1.5px solid #b9d4fc",
                  fontSize: "16px",
                  outlineColor: "#164d9e"
                }}
              />
            </div>

            <div>
              <label htmlFor="durationDays" style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#164d9e" }}>
                Duration (days):
              </label>
              <input
                id="durationDays"
                type="number"
                min="1"
                value={durationDays}
                onChange={(e) => setDurationDays(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "6px",
                  border: "1.5px solid #b9d4fc",
                  fontSize: "16px",
                  outlineColor: "#164d9e"
                }}
              />
            </div>
          </div>

          {pkg?.image_path && (
            <div style={{ textAlign: "center" }}>
              <p style={{ fontWeight: "600", color: "#164d9e", marginBottom: "8px" }}>Current Image:</p>
              <img
                src={`http://localhost:5174/uploads/${pkg.image_path}`}
                alt="Current Package"
                style={{
                  maxWidth: "100%",
                  maxHeight: "300px",
                  borderRadius: "8px",
                  boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
                  objectFit: "cover"
                }}
              />
            </div>
          )}

          <div>
            <label htmlFor="image" style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#164d9e" }}>
              {pkg?.image_path ? "Change Package Image:" : "Package Image:"}
            </label>
            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              style={{
                width: "100%",
                fontSize: "16px",
                padding: "8px",
                borderRadius: "6px",
                border: "1.5px solid #b9d4fc"
              }}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              marginTop: "24px",
              padding: "14px 0",
              borderRadius: "8px",
              border: "none",
              backgroundColor: isLoading ? "#7a9cc6" : "#0b3d91",
              color: "white",
              fontSize: "18px",
              fontWeight: "700",
              cursor: isLoading ? "not-allowed" : "pointer",
              boxShadow: "0 6px 15px rgba(11, 61, 145, 0.3)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.currentTarget.style.backgroundColor = "#08407e";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(8, 64, 126, 0.5)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading) {
                e.currentTarget.style.backgroundColor = "#0b3d91";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(11, 61, 145, 0.3)";
              }
            }}
          >
            {isLoading ? "Updating..." : "Update Package"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditPackages;
