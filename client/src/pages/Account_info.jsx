import React, { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaUserEdit } from "react-icons/fa";
import Footer from "../components/footer";
import Loading from "../components/loading";

export default function Account_info() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [originalUserInfo, setOriginalUserInfo] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const [error, setError] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5174/user/profile", {
          withCredentials: true,
        });

        if (response.data?.success && response.data?.user) {
          setUserInfo(response.data.user);
          setOriginalUserInfo(response.data.user);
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
    axios
      .put(`http://localhost:5174/user/${userInfo.user_id}`, userInfo, {
        withCredentials: true,
      })
      .then((response) => {
        setOriginalUserInfo(response.data);
        alert("Profile updated successfully.");
      })
      .catch(() => alert("Update failed."));
  };

  const isDataChanged = () => {
    if (!originalUserInfo || !userInfo) return false;
    const keysToCheck = Object.keys(originalUserInfo);
    return keysToCheck.some((key) => userInfo[key] !== originalUserInfo[key]);
  };

  const fieldLabels = {
    name: "Name",
    email: "Email",
    phone: "Phone",
    company_name: "Company Name",
    business_reg_number: "Business Registration Number",
    account_manager: "Account Manager",
    business_type: "Business Type",
    description: "Description",
  };
  const baseFields = ["name", "email", "phone"];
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
      <Loading />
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

        {/* User Info Card */}
        <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleUpdate();
            }}
          >

            {/* Profile Image */}
            <div className="flex flex-col items-center mb-10">
              <label htmlFor="profileUpload" className="cursor-pointer relative group">
                <img
                  src={
                    selectedFile
                      ? URL.createObjectURL(selectedFile)
                      : userInfo?.profile_picture
                      ? `http://localhost:5174${userInfo.profile_picture}`
                      : "https://via.placeholder.com/150"
                  }
                  alt="Profile"
                  className="w-28 h-28 object-cover rounded-full border border-gray-300 transition group-hover:brightness-90"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded-full opacity-0 group-hover:opacity-100 transition">
                  <span className="text-white text-xs font-medium">Click to change</span>
                </div>
              </label>
              <input
                id="profileUpload"
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setSelectedFile(file);

                    const formData = new FormData();
                    formData.append("profile_picture", file);

                    try {
                      await axios.post(
                        `http://localhost:5174/user/${userInfo.user_id}/upload-profile-picture`,
                        formData,
                        {
                          withCredentials: true,
                          headers: { "Content-Type": "multipart/form-data" },
                        }
                      );
                      alert("Profile picture uploaded successfully.");
                    } catch {
                      alert("Image upload failed.");
                    }
                  }
                }}
                className="hidden"
              />
            </div>

            {/* User Info Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fieldsToShow.map((key) => (
                <div key={key}>
                  <label
                    htmlFor={key}
                    className="block text-sm font-medium text-gray-600 mb-1"
                  >
                    {t(fieldLabels[key] || key.replace(/_/g, " "))}
                  </label>
                  <input
                    type="text"
                    id={key}
                    name={key}
                    value={userInfo[key] || ""}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-400"
                  />
                </div>
              ))}
            </div>

            {/* Submit Button */}
            <div className="mt-8 text-right">
              <button
                type="submit"
                disabled={!isDataChanged()}
                className={`inline-flex items-center gap-2 px-6 py-2 rounded-lg text-sm transition
                  ${isDataChanged() ? "bg-purple-600 text-white hover:bg-purple-700" : "bg-gray-300 text-gray-500 cursor-not-allowed"}
                `}
              >
                <FaUserEdit /> Save
              </button>
            </div>
          </form>
        </div>
      </div>

      <Footer bare />
    </>
  );
}