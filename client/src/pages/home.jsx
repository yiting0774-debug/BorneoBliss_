import React from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import { FaChevronRight } from "react-icons/fa";

export default function Home() {
    return (
        <>
            <Header />
            <h1>Borneo Bliss</h1>
            <Footer/>
        </>
    );
} */

import React, { useEffect, useState } from "react";
import Header from "../components/header";
import Footer from "../components/footer";
    
export default function Home() {
  const [message, setMessage] = useState(''); 
    
  useEffect(() => {
   fetch('http://localhost:5174/') 
      .then((res) => res.json())
      .then((data) => {
      setMessage(data.message);
    })
      .catch((err) => console.error("Fetch error:", err));
    }, []);
    
    return (
        <>
            <Header />

            <div className="w-full">
                <img src="src/assets/td1.jpg" className="w-full object-cover" alt="Borneo landscape" />
            </div>

            <div className="text-center px-4 py-8">
                <h1 className="text-4xl font-bold mb-4">Discover the Beauty of Borneo</h1>
                <p className="text-lg text-gray-700 mb-6">
                    Explore the wonders of Borneo through our curated travel experiences.
                </p>
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded inline-flex items-center">
                    Discover More
                    <FaChevronRight className="ml-2" />
                </button>
            </div>

            <Footer />
        </>
    );
}
