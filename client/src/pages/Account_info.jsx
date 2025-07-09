import React, { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaUserEdit } from "react-icons/fa";
import Footer from "../components/footer";

export default function Account_info() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState(null);
  const [error, setError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5174/user/profile", {
          withCredentials: true,
        });

        if (response.data?.success && response.data?.user) {
          setUserInfo(response.data.user);
        } else {
          setError("Invalid user data received.");
        }
      } catch (err) {
        setError("Failed to load user data. Please login.");
        console.error(err);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  const handleUpdate = () => {
    const phone = userInfo.phone?.trim();
    if (!/^\d{8,11}$/.test(phone)) {
      setPhoneError("Phone number must be between 8 and 11 digits.");
      return;
    } else {
      setPhoneError("");
    }

    axios
      .put(`http://localhost:5174/user/${userInfo.user_id}`, userInfo, {
        withCredentials: true,
      })
      .then(() => alert("Profile updated successfully."))
      .catch(() => alert("Update failed."));
  };

  const handleImageUpload = async () => {
    if (!selectedFile) return;

    const formData = new FormData();
    Object.keys(userInfo).forEach((key) => {
    if (key !== "profile_picture") {
      formData.append(key, userInfo[key] || "");
    }
  });

  // Add image file if available
  if (selectedFile) {
    formData.append("profile_picture", selectedFile);
  }

  try {
    await axios.put(`http://localhost:5174/user/${userInfo.user_id}`, formData, {
      withCredentials: true,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    alert("Profile updated successfully.");
  } catch (err) {
    console.error(err);
    alert("Update failed.");
  }
};

  const fieldLabels = {
    name: "name",
    email: "email",
    phone: "phone",
    country: "country",
    travel_interest: "travel_interest",
    company_name: "company_name",
    business_reg_number: "business_reg_number",
    account_manager: "account_manager",
    business_type: "business_type",
    description: "description",
  };

  const baseFields = ["name", "email", "phone", "country", "travel_interest"];

  const businessFields = [
    "company_name",
    "business_reg_number",
    "account_manager",
    "business_type",
    "description",
  ];

  const fieldsToShow = [
    ...baseFields,
    ...(userInfo?.account_type === 2 ? businessFields : []),
  ];

  if (error) {
    return (
      <div className="text-center text-red-600 font-medium py-12 px-4">
        {error}
      </div>
    );
  }

  if (!userInfo) {
    return (
      <div className="text-center text-gray-600 py-12 px-4">
        {t("loading")}...
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 py-12 px-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-sm text-purple-700 hover:text-purple-900 transition"
        >
          <FaArrowLeft className="text-base" />
          {t("back")}
        </button>

        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-10 text-purple-800">
          {t("My Account")}
        </h1>

        {/* Profile Picture Preview */}
        {userInfo?.profile_picture && (
          <div className="flex justify-center mb-8">
            <img
              src={
    userInfo?.profile_picture?.startsWith("http")
      ? userInfo.profile_picture
      : `http://localhost:5174${userInfo.profile_picture}`
  }
              alt="Profile"
              className="w-32 h-32 object-cover rounded-full border-4 border-purple-500 shadow-lg"
            />
          </div>
        )}

        {/* User Info Form */}
        <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleUpdate();
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {fieldsToShow.map((key) => (
                <div key={key}>
                  <label
                    htmlFor={key}
                    className="block text-sm font-medium text-gray-600 mb-1 capitalize"
                  >
                    {t(fieldLabels[key] || key.replace(/_/g, " "))}
                  </label>
                  <input
                    type="text"
                    id={key}
                    name={key}
                    value={userInfo[key] || ""}
                    onChange={handleChange}
                    className={`w-full border ${
                      key === "phone" && phoneError
                        ? "border-red-500"
                        : "border-gray-300"
                    } rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-400`}
                  />
                  {key === "phone" && phoneError && (
                    <p className="text-xs text-red-500 mt-1">{phoneError}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Profile Image Upload */}
            <div className="mt-10 border-t pt-6">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                {t("profile_picture")}
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setSelectedFile(e.target.files[0])}
                className="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg cursor-pointer p-2"
              />

              <button
                type="button"
                onClick={handleImageUpload}
                className="mt-3 px-4 py-2 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 transition"
              >
                {t("Upload Picture")}
              </button>
            </div>

            {/* Submit Button */}
            <div className="mt-8 text-right">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition"
              >
                <FaUserEdit /> {t("Update Info")}
              </button>
            </div>
          </form>
        </div>
      </div>

      <Footer bare />
    </>
  );
}
