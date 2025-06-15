import React, { useState } from "react";

function CreateCheckoutSession() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCreateSession = async (e) => {
    e.preventDefault();

    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          { id: 1, quantity: 3 },
          { id: 2, quantity: 1 },
        ])
      });

      if (res.ok) {
        const { url } = await res.json();
        if (url) {
          window.location = url;
        } else {
          setError("No checkout URL received.");
        }
      } else {
        const error = await res.json();
        setError(error.message || "Failed to create checkout.");
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Checkout Session</h2>

      <form onSubmit={handleCreateSession}>
        <button disabled={loading} type="submit">
          {loading ? "Creating…" : "Create checkout"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default CreateCheckoutSession;
