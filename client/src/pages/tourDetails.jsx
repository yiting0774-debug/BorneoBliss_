import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";
import Loading from "../components/loading";
import Reviews from "../components/reviews";

export default function TourDetailsPage() {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5174/tour/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTour(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch tour:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <Loading />
    );
  }

  if (!tour) {
    return (
      <div className="text-center mt-20 text-red-600">
        <p>Tour not found.</p>
      </div>
    );
  }

  return (
    <div className="bg-white text-gray-900">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-4">
          Deals & Packages &gt; <span className="text-black">{tour.name}</span>
        </div>

        {/* Top Section */}
        <div className="flex flex-col md:flex-row gap-8 mb-10">
          {/* Image */}
          <div className="flex-1 bg-gray-100 h-64 md:h-auto flex items-center justify-center">
            {tour.image_path ? (
              <img
                src={`http://localhost:5174${tour.image_path}`}
                alt={tour.name}
                className="w-full h-full object-cover rounded"
              />
            ) : (
              <div className="text-gray-500">No image available</div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{tour.name}</h1>
            {tour.original_price && (
              <p className="text-gray-400 line-through text-sm">
                RM{parseFloat(tour.original_price).toFixed(2)}
              </p>
            )}
            <p className="text-xl text-red-600 font-semibold mb-4">
              RM{parseFloat(tour.price).toFixed(2)}
            </p>

            <div className="flex items-center space-x-4 mb-6">
              <span>Quantity</span>
              <button className="px-2 py-1 border">-</button>
              <span>1</span>
              <button className="px-2 py-1 border">+</button>
            </div>

            <div className="flex gap-4">
              <button className="bg-black text-white px-5 py-2 rounded">ADD TO CART</button>
              <button className="bg-black text-white px-5 py-2 rounded">BUY NOW</button>
            </div>
          </div>
        </div>

        {/* Description */}
        {tour.description && (
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-2">Description</h2>
            <p className="text-gray-700">{tour.description}</p>
          </div>
        )}

        {/* Itinerary / Steps */}
        {tour.steps && tour.steps.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-4">Itinerary</h2>
            <div className="space-y-6">
              {tour.steps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full border flex items-center justify-center">
                      {index + 1}
                    </div>
                    {index !== tour.steps.length - 1 && (
                      <div className="w-px h-16 bg-gray-300"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <Reviews />
      </div>

      <Footer />
    </div>
  );
}