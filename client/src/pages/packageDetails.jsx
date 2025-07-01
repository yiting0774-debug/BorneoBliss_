import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import Header from "../components/header";
import Footer from "../components/footer";
import Loading from "../components/loading";
import Reviews from "../components/reviews";
import Cart from "../components/cart";
import data from "../data";

export default function PackageDetailsPage() {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5174/packages/${id}`)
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

  // Get tourData and category based on name matching
  const adventure = data?.en?.adventures?.find((a) => a.name === tour.name);
  const culture = data?.en?.culture?.find((a) => a.name === tour.name);
  const nature = data?.en?.nature?.find((a) => a.name === tour.name);
  const tourData = adventure || culture || nature;

  const category = adventure
    ? data?.en?.categories?.adventure
    : culture
    ? data?.en?.categories?.culture
    : nature
    ? data?.en?.categories?.nature
    : null;

  return (
    <div className="bg-white text-gray-900 relative">
      <Header />

      <div
        className={`max-w-6xl mx-auto px-4 py-10 transition-all duration-300 ${
          cartOpen ? "blur-sm pointer-events-none select-none" : ""
        }`}
      >
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-4 flex items-center gap-1">
          <Link
            to="/"
            className="text-blue-600 hover:underline flex items-center gap-1"
          >
            <FaHome className="inline-block text-base" />
          </Link>
          <span className="mx-1">&gt;</span>
          <Link to="/deals" className="text-blue-600 hover:no-underline">
            Deals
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
                src={`http://localhost:5174/assets/uploads/${tour.image_path}`}
                alt={tour.name}
                className="w-full h-full object-cover rounded"
              />
            ) : (
              <div className="text-gray-500">No image available</div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 flex flex-col items-center text-center">
            <h1 className="text-3xl font-bold mb-2">{tour.name}</h1>
            {category && (
              <p className="text-sm text-gray-500 font-medium mb-2">
                Category: {category}
              </p>
            )}
            <div className="flex items-center space-x-2 mb-2">
              {tour.original_price && (
                <p className="text-gray-400 line-through text-sm">
                  RM{parseFloat(tour.original_price).toFixed(2)}
                </p>
              )}
              <p className="text-xl text-black font-semibold">
                RM{parseFloat(tour.price).toFixed(2)}
              </p>
            </div>

            <div className="flex flex-row gap-5 items-center space-y-2 mb-4">
              <span className="text-sm font-medium">Quantity</span>
              <div className="flex border rounded overflow-hidden">
                <button
                  className={`px-3 py-1 text-lg font-semibold ${
                    quantity <= 1 ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-4 py-1 border-l border-r">{quantity}</span>
                <button
                  className="px-3 py-1 text-lg font-semibold"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={() => handleAddToCart(tour, quantity)}
              className="bg-black text-white px-6 py-2 rounded w-full sm:w-[200px]"
            >
              ADD TO CART
            </button>

            <button className="bg-black text-white px-6 py-2 rounded w-full sm:w-[200px] mt-2">
              BUY NOW
            </button>
          </div>
        </div>

        {/* Description */}
        {tour.description && (
          <div className="mb-12">
            <p className="text-gray-700">{tour.description}</p>
          </div>
        )}

        {/* Tour Details */}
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
                  <span className="capitalize font-medium">
                    {key.replace(/([A-Z])/g, " $1")}:
                  </span>{" "}
                  {value}
                </li>
              ))}
            </ul>
          </div>
        )}

        <Reviews />
      </div>

      <Footer />

      {cartOpen && (
        <div className="fixed inset-0 bg-black opacity-40 z-30"></div>
      )}

      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
      />
    </div>
  );
}
