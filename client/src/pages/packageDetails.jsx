import React, { useEffect, useState, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FaChevronDown, FaChevronUp, FaChevronLeft, FaChevronRight, FaHome } from "react-icons/fa";
import { BsFillBagCheckFill } from "react-icons/bs";
import Header from "../components/header";
import Footer from "../components/footer";
import Loading from "../components/loading";
import Reviews from "../components/reviews";
import Cart from "../components/cart";
import data from "../data";

export default function PackageDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem("cartItems");
    return stored ? JSON.parse(stored) : [];
  });
  const [allBackendTours, setAllBackendTours] = useState([]);
  const [showItinerary, setShowItinerary] = useState(true);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetch(`http://localhost:5174/packages/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTour(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch package:", err);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    fetch("http://localhost:5174/tours")
      .then((res) => res.json())
      .then((data) => setAllBackendTours(data))
      .catch((err) => console.error("Failed to fetch all tours:", err));
  }, []);

  useEffect(() => {
    const openCart = sessionStorage.getItem("open_cart_after_login");
    const pending = sessionStorage.getItem("pending_cart_item");

    if (openCart === "true" && pending) {
      const item = JSON.parse(pending);

      const newItem = {
        tour_id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: Number(item.quantity),
        date: item.date,
        type: item.type,
      };

      setCartItems((prevItems) => {
        const exists = prevItems.some(
          (p) => p.name === newItem.name && p.date === newItem.date
        );
        return exists ? prevItems : [...prevItems, newItem];
      });

      setCartOpen(true);
      sessionStorage.removeItem("pending_cart_item");
      sessionStorage.removeItem("open_cart_after_login");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const handleAddToCart = () => {
    const userId = sessionStorage.getItem("user_id");
    if (!userId) {
      const today = new Date().toISOString().split("T")[0];
      const pendingItem = {
        id: tour.package_id,
        type: "package",
        name: tour.name,
        price: parseFloat(tour.price),
        image: `http://localhost:5174${tour.image_path}`,
        quantity,
        date: today,
      };

      sessionStorage.setItem("redirect_after_login", window.location.pathname);
      sessionStorage.setItem("open_cart_after_login", "true");
      sessionStorage.setItem("pending_cart_item", JSON.stringify(pendingItem));
      alert("Please log in or register to add items to your cart.");
      navigate("/registration");
      return;
    }

    if (!tour) return;

    const today = new Date().toISOString().split("T")[0];
    const newItem = {
      package_id: tour.package_id,
      name: tour.name,
      price: parseFloat(tour.price),
      image: `http://localhost:5174${tour.image_path}`,
      quantity,
      date: today,
      type: "package",
    };

   setCartItems((prevItems) => {
    const existingIndex = prevItems.findIndex(
      (item) => item.name === newItem.name && item.date === newItem.date
    );

    if (existingIndex !== -1) {
      const updatedItems = [...prevItems];
      const currentQty = Number(updatedItems[existingIndex].quantity) || 1;
      const addedQty = Number(newItem.quantity) || 1;

      updatedItems[existingIndex] = {
        ...updatedItems[existingIndex],
        quantity: currentQty + addedQty,
      };

      return updatedItems;
    } else {
      return [...prevItems, { ...newItem, quantity: Number(newItem.quantity) || 1 }];
    }
  });

    setCartOpen(true);
  };

  if (loading) return <Loading />;
  if (!tour) {
    return (
      <div className="text-center mt-20 text-red-600">
        <p>Package not found.</p>
      </div>
    );
  }

  const tourData = data?.en?.package?.find((p) => p.name === tour.name);
  const allTours = [
    ...data.en.adventures,
    ...data.en.culture,
    ...data.en.nature,
  ];

  const normalize = (str) =>
    str.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim();

  const activityTexts = tourData?.itinerary?.flatMap((day) =>
    day.schedule.map((s) => normalize(s.activity))
  ) || [];

  const itineraryKeywords = new Set(
    activityTexts.flatMap((text) =>
      text.split(" ").filter((word) => word.length > 2)
    )
  );

  const relatedTours = allTours
    .map((t) => {
      const words = normalize(t.name).split(" ");
      const matchCount = words.filter((w) => itineraryKeywords.has(w)).length;

      const matchedTour = allBackendTours.find(
        (real) => normalize(real.name) === normalize(t.name)
      );

      return {
        ...t,
        matchCount,
        tour_id: matchedTour?.tour_id,
        image_path: matchedTour?.image_path,
        description: matchedTour?.description,
      };
    })
    .filter((t) => t.matchCount > 0 && t.tour_id)
    .sort((a, b) => b.matchCount - a.matchCount)
    .slice(0, 6);

  const TimelineItem = ({ time, activity }) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setVisible(true);
        },
        { threshold: 0.2 }
      );
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, []);

    return (
      <div
        ref={ref}
        className={`relative flex items-start mb-6 opacity-0 ${
          visible ? "fade-in-up" : ""
        }`}
      >
        {/* Dot */}
        <div className="absolute top-4 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-5 h-5 rounded-full bg-white border-2 border-cyan-600 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-600"></div>
          </div>
        </div>

        {/* Card */}
        <div className="ml-10 bg-blue-50 border border-blue-200 p-4 rounded-lg shadow-sm hover:shadow-md transition w-full">
          <p className="text-sm text-blue-600 font-semibold mb-1">{time}</p>
          <p className="text-gray-800">{activity}</p>
        </div>
      </div>
    );
  };

    return (
      <div className="bg-[var(--color-quaternary)] text-gray-900 relative">
        <Header variant="shopping" />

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
            <Link to="/packages" className="text-blue-600 hover:no-underline">
              Packages
            </Link>
            <span className="mx-1">&gt;</span>
            <span className="text-black">{tour.name}</span>
          </div>

          {/* Image and Info */}
          <div className="flex flex-col md:flex-row gap-8 mb-10">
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

            <div className="flex-1 flex flex-col items-center text-center">
              <h1 className="text-3xl font-bold mb-2">{tour.name}</h1>
              <div className="text-xl font-semibold mb-2">
                RM{parseFloat(tour.price).toFixed(2)}
              </div>

              <div className="flex flex-row gap-5 items-center space-y-2 mb-4">
                <span className="text-sm font-medium">Quantity</span>
                <div className="flex border rounded overflow-hidden bg-white">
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
                onClick={handleAddToCart}
                className="bg-black text-white px-6 py-2 rounded w-full sm:w-[200px]"
              >
                ADD TO CART
              </button>

              <button
                onClick={() => {
                  const userId = sessionStorage.getItem("user_id");
                  if (!userId) {
                    sessionStorage.setItem("redirect_after_login", "/book_tour");
                    sessionStorage.setItem("open_cart_after_login", "false");
                    alert("Please log in or register to proceed.");
                    navigate("/registration");
                  } else {
                    const today = new Date().toISOString().split("T")[0];
                    const selectedPackage = {
                      bookable_id: tour.package_id,
                      bookable_type: "package",
                      name: tour.name,
                      price: parseFloat(tour.price),
                      image: `http://localhost:5174${tour.image_path}`,
                      quantity,
                      date: today,
                      type: "package",
                      ticket_count: quantity,
                    };

                    localStorage.setItem(
                      "selectedTour",
                      JSON.stringify(selectedPackage)
                    );
                    navigate("/book_tour");
                  }
                }}
                className="bg-black text-white px-6 py-2 rounded w-full sm:w-[200px] mt-2"
              >
                BOOK NOW
              </button>
            </div>
          </div>

          {/* Perfect For */}
          {tourData?.perfectFor && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold mb-4 text-primary">Perfect For</h2>
              <div className="flex flex-wrap gap-2">
                {tourData.perfectFor.split(',').map((item, idx) => (
                  <span
                    key={idx}
                    className="bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full"
                  >
                    {item.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Inclusions */}
          {tourData?.includes?.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold mb-4 text-primary">What's Included</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700">
                {tourData.includes.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition"
                  >
                    <span className="text-green-600 mt-1"><BsFillBagCheckFill /></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Itinerary Timeline */}
          {tourData?.itinerary?.length > 0 && (
            <div className="mb-12">
              <div
                className="flex items-center justify-between cursor-pointer mb-4"
                onClick={() => setShowItinerary((prev) => !prev)}
              >
                <h2 className="text-2xl font-bold text-left">Itinerary</h2>
                <button className="text-blue-600">
                  {showItinerary ? <FaChevronUp /> : <FaChevronDown />}
                </button>
              </div>

              <div
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  showItinerary ? "max-h-[3000px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="relative pl-5 before:content-[''] before:absolute before:left-5 before:top-0 before:bottom-0 before:w-px before:bg-cyan-600">
                  {tourData.itinerary.map((dayItem, i) => (
                    <div key={i} className="mb-10">
                      <div className="text-lg font-bold text-blue-700 mb-4 ml-2">
                        {dayItem.day}
                      </div>

                      {dayItem.schedule.map((s, j) => (
                        <TimelineItem key={j} time={s.time} activity={s.activity} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Related Tours */}
          {relatedTours?.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Related Tours</h2>

              {/* Flex container with buttons on sides */}
              <div className="flex items-center gap-4">
                {/* Left Button */}
                <button
                  onClick={() => scrollRef.current.scrollBy({ left: -300, behavior: "smooth" })}
                  className="bg-white p-2 rounded-full shadow hover:bg-gray-100 hidden md:block"
                >
                  <FaChevronLeft className="w-5 h-5" />
                </button>

                {/* Scrollable Flex Container */}
                <div
                  ref={scrollRef}
                  className="flex gap-6 overflow-x-auto scroll-smooth px-1 pb-1"
                >
                  {relatedTours.map((related, index) => (
                    <Link
                      key={index}
                      to={`/deals/${related.tour_id}`}
                      className="min-w-[250px] max-w-[300px] shrink-0 rounded-xl overflow-hidden shadow-md bg-white hover:shadow-lg transition transform hover:-translate-y-1"
                    >
                      <div className="h-48 w-full bg-gray-200">
                        <img
                          src={`http://localhost:5174/assets/uploads/${related.image_path?.replace(/^\/?uploads\/+/, "")}`}
                          alt={related.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="text-lg font-semibold text-gray-800 mb-1 truncate">
                          {related.name}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {related.description || "No description available"}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Right Button */}
                <button
                  onClick={() => scrollRef.current.scrollBy({ left: 300, behavior: "smooth" })}
                  className="bg-white p-2 rounded-full shadow hover:bg-gray-100 hidden md:block"
                >
                  <FaChevronRight className="w-5 h-5" />
                </button>
              </div>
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
          setCartItems={setCartItems}
        />
      </div>
    );
  }