// import React, { useEffect, useState } from "react";
// import { FaTrash } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import emptyImage from "../assets/empty.webp";
// import { useTranslation } from "react-i18next";
// import { IoCloseOutline } from "react-icons/io5";

// export default function Cart({ isOpen, onClose, cartItems, setCartItems }) {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const [selectedIndex, setSelectedIndex] = useState(null);

//   // Load cart items from localStorage on initial render
//   useEffect(() => {
//     const savedCart = localStorage.getItem('cartItems');
//     if (savedCart) {
//       setCartItems(JSON.parse(savedCart));
//     }
//   }, [setCartItems]);

//   // Save cart items to localStorage whenever they change
//   useEffect(() => {
//     localStorage.setItem('cartItems', JSON.stringify(cartItems));
//   }, [cartItems]);

//   useEffect(() => {
//     if (cartItems.length === 1) {
//       setSelectedIndex(0);
//     } else {
//       setSelectedIndex(null);
//     }
//   }, [cartItems]);

//   const handleCheckout = () => {
//     if (selectedIndex === null) {
//       alert(t("c.selectOne"));
//       return;
//     }

//     const selectedItem = cartItems[selectedIndex];

//     if (!selectedItem.date) {
//       alert(t("c.selectDate"));
//       return;
//     }

//     const isTour = !!selectedItem.tour_id;
//     const formattedItem = {
//       bookable_type: isTour ? "tour" : "package",
//       bookable_id: isTour ? selectedItem.tour_id : selectedItem.package_id,
//       name: selectedItem.name,
//       price: selectedItem.price,
//       image: selectedItem.image,
//       quantity: selectedItem.quantity,
//       cartIndex: selectedIndex
//     };

//     localStorage.setItem("restoreBookingData", JSON.stringify(formattedItem));
//     localStorage.setItem("selectedTour", JSON.stringify([formattedItem]));
//     navigate("/book_tour");
//   };

//   const handleRemove = (index) => {
//     const updated = cartItems.filter((_, i) => i !== index);
//     setCartItems(updated);

//     if (selectedIndex === index) {
//       setSelectedIndex(null);
//     } else if (selectedIndex > index) {
//       setSelectedIndex((prev) => prev - 1);
//     }
//   };

//   const handleQuantityChange = (index, direction) => {
//     const updated = [...cartItems];
//     const item = { ...updated[index] };
//     const qty = Number(item.quantity);

//     if (direction === "increase") {
//       item.quantity = qty + 1;
//     } else if (direction === "decrease" && qty > 1) {
//       item.quantity = qty - 1;
//     }

//     updated[index] = item;
//     setCartItems(updated);
//   };

//   const getImageUrl = (path) => {
//     if (!path) return emptyImage;
//     const fakePrefix = "http://localhost:5174";
//     if (path.includes(fakePrefix)) path = path.replace(fakePrefix, "");

//     try {
//       const url = new URL(path);
//       if (!url.hostname.includes("localhost")) return path;
//     } catch {
//       // Ignore
//     }

//     if (path.startsWith("/uploads/")) {
//       return `http://localhost:5174/assets${path}`;
//     }
//     return `http://localhost:5174/assets/uploads/${path}`;
//   };

//   const subtotal =
//     selectedIndex !== null
//       ? (
//           Number(cartItems[selectedIndex].price) *
//           Number(cartItems[selectedIndex].quantity)
//         ).toFixed(2)
//       : "0.00";

//   return (
//     <div
//       className={`fixed top-0 right-0 w-130 h-full bg-gray-100 shadow-lg transition-transform duration-300 z-50 ${
//         isOpen ? "translate-x-0" : "translate-x-full"
//       }`}
//     >
//       <div className="p-4 border-b bg-white flex justify-between items-center">
//         <h2 className="text-xl font-semibold">{t("c.title")}</h2>
//         <button onClick={onClose} className="text-gray-500 hover:text-black">
//           <IoCloseOutline />
//         </button>
//       </div>

//       <div className="p-4 space-y-4 overflow-y-auto max-h-[60%]">
//         {cartItems.length === 0 ? (
//           <div className="text-gray-500">{t("mssg.emp_cart")}</div>
//         ) : (
//           <>
//             {cartItems.length > 1 && (
//               <p className="text-xs text-gray-500 italic">
//                 * {t("c.only1item")}
//               </p>
//             )}

