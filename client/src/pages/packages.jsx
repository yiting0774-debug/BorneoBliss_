// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import Header from "../components/header";
// import Footer from "../components/footer";
// import ScrollToTopButton from "../components/scroll2TopButton";
// import { useTranslation } from "react-i18next";
// import axios from "axios";
// import data from "../data";
// import emptyImage from "../assets/empty.webp";
// import ticket from "../assets/ticket.png";

// export default function PackagesPage() {
//   const { t } = useTranslation();
//   const [showAll, setShowAll] = useState(false);
//   const [backendData, setBackendData] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategories, setSelectedCategories] = useState([]);

//   // Local packages with fallback category
//   const localPackages = (data.en.package || []).map((pkg, i) => ({
//     ...pkg,
//     category: pkg.category || "adventures",
//     id: `${i}`,
//   }));

//   // Fetch backend package data
//   useEffect(() => {
//     axios
//       .get("http://localhost:5174/view_packages")
//       .then((res) => setBackendData(res.data))
//       .catch((err) => console.error("Error fetching packages:", err));
//   }, []);

//   // Merge local and backend data
//   const mergedPackages = localPackages.map((pkg) => {
//     const matched = backendData.find((item) => item.name === pkg.name);
//     return {
//       ...pkg,
//       price: matched?.price ?? null,
//       image_path: matched?.image_path ?? pkg.image,
//       package_id: matched?.package_id ?? pkg.id, // Use DB package_id
//       duration_days: matched?.duration_days ?? null,
//     };
//   });

//   // Filtering logic
//   const filteredPackages = mergedPackages.filter((pkg) => {
//     const matchesSearch = pkg.name.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory =
//       selectedCategories.length === 0 || selectedCategories.includes(pkg.category);
//     return matchesSearch && matchesCategory;
//   });

//   const displayedPackages = showAll ? filteredPackages : filteredPackages.slice(0, 6);

//   const handleCategoryChange = (type) => {
//     setSelectedCategories((prev) =>
//       prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
//     );
//   };

//   const clearFilters = () => {
//     setSearchTerm("");
//     setSelectedCategories([]);
//   };

//   const formatDuration = (days) => {
//     if (!days || isNaN(days)) return "No duration";
//     const nights = days - 1;
//     return `${days} day${days > 1 ? "s" : ""} ${
//       nights > 0 ? `${nights} night${nights > 1 ? "s" : ""}` : ""
//     }`;
//   };

//   const formatPrice = (price) => {
//     if (!price || isNaN(price)) return "No price";
//     return `From RM${parseFloat(price).toLocaleString()} per person`;
//   };

//   const getImageUrl = (path) => {
//     if (!path) return emptyImage;
//     return path.startsWith("/uploads/")
//       ? `http://localhost:5174/assets${path}`
//       : `http://localhost:5174/assets/uploads/${path}`;
//   };

//   return (
//     <div className="bg-[var(--color-quaternary)]">
//       <Header />

//       <div className="px-6 md:px-12 py-12 max-w-screen-xl mx-auto">
//         <h1 className="text-4xl font-light mb-2">Do not miss</h1>
//         <h2 className="text-5xl font-bold mb-6">{t("packages")}</h2>
//         <p className="text-gray-600 mb-8 max-w-2xl">
//           Explore our latest curated travel experiences, from relaxing getaways
//           to adventurous excursions across Borneo and beyond.
//         </p>

//         <div className="flex flex-col md:flex-row gap-10 mb-16">
//           {/* Filters */}
//           <aside className="w-full md:max-w-xs space-y-6">
//             <input
//               type="text"
//               placeholder="Search Package"
//               className="w-full border p-2 rounded bg-white"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />

//             <div>
//               <p className="font-semibold mb-2">{t("categories")}</p>
//               <div className="flex flex-wrap gap-2">
//                 {["adventures", "culture", "nature"].map((type) => (
//                   <button
//                     key={type}
//                     onClick={() => handleCategoryChange(type)}
//                     className={`px-3 py-1 rounded-full border capitalize ${
//                       selectedCategories.includes(type)
//                         ? "bg-black text-white"
//                         : "bg-white text-black"
//                     }`}
//                   >
//                     {type}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {(searchTerm || selectedCategories.length > 0) && (
//               <button
//                 onClick={clearFilters}
//                 className="text-sm bg-gray-100 hover:bg-gray-200 rounded px-3 py-1 text-gray-700 w-full"
//               >
//                 {t("clear")} {t("filter")}
//               </button>
//             )}
//           </aside>

