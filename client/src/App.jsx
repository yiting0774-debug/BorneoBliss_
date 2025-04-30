import { BrowserRouter, Routes, Route } from "react-router-dom";
import './i18n';
import Home from "./pages/home";
import PageNotFound from "./pages/PageNotFound.jsx";
import DealsPackagesPage from "./pages/DealsPackages.jsx";
import AdminDashboard from "./pages/Admin/dashboard";
import Login from "./pages/login";
import Register from "./pages/registration";
import AdminRegister from "./pages/Admin/registration";
import PersonalRegister from "./pages/Personal/registration";
import BusinessRegister from "./pages/Business/registration";
import AddTour from "./pages/add_tour";
import EditTour from "./pages/edit_tour";
import DeleteTour from "./pages/delete_tour";
import BookTour from "./pages/book_tour";
import BookComfirmation from "./pages/book_comfirmation";
import BusinessManagement from "./pages/Business/management";
import Map from "./pages/map";
import ForgotPassword from "./pages/forgotPasswordPage";

export default function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/deals-packages" element={<DealsPackagesPage/>} />
          <Route path="*" element={<PageNotFound />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registration" element={<Register />} />
          <Route path="/admin/registration" element={<AdminRegister />} />
          <Route path="/personal/registration" element={<PersonalRegister />} />
          <Route path="/business/registration" element={<BusinessRegister />} />
          <Route path="/add_tour" element={<AddTour />} />
          <Route path="/edit_tour" element={<EditTour />} />
          <Route path="/delete_tour" element={<DeleteTour />} />
          <Route path="/book_tour" element={<BookTour />} />
          <Route path="/book_comfirmation" element={<BookComfirmation />} />
          <Route path="/business/management" element={<BusinessManagement />} />
          <Route path="/map" element={<Map />} />
          <Route path="/forgot" element={<ForgotPassword />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
