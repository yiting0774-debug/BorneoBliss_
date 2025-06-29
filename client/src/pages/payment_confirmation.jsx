import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { TbHexagonNumber1, TbHexagonNumber2, TbHexagonNumber3 } from "react-icons/tb";
import { PayPalButtons } from "@paypal/react-paypal-js";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function PaymentConfirmation() {
  const { tourId } = useParams();
  const navigate = useNavigate();
  const [tourData, setTourData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [paymentProof, setPaymentProof] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [error, setError] = useState('');

  const [contact, setContact] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });

  const [activity, setActivity] = useState({
    travelerFirst: '',
    travelerLast: '',
    meetingOption: '',
    pickupLocation: '',
    tourLanguage: 'English',
    specialRequest: ''
  });

  useEffect(() => {
    const fetchTour = async () => {
      try {
        const res = await axios.get(`http://localhost:5174/tour/${tourId}`);
        setTourData(res.data);
      } catch (err) {
        console.error("Failed to fetch tour:", err);
        setTourData(null);
      } finally {
        setLoading(false);
      }
    };
    if (tourId) fetchTour();
  }, [tourId]);

  const isContactValid = () =>
    contact.firstName && contact.lastName && contact.email.includes('@') && contact.phone;

  const isActivityValid = () =>
    activity.travelerFirst && activity.travelerLast &&
    (activity.meetingOption === "later" || activity.pickupLocation);

  const handleNext = (checkFn, nextStep) => {
    if (checkFn()) setCurrentStep(nextStep);
    else setError("Please complete all required fields.");
  };

  const handleStripe = () => {
    alert("Stripe integration coming soon.");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row gap-6 px-4 md:px-10 py-8">
      <div className="flex-1 space-y-6">
        {/* Step 1 */}
        <section className="border rounded-lg p-5 bg-white shadow-sm">
          <h2 className="text-lg font-bold mb-2 flex items-center gap-2"><TbHexagonNumber1 /> Contact Details</h2>
          {error && (
            <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">{error}</div>
          )}
          <p className="text-sm text-gray-600 mb-4">Used for booking confirmation and updates.</p>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input className="border p-2 rounded" placeholder="First Name" value={contact.firstName} onChange={e => setContact({ ...contact, firstName: e.target.value })} />
            <input className="border p-2 rounded" placeholder="Last Name" value={contact.lastName} onChange={e => setContact({ ...contact, lastName: e.target.value })} />
          </div>
          <input className="border p-2 rounded w-full mb-4" placeholder="Email" value={contact.email} onChange={e => setContact({ ...contact, email: e.target.value })} />
          <PhoneInput
            country="my"
            value={contact.phone}
            onChange={phone => setContact({ ...contact, phone })}
            inputClass="!w-full"
            containerClass="mb-4"
          />
          <button onClick={() => handleNext(isContactValid, 2)} className="mt-2 px-6 py-2 bg-black text-white rounded">Next</button>
        </section>

        {/* Step 2 */}
        <section className="border rounded-lg p-5 bg-white shadow-sm">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><TbHexagonNumber2 /> Activity Details</h2>
          {currentStep >= 2 ? (
            <>
              {loading ? <p className="text-sm text-gray-500">Loading tour details...</p> : tourData ? (
                <div className="flex gap-4 mb-4">
                  <div className="w-24 h-24 overflow-hidden border rounded">
                    <img src={`http://localhost:5174/assets/uploads/${tourData.image_path}`} alt={tourData.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold">{tourData.name}</p>
                    <p>👤 1 Adult</p>
                    <p>📅 TBD • 7:00 AM</p>
                    <p>✅ Free cancellation & flexible rescheduling</p>
                  </div>
                </div>
              ) : <p className="text-sm text-red-500">Tour not found.</p>}

              <div className="grid grid-cols-2 gap-4 mb-4">
                <input className="border p-2 rounded" placeholder="Traveler First Name" value={activity.travelerFirst} onChange={e => setActivity({ ...activity, travelerFirst: e.target.value })} />
                <input className="border p-2 rounded" placeholder="Traveler Last Name" value={activity.travelerLast} onChange={e => setActivity({ ...activity, travelerLast: e.target.value })} />
              </div>

              <label className="block text-sm font-semibold mb-2">Meeting Option</label>
              <div className="space-y-2 mb-4">
                {["pickup", "own", "later"].map(option => (
                  <label key={option} className="flex items-start gap-2 border p-2 rounded cursor-pointer">
                    <input type="radio" name="meetingOption" value={option} checked={activity.meetingOption === option} onChange={() => setActivity({ ...activity, meetingOption: option })} />
                    <span>{option === "pickup" ? "I'd like to be picked up" : option === "own" ? "I'll make my own way" : "I'll decide later"}</span>
                  </label>
                ))}
                {(activity.meetingOption === "pickup" || activity.meetingOption === "own") && (
                  <input className="border p-2 rounded w-full mt-2" placeholder="Pick-up Location" value={activity.pickupLocation} onChange={e => setActivity({ ...activity, pickupLocation: e.target.value })} />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <select className="border p-2 rounded" value={activity.tourLanguage} onChange={e => setActivity({ ...activity, tourLanguage: e.target.value })}>
                  <option>English</option>
                  <option>Mandarin</option>
                </select>
                <input className="border p-2 rounded" placeholder="Special Requests" value={activity.specialRequest} onChange={e => setActivity({ ...activity, specialRequest: e.target.value })} />
              </div>

              <button onClick={() => handleNext(isActivityValid, 3)} className="bg-black text-white px-6 py-2 rounded">Next</button>
            </>
          ) : <p className="text-sm text-gray-500">Please complete Step ① first.</p>}
        </section>

        {/* Step 3 */}
        <section className="border rounded-lg p-5 bg-white shadow-sm">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><TbHexagonNumber3 /> Payment</h2>
          {currentStep >= 3 ? (
            <>
              <div className="flex justify-between items-center border p-3 rounded mb-6">
                <span className="text-sm font-semibold">Pay Now</span>
                <span className="font-bold">RM {tourData?.price || '-'}</span>
              </div>

              <h4 className="text-sm font-semibold mb-2">Choose Payment Method</h4>
              <div className="space-y-4 mb-6">
                {["stripe", "paypal"].map(method => (
                  <label key={method} className="flex items-start gap-2 border p-4 rounded cursor-pointer">
                    <input type="radio" name="paymentMethod" value={method} checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} />
                    <div>
                      <p className="font-medium capitalize">{method}</p>
                      {method === "paypal" && <p className="text-sm text-gray-600">Redirected to PayPal for secure checkout.</p>}
                    </div>
                  </label>
                ))}
              </div>

              {paymentMethod === 'paypal' && (
                <div className="bg-blue-50 p-4 rounded">
                  <PayPalButtons
                    style={{ layout: "horizontal" }}
                    createOrder={(data, actions) =>
                      actions.order.create({ purchase_units: [{ amount: { value: `${tourData?.price || "100.00"}` } }] })
                    }
                    onApprove={(data, actions) =>
                      actions.order.capture().then(details => {
                        alert("Transaction completed by " + details.payer.name.given_name);
                        navigate('/payment_proceed');
                      })
                    }
                    onError={err => {
                      console.error("PayPal error:", err);
                      alert("Payment failed.");
                    }}
                  />
                </div>
              )}

              {/* {paymentMethod === 'stripe' && (
                <button onClick={handleStripe} className="w-full px-6 py-3 bg-black text-white rounded hover:bg-gray-800">
                  Proceed with Stripe
                </button>
              )} */}

              {paymentMethod === 'stripe' && (
                <button onClick={handleStripe} className="w-full px-6 py-3 bg-black text-white rounded hover:bg-gray-800">
                  Proceed with Stripe
                </button>
              )}

              {/* Upload Payment Proof */}
              <div className="mt-6">
                <h4 className="font-semibold text-sm mb-2">Upload Payment Proof</h4>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPaymentProof(e.target.files[0])}
                  className="mb-2"
              />
                <button
                  onClick={async () => {
                    if (!paymentProof) return alert("Please select a file.");

                    const formData = new FormData();
                    formData.append("payment__proof", paymentProof);
                    formData.append("booking_id", tourId); // or booking_id if different

                    try {
                      const res = await axios.post(
                        "http://localhost:5174/upload_payment_proof",
                        formData,
                        {
                          headers: { "Content-Type": "multipart/form-data" },
                          withCredentials: true
                        }
                      );
                      alert(res.data.message || "Uploaded!");
                    } catch (err) {
                      console.error(err);
                      alert("Upload failed.");
                    }
                  }}
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  Submit Proof
                </button>
              </div>
            </>
          ) : <p className="text-sm text-gray-500">Please complete Step ② first.</p>}
        </section>
      </div>

      {/* Summary */}
      <aside className="w-full md:w-[350px] bg-white border rounded-lg shadow-sm h-fit p-6">
        <h3 className="font-semibold text-lg mb-4">📝 Booking Summary</h3>
        <div className="space-y-3 text-sm text-gray-700">
          <div className="flex justify-between"><span>Tour</span><span>{tourData?.name || '-'}</span></div>
          <div className="flex justify-between"><span>Date</span><span>TBD</span></div>
          <div className="flex justify-between"><span>Guests</span><span>1 Adult</span></div>
          <div className="flex justify-between"><span>Language</span><span>{activity.tourLanguage}</span></div>
          <div className="flex justify-between"><span>Contact</span><span>{contact.email || '-'}</span></div>
          <div className="border-t pt-3 flex justify-between font-semibold text-base">
            <span>Total</span>
            <span>RM {tourData?.price || '-'}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}