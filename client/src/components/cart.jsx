import React from "react";
import { FaTrash } from "react-icons/fa";
import { useTranslation } from "react-i18next";

export default function Cart({ isOpen, onClose, cartItems, setCartItems }) {
  const { t } = useTranslation();
  const handleRemove = (index) => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    setCartItems(updated);
  };

  const subtotal = cartItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  ).toFixed(2);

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

      {/* Scrollable Cart List */}
      <div className="p-4 space-y-4 overflow-y-auto max-h-[60%]">
        {cartItems.length === 0 ? (
          <div className="text-gray-500">{t("mssg.emp_cart")}</div>
        ) : (
          cartItems.map((item, index) => (
            <div key={index} className="flex gap-4 items-start">
              <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
              <div className="flex-1">
                <p className="font-semibold leading-snug">{item.name}</p>
                <p className="text-sm text-gray-600">{item.date}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm">Qty: {item.quantity}</span>
                  <span className="font-semibold text-sm">RM{(item.price * item.quantity).toFixed(2)}</span>
                  <button onClick={() => handleRemove(index)} className="text-red-500 hover:text-red-700">
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 w-full p-4 bg-white border-t">
        <div className="flex justify-between mb-4 font-semibold">
          <span>{t("c.subtotal")}</span>
          <span>RM{subtotal}</span>
        </div>
        <button className="w-full mb-2 py-2 bg-black text-white rounded">{t("c.checkout").toUpperCase()}</button>
        <button onClick={onClose} className="w-full py-2 border rounded">{t("c.shopping").toUpperCase()}</button>
      </div>
    </div>
  );
}