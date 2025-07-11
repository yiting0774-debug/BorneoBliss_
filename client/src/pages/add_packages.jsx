import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const AddPackages = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    duration_days: "",
    image: "",
    admin_id: 1,
  });

  const [message, setMessage] = useState({ text: "", type: "" });
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    let timer;
    if (message.text) {
      timer = setTimeout(() => {
        setMessage({ text: "", type: "" });
      }, 3000);
    }
    return () => clearTimeout(timer); // Cleanup on unmount
  }, [message.text]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (message.text) setMessage({ text: "", type: "" });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      if (message.text) setMessage({ text: "", type: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    const { name, description, price, duration_days, image, admin_id } =
      formData;

    // Update the message setting in handleSubmit
    if (!name || !description || !price || !duration_days || !image) {
      setMessage({
        text: "add.fill_all_fields", // Use translation key
        type: "error",
      });
      return;
    }

    // And in the success/error messages:
    setMessage({
      text: res.data.message || "add.upload_success", // Use translation key
      type: "success",
    });

    setMessage({
      text: "add.upload_failed", // Use translation key
      type: "error",
    });

    const data = new FormData();
    data.append("name", name);
    data.append("description", description);
    data.append("price", parseFloat(price));
    data.append("duration_days", parseInt(duration_days));
    data.append("admin_id", admin_id);
    data.append("package_image", image);

    try {
      const res = await api.post("/add_packages", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage({
        text: res.data.message || "✅ Package added successfully.",
        type: "success",
      });

      // Reset form
      setFormData({
        name: "",
        description: "",
        price: "",
        duration_days: "",
        image: "",
        admin_id: 1,
      });
    } catch (error) {
      console.error(error);
      setMessage({ text: "❌ Upload failed.", type: "error" });
    }
  };

  return (
    <div
      style={{
        maxWidth: 480,
        margin: "40px auto",
        padding: 20,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        position: "relative",
      }}
    >
      {/* Close (X) Button - Top Right */}
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "6px",
          borderRadius: "50%",
          width: "32px",
          height: "32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s ease",
          ":hover": {
            backgroundColor: "#f0f0f0",
          },
        }}
        aria-label="Close"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#666"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>

      <h2
        style={{
          marginBottom: 16,
          fontSize: 28,
          fontWeight: "700",
          color: "#0b3d91",
          textAlign: "center",
          paddingRight: "32px",
        }}
      >
        {t("add.add_new_package")}
      </h2>

      {message.text && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1050,
            maxWidth: "600px",
            width: "calc(100% - 40px)",
          }}
        >
          <div
            className={`alert ${
              message.type === "success" ? "alert-success" : "alert-danger"
            }`}
            role="alert"
            style={{
              borderRadius: "8px",
              padding: "12px 16px",
              fontSize: "16px",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              backgroundColor:
                message.type === "success" ? "#d1e7dd" : "#f8d7da",
              color: message.type === "success" ? "#0f5132" : "#842029",
              boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
            }}
          >
            <svg
              className="bi"
              width="24"
              height="24"
              role="img"
              aria-label="icon"
            >
              <use
                xlinkHref={
                  message.type === "success"
                    ? "#check-circle-fill"
                    : "#exclamation-triangle-fill"
                }
              />
            </svg>
            <span>{t(message.text)}</span>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 16 }}
      >
        <label htmlFor="name" style={{ fontWeight: 600, color: "#164d9e" }}>
          {t("add.package_name")}:
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <label
          htmlFor="description"
          style={{ fontWeight: 600, color: "#164d9e" }}
        >
          {t("add.description")}:
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows={4}
          style={inputStyle}
        />

        <label htmlFor="price" style={{ fontWeight: 600, color: "#164d9e" }}>
          {t("add.price_rm")}:
        </label>
        <input
          id="price"
          type="number"
          name="price"
          min="0"
          step="0.01"
          value={formData.price}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <label
          htmlFor="duration_days"
          style={{ fontWeight: 600, color: "#164d9e" }}
        >
          {t("add.duration_days")}:
        </label>
        <input
          id="duration_days"
          type="number"
          name="duration_days"
          min="1"
          value={formData.duration_days}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <label htmlFor="image" style={{ fontWeight: 600, color: "#164d9e" }}>
          {t("add.package_image")}:
        </label>
        <input
          id="image"
          type="file"
          name="image"
          accept="image/*"
          onChange={handleFileChange}
          required
          style={{
            ...inputStyle,
            cursor: "pointer",
          }}
        />

        <button type="submit" style={submitButtonStyle}>
          {t("add.upload_package")}
        </button>
      </form>

      {/* SVG icons for alerts */}
      <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
        <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
          <path
            d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
            0 0 0-1.08.022L7.477 9.417 5.384 
            7.323a.75.75 0 0 0-1.06 
            1.06L6.97 11.03a.75.75 0 0 0 
            1.079-.02l3.992-4.99a.75.75 0 0 
            0-.01-1.05z"
          />
        </symbol>
        <symbol
          id="exclamation-triangle-fill"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path
            d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
            0L.165 13.233c-.457.778.091 
            1.767.98 1.767h13.713c.889 0 
            1.438-.99.98-1.767L8.982 
            1.566zM8 5c.535 0 .954.462.9.995l-.35 
            3.507a.552.552 0 0 1-1.1 
            0L7.1 5.995A.905.905 0 0 1 8 
            5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
          />
        </symbol>
      </svg>
    </div>
  );
};

const inputStyle = {
  padding: "10px 12px",
  borderRadius: 4,
  border: "1.5px solid #b9d4fc",
  fontSize: 16,
  outlineColor: "#007bff",
};

const submitButtonStyle = {
  marginTop: 20,
  padding: "12px 0",
  borderRadius: 6,
  border: "none",
  backgroundColor: "#0b3d91",
  color: "white",
  fontSize: 18,
  fontWeight: "700",
  cursor: "pointer",
  boxShadow: "0 6px 15px rgba(11, 61, 145, 0.3)",
  transition: "background-color 0.3s ease, box-shadow 0.3s ease",
};

export default AddPackages;
