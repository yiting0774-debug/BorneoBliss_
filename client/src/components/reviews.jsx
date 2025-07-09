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
    document.body.classList.toggle("overflow-hidden", showForm);
    return () => document.body.classList.remove("overflow-hidden");
  }, [showForm]);

  // Calculate stats
  const total = reviews.length;
  const ratingSum = reviews.reduce((sum, r) => sum + r.rating, 0);
  const average = total > 0 ? (ratingSum / total).toFixed(1) : "0.0";

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));

  return (
    <div className="p-6 bg-[var(--color-quaternary)] relative">
      <h3 className="text-2xl font-bold text-[var(--color-primary)] mb-1">
        {t("review.cus")}
      </h3>
      <p className="text-gray-700 mb-6">{t("mssg.customer")}</p>

      {/* Rating Summary */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <div className="text-center md:text-left">
          <p className="text-4xl font-bold text-[var(--color-primary)]">{average}</p>
          <div className="text-[var(--color-secondary)] text-lg">
            {"★".repeat(Math.round(average)) + "☆".repeat(5 - Math.round(average))}
          </div>
          <p className="text-sm text-gray-600">{total} {t("review.total")}</p>
        </div>

        <div className="col-span-2 space-y-1">
          {ratingCounts.map(({ star, count }) => {
            const percent = total > 0 ? (count / total) * 100 : 0;
            return (
              <div key={star} className="flex items-center gap-2">
                <span className="w-10 text-sm text-gray-600">{star}★</span>
                <div className="flex-1 bg-gray-200 rounded h-2">
                  <div
                    className="h-2 rounded bg-[var(--color-secondary)]"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="w-8 text-sm text-gray-600 text-right">{Math.round(percent)}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Write Review Button */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          className="px-5 py-2 rounded-md bg-[var(--color-primary)] text-white hover:bg-[var(--color-secondary)] transition focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]"
          onClick={() => setShowForm(true)}
        >
          {t("review.write").toUpperCase()}
        </button>
      </div>

      {/* Review Form Modal */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm animate-fade-in">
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

      {/* Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.length > 0 ? (
          reviews.map(({ user_name, rating, comment, profile_img }, index) => (
            <div
              key={index}
              className="border border-gray-200 shadow-sm p-5 rounded-lg bg-white hover:shadow-md transition"
            >
              <div className="flex items-center gap-3 mb-3">
                {profile_img ? (
                  <img
                    src={profile_img}
                    alt={`${user_name} profile`}
                    className="w-10 h-10 rounded-full object-cover border"
                  />
                ) : (
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--color-secondary)] text-white font-bold text-lg uppercase">
                    {user_name?.charAt(0) || "U"}
                  </div>
                )}
                <div className="flex flex-col justify-center">
                  <p className="text-lg font-medium text-[var(--color-primary)]">{user_name}</p>
                  <div className="text-[var(--color-secondary)] text-sm">
                    {"★".repeat(rating) + "☆".repeat(5 - rating)}
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-800">{comment}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center">
            {t("mssg.no_review")}
          </p>
        )}
      </div>
    </div>
  );
}