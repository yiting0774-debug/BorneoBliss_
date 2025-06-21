import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import Header from "../components/header";
import Footer from "../components/footer";
import Loading from "../components/loading";
import Reviews from "../components/reviews";
import Cart from "../components/cart";
import data from "../data";

export default function TourDetailsPage() {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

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

  const handleAddToCart = () => {
    if (!tour) return;

    const newItem = {
      name: tour.name,
      price: parseFloat(tour.price),
      image: `http://localhost:5174${tour.image_path}`,
      quantity,
      date: new Date().toLocaleDateString(),
    };

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.name === newItem.name && item.date === newItem.date
      );

      if (existingIndex !== -1) {
        const updatedItems = [...prevItems];
        updatedItems[existingIndex].quantity += newItem.quantity;
        return updatedItems;
      } else {
        return [...prevItems, newItem];
      }
    });

    setCartOpen(true);
  };

  if (loading) return <Loading />;

  if (!tour) {
    return (
      <div className="text-center mt-20 text-red-600">
        <p>Tour not found.</p>
      </div>
    );
  }

  const adventure = data.en.adventures?.find((a) => a.name === tour.name);
  const culture = data.en.culture?.find((a) => a.name === tour.name);
  const nature = data.en.nature?.find((a) => a.name === tour.name);
  const tourData = adventure || culture || nature;
  const category =
  adventure ? data.en.categories.adventure :
  culture ? data.en.categories.culture :
  nature ? data.en.categories.nature :
  null;

  return (
    <div className="bg-white text-gray-900 relative">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-4 flex items-center gap-1">
          <Link to="/" className="text-blue-600 hover:underline flex items-center gap-1">
            <FaHome className="inline-block text-base" />
          </Link>
          <span className="mx-1">&gt;</span>
          <Link to="/tours" className="text-blue-600 hover:no-underline">
            Deals & Packages
          </Link>
          <span className="mx-1">&gt;</span>
          <span className="text-black">{tour.name}</span>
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
            {category && <p className="text-sm text-gray-500 mb-2">Category: {category}</p>}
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
              <button
                className="px-2 py-1 border"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                className="px-2 py-1 border"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="bg-black text-white px-5 py-2 rounded"
              >
                ADD TO CART
              </button>
              <button className="bg-black text-white px-5 py-2 rounded">
                BUY NOW
              </button>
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

        {/* Details Section */}
        {tourData?.details && (
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-2">Tour Details</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              {Object.entries(tourData.details).map(([key, value]) => (
                <li key={key}>{value}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Inclusions */}
        {tourData?.inclusions?.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-2">Inclusions</h2>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              {tourData.inclusions.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Exclusions */}
        {tourData?.exclusions?.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-2">Exclusions</h2>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              {tourData.exclusions.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Notes */}
        {tourData?.notes && (
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-2">Additional Notes</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              {Object.entries(tourData.notes).map(([key, value]) => (
                <li key={key}>
                  <span className="capitalize font-medium">{key.replace(/([A-Z])/g, ' $1')}:</span> {value}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Itinerary */}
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

      {/* Cart */}
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} cartItems={cartItems} />
    </div>
  );
}