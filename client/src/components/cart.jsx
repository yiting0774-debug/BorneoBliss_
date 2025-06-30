import React, { useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import emptyImage from "../assets/empty.webp";
import { useTranslation } from "react-i18next";

export default function Cart({ isOpen, onClose, cartItems, setCartItems }) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    const hasDate = cartItems.every(item => item.date);
    if (!hasDate) {
      alert("Please select a date for all tours.");
      return;
    }

    const today = new Date().toISOString().split("T")[0];

    const selectedWithDate = cartItems.map(item => ({
      tour_id: item.tour_id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: item.quantity,
      date: item.date || today,
      type: item.type || null,
    }));

    localStorage.setItem("selectedTour", JSON.stringify(selectedWithDate));
    navigate("/book_tour");
  };

  const handleRemove = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
    localStorage.setItem("cartItems", JSON.stringify(updated));
  };

  const today = new Date().toISOString().split("T")[0];

  const handleQuantityChange = (index, direction) => {
    const updated = [...cartItems];
    const item = { ...updated[index] };
    const currentQty = Number(item.quantity);

    if (direction === "increase") {
      item.quantity = currentQty + 1;
    } else if (direction === "decrease" && currentQty > 1) {
      item.quantity = currentQty - 1;
    }

    updated[index] = item;
    setCartItems(updated);
    localStorage.setItem("cartItems", JSON.stringify(updated));
  };

  const getImageUrl = (path) => {
    if (!path) return emptyImage;

    const fakePrefix = "http://localhost:5174";
    if (path.includes(fakePrefix)) {
      path = path.replace(fakePrefix, "");
    }

    try {
      const url = new URL(path);
      if (!url.hostname.includes("localhost")) {
        return path;
      }
    } catch {
      // Not a valid full URL then proceed as relative / filename
    }

    if (path.startsWith("/uploads/")) {
      return `http://localhost:5174/assets${path}`;
    }

    return `http://localhost:5174/assets/uploads/${path}`;
  };

  const handleDateChange = (index, value) => {
    const updated = [...cartItems];
    const item = { ...updated[index] };
    item.date = value;
    updated[index] = item;
    setCartItems(updated);
    localStorage.setItem("cartItems", JSON.stringify(updated));
  };

  const subtotal = cartItems
    .reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0)
    .toFixed(2);

  useEffect(() => {
    const savedItems = localStorage.getItem("cartItems");
    if (savedItems) {
      setCartItems(JSON.parse(savedItems));
    }
  }, [setCartItems]);

  return (
    <div
      className={`fixed top-0 right-0 w-80 h-full bg-gray-100 shadow-lg transition-transform duration-300 z-50 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="p-4 border-b bg-white flex justify-between items-center">
        <h2 className="text-xl font-semibold">{t("c.title")}</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-black">✕</button>
      </div>

      <div className="p-4 space-y-4 overflow-y-auto max-h-[60%]">
        {cartItems.length === 0 ? (
          <div className="text-gray-500">{t("mssg.emp_cart")}</div>
        ) : (
          cartItems.map((item, index) => (
            <div key={index} className="flex gap-4 items-start">
              <img
                alt={item.name}
                className="w-16 h-16 object-cover rounded"
                src={getImageUrl(item.image)}
              />
              <div className="flex-1">
                <p className="font-semibold leading-snug">{item.name}</p>

                <input
                  type="date"
                  value={item.date}
                  onChange={(e) => handleDateChange(index, e.target.value)}
                  min={today}
                  className="w-full text-sm border rounded px-2 py-1 mt-1"
                />

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleQuantityChange(index, "decrease")}
                      className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      -
                    </button>
                    <span className="px-2">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(index, "increase")}
                      className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>

                  <span className="font-semibold text-sm">
                    RM{(Number(item.price) * Number(item.quantity)).toFixed(2)}
                  </span>

                  <button
                    onClick={() => handleRemove(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="absolute bottom-0 left-0 w-full p-4 bg-white border-t">
        <div className="flex justify-between mb-4 font-semibold">
          <span>{t("c.subtotal")}</span>
          <span>RM{subtotal}</span>
        </div>
        <button
          onClick={handleCheckout}
          className="w-full mb-2 py-2 rounded text-white transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed bg-black"
          disabled={cartItems.length === 0}
        >
          CHECKOUT
        </button>
        <button onClick={onClose} className="w-full py-2 border rounded">
          KEEP SHOPPING
        </button>
      </div>
    </div>
  );
}