import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { TbHexagonNumber1, TbHexagonNumber2, TbHexagonNumber3 } from "react-icons/tb";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import Loading from "../components/loading";

export default function PaymentConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();

  const booking_id = location?.state?.booking_id || new URLSearchParams(window.location.search).get("booking_id");
  const ticket_count = location?.state?.ticket_count || 1;
  const tour_name = location?.state?.tour_name || "-";
  const check_in_date = location?.state?.check_in_date || "-";
  const check_out_date = location?.state?.check_out_date || "-";
  const totalCost = location?.state?.totalCost || 0;

  const [tourData, setTourData] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState("");
  const [fetchError, setFetchError] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [paymentProof, setPaymentProof] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [error, setError] = useState('');

  const [contact, setContact] = useState({ firstName: "", lastName: "", email: "", phone: "" });
  const [activity, setActivity] = useState({
    travelerFirst: "", travelerLast: "", meetingOption: "", pickupLocation: "", tourLanguage: "English", specialRequest: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [bankInfo, setBankInfo] = useState({ bankName: "", accountNumber: "", remarks: "" });
  const [cardDetails, setCardDetails] = useState({ cardNumber: "", expiryDate: "", cvv: "", nameOnCard: "" });

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [paymentProof, setPaymentProof] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!booking_id) {
      setFetchError("Missing booking ID.");
      return;
    }

    axios.get(`http://localhost:5174/payment_confirmation?booking_id=${booking_id}`, { withCredentials: true })
      .then((res) => {
        if (res.data.success) setTourData(res.data.booking);
        else setFetchError(res.data.message || "Booking not found.");
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setFetchError("Failed to fetch payment info.");
      });
  }, [booking_id]);

  const isContactValid = () =>
    contact.firstName && contact.lastName && contact.email.includes("@") && contact.phone;
  const isActivityValid = () =>
    activity.travelerFirst && activity.travelerLast && (activity.meetingOption === "later" || activity.pickupLocation);
  const isBankInfoValid = () =>
    bankInfo.bankName && bankInfo.accountNumber && bankInfo.remarks;
  const isCardInfoValid = () =>
    cardDetails.cardNumber && cardDetails.expiryDate && cardDetails.cvv && cardDetails.nameOnCard;

  const handleNext = (checkFn, nextStep) => {
    if (checkFn()) {
      setError("");
      setCurrentStep(nextStep);
    } else {
      setError("Please complete all required fields.");
    }
  };

  const handleFinalSubmit = async () => {
    if (paymentMethod === "bank" && !isBankInfoValid()) {
      setError("Please complete all bank payment details.");
      return;
    }

    if (paymentMethod === "card" && !isCardInfoValid()) {
      setError("Please complete all card details.");
      return;
    }

    if (!booking_id || !totalCost) {
      setError("Missing booking or payment details.");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5174/payment_confirmation",
        {
          booking_id,
          amount: totalCost,
          method: paymentMethod,
          ...(paymentMethod === "bank" ? bankInfo : cardDetails),
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        const contactPayload = {
          booking_id,
          contact_name: `${contact.firstName} ${contact.lastName}`,
          contact_email: contact.email,
          contact_phone: contact.phone,
        };

        if (paymentMethod === "bank") {
          setShowUploadModal(true);
        } else {
          navigate("/summary", { state: contactPayload });
        }
      } else {
        setError(res.data.message || "Payment failed.");
      }
    } catch (err) {
      console.error("POST error:", err);
      setError("Server error during payment.");
    }
  };

  const handleUpload = async () => {
    setUploadError("");

    if (!paymentProof) {
      setUploadError("Please select a file.");
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    const maxSizeMB = 5;

    if (!allowedTypes.includes(paymentProof.type)) {
      setUploadError("Only JPG, PNG or PDF files are allowed.");
      return;
    }

    if (paymentProof.size > maxSizeMB * 1024 * 1024) {
      setUploadError("File size exceeds 5MB.");
      return;
    }

    const formData = new FormData();
    formData.append("file", paymentProof);
    formData.append("booking_id", booking_id);

    try {
      setUploading(true);
      const res = await axios.post("http://localhost:5174/upload", formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        setShowUploadModal(false);
        setPaymentProof(null);
        setUploadError("");

        navigate("/summary", {
          state: {
            booking_id,
            contact_name: `${contact.firstName} ${contact.lastName}`,
            contact_email: contact.email,
            contact_phone: contact.phone,
          },
        });
      } else {
        setUploadError(res.data.message || "Upload failed.");
      }
    } catch (err) {
      console.error("Upload error:", err);
      setUploadError("Server error during file upload.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row gap-6 px-4 md:px-10 py-8">
      <div className="flex-1 space-y-6">
        {/* Step 1: Contact */}
        <section className="border rounded-lg p-5 bg-white shadow-sm">
          <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
            <TbHexagonNumber1 /> Contact Details
          </h2>
          {error && <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">{error}</div>}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input className="border p-2 rounded" placeholder="First Name" value={contact.firstName}
              onChange={(e) => setContact({ ...contact, firstName: e.target.value })} />
            <input className="border p-2 rounded" placeholder="Last Name" value={contact.lastName}
              onChange={(e) => setContact({ ...contact, lastName: e.target.value })} />
          </div>
          <input className="border p-2 rounded w-full mb-4" placeholder="Email" value={contact.email}
            onChange={(e) => setContact({ ...contact, email: e.target.value })} />
          <PhoneInput country="my" value={contact.phone}
            onChange={(phone) => setContact({ ...contact, phone })}
            inputClass="!w-full" containerClass="mb-4" />
          <button
            onClick={() => handleNext(isContactValid, 2)}
            disabled={!isContactValid()}
            className={`mt-2 px-6 py-2 rounded ${isContactValid() ? "bg-black text-white hover:bg-gray-800" : "bg-gray-300 text-gray-600 cursor-not-allowed"}`}
          >
            Next
          </button>
        </section>

        {/* Step 2: Activity */}
        <section className="border rounded-lg p-5 bg-white shadow-sm">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <TbHexagonNumber2 /> Activity Details
          </h2>
          {currentStep >= 2 ? (
            <>
              <div className="mb-4 text-sm text-gray-700">
                <p><strong>Tour:</strong> {tourData?.tour_name || tour_name}</p>
                <p><strong>Guests:</strong> {ticket_count} Adult(s)</p>
                <p><strong>Dates:</strong> {check_in_date?.slice(0, 10)} to {check_out_date?.slice(0, 10)}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <input className="border p-2 rounded" placeholder="Traveler First Name"
                  value={activity.travelerFirst} onChange={(e) => setActivity({ ...activity, travelerFirst: e.target.value })} />
                <input className="border p-2 rounded" placeholder="Traveler Last Name"
                  value={activity.travelerLast} onChange={(e) => setActivity({ ...activity, travelerLast: e.target.value })} />
              </div>

              <label className="block text-sm font-semibold mb-2">Meeting Option</label>
              <div className="space-y-2 mb-4">
                {["pickup", "own", "later"].map((option) => (
                  <label key={option} className="flex items-start gap-2 border p-2 rounded cursor-pointer">
                    <input type="radio" name="meetingOption" value={option}
                      checked={activity.meetingOption === option}
                      onChange={() => setActivity({ ...activity, meetingOption: option })} />
                    <span>
                      {option === "pickup"
                        ? "I'd like to be picked up"
                        : option === "own"
                          ? "I'll make my own way"
                          : "I'll decide later"}
                    </span>
                  </label>
                ))}
                {(activity.meetingOption === "pickup" || activity.meetingOption === "own") && (
                  <input className="border p-2 rounded w-full mt-2" placeholder="Pick-up Location"
                    value={activity.pickupLocation}
                    onChange={(e) => setActivity({ ...activity, pickupLocation: e.target.value })} />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <select className="border p-2 rounded" value={activity.tourLanguage}
                  onChange={(e) => setActivity({ ...activity, tourLanguage: e.target.value })}>
                  <option>English</option>
                  <option>Mandarin</option>
                </select>
                <input className="border p-2 rounded" placeholder="Special Requests"
                  value={activity.specialRequest}
                  onChange={(e) => setActivity({ ...activity, specialRequest: e.target.value })} />
              </div>

              <button
                onClick={() => handleNext(isActivityValid, 3)}
                disabled={!isActivityValid()}
                className={`px-6 py-2 rounded ${isActivityValid() ? "bg-black text-white hover:bg-gray-800" : "bg-gray-300 text-gray-600 cursor-not-allowed"}`}
              >
                Next
              </button>
            </>
          ) : (
            <p className="text-sm text-gray-500">Please complete Step ① first.</p>
          )}
        </section>

        {/* Step 3: Payment */}
        <section className="border rounded-lg p-5 bg-white shadow-sm">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <TbHexagonNumber3 /> Payment
          </h2>
          {currentStep >= 3 ? (
            <>
              {fetchError && <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">{fetchError}</div>}

              <div className="flex justify-between items-center border p-3 rounded mb-4">
                <span className="text-sm font-semibold">Payment Amount</span>
                <span className="font-bold">RM {totalCost || tourData?.total_cost || "-"}</span>
              </div>

              <div className="flex gap-4 mb-6">
                {["bank", "card"].map((method) => (
                  <label key={method}
                    className={`flex-1 border rounded p-3 text-center cursor-pointer ${paymentMethod === method ? "bg-black text-white" : "bg-white"}`}>
                    <input type="radio" name="paymentMethod" value={method} checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)} className="hidden" />
                    {method === "bank" ? "Bank Transfer" : "Debit / Credit Card"}
                  </label>
                ))}
              </div>

              {paymentMethod === "bank" ? (
                <div className="space-y-4 mb-6">
                  <input type="text" placeholder="Bank Name" value={bankInfo.bankName}
                    onChange={(e) => setBankInfo({ ...bankInfo, bankName: e.target.value })} className="w-full p-2 border rounded" />
                  <input type="text" placeholder="Account Number" value={bankInfo.accountNumber}
                    onChange={(e) => setBankInfo({ ...bankInfo, accountNumber: e.target.value })} className="w-full p-2 border rounded" />
                  <input type="text" placeholder="Remarks" value={bankInfo.remarks}
                    onChange={(e) => setBankInfo({ ...bankInfo, remarks: e.target.value })} className="w-full p-2 border rounded" />
                </div>
              ) : (
                <div className="space-y-4 mb-6">
                  <input type="text" placeholder="Card Number" value={cardDetails.cardNumber}
                    onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })} className="w-full p-2 border rounded" />
                  <div className="flex gap-4">
                    <input type="text" placeholder="MM/YY" value={cardDetails.expiryDate}
                      onChange={(e) => setCardDetails({ ...cardDetails, expiryDate: e.target.value })} className="w-full p-2 border rounded" />
                    <input type="text" placeholder="CVV" value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })} className="w-full p-2 border rounded" />
                  </div>
                  <input type="text" placeholder="Name on Card" value={cardDetails.nameOnCard}
                    onChange={(e) => setCardDetails({ ...cardDetails, nameOnCard: e.target.value })} className="w-full p-2 border rounded" />
                </div>
              )}

              {/* {paymentMethod === 'stripe' && (
                <button onClick={handleStripe} className="w-full px-6 py-3 bg-black text-white rounded hover:bg-gray-800">
                  Proceed with Stripe
                </button>
              )} */}

              <button
                onClick={handleFinalSubmit}
                disabled={
                  (paymentMethod === "bank" && !isBankInfoValid()) ||
                  (paymentMethod === "card" && !isCardInfoValid())
                }
                className={`w-full px-6 py-3 rounded ${
                  (paymentMethod === "bank" && isBankInfoValid()) || (paymentMethod === "card" && isCardInfoValid())
                    ? "bg-black text-white hover:bg-gray-800"
                    : "bg-gray-300 text-gray-600 cursor-not-allowed"
                }`}
              >
                {paymentMethod === "bank" ? "Continue to Upload Payment Proof" : "Submit Payment"}
              </button>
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
          ) : (
            <p className="text-sm text-gray-500">Please complete Step ② first.</p>
          )}
        </section>
      </div>

      {/* Booking Summary */}
      <aside className="w-full md:w-[350px] bg-white border rounded-lg shadow-sm h-fit p-6">
        <h3 className="font-semibold text-lg mb-4">📝 Booking Summary</h3>
        <div className="space-y-3 text-sm text-gray-700">
          <div className="flex justify-between"><span>Tour</span><span>{tourData?.tour_name || tour_name}</span></div>
          <div className="flex justify-between"><span>Guests</span><span>{ticket_count} Adult</span></div>
          <div className="flex justify-between"><span>Check-In</span><span>{check_in_date?.slice(0, 10)}</span></div>
          <div className="flex justify-between"><span>Check-Out</span><span>{check_out_date?.slice(0, 10)}</span></div>
          <div className="flex justify-between"><span>Language</span><span>{activity.tourLanguage}</span></div>
          <div className="flex justify-between"><span>Contact</span><span>{contact.email || "-"}</span></div>
          <div className="flex justify-between"><span>Method</span><span>{paymentMethod === "card" ? "Card" : "Bank"}</span></div>
          <div className="border-t pt-3 flex justify-between font-semibold text-base">
            <span>Total</span><span>RM {totalCost || tourData?.total_cost || "-"}</span>
          </div>
        </div>
      </aside>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-[90%] max-w-md shadow-lg relative">
            <h2 className="text-lg font-semibold mb-4">📤 Upload Payment Proof</h2>

            {uploadError && (
              <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
                {uploadError}
              </div>
            )}

            <input
              type="file"
              accept="image/*,application/pdf"
              onChange={(e) => {
                setPaymentProof(e.target.files[0]);
                setUploadError(""); // reset when user changes file
              }}
              className="mb-4 w-full"
            />

            <div className="flex justify-end gap-4">
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setPaymentProof(null);
                  setUploadError(""); // clear on cancel
                }}
                className="px-4 py-2 border border-gray-300 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
              >
                {uploading ? <Loading /> : "Submit Payment"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}