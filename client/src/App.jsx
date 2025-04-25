import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import PageNotFound from "./pages/PageNotFound.jsx";
import DealsPackagesPage from "./pages/DealsPackages.jsx";
import AdminDashboard from "./pages/admin_dashboard";
import ManageUser from "./pages/user_management";
import Login from "./pages/login";
import Register from "./pages/register";
import AdminRegister from "./pages/register_admin";
import PersonalRegister from "./pages/register_personal";
import BusinessRegister from "./pages/register_business";
import ManageTours from "./pages/manage_tour";
import AddTour from "./pages/add_tour";
import EditTour from "./pages/edit_tour";
import DeleteTour from "./pages/delete_tour";
import UpdateTour from "./pages/update_tour";
import BookTour from "./pages/book_tour";
import BookComfirmation from "./pages/book_comfirmation";
import PaymentConfirmation from "./pages/payment_confirmation";
import BusinessManagement from "./pages/business_management";
import SubmitFeedback from "./pages/feedback_form";
import ManageFeedback from "./pages/feedback_management";
import VerifyPayment from "./pages/verify_payment";
import ViewBookings from "./pages/view_booking";
import ViewTour from "./pages/view_tours";

export default function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/deals-packages" element={<DealsPackagesPage/>} />
          <Route path="*" element={<PageNotFound />} />
          <Route path="/admin_dashboard" element={<AdminDashboard />} />
          <Route path="/user_management" element={<ManageUser />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/register_admin" element={<AdminRegister />} />
          <Route path="/register_personal" element={<PersonalRegister />} />
          <Route path="/register_business" element={<BusinessRegister />} />
          <Route path="/manage_tour" element={<ManageTours />} />
          <Route path="/add_tour" element={<AddTour />} />
          <Route path="/edit_tour" element={<EditTour />} />
          <Route path="/delete_tour" element={<DeleteTour />} />
          <Route path="/book_tour" element={<BookTour />} />
          <Route path="/update_tour" element={<UpdateTour />} />
          <Route path="/book_comfirmation" element={<BookComfirmation />} />
          <Route path="/payment_confirmation" element={<PaymentConfirmation />} />
          <Route path="/business_management" element={<BusinessManagement />} />
          <Route path="/feedback_form" element={<SubmitFeedback />} />
          <Route path="/feedback_management" element={<ManageFeedback />} />
          <Route path="/verify_payment" element={<VerifyPayment />} />
          <Route path="/view_booking" element={<ViewBookings />} />
          <Route path="/view_tours" element={<ViewTour />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
