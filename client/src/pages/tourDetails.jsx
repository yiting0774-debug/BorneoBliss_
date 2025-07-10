// import React, { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import { FaChevronDown, FaChevronUp, FaHome } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import { useInView } from "react-intersection-observer";
// import Header from "../components/header";
// import Footer from "../components/footer";
// import Loading from "../components/loading";
// import Reviews from "../components/reviews";
// import Cart from "../components/cart";
// import data from "../data";

// export default function TourDetailsPage() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [tour, setTour] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [quantity, setQuantity] = useState(1);
//   const [cartOpen, setCartOpen] = useState(false);
//   const [cartItems, setCartItems] = useState(() => {
//     const stored = localStorage.getItem("cartItems");
//     return stored ? JSON.parse(stored) : [];
//   });

//   useEffect(() => {
//     fetch(`http://localhost:5174/tours/${id}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setTour(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch tour:", err);
//         setLoading(false);
//       });
//   }, [id]);

//   useEffect(() => {
//     const openCart = sessionStorage.getItem("open_cart_after_login");
//     const pending = sessionStorage.getItem("pending_cart_item");

//     if (openCart === "true" && pending) {
//       const item = JSON.parse(pending);

//       const newItem = {
//         tour_id: item.id,
//         name: item.name,
//         price: item.price,
//         image: item.image,
//         quantity: item.quantity,
//         date: item.date,
//         type: item.type,
//       };

//       setCartItems((prevItems) => {
//         const existingIndex = prevItems.findIndex(
//           (p) => p.name === newItem.name && p.date === newItem.date
//         );
//         if (existingIndex !== -1) {
//           const updated = [...prevItems];
//           updated[existingIndex].quantity += newItem.quantity;
//           return updated;
//         } else {
//           return [...prevItems, newItem];
//         }
//       });

//       setCartOpen(true);
//       sessionStorage.removeItem("pending_cart_item");
//       sessionStorage.removeItem("open_cart_after_login");
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("cartItems", JSON.stringify(cartItems));
//   }, [cartItems]);

//   const handleAddToCart = () => {
//     const userId = sessionStorage.getItem("user_id");
//     if (!userId) {
//       const today = new Date().toISOString().split("T")[0];
//       const pendingItem = {
//         id: tour.tour_id,
//         type: "tour",
//         name: tour.name,
//         price: parseFloat(tour.price),
//         image: `http://localhost:5174${tour.image_path}`,
//         quantity,
//         date: today,
//       };

//       sessionStorage.setItem("redirect_after_login", window.location.pathname);
//       sessionStorage.setItem("open_cart_after_login", "true");
//       sessionStorage.setItem("pending_cart_item", JSON.stringify(pendingItem));
//       alert("Please log in or register to add items to your cart.");
//       navigate("/registration");
//       return;
//     }

//     if (!tour) return;

//     const today = new Date().toISOString().split("T")[0];
//     const newItem = {
//       tour_id: tour.tour_id,
//       name: tour.name,
//       price: parseFloat(tour.price),
//       image: `http://localhost:5174${tour.image_path}`,
//       quantity,
//       date: today,
//       type: "tour",
//     };

//     setCartItems((prevItems) => {
//       const existingIndex = prevItems.findIndex(
//         (item) => item.name === newItem.name && item.date === newItem.date
//       );

//       if (existingIndex !== -1) {
//         const updatedItems = [...prevItems];
//         updatedItems[existingIndex].quantity += newItem.quantity;
//         return updatedItems;
//       } else {
//         return [...prevItems, newItem];
//       }
//     });

//     setCartOpen(true);
//   };

//   if (loading) return <Loading />;

//   if (!tour) {
//     return (
//       <div className="text-center mt-20 text-red-600">
//         <p>Tour not found.</p>
//       </div>
//     );
//   }

//   const adventure = data?.en?.adventures?.find((a) => a.name === tour.name);
//   const culture = data?.en?.culture?.find((a) => a.name === tour.name);
//   const nature = data?.en?.nature?.find((a) => a.name === tour.name);
//   const tourData = adventure || culture || nature;

//   const category = adventure
//     ? data?.en?.categories?.adventure
//     : culture
//     ? data?.en?.categories?.culture
//     : nature
//     ? data?.en?.categories?.nature
//     : null;

//   const CollapsibleSection = ({ title, items }) => {
//     const [isOpen, setIsOpen] = useState(true);

//     return (
//       <div className="rounded-lg mb-6 overflow-hidden">
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="w-full flex justify-between items-center px-6 py-4 hover:bg-gray-200 focus:outline-none"
//         >
//           <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
//           {isOpen ? (
//             <FaChevronUp className="text-gray-600" />
//           ) : (
//             <FaChevronDown className="text-gray-600" />
//           )}
//         </button>

//         {isOpen && (
//           <ul className="px-8 py-4 list-disc space-y-2 text-gray-700">
//             {items.map((item, index) => (
//               <li key={index} className="leading-relaxed">
//                 {item}
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     );
//   };

//   const ScrollAnimatedNotes = ({ notes }) => {
//     const { ref, inView } = useInView({ triggerOnce: true });
//     const entries = Object.entries(notes);
//     const [currentIndex, setCurrentIndex] = useState(0);
//     const [typedTexts, setTypedTexts] = useState(
//       Array(entries.length).fill("")
//     );

//     useEffect(() => {
//       if (!inView) return;

//       const entries = Object.entries(notes);

//       const typeLine = (index) => {
//         if (index >= entries.length) return;

//         const [, fullText] = entries[index];
//         let charIndex = 0;

//         const typingInterval = setInterval(() => {
//           setTypedTexts((prev) => {
//             const updated = [...prev];
//             updated[index] = fullText.slice(0, charIndex + 1);
//             return updated;
//           });

//           charIndex++;
//           if (charIndex === fullText.length) {
//             clearInterval(typingInterval);
//             setTimeout(() => {
//               setCurrentIndex(index + 1);
//             }, 300);
//           }
//         }, 10);
//       };

//       typeLine(currentIndex);
//     }, [inView, currentIndex, notes]);

//     return (
//       <div
//         ref={ref}
//         className="mb-12 bg-gray-50 border border-gray-200 rounded-lg p-6 shadow-sm"
//       >
//         <h2 className="text-2xl font-semibold text-primary-600 mb-4 border-b border-gray-300 pb-2">
//           📝 Additional Notes
//         </h2>
//         <ul className="space-y-2 text-sm text-gray-800">
//           {entries.map(([key], idx) => (
//             <li key={key}>
//               <span className="inline-block w-40 font-semibold">
//                 {key
//                   .replace(/([A-Z])/g, " $1")
//                   .replace(/^./, (c) => c.toUpperCase())}
//                 :
//               </span>
//               <span className="font-mono">{typedTexts[idx]}</span>
//             </li>
//           ))}
//         </ul>
//       </div>
//     );
//   };

//   return (
//     <div className="bg-[var(--color-quaternary)] text-gray-900 relative">
//       <Header variant="shopping" />

//       <div
//         className={`max-w-6xl mx-auto px-4 py-10 transition-all duration-300 ${
//           cartOpen ? "blur-sm pointer-events-none select-none" : ""
//         }`}
//       >
//         <div className="text-sm text-gray-600 mb-6">
//           <nav className="flex items-center space-x-2" aria-label="Breadcrumb">
//             <Link
//               to="/"
//               className="text-blue-600 hover:underline flex items-center gap-1"
//             >
//               <FaHome className="text-base" />
//               <span className="sr-only">Home</span>
//             </Link>

//             <span className="text-gray-400">/</span>

//             <Link
//               to="/deals"
//               className="text-blue-600 hover:underline transition-all duration-150"
//             >
//               Deals
//             </Link>

//             <span className="text-gray-400">/</span>

//             <span className="font-medium text-gray-800 truncate max-w-xs">
//               {tour.name}
//             </span>
//           </nav>
//         </div>

//         <div className="flex flex-col md:flex-row gap-8 mb-10">
//           <div className="flex-1 bg-gray-100 h-64 md:h-auto flex items-center justify-center">
//             {tour.image_path ? (
//               <img
//                 src={`http://localhost:5174/assets/uploads/${tour.image_path}`}
//                 alt={tour.name}
//                 className="w-full h-full object-cover rounded"
//               />
//             ) : (
//               <div className="text-gray-500">No image available</div>
//             )}
//           </div>

//           <div className="flex-1 flex flex-col items-center text-center">
//             <h1 className="text-3xl font-bold mb-2">{tour.name}</h1>
//             {category && (
//               <p className="text-sm text-gray-500 font-medium mb-2">
//                 Category: {category}
//               </p>
//             )}
//             <div className="flex items-center space-x-2 mb-2">
//               {tour.original_price && (
//                 <p className="text-gray-400 line-through text-sm">
//                   RM{parseFloat(tour.original_price).toFixed(2)}
//                 </p>
//               )}
//               <p className="text-xl text-black font-semibold">
//                 RM{parseFloat(tour.price).toFixed(2)}
//               </p>
//             </div>

