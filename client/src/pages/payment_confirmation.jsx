import React, { useState, useEffect } from "react";

export default function PaymentConfirmation() {
  const [bookingId, setBookingId] = useState(null);
  const [amount, setAmount] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    tour_id: "",
    ticket_count: "",
    total_cost: "",
    check_in_date: "",
    check_out_date: "",
    bulk_order: 0,
  });
  const [paymentProof, setPaymentProof] = useState(null);

  // Step 1: Submit booking
  const submitBooking = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setBookingId(data.booking_id);
        setAmount(data.total_cost);
      } else {
        setError(data.error || "Failed to create booking");
      }
    } catch (err) {
      setError("Server error");
    }
  };

  // Step 2: Submit payment proof
  const submitPaymentProof = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!paymentProof) {
      setError("Please upload a payment proof.");
      return;
    }

    const paymentForm = new FormData();
    paymentForm.append("booking_id", bookingId);
    paymentForm.append("total_cost", amount);
    paymentForm.append("payment_proof", paymentProof);

    try {
      const res = await fetch("/api/payments", {
        method: "POST",
        body: paymentForm,
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess("Payment submitted successfully.");
        setBookingId(null);
        setFormData({
          tour_id: "",
          ticket_count: "",
          total_cost: "",
          check_in_date: "",
          check_out_date: "",
          bulk_order: 0,
        });
      } else {
        setError(data.error || "Failed to submit payment.");
      }
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div>
      <h2>Payment Confirmation</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      {!bookingId && (
        <form onSubmit={submitBooking}>
          <label>
            Tour ID:
            <input
              type="number"
              required
              value={formData.tour_id}
              onChange={(e) =>
                setFormData({ ...formData, tour_id: e.target.value })
              }
            />
          </label>
          <br />
          <label>
            Ticket Count:
            <input
              type="number"
              required
              value={formData.ticket_count}
              onChange={(e) =>
                setFormData({ ...formData, ticket_count: e.target.value })
              }
            />
          </label>
          <br />
          <label>
            Total Cost (RM):
            <input
              type="number"
              required
              step="0.01"
              value={formData.total_cost}
              onChange={(e) =>
                setFormData({ ...formData, total_cost: e.target.value })
              }
            />
          </label>
          <br />
          <label>
            Check-in Date:
            <input
              type="date"
              required
              value={formData.check_in_date}
              onChange={(e) =>
                setFormData({ ...formData, check_in_date: e.target.value })
              }
            />
          </label>
          <br />
          <label>
            Check-out Date:
            <input
              type="date"
              required
              value={formData.check_out_date}
              onChange={(e) =>
                setFormData({ ...formData, check_out_date: e.target.value })
              }
            />
          </label>
          <br />
          <label>
            Bulk Order:
            <input
              type="checkbox"
              checked={formData.bulk_order}
              onChange={(e) =>
                setFormData({ ...formData, bulk_order: e.target.checked ? 1 : 0 })
              }
            />
          </label>
          <br />
          <button type="submit">Create Booking</button>
        </form>
      )}

      {bookingId && !success && (
        <form onSubmit={submitPaymentProof} encType="multipart/form-data">
          <input type="hidden" name="total_cost" value={amount} />
          <p>
            <strong>Booking ID:</strong> {bookingId}
          </p>
          <p>
            <strong>Total Amount:</strong> RM{parseFloat(amount).toFixed(2)}
          </p>

          <label>
            Upload Payment Proof:
            <input
              type="file"
              accept="image/*,application/pdf"
              required
              onChange={(e) => setPaymentProof(e.target.files[0])}
            />
          </label>
          <br />
          <button type="submit">Submit Payment</button>
        </form>
      )}
    </div>
  );
}
