import { BrowserRouter, Routes, Route } from "react-router-dom";
import './i18n';
import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/registration";
import PageNotFound from "./pages/PageNotFound";
import AboutBorneoPage from "./pages/aboutBorneo";
import DealsPackagesPage from "./pages/DealsPackages";
import ExperiencePage from "./pages/experience";
import TravelIdeasPage from "./pages/ideas";
import PackageDetails from "./pages/packageDetails";
import EventsPage from "./pages/events";
import ManageUser from "./pages/user_management";
import ManageTours from "./pages/manage_tour";
import AddTour from "./pages/add_tour";
import EditTour from "./pages/edit_tour";
import DeleteTour from "./pages/delete_tour";
import UpdateTour from "./pages/update_tour";
import BookTour from "./pages/book_tour";
import ViewTour from "./pages/view_tours";
/* -------------------------------------------------------------------- */
{/* Admin */}
import AdminDashboard from "./pages/Admin/dashboard";
import AdminRegister from "./pages/Admin/registration";

/* -------------------------------------------------------------------- */
{/* Personal */}
import PersonalRegister from "./pages/Personal/registration";

/* -------------------------------------------------------------------- */
{/* Business */}
import BusinessRegister from "./pages/Business/registration";
import BusinessManagement from "./pages/Business/management";
import Map from "./pages/map";
import ForgotPassword from "./pages/forgotPasswordPage";

import BookConfirmation from "./pages/book_confirmation";
import PaymentConfirmation from "./pages/payment_confirmation";
import FeedbackForm from "./pages/feedback_form";
import ManageFeedback from "./pages/feedback_management";
import VerifyPayment from "./pages/verify_payment";
import ViewBookings from "./pages/view_booking";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registration" element={<Register />} />
<<<<<<< Updated upstream
          <Route path="/deals-packages" element={<DealsPackagesPage/>} />
          <Route path="/personal/user_management" element={<ManageUser />} />
=======
          <Route path="/borneo" element={<AboutBorneoPage />} />
          <Route path="/deals-packages" element={<DealsPackagesPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/travel-ideas" element={<TravelIdeasPage />} />
          <Route path="/details" element={<PackageDetails />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/user_management" element={<ManageUser />} />
>>>>>>> Stashed changes
          <Route path="/manage_tour" element={<ManageTours />} />
          <Route path="/add_tour" element={<AddTour />} />
          <Route path="/book_tour/:id" element={<BookTour />} />
          <Route path="/edit_tour/:id" element={<EditTour />} />
          <Route path="/delete_tour" element={<DeleteTour />} />
          <Route path="/update_tour" element={<UpdateTour />} />
          <Route path="/view_tours" element={<ViewTour />} />

          {/* Admin */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/registration" element={<AdminRegister />} />

          {/* Personal */}
          <Route path="/personal/registration" element={<PersonalRegister />} />

          {/* Business */}
          <Route path="/business/registration" element={<BusinessRegister />} />
          <Route path="/business/management" element={<BusinessManagement />} />

          <Route path="/book_confirmation/:booking_id" element={<BookConfirmation />} />
          <Route path="/payment_confirmation/:booking_id" element={<PaymentConfirmation />} />
          <Route path="/feedback_form/:id" element={<FeedbackForm />} />
          <Route path="/feedback_management" element={<ManageFeedback />} />
          <Route path="/verify_payment" element={<VerifyPayment />} />
          <Route path="/view_booking" element={<ViewBookings />} />

          <Route path="*" element={<PageNotFound />} />
          <Route path="/map" element={<Map />} />
          <Route path="/forgot" element={<ForgotPassword />} />

          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