//             {cartItems.map((item, index) => {
//               const isTour = !!item.tour_id;
//               return (
//                 <div
//                   key={index}
//                   className="flex gap-3 items-start border p-2 rounded-md bg-white shadow-sm"
//                 >
//                   {cartItems.length > 1 && (
//                     <input
//                       type="checkbox"
//                       checked={selectedIndex === index}
//                       onChange={() => setSelectedIndex(index)}
//                       className="mt-2"
//                     />
//                   )}
//                   <img
//                     alt={item.name}
//                     className="w-16 h-16 object-cover rounded"
//                     src={getImageUrl(item.image)}
//                   />
//                   <div className="flex-1">
//                     <p className="font-semibold leading-snug">
//                       {item.name}{" "}
//                       <span className="text-xs text-gray-500">
//                         ({t(isTour ? "tour" : "pkg")})
//                       </span>
//                     </p>

//                     <div className="flex items-center justify-between mt-2">
//                       <div className="flex items-center gap-1">
//                         <button
//                           onClick={() =>
//                             handleQuantityChange(index, "decrease")
//                           }
//                           className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
//                         >
//                           -
//                         </button>
//                         <span className="px-2">{item.quantity}</span>
//                         <button
//                           onClick={() =>
//                             handleQuantityChange(index, "increase")
//                           }
//                           className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
//                         >
//                           +
//                         </button>
//                       </div>

//                       <span className="font-semibold text-sm">
//                         RM
//                         {(
//                           Number(item.price) * Number(item.quantity)
//                         ).toFixed(2)}
//                       </span>

//                       <button
//                         onClick={() => handleRemove(index)}
//                         className="text-red-500 hover:text-red-700"
//                       >
//                         <FaTrash />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </>
//         )}
//       </div>

//       <div className="absolute bottom-0 left-0 w-full p-4 bg-white border-t">
//         <div className="flex justify-between mb-4 font-semibold">
//           <span>{t("c.subtotal")}</span>
//           <span>RM{subtotal}</span>
//         </div>
//         <button
//           onClick={handleCheckout}
//           disabled={selectedIndex === null}
//           className="w-full mb-2 py-2 rounded text-white transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed bg-black"
//         >
//           {t("c.checkout").toUpperCase()}
//         </button>
//         <button onClick={onClose} className="w-full py-2 border rounded">
//           {t("c.shopping").toUpperCase()}
//         </button>
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import emptyImage from "../assets/empty.webp";
import { useTranslation } from "react-i18next";
import { IoCloseOutline } from "react-icons/io5";

