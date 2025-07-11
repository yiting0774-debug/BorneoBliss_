import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const EditPackages = () => {
  const navigate = useNavigate();
  const [package_id, setPackageId] = useState(null);
  const [pkg, setPkg] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [durationDays, setDurationDays] = useState("");
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    const id = localStorage.getItem("edit_package_id");
    if (!id) {
      setMessage({
        type: "error",
        text: "No package selected for editing. Please select a package first.",
      });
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
        const response = await api.get(
          `/edit_packages?package_id=${package_id}`
        );
        if (response.data.success) {
          const packageData = response.data.data;
          setPkg(packageData);
          setName(packageData.name || "");
          setDescription(packageData.description || "");
          setPrice(packageData.price || "");
          setDurationDays(packageData.duration_days || "");
        } else {
          setMessage({
            type: "error",
            text: response.data.message || "Package not found",
          });
        }
      } catch (error) {
        console.error("Error fetching package:", error);
        setMessage({ type: "error", text: "Error fetching package details." });
      } finally {
        setIsLoading(false);
      }
    };

    fetchPackage();
  }, [package_id]);

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ type: "", text: "" });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !description || !price || !durationDays) {
      setMessage({
        type: "error",
        text: "Please fill in all required fields.",
      });
      return;
    }

    const formData = new FormData();
    formData.append("package_id", package_id);
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", parseFloat(price));
    formData.append("duration_days", parseInt(durationDays));
    if (image) formData.append("package_image", image);

    try {
      setIsLoading(true);
      const response = await api.post(`/edit_package`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data.success) {
        setMessage({ type: "success", text: "Package updated successfully!" });
        setTimeout(() => 2000);
      } else {
        setMessage({
          type: "error",
          text: response.data.message || "Failed to update package.",
        });
      }
    } catch (error) {
      console.error("Error updating package:", error);
      setMessage({
        type: "error",
        text: error.response?.data?.message || "Error updating package.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        }}
      >
        <div>Loading package details...</div>
      </div>
    );
  }

  if (!package_id) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h3>No Package Selected</h3>
          <p>Please select a package to edit first.</p>
          <button
            style={{
              padding: "10px 20px",
              backgroundColor: "#0b3d91",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "20px",
            }}
          >
            Back to Packages
          </button>
        </div>
      </div>
    );
  }
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#f5f8fa",
      }}
    >
      {/* Alert message (existing code remains the same) */}

      <div
        style={{
          maxWidth: "600px",
          width: "100%",
          background: "white",
          borderRadius: "12px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          padding: "32px",
          border: "1px solid #e1e8ed",
          position: "relative", // Added for absolute positioning
        }}
      >
        {/* Close (X) Button - Top Right */}
        <button
          onClick={() => navigate(-1)}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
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
            width="20"
            height="20"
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
            marginBottom: "24px",
            color: "#0b3d91",
            fontWeight: "700",
            fontSize: "28px",
            textAlign: "center",
            padding: "0 40px", // Added padding to prevent overlap with button
          }}
        >
          Edit Travel Package
        </h2>
        <form
          onSubmit={handleSubmit}
          encType="multipart/form-data"
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
        >
          <div>
            <label
              htmlFor="name"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#164d9e",
              }}
            >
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
                outlineColor: "#164d9e",
              }}
            />
          </div>

          <div>
            <label
              htmlFor="description"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#164d9e",
              }}
            >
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
                resize: "vertical",
              }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
            }}
          >
            <div>
              <label
                htmlFor="price"
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                  color: "#164d9e",
                }}
              >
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
                  outlineColor: "#164d9e",
                }}
              />
            </div>

            <div>
              <label
                htmlFor="durationDays"
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                  color: "#164d9e",
                }}
              >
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
                  outlineColor: "#164d9e",
                }}
              />
            </div>
          </div>

          {pkg?.image_path && (
            <div style={{ textAlign: "center" }}>
              <p
                style={{
                  fontWeight: "600",
                  color: "#164d9e",
                  marginBottom: "8px",
                }}
              >
                Current Image:
              </p>
              <img
                src={`http://localhost:5174/assets/uploads/${pkg.image_path}`}
                alt="Current Package"
                style={{
                  maxWidth: "100%",
                  maxHeight: "400px",
                  borderRadius: "8px",
                  boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
                  objectFit: "cover",
                }}
              />
            </div>
          )}

          <div>
            <label
              htmlFor="image"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#164d9e",
              }}
            >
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
                border: "1.5px solid #b9d4fc",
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
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.currentTarget.style.backgroundColor = "#08407e";
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(8, 64, 126, 0.5)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading) {
                e.currentTarget.style.backgroundColor = "#0b3d91";
                e.currentTarget.style.boxShadow =
                  "0 6px 15px rgba(11, 61, 145, 0.3)";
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
