import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ManageAccountPage() {
  const [userInfo, setUserInfo] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [tab, setTab] = useState("info");
  const [error, setError] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:5174/user/profile", {
          withCredentials: true,
        });

        if (response.data?.success && response.data?.user) {
          const { user, bookings, payments, feedbacks } = response.data;
          setUserInfo(user);
          setBookings(bookings || []);
          setPayments(payments || []);
          setFeedbacks(feedbacks || []);
          setError("");
        } else {
          setError("Invalid user data received.");
        }
      } catch (err) {
        setError("Failed to load user data. Please login.");
        console.error(err);
      }
    }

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
      .then(() => alert("Profile updated successfully."))
      .catch(() => alert("Update failed."));
  };

  const handleImageUpload = async () => {
    if (!selectedFile) return;
    const formData = new FormData();
    formData.append("profile_picture", selectedFile);

    try {
      await axios.post(`http://localhost:5174/user/${userInfo.user_id}/upload-profile-picture`, formData, {
        withCredentials: true,
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert("Profile picture uploaded successfully.");
    } catch (err) {
      alert("Image upload failed.");
    }
  };

  const excludedFields = [
  "user_id",
  "is_admin",
  "created_at",
  "password",
  "account_type",
  "admin_id",
  "bulk_order",
  ...(userInfo?.account_type === 1
    ? ["company_name", "business_reg_number", "account_manager", "business_type", "description"]
    : [])
];

  const fieldLabels = {
    name: "Name",
    username: "Username",
    email: "Email",
    phone: "Phone Number",
    country: "Country",
    travel_interest: "Travel Interest",
    profile_picture: "Profile Picture"
  };

  const palette = {
    bg: "#fbfbfd",
    primary: "#007aff",
    border: "#dcdcdc",
    text: "#000",
    softText: "#888",
    card: "#ffffff",
    pending: "#f5a623",
    success: "#34c759",
    rejected: "#ff3b30",
    shadow: "0 12px 32px rgba(0,0,0,0.05)"
  };

  const containerStyle = {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "3rem 2rem",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    backgroundColor: palette.bg
  };

  const cardStyle = {
    backgroundColor: palette.card,
    borderRadius: "20px",
    boxShadow: palette.shadow,
    padding: "2.5rem",
    marginBottom: "2.5rem",
    transition: "all 0.3s ease"
  };

  const buttonStyle = {
    padding: "12px 24px",
    border: "none",
    borderRadius: "16px",
    backgroundColor: palette.primary,
    color: "white",
    fontWeight: "600",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background 0.2s ease",
    boxShadow: "0 6px 18px rgba(0, 122, 255, 0.25)"
  };

  const tabButtonStyle = (active) => ({
    padding: "12px 20px",
    borderRadius: "16px",
    border: "1px solid",
    borderColor: active ? palette.primary : palette.border,
    backgroundColor: active ? palette.primary : palette.card,
    color: active ? "white" : palette.softText,
    fontWeight: active ? "600" : "500",
    marginRight: "16px",
    cursor: "pointer",
    fontSize: "15px",
    transition: "all 0.2s ease"
  });

  const tableStyle = {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0 10px",
    fontSize: "15px"
  };

  const thStyle = {
    textAlign: "left",
    color: palette.softText,
    paddingBottom: "8px",
    borderBottom: `2px solid ${palette.border}`
  };

  const tdStyle = {
    padding: "12px 0",
    borderBottom: `1px solid ${palette.border}`,
    verticalAlign: "top"
  };

  const statusColor = (status) => {
    if (status.toLowerCase() === 'pending') return palette.pending;
    if (status.toLowerCase() === 'rejected') return palette.rejected;
    return palette.success;
  };

  if (error) return <div style={{ textAlign: "center", color: "red" }}>{error}</div>;
  if (!userInfo) return <div style={{ textAlign: "center" }}>Loading...</div>;

  return (
    <div style={containerStyle}>
      <h1 style={{ fontSize: "36px", fontWeight: "700", marginBottom: "40px", textAlign: "center", color: palette.text }}>Manage Account</h1>

      <div style={{ display: "flex", justifyContent: "center", marginBottom: "40px" }}>
        <button onClick={() => setTab("info" )} style={tabButtonStyle(tab === "info")}>Account Info</button>
        <button onClick={() => setTab("bookings")} style={tabButtonStyle(tab === "bookings")}>My Bookings</button>
        <button onClick={() => setTab("payments")} style={tabButtonStyle(tab === "payments")}>My Payments</button>
        <button onClick={() => setTab("feedbacks")} style={tabButtonStyle(tab === "feedbacks")}>My Feedback</button>
      </div>

      {tab === "info" && (
        <div style={cardStyle}>
          {Object.entries(userInfo)
            .filter(([key]) => !excludedFields.includes(key) && key !== "profile_picture")
            .map(([key, value]) => (
              <div key={key} style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", fontWeight: "600", marginBottom: "8px", color: palette.softText }}>{fieldLabels[key] || key.replace(/_/g, ' ')}</label>
                <input
                  name={key}
                  value={value || ""}
                  onChange={handleChange}
                  style={{ width: "100%", padding: "14px 16px", borderRadius: "14px", border: `1px solid ${palette.border}`, fontSize: "15px", backgroundColor: "#fafafa", color: "#000" }}
                />
              </div>
            ))}

          <div style={{ marginBottom: "1.5rem" }}>
  <label htmlFor="image" style={{ fontWeight: 600, color: "#164d9e", display: "block", marginBottom: "8px" }}>Profile Picture:</label>
  <input
    id="image"
    type="file"
    name="profile_picture"
    accept="image/*"
    onChange={(e) => setSelectedFile(e.target.files[0])}
    required
    style={{
      fontSize: 16,
      cursor: "pointer",
      borderRadius: 6,
      border: "1.5px solid #b9d4fc",
      padding: "8px",
      transition: "border-color 0.3s ease",
    }}
    onFocus={(e) => (e.currentTarget.style.borderColor = "#0b3d91")}
    onBlur={(e) => (e.currentTarget.style.borderColor = "#b9d4fc")}
  />
</div>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "24px" }}>
            <button onClick={handleUpdate} style={buttonStyle}>Update Info</button>
          </div>
        </div>
      )}

      {tab === "bookings" && (
        <div style={cardStyle}>
          <p style={{ marginBottom: "20px", color: palette.softText }}>Total Bookings: {bookings.length}</p>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Booking ID</th>
                <th style={thStyle}>Tickets</th>
                <th style={thStyle}>Check-in</th>
                <th style={thStyle}>Check-out</th>
                <th style={thStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.booking_id}>
                  <td style={tdStyle}>{booking.booking_id}</td>
                  <td style={tdStyle}>{booking.ticket_count}</td>
                  <td style={tdStyle}>{booking.check_in_date}</td>
                  <td style={tdStyle}>{booking.check_out_date}</td>
                  <td style={{ ...tdStyle, fontWeight: "600", color: statusColor(booking.status) }}>{booking.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "payments" && (
        <div style={cardStyle}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Payment ID</th>
                <th style={thStyle}>Booking ID</th>
                <th style={thStyle}>Amount</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Transaction Date</th>
                <th style={thStyle}>Payment Date</th>
                <th style={thStyle}>Proof</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.payment_id}>
                  <td style={tdStyle}>{payment.payment_id}</td>
                  <td style={tdStyle}>{payment.booking_id}</td>
                  <td style={tdStyle}>RM {payment.amount}</td>
                  <td style={{ ...tdStyle, fontWeight: "600", color: statusColor(payment.status) }}>{payment.status}</td>
                  <td style={tdStyle}>{payment.transaction_date}</td>
                  <td style={tdStyle}>{payment.payment_date || "-"}</td>
                  <td style={tdStyle}>{payment.payment_proof ? <a href={payment.payment_proof} target="_blank" rel="noopener noreferrer">View</a> : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "feedbacks" && (
        <div style={cardStyle}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Feedback ID</th>
                <th style={thStyle}>Tour ID</th>
                <th style={thStyle}>Rating</th>
                <th style={thStyle}>Comment</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Rating Date</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map((fb) => (
                <tr key={fb.feedback_id}>
                  <td style={tdStyle}>{fb.feedback_id}</td>
                  <td style={tdStyle}>{fb.tour_id}</td>
                  <td style={tdStyle}>{fb.rating}</td>
                  <td style={tdStyle}>{fb.comment}</td>
                  <td style={{ ...tdStyle, fontWeight: "600", color: statusColor(fb.status) }}>{fb.status}</td>
                  <td style={tdStyle}>{fb.rating_date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
