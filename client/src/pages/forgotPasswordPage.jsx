import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [step, setStep] = useState(1); // 1: enter username, 2: enter OTP, 3: reset password
  const [username, setUsername] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const apiUrl = "http://localhost:5174";

  // Step 1: Request OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch(`${apiUrl}/forgot`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(data.message || "OTP sent to your email.");
        setStep(2);
      } else {
        setMessage(data.message || "Error sending OTP");
      }
    } catch (error) {
      setMessage("Network error");
    }
    setLoading(false);
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch(`${apiUrl}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, otp }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(data.message || "OTP verified successfully.");
        setStep(3);
      } else {
        setMessage(data.message || "Invalid OTP");
      }
    } catch {
      setMessage("Network error");
    }
    setLoading(false);
  };

  // Step 3: Reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch(`${apiUrl}/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, otp, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(data.message || "Password reset successful.");
        // Reset form
        setStep(1);
        setUsername("");
        setOtp("");
        setNewPassword("");
      } else {
        setMessage(data.message || "Failed to reset password");
      }
    } catch {
      setMessage("Network error");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form className="flex flex-col items-center w-full max-w-lg p-8" onSubmit={(e) => e.preventDefault()}>
        <div className="mb-6 text-center">
          <h3 className="text-2xl font-bold mb-2">{t("forgot_password")}</h3>
          <p className="text-sm text-gray-600">
            To reset your password, please provide your username. An email will
            be sent with instructions to proceed.
          </p>
        </div>

        {message && (
          <p className="mb-4 text-center text-red-600 font-semibold">{message}</p>
        )}

        {step === 1 && (
          <>
            <div className="flex w-full items-center mb-6 gap-4">
              <label
                htmlFor="username"
                className="w-1/3 text-lg font-medium text-gray-900"
              >
                {t("username")}
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-2/3 p-2 border border-black rounded-md"
                placeholder={t("enter_username")}
                required
              />
            </div>
            <button
              type="submit"
              onClick={handleSendOtp}
              disabled={loading || !username}
              className="w-full bg-black text-white py-2 rounded font-semibold hover:bg-gray-800 disabled:opacity-50"
            >
              {loading ? t("sending_otp") : t("send_mail")}
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <label htmlFor="otp" className="self-start mb-2 font-medium">
              {t("enter_otp")}
            </label>
            <input
              id="otp"
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full p-2 mb-6 border border-gray-300 rounded"
              placeholder={t("enter_otp")}
              required
            />
            <button
              type="submit"
              onClick={handleVerifyOtp}
              disabled={loading || !otp}
              className="w-full bg-black text-white py-2 rounded font-semibold hover:bg-gray-800 disabled:opacity-50"
            >
              {loading ? t("verifying_otp") : t("verify_otp")}
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <label htmlFor="newPassword" className="self-start mb-2 font-medium">
              {t("new_password")}
            </label>
            <input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full p-2 mb-6 border border-gray-300 rounded"
              placeholder={t("enter_new_password")}
              required
              minLength={6}
            />
            <button
              type="submit"
              onClick={handleResetPassword}
              disabled={loading || !newPassword}
              className="w-full bg-black text-white py-2 rounded font-semibold hover:bg-gray-800 disabled:opacity-50"
            >
              {loading ? t("resetting_password") : t("reset_password")}
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => navigate("/login")}
          className="mt-6 w-full border border-black text-black py-2 rounded font-semibold hover:bg-gray-100"
        >
          {t("back2home")}
        </button>
      </form>
    </div>
  );
}