//             <div className="flex flex-row gap-5 items-center space-y-2 mb-4">
//               <span className="text-sm font-medium">Quantity</span>
//               <div className="flex border rounded overflow-hidden bg-white">
//                 <button
//                   className={`px-3 py-1 text-lg font-semibold ${
//                     quantity <= 1 ? "opacity-50 cursor-not-allowed" : ""
//                   }`}
//                   onClick={() => setQuantity((q) => Math.max(1, q - 1))}
//                   disabled={quantity <= 1}
//                 >
//                   -
//                 </button>
//                 <span className="px-4 py-1 border-l border-r">{quantity}</span>
//                 <button
//                   className="px-3 py-1 text-lg font-semibold"
//                   onClick={() => setQuantity((q) => q + 1)}
//                 >
//                   +
//                 </button>
//               </div>
//             </div>

//             <button
//               onClick={handleAddToCart}
//               className="bg-black text-white px-6 py-2 rounded w-full sm:w-[200px]"
//             >
//               ADD TO CART
//             </button>

//             <button
//               onClick={() => {
//                 const userId = sessionStorage.getItem("user_id");
//                 if (!userId) {
//                   sessionStorage.setItem("redirect_after_login", "/book_tour");
//                   sessionStorage.setItem("open_cart_after_login", "false");
//                   alert("Please log in or register to proceed.");
//                   navigate("/registration");
//                 } else {
//                   const today = new Date().toISOString().split("T")[0];

//                   const selectedTour = {
//                     bookable_id: tour.tour_id,
//                     bookable_type: "tour",
//                     name: tour.name,
//                     price: parseFloat(tour.price),
//                     image: `http://localhost:5174${tour.image_path}`,
//                     quantity,
//                     date: today,
//                     type: "tour",
//                     ticket_count: quantity,
//                   };

//                   localStorage.setItem(
//                     "selectedTour",
//                     JSON.stringify(selectedTour)
//                   );
//                   navigate("/book_tour");
//                 }
//               }}
//               className="bg-black text-white px-6 py-2 rounded w-full sm:w-[200px] mt-2"
//             >
//               BOOK NOW
//             </button>
//           </div>
//         </div>

//         {tour.description && (
//           <div className="mb-12 px-4 py-6">
//             <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-line">
//               {tour.description}
//             </p>
//           </div>
//         )}

//         {tourData?.details && (
//           <div className="mb-12 px-4 py-6shadow-md">
//             <h2 className="text-2xl font-semibold mb-4 text-gray-800">
//               Tour Details
//             </h2>
//             <ul className="space-y-3">
//               {Object.entries(tourData.details).map(([key, value]) => (
//                 <li key={key} className="flex items-start">
//                   <svg
//                     className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0"
//                     fill="currentColor"
//                     viewBox="0 0 20 20"
//                   >
//                     <path
//                       fillRule="evenodd"
//                       d="M16.707 5.293a1 1 0 010 1.414L9 14.414 5.293 10.707a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                   <span className="text-gray-700">{value}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}

//         {(tourData?.inclusions?.length > 0 ||
//           tourData?.exclusions?.length > 0) && (
//           <div className="mb-12 space-y-6">
//             {tourData?.inclusions?.length > 0 && (
//               <CollapsibleSection
//                 title="Inclusions"
//                 items={tourData.inclusions}
//               />
//             )}
//             {tourData?.exclusions?.length > 0 && (
//               <CollapsibleSection
//                 title="Exclusions"
//                 items={tourData.exclusions}
//               />
//             )}
//           </div>
//         )}

//         {tourData?.notes && <ScrollAnimatedNotes notes={tourData.notes} />}

//         <Reviews />
//       </div>

//       <Footer />

//       {cartOpen && (
//         <div className="fixed inset-0 bg-black opacity-40 z-30"></div>
//       )}

//       <Cart
//         isOpen={cartOpen}
//         onClose={() => setCartOpen(false)}
//         cartItems={cartItems}
//         setCartItems={setCartItems}
//       />
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaChevronDown, FaChevronUp, FaHome } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useInView } from "react-intersection-observer";
import Header from "../components/header";
import Footer from "../components/footer";
import Loading from "../components/loading";
import Reviews from "../components/reviews";
import Cart from "../components/cart";
import data from "../data";

export default function TourDetailsPage() {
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

  useEffect(() => {
    fetch(`http://localhost:5174/tours/${id}`)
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
        id: tour.tour_id,
        type: "tour",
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
      tour_id: tour.tour_id,
      name: tour.name,
      price: parseFloat(tour.price),
      image: `http://localhost:5174${tour.image_path}`,
      quantity,
      date: today,
      type: "tour",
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
        return [
          ...prevItems,
          { ...newItem, quantity: Number(newItem.quantity) || 1 },
        ];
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

  const CollapsibleSection = ({ title, items }) => {
    const [isOpen, setIsOpen] = useState(true);

    return (
      <div className="rounded-lg mb-6 overflow-hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex justify-between items-center px-6 py-4 hover:bg-gray-200 focus:outline-none"
        >
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          {isOpen ? (
            <FaChevronUp className="text-gray-600" />
          ) : (
            <FaChevronDown className="text-gray-600" />
          )}
        </button>

        {isOpen && (
          <ul className="px-8 py-4 list-disc space-y-2 text-gray-700">
            {items.map((item, index) => (
              <li key={index} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  const ScrollAnimatedNotes = ({ notes }) => {
    const { ref, inView } = useInView({ triggerOnce: true });
    const entries = Object.entries(notes);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [typedTexts, setTypedTexts] = useState(
      Array(entries.length).fill("")
    );

    useEffect(() => {
      if (!inView) return;

      const entries = Object.entries(notes);

      const typeLine = (index) => {
        if (index >= entries.length) return;

        const [, fullText] = entries[index];
        let charIndex = 0;

        const typingInterval = setInterval(() => {
          setTypedTexts((prev) => {
            const updated = [...prev];
            updated[index] = fullText.slice(0, charIndex + 1);
            return updated;
          });

          charIndex++;
          if (charIndex === fullText.length) {
            clearInterval(typingInterval);
            setTimeout(() => {
              setCurrentIndex(index + 1);
            }, 300);
          }
        }, 10);
      };

      typeLine(currentIndex);
    }, [inView, currentIndex, notes]);

    return (
      <div
        ref={ref}
        className="mb-12 bg-gray-50 border border-gray-200 rounded-lg p-6 shadow-sm"
      >
        <h2 className="text-2xl font-semibold text-primary-600 mb-4 border-b border-gray-300 pb-2">
          📝 Additional Notes
        </h2>
        <ul className="space-y-2 text-sm text-gray-800">
          {entries.map(([key], idx) => (
            <li key={key}>
              <span className="inline-block w-40 font-semibold">
                {key
                  .replace(/([A-Z])/g, " $1")
                  .replace(/^./, (c) => c.toUpperCase())}
                :
              </span>
              <span className="font-mono">{typedTexts[idx]}</span>
            </li>
          ))}
        </ul>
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
        <div className="text-sm text-gray-600 mb-6">
          <nav className="flex items-center space-x-2" aria-label="Breadcrumb">
            <Link
              to="/"
              className="text-blue-600 hover:underline flex items-center gap-1"
            >
              <FaHome className="text-base" />
              <span className="sr-only">Home</span>
            </Link>

            <span className="text-gray-400">/</span>

            <Link
              to="/deals"
              className="text-blue-600 hover:underline transition-all duration-150"
            >
              Deals
            </Link>

            <span className="text-gray-400">/</span>

            <span className="font-medium text-gray-800 truncate max-w-xs">
              {tour.name}
            </span>
          </nav>
        </div>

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

                  const selectedTour = {
                    bookable_id: tour.tour_id,
                    bookable_type: "tour",
                    name: tour.name,
                    price: parseFloat(tour.price),
                    image: `http://localhost:5174${tour.image_path}`,
                    quantity,
                    date: today,
                    type: "tour",
                    ticket_count: quantity,
                  };

                  localStorage.setItem(
                    "selectedTour",
                    JSON.stringify(selectedTour)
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

        {tour.description && (
          <div className="mb-12 px-4 py-6">
            <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-line">
              {tour.description}
            </p>
          </div>
        )}

        {tourData?.details && (
          <div className="mb-12 px-4 py-6 shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Tour Details
            </h2>
            <ul className="space-y-3">
              {Object.entries(tourData.details).map(([key, value]) => (
                <li key={key} className="flex items-start">
                  <svg
                    className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414L9 14.414 5.293 10.707a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>

                  <div className="text-gray-700">
                    <strong className="capitalize">
                      {key.replace(/([A-Z])/g, " $1")}:
                    </strong>{" "}
                    {typeof value === "string" || typeof value === "number" ? (
                      <span>{value}</span>
                    ) : Array.isArray(value) ? (
                      <ul className="list-disc list-inside mt-1 ml-4">
                        {value.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    ) : typeof value === "object" ? (
                      <ul className="list-disc list-inside mt-1 ml-4">
                        {Object.entries(value).map(([subKey, subVal]) => (
                          <li key={subKey}>
                            <strong>{subKey}:</strong> {subVal}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span>-</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {(tourData?.inclusions?.length > 0 ||
          tourData?.exclusions?.length > 0) && (
          <div className="mb-12 space-y-6">
            {tourData?.inclusions?.length > 0 && (
              <CollapsibleSection
                title="Inclusions"
                items={tourData.inclusions}
              />
            )}
            {tourData?.exclusions?.length > 0 && (
              <CollapsibleSection
                title="Exclusions"
                items={tourData.exclusions}
              />
            )}
          </div>
        )}

        {tourData?.notes && <ScrollAnimatedNotes notes={tourData.notes} />}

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
