import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function ForgotPassword() {
  const [steps, setSteps] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  const apiUrl = "http://localhost:5174";
const handleSendOtp = async (e) => {
  e.preventDefault();

  setLoading(true);
  try {
    const res = await fetch(`${apiUrl}/reqOTP`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email })
    });

    if (res.ok) {
      setMessage("OTP Sent.");
      setSteps(2);
    } else {
      setMessage("Failed to send OTP.");
    }
  } catch (error) {
    setMessage(error.toString()); 
  } finally {
    setLoading(false);
  }
};

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    setLoading(true);
    try {
      const res = await fetch(`${apiUrl}/verifyOTP`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, otp })
      });

      if (res.ok) {
        setMessage("OTP Verified.");
        setSteps(3);
      } else {
        setMessage("Invalid OTP.");
      }
    } catch (error) {
      setMessage(error.toString()); 
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    setLoading(true);
    try {
      const res = await fetch(`${apiUrl}/resetPassword`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, newPassword })
      });

      if (res.ok) {
        setMessage("Password reset successfully.");
      } else {
        setMessage("Failed to reset password.");
      }
    } catch (error) {
      setMessage(error.toString()); 
    } finally {
      setLoading(false);
    }
  };


  return (
    <div style={{ padding: "20px" }}>
      <h1>Reset Password</h1>

      {loading && <p>Processing...</p>}

      {message && <p>{message}</p>}

      {steps === 1 && (
        <form onSubmit={handleSendOtp}>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
          /><br /><br />
          <button type="submit">
            Request OTP
          </button>
        </form>
      )}

      {steps === 2 && (
        <form onSubmit={handleVerifyOtp}>
          <input
            type="text"
            id="otp"
            name="otp"
            className="form-control"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            placeholder="Enter your OTP"
          /><br /><br />
          <button type="submit">
            Verify OTP
          </button>
        </form>
      )}

      {steps === 3 && (
        <form onSubmit={handleResetPassword}>
          <input
            type="password"
            id="newPassword"
            name="newPassword"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            placeholder="Enter your new password"
          /><br /><br />
          <button type="submit">
            Reset Password
          </button>
        </form>
      )}

    </div>
  );
}

