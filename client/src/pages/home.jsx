/*import Header from "../components/header";
import Footer from "../components/footer";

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
        <h1>Borneo Bliss</h1>
      <Footer />
      </>
    );
  }
    