//           {/* Package Cards */}
//           <div className="flex-1 space-y-20">
//             <section>
//               <h3 className="text-2xl font-bold mb-6">
//                 {t("popular")} {t("packages")}
//               </h3>

//               {displayedPackages.length === 0 ? (
//                 <p>No packages available.</p>
//               ) : (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {displayedPackages.map((pkg) => (
//                     <Link
//                       to={`/packages/${pkg.package_id}`}
//                       key={pkg.package_id}
//                       className="border rounded overflow-hidden shadow-sm hover:shadow-lg transition bg-white"
//                     >
//                       <img
//                         src={getImageUrl(pkg.image_path)}
//                         alt={pkg.name}
//                         className="w-full h-48 object-cover"
//                       />
//                       <div className="p-4">
//                         <p className="text-sm text-gray-700 mb-1">
//                           {formatPrice(pkg.price)}
//                         </p>
//                         <p className="font-semibold text-sm mb-2">{pkg.name}</p>
//                         <p className="text-xs text-gray-500 italic">
//                           {formatDuration(pkg.duration_days)}
//                         </p>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               )}

//               {filteredPackages.length > 6 && (
//                 <div className="mt-6 text-center">
//                   <button
//                     onClick={() => setShowAll(!showAll)}
//                     className="bg-black text-white px-6 py-2 rounded inline-flex items-center gap-2"
//                   >
//                     {showAll ? t("view_less") : t("view_all")} {t("packages")}
//                     <span>➜</span>
//                   </button>
//                 </div>
//               )}
//             </section>
//           </div>
//         </div>
//       </div>

//       {/* Promo Section */}
//       <div
//         className="mt-10 text-center py-42 px-4 rounded relative"
//        style={{
//     backgroundImage: `url(${ticket})`,
//     backgroundSize: "90%",
//     backgroundRepeat: "no-repeat",
//     backgroundPosition: "center",
//   }}
//       >
//         <h4 className="text-lg md:text-xl text-gray-800 font-medium mb-2">
//           {t("registration.upgrade")}
//         </h4>

//         <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
//           {t("registration.perks")}
//         </h2>

//         <p className="text-base md:text-lg text-gray-800 max-w-2xl mx-auto mb-8">
//           Join our Business Account and unlock powerful tools to buy bundles
//           easily, access exclusive discounts, and maximize your reach on the
//           Borneo Bliss platform.
//         </p>

//         <Link to="/business/registration">
//           <button className="bg-black text-white px-6 py-3 rounded font-semibold text-sm md:text-base hover:bg-gray-800">
//             {t("learn_more").toUpperCase()}
//           </button>
//         </Link>
//       </div>

//       <ScrollToTopButton />
//       <Footer />
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";
import ScrollToTopButton from "../components/scroll2TopButton";
import { useTranslation } from "react-i18next";
import axios from "axios";
import data from "../data";
import emptyImage from "../assets/empty.webp";
import ticket from "../assets/ticket.png";
import { FiSearch, FiX } from "react-icons/fi";

export default function PackagesPage() {
  const { t } = useTranslation();
  const [showAll, setShowAll] = useState(false);
  const [backendData, setBackendData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const localPackages = (data.en.package || []).map((pkg, i) => ({
    ...pkg,
    category: pkg.category || "adventures",
    id: `${i}`,
  }));

  useEffect(() => {
    axios
      .get("http://localhost:5174/view_packages")
      .then((res) => setBackendData(res.data))
      .catch((err) => console.error("Error fetching packages:", err));
  }, []);

  const mergedPackages = localPackages.map((pkg) => {
    const matched = backendData.find((item) => item.name === pkg.name);
    return {
      ...pkg,
      price: matched?.price ?? null,
      image_path: matched?.image_path ?? pkg.image,
      package_id: matched?.package_id ?? pkg.id,
      duration_days: matched?.duration_days ?? null,
    };
  });

  const filteredPackages = mergedPackages.filter((pkg) =>
    pkg.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const displayedPackages = showAll
    ? filteredPackages
    : filteredPackages.slice(0, 6);

  const formatDuration = (days) => {
    if (!days || isNaN(days)) return "No duration";
    const nights = days - 1;
    return `${days} day${days > 1 ? "s" : ""}${
      nights > 0 ? ` ${nights} night${nights > 1 ? "s" : ""}` : ""
    }`;
  };

  const formatPrice = (price) => {
    if (!price || isNaN(price)) return "No price";
    return `From RM${parseFloat(price).toLocaleString()} per person`;
  };

  const getImageUrl = (path) => {
    if (!path) return emptyImage;
    return path.startsWith("/uploads/")
      ? `http://localhost:5174/assets${path}`
      : `http://localhost:5174/assets/uploads/${path}`;
  };

  return (
    <div className="bg-[var(--color-quaternary)]">
      <Header />

      <div className="px-6 md:px-12 py-12 max-w-screen-xl mx-auto">
        {/* Heading and Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <div>
            <h1 className="text-4xl font-light">Do not miss</h1>
            <h2 className="text-5xl font-bold mb-2">{t("packages")}</h2>
          </div>

          {/* Search bar with icons */}
          <div className="relative w-full md:w-64">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <FiSearch />
            </span>

            <input
              type="text"
              placeholder="Search Package"
              className="w-full border p-2 pl-9 pr-8 rounded bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute inset-y-0 right-2 flex items-center text-gray-500 hover:text-gray-800"
                aria-label="Clear"
              >
                <FiX />
              </button>
            )}
          </div>
        </div>

        <p className="text-gray-600 mb-12 max-w-2xl">
          Explore our latest curated travel experiences, from relaxing getaways
          to adventurous excursions across Borneo and beyond.
        </p>

        {/* Package Cards */}
        <div className="space-y-20">
          <section>
            <h3 className="text-2xl font-bold mb-6">
              {t("popular")} {t("packages")}
            </h3>

            {filteredPackages.length === 0 ? (
              <p>No packages available.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedPackages.map((pkg) => (
                  <Link
                    to={`/packages/${pkg.package_id}`}
                    key={pkg.package_id}
                    className="border rounded overflow-hidden shadow-sm hover:shadow-lg transition bg-white"
                  >
                    <img
                      src={getImageUrl(pkg.image_path)}
                      alt={pkg.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <p className="text-sm text-gray-700 mb-1">
                        {formatPrice(pkg.price)}
                      </p>
                      <p className="font-semibold text-sm mb-2">{pkg.name}</p>
                      <p className="text-xs text-gray-500 italic">
                        {formatDuration(pkg.duration_days)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {filteredPackages.length > 6 && (
              <div className="mt-6 text-center">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="bg-black text-white px-6 py-2 rounded inline-flex items-center gap-2"
                >
                  {showAll ? t("view_less") : t("view_all")} {t("packages")}
                  <span>➜</span>
                </button>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Promo Section */}
      <div
        className="mt-10 text-center py-42 px-4 rounded relative"
        style={{
          backgroundImage: `url(${ticket})`,
          backgroundSize: "90%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        <h4 className="text-lg md:text-xl text-gray-800 font-medium mb-2">
          {t("registration.upgrade")}
        </h4>

        <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
          {t("registration.perks")}
        </h2>

        <p className="text-base md:text-lg text-gray-800 max-w-2xl mx-auto mb-8">
          Join our Business Account and unlock powerful tools to buy bundles
          easily, access exclusive discounts, and maximize your reach on the
          Borneo Bliss platform.
        </p>

        <Link to="/business/registration">
          <button className="bg-black text-white px-6 py-3 rounded font-semibold text-sm md:text-base hover:bg-gray-800">
            {t("learn_more").toUpperCase()}
          </button>
        </Link>
      </div>

      <ScrollToTopButton />
      <Footer />
    </div>
  );
}
