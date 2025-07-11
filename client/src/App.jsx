import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./i18n";
import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/registration";
import PageNotFound from "./pages/PageNotFound";
import AboutBorneoPage from "./pages/aboutBorneo";
import DealsPage from "./pages/deals";
import PackagesPage from "./pages/packages";
import TourDetailsPage from "./pages/tourDetails";
import PrivacyPolicy from "./pages/privacyPolicy";
import AboutUs from "./pages/AboutUs";
import Blogs from "./pages/Blogs";
import BlogDetail from "./pages/BlogDetail";
import Account_management from "./pages/account_management";
import LogoutPage from "./pages/logout";
import FAQs from "./pages/FAQs";
import CancellationPolicy from "./pages/CancellationPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import PackageDetailsPage from "./pages/packageDetails";
import EventsPage from "./pages/events";
import OrderSummaryPage from "./pages/orderSummary";
import AddDiscount from "./pages/add_discount";
import EditDiscount from "./pages/EditDiscount";
import ManageDiscount from "./pages/ManageDiscount";
import ManageUser from "./pages/user_management";
import ManageTours from "./pages/manage_tour";
import AddTour from "./pages/add_tour";
import EditTour from "./pages/edit_tour";
import DeleteTour from "./pages/delete_tour";
import UpdateTour from "./pages/update_tour";
import BookTour from "./pages/book_tour";
import ViewTour from "./pages/view_tours";
import BookingHistory from "./pages/book_history";
import Account_info from "./pages/Account_info";
import PaymentHistory from "./pages/Payments";
/* -------------------------------------------------------------------- */
{  /* Admin */}
import AdminDashboard from "./pages/Admin/dashboard";
import AdminManage from "./pages/Admin/management";

/* -------------------------------------------------------------------- */
{ /* Personal */}
import PersonalRegister from "./pages/Personal/registration";

/* -------------------------------------------------------------------- */
{  /* Business */ }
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
import AddPackages from "./pages/add_packages";
import EditPackages from "./pages/edit_packages.jsx";
import ManagePackages from "./pages/manage_packages.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<LogoutPage />} />
        <Route path="/registration" element={<Register />} />
        <Route path="/borneo" element={<AboutBorneoPage />} />
        <Route path="/deals" element={<DealsPage />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/deals/:id" element={<TourDetailsPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/us" element={<AboutUs />} />
        <Route path="/FAQs" element={<FAQs />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/tnc" element={<TermsAndConditions />} />
        <Route path="/cancellation-policy" element={<CancellationPolicy />} />
        <Route path="/packages/:id" element={<PackageDetailsPage />} />
        <Route path="/add_packages" element={<AddPackages />} />
        <Route path="/edit_packages" element={<EditPackages />} />
        <Route path="/manage_packages" element={<ManagePackages />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/user_management" element={<ManageUser />} />
        <Route path="/manage_tour" element={<ManageTours />} />
        <Route path="/add_tour" element={<AddTour />} />
        <Route path="/book_tour" element={<BookTour />} />
        <Route path="/edit_tour" element={<EditTour />} />
        <Route path="/delete_tour" element={<DeleteTour />} />
        <Route path="/update_tour" element={<UpdateTour />} />
        <Route path="/view_tours" element={<ViewTour />} />
        <Route path="/summary" element={<OrderSummaryPage />} />
        <Route path="/history" element={<BookingHistory />} />
        <Route path="/account_info" element={<Account_info />} />
        <Route path="/payments" element={<PaymentHistory />} />

        {/* Admin */}
        {/* <Route path="/admin/dashboard/:admin_id" element={<AdminDashboard />} /> */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/management" element={<AdminManage />} />
        <Route path="/verify/payment" element={<VerifyPayment />} />

        {/* Personal */}
        <Route path="/personal/registration" element={<PersonalRegister />} />
        <Route path="/account_management" element={<Account_management />} />

        {/* Business */}
        <Route path="/business/registration" element={<BusinessRegister />} />
        <Route path="/business/management" element={<BusinessManagement />} />

        {/* Booking & Payment */}
        <Route path="/book_confirmation" element={<BookConfirmation />} />
        <Route path="/payment_confirmation" element={<PaymentConfirmation />} />
        <Route path="/feedback_form" element={<FeedbackForm />} />
        <Route path="/feedback_management" element={<ManageFeedback />} />
        <Route path="/verify_payment" element={<VerifyPayment />} />
        <Route path="/view_booking" element={<ViewBookings />} />
        <Route path="/ManageDiscount" element={<ManageDiscount />} />
        <Route path="/AddDiscount" element={<AddDiscount />} />
        <Route path="/EditDiscount" element={<EditDiscount />} />

        {/* Other */}
        <Route path="/map" element={<Map />} />
        <Route path="/forgot" element={<ForgotPassword />} />

        {/* 404 fallback */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
