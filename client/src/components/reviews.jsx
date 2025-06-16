import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

export default function Reviews() {
    const { t } = useTranslation();
    const [reviews, setReviews] = useState([]);
    const { id: tourId } = useParams();

    useEffect(() => {
        if (!tourId) return;

        fetch(`http://localhost:5174/feedback/${tourId}`)
        .then((res) => res.json())
        .then((data) => {
            setReviews(data);
        })
        .catch((err) => console.error("Failed to load reviews:", err));
    }, [tourId]);

    return (
        <div className="p-6 bg-gray-50">
        <h3 className="text-xl font-bold mb-2">{t("review.cus")}</h3>
        <p className="mb-4">See what our happy customers have to say.</p>
        <div className="flex gap-4 mb-6">
            <button className="border px-4 py-2">{t("review.write").toUpperCase()}</button>
            <button className="border px-4 py-2">{t("review.ask").toUpperCase()}</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {reviews.length > 0 ? (
            reviews.map(({ user_name, rating, comment }, index) => (
                <div key={index} className="border p-4 rounded-md bg-white">
                <p className="font-semibold">{user_name}</p>
                <p className="text-yellow-500 text-sm">{'★'.repeat(rating)}</p>
                <p className="text-sm text-gray-700">{comment}</p>
                </div>
            ))
            ) : (
            <p className="text-gray-500 col-span-full">No review yet.</p>
            )}
        </div>
        </div>
    );
}