export default function Cart({ isOpen, onClose, cartItems, setCartItems }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  const selectedItem = cartItems[selectedIndex];
  const subtotal = selectedItem
    ? (Number(selectedItem.price) * Number(selectedItem.quantity)).toFixed(2)
    : "0.00";

  const updateCartItems = (items) => {
    if (!Array.isArray(items)) {
      console.warn("Invalid cartItems:", items);
      items = [];
    }

    const sanitized = items.map((item) => ({
      ...item,
      quantity: Number(item.quantity) || 1,
    }));

    setCartItems(sanitized);
    localStorage.setItem("cartItems", JSON.stringify(sanitized));
  };

  useEffect(() => {
    const savedCart = localStorage.getItem("cartItems");
    const confirmed =
      JSON.parse(localStorage.getItem("confirmedBookings")) || [];

    if (savedCart) {
      const parsed = JSON.parse(savedCart)
        .map((item) => ({ ...item, quantity: Number(item.quantity) || 1 }))
        .filter((item) => {
          const id = item.tour_id || item.package_id;
          return !confirmed.includes(id);
        });

      setCartItems(parsed);
      localStorage.setItem("cartItems", JSON.stringify(parsed));
    }

    setLoading(false);
  }, [setCartItems]);

  useEffect(() => {
    const syncCart = () => {
      const stored = localStorage.getItem("cartItems");
      if (stored) {
        const parsed = JSON.parse(stored).map((item) => ({
          ...item,
          quantity: Number(item.quantity) || 1,
        }));
        if (JSON.stringify(parsed) !== JSON.stringify(cartItems)) {
          setCartItems(parsed);
        }
      }
    };

    window.addEventListener("cart_updated", syncCart);
    window.addEventListener("storage", syncCart);
    return () => {
      window.removeEventListener("cart_updated", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, [cartItems, setCartItems]);

  useEffect(() => {
    if (cartItems.length === 1) {
      setSelectedIndex(0);
    } else {
      setSelectedIndex(null);
    }
  }, [cartItems]);

  const handleCheckout = () => {
    if (selectedIndex === null) {
      alert(t("c.selectOne"));
      return;
    }

    const selectedItem = cartItems[selectedIndex];
    if (!selectedItem.date) {
      alert(t("c.selectDate"));
      return;
    }

    const isTour = !!selectedItem.tour_id;
    const formattedItem = {
      bookable_type: isTour ? "tour" : "package",
      bookable_id: isTour ? selectedItem.tour_id : selectedItem.package_id,
      name: selectedItem.name,
      price: selectedItem.price,
      image: selectedItem.image,
      quantity: Number(selectedItem.quantity),
      cartIndex: selectedIndex,
    };

    localStorage.setItem("restoreBookingData", JSON.stringify(formattedItem));
    localStorage.setItem("selectedTour", JSON.stringify([formattedItem]));
    navigate("/book_tour");
  };

  const handleRemove = (index) => {
    if (!Array.isArray(cartItems)) return;

    const updated = cartItems.filter((_, i) => i !== index);
    updateCartItems(updated);

    if (selectedIndex === index) {
      setSelectedIndex(null);
    } else if (typeof selectedIndex === "number" && selectedIndex > index) {
      setSelectedIndex((prev) => prev - 1);
    }
  };

  const handleQuantityChange = (index, direction) => {
    const updated = cartItems.map((item, i) => {
      if (i !== index) return item;
      const quantity = Number(item.quantity) || 1;
      const newQty =
        direction === "increase" ? quantity + 1 : Math.max(quantity - 1, 1);
      return { ...item, quantity: newQty };
    });
    updateCartItems(updated);
  };

  // const getImageUrl = (path) => {
  //   if (!path) return emptyImage;
  //   const fakePrefix = "http://localhost:5174";
  //   if (path.includes(fakePrefix)) path = path.replace(fakePrefix, "");

  //   try {
  //     const url = new URL(path);
  //     if (!url.hostname.includes("localhost")) return path;
  //   } catch {
  //     // fallback
  //   }

  //   if (path.startsWith("/uploads/")) {
  //     return http://localhost:5174/assets${path};
  //   }
  //   return http://localhost:5174/assets/uploads/${path};
  // };
  const getImageUrl = (path) => {
    if (!path) return emptyImage;

    const fakePrefix = "http://localhost:5174";
    if (path.includes(fakePrefix)) path = path.replace(fakePrefix, "");

    try {
      const url = new URL(path);
      if (!url.hostname.includes("localhost")) return path;
    } catch {
      // Not a full URL, proceed with fallback
    }

    if (path.startsWith("/uploads/")) {
      return `http://localhost:5174/assets${path}`;
    }

    return `http://localhost:5174/assets/uploads/${path}`;
  };

  return (
    <div
      className={`fixed top-0 right-0 w-130 h-full bg-gray-100 shadow-lg transition-transform duration-300 z-50 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="p-4 border-b bg-white flex justify-between items-center">
        <h2 className="text-xl font-semibold">{t("c.title")}</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-black">
          <IoCloseOutline />
        </button>
      </div>

      <div className="p-4 space-y-4 overflow-y-auto max-h-[60%]">
        {loading ? (
          <div className="text-gray-500">{t("loading")}...</div>
        ) : cartItems.length === 0 ? (
          <div className="text-gray-500 text-center py-10">
            {t("mssg.emp_cart")}
          </div>
        ) : (
          <>
            {cartItems.length > 1 && (
              <p className="text-xs text-gray-500 italic">
                * {t("c.only1item")}
              </p>
            )}
            {cartItems.map((item, index) => {
              const isTour = !!item.tour_id;
              const quantity = Number(item.quantity) || 1;
              const total = (Number(item.price) * quantity).toFixed(2);

              return (
                <div
                  key={index}
                  className="flex gap-3 items-start border p-2 rounded-md bg-white shadow-sm"
                >
                  {cartItems.length > 1 && (
                    <input
                      type="checkbox"
                      checked={selectedIndex === index}
                      onChange={() => setSelectedIndex(index)}
                      className="mt-2"
                    />
                  )}
                  <img
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
                    src={getImageUrl(item.image)}
                  />
                  <div className="flex-1">
                    <p className="font-semibold leading-snug">
                      {item.name}{" "}
                      <span className="text-xs text-gray-500">
                        ({t(isTour ? "tour" : "pkg")})
                      </span>
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() =>
                            handleQuantityChange(index, "decrease")
                          }
                          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          -
                        </button>
                        <span className="px-2">{quantity}</span>
                        <button
                          onClick={() =>
                            handleQuantityChange(index, "increase")
                          }
                          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-semibold text-sm">RM{total}</span>
                      <button
                        onClick={() => handleRemove(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>

      <div className="absolute bottom-0 left-0 w-full p-4 bg-white border-t">
        <div className="flex justify-between mb-4 font-semibold">
          <span>{t("c.subtotal")}</span>
          <span>RM{subtotal}</span>
        </div>
        <button
          onClick={handleCheckout}
          disabled={selectedIndex === null}
          className="w-full mb-2 py-2 rounded text-white transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed bg-black"
        >
          {t("c.checkout").toUpperCase()}
        </button>
        <button onClick={onClose} className="w-full py-2 border rounded">
          {t("c.shopping").toUpperCase()}
        </button>
      </div>
    </div>
  );
}
