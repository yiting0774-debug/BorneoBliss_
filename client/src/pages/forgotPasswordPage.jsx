import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [steps, setSteps] = useState(1);
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [step, setStep] = useState(1);

  // STEP 1: Check account first
  const handleCheckUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch(`http://localhost:5174/forgot?name=${username}&email=${email}`);
      const data = await res.json();

      if (res.ok) {
        setMessage(data.message);
        setStep(2);
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage("Network error.");
    }
    setLoading(false);
  };

  // STEP 2: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('http://localhost:5174/reqOTP', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: username, email })
      });
      const data = await res.json();

      if (res.ok) {
        setMessage(data.message);
        setStep(3);
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage("Network error.");
    }
    setLoading(false);
  };

  // STEP 3: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('http://localhost:5174/verify-otp', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: username, otp })
      });
      const data = await res.json();

      if (res.ok) {
        setMessage(data.message);
        setStep(4);
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage("Network error.");
    }
    setLoading(false);
  };

  // STEP 4: Reset password
  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('http://localhost:5174/reset-password', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: username, otp, newPassword })
      });
      const data = await res.json();

      if (res.ok) {
        setMessage(data.message);
        setStep(1);
        setUsername('');
        setEmail('');
        setOtp('');
        setNewPassword('');
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage("Network error.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form className="flex flex-col items-center w-full max-w-md p-8 border rounded shadow-md">
        <h3 className="text-2xl font-semibold mb-4">Reset Password</h3>
        {message && <p className="mb-4 text-red-500 font-semibold">{message}</p>}

        {step === 1 && (
          <>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
              required
              placeholder="Username"
              className="w-full p-2 mb-4 border rounded"
            />

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
              placeholder="Email"
              className="w-full p-2 mb-4 border rounded"
            />

            <button disabled={loading} onClick={handleCheckUser} className="w-full p-2 font-semibold rounded bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-gray-50">
              {loading ? "Checking…" : "Check account"}
            </button>
          </>
        )}

        {step === 2 && (
          <button disabled={loading} onClick={handleSendOtp} className="w-full p-2 font-semibold rounded bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-gray-50">
            {loading ? "Sending…" : "Send OTP"}
          </button>
        )}

        {step === 3 && (
          <>
            <input
              id="otp"
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              disabled={loading}
              required
              placeholder="Enter OTP"
              className="w-full p-2 mb-4 border rounded"
            />

            <button disabled={loading} onClick={handleVerifyOtp} className="w-full p-2 font-semibold rounded bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-gray-50">
              {loading ? "Verifying…" : "Verify OTP"}
            </button>
          </>
        )}

        {step === 4 && (
          <>
            <input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={loading}
              required
              minLength={6}
              placeholder="Enter new password"
              className="w-full p-2 mb-4 border rounded"
            />

            <button disabled={loading} onClick={handleReset} className="w-full p-2 font-semibold rounded bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-gray-50">
              {loading ? "Resetting…" : "Reset Password"}
            </button>
          </>
        )}

        {/* Back to login */}
        <button disabled={loading} onClick={() => navigate('/login')} className="w-full p-2 mt-4 font-semibold rounded border">
          Back to Login
        </button>
      </form>
    </div>
  );
}

