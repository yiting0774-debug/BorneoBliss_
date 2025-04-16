import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import PageNotFound from "./pages/PageNotFound.jsx";
import Loading from "./components/loading.jsx";

export default function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="*" element={<PageNotFound />} /> */}
          <Route path="*" element={<Loading />} />
          {/* <Route path="load" element={<Loading />} /> */}
        </Routes>
      </BrowserRouter>
    </>
  );
}
