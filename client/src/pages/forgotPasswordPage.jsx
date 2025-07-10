import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Loading from "../components/loading";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    otp: "",
    newPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [step, setStep] = useState(1);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleError = (error, fallback = "Network error.") => {
    console.error(error);
    setMessage({ text: fallback, type: "error" });
  };

  const handleCheckUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const res = await fetch(
        `http://localhost:5174/forgot?name=${formData.username}&email=${formData.email}`
      );
      const data = await res.json();

      if (res.ok) {
        setMessage({ text: data.message, type: "success" });
        setStep(2);
      } else {
        setMessage({ text: data.message, type: "error" });
      }
    } catch (error) {
      handleError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const res = await fetch("http://localhost:5174/reqOTP", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.username,
          email: formData.email,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        setMessage({ text: data.message, type: "success" });
        setStep(3);
        // Log the OTP to the console if it's included in the response
        if (data.otp) {
          console.log("OTP received:", data.otp);
        }
      } else {
        setMessage({ text: data.message, type: "error" });
      }
    } catch (error) {
      handleError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const res = await fetch("http://localhost:5174/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: formData.username, otp: formData.otp }),
      });
      const data = await res.json();

      if (res.ok) {
        setMessage({ text: data.message, type: "success" });
        setStep(4);
      } else {
        setMessage({ text: data.message, type: "error" });
      }
    } catch (error) {
      handleError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const res = await fetch("http://localhost:5174/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.username,
          otp: formData.otp,
          newPassword: formData.newPassword,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        setMessage({ text: data.message, type: "success" });
        setTimeout(() => navigate("/login"), 2000);
      } else {
        throw new Error(data.message || "Password reset failed");
      }
    } catch (error) {
      handleError(
        error,
        error.message || "An error occurred during password reset."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Forgot Your Password？
        </h2>
        <p className="text-sm text-gray-600">
          To reset your password, please provide your username. An email will be
          sent with instructions to proceed.
        </p>

        {message.text && (
          <div
            className={`p-3 rounded ${
              message.type === "success"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {message.text}
          </div>
        )}

        <form className="space-y-4">
          {step === 1 && (
            <>
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-700"
                >
                  Username
                </label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  className="w-full p-2 mt-1 border rounded-md"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  className="w-full p-2 mt-1 border rounded-md"
                />
              </div>
              <button
                onClick={handleCheckUser}
                disabled={loading}
                className="w-full p-2 text-white bg-black rounded-md hover:bg-blue-700 disabled:bg-gray-400"
              >
                {loading ? "Checking..." : "Send E-mail"}
              </button>
            </>
          )}

          {/* {step === 2 && (
            <div className="text-center">
              <p className="mb-4">
                OTP will be sent to: <strong>{formData.email}</strong>
              </p>
              <button
                onClick={handleSendOtp}
                disabled={<Loading />}
                className="w-full p-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
              >
                {<Loading /> ? "Sending OTP..." : "Send OTP"}
              </button>
            </div>
          )} */}
          {step === 2 && (
            <div className="text-center">
              <p className="mb-4">
                OTP will be sent to: <strong>{formData.email}</strong>
              </p>
              <button
                onClick={handleSendOtp}
                disabled={loading}
                className="w-full p-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>
            </div>
          )}

          {step === 3 && (
            <>
              <div>
                <label
                  htmlFor="otp"
                  className="block text-sm font-medium text-gray-700"
                >
                  Enter OTP
                </label>
                <input
                  id="otp"
                  name="otp"
                  type="text"
                  value={formData.otp}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  className="w-full p-2 mt-1 border rounded-md"
                />
              </div>
              <button
                onClick={handleVerifyOtp}
                disabled={loading}
                className="w-full p-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
            </>
          )}

          {step === 4 && (
            <>
              <div>
                <label
                  htmlFor="newPassword"
                  className="block text-sm font-medium text-gray-700"
                >
                  New Password
                </label>
                <input
                  id="newPassword"
                  name="newPassword"
                  type="password"
                  value={formData.newPassword}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  minLength={6}
                  className="w-full p-2 mt-1 border rounded-md"
                />
              </div>
              <button
                onClick={handleReset}
                disabled={loading}
                className="w-full p-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </>
          )}
        </form>

        <div className="text-center">
          <button
            onClick={() => navigate("/login")}
            className="w-full p-2 text-black bg-white border border-black rounded-md px-4 py-2 hover:bg-gray-100"
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}
