import React, { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import FeedbackForm from "../pages/feedback_form";

export default function Reviews() {
  const { t } = useTranslation();
  const [reviews, setReviews] = useState([]);
  const { id: tourId } = useParams();
  const [showForm, setShowForm] = useState(false);

  const fetchReviews = useCallback(() => {
    if (!tourId) return;
    fetch(`http://localhost:5174/feedback_form?tour_id=${tourId}`)
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error("Failed to load reviews:", err));
  }, [tourId]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  useEffect(() => {
    if (showForm) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [showForm]);

  return (
    <div className="p-6 bg-gray-50 relative">
      <h3 className="text-xl font-bold mb-2">{t("review.cus")}</h3>
      <p className="mb-4">{t("mssg.customer")}</p>

      <div className="flex gap-4 mb-6">
        <button
          className="border px-4 py-2"
          onClick={() => setShowForm(true)}
        >
          {t("review.write").toUpperCase()}
        </button>
        <button className="border px-4 py-2">
          {t("review.ask").toUpperCase()}
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm">
          <div className="p-6 relative w-full max-w-xl">
            <FeedbackForm
              onClose={() => setShowForm(false)}
              onSubmitted={() => {
                setShowForm(false);
                fetchReviews();
              }}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reviews.length > 0 ? (
          reviews.map(({ user_name, rating, comment }, index) => (
            <div key={index} className="border p-4 rounded-md bg-white">
              <p className="font-semibold">{user_name}</p>
              <div className="text-yellow-500 text-sm mb-1">
                {"★".repeat(rating) + "☆".repeat(5 - rating)}
              </div>
              <p className="text-sm text-gray-700">{comment}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 col-span-full">
            {t("mssg.no_review")}
          </p>
        )}
      </div>
    </div>
  );
}