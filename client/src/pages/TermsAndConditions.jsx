<<<<<<< Updated upstream
import Header from "../components/header";
import Footer from "../components/footer";
=======
>>>>>>> Stashed changes
import { motion } from "framer-motion";
import { FaRegFileAlt, FaMoneyCheckAlt, FaGlobeAsia, FaUserShield, FaPassport, FaUmbrellaBeach } from "react-icons/fa";

const terms = [
  {
    icon: <FaRegFileAlt className="text-2xl text-blue-800" />,
    title: "Agreement to Terms",
    desc: "By using our website and services, you agree to abide by our Terms & Conditions. This agreement governs your experience with Borneo Bliss."
  },
  {
    icon: <FaMoneyCheckAlt className="text-2xl text-blue-800" />,
    title: "Booking & Payment",
    desc: "Full payment is required upon booking. Remaining balance must be paid 14 days before departure. Payments are accepted via credit card, bank transfer, or PayPal."
  },
  {
    icon: <FaGlobeAsia className="text-2xl text-blue-800" />,
    title: "Pricing Policy",
    desc: "Prices are quoted in MYR and may vary due to taxes or exchange rates. Once fully paid, your rate is locked."
  },
  {
    icon: <FaUserShield className="text-2xl text-blue-800" />,
    title: "Third-Party Responsibility",
    desc: "We act as agents for accommodations and services. We are not liable for any third-party issues or disruptions."
  },
  {
    icon: <FaPassport className="text-2xl text-blue-800" />,
    title: "Travel Documentation",
    desc: "It is your responsibility to obtain valid passports, visas, and vaccinations as required by the destination country."
  },
  {
    icon: <FaUmbrellaBeach className="text-2xl text-blue-800" />,
    title: "Travel Insurance",
    desc: "Comprehensive travel insurance is strongly recommended to cover medical emergencies, trip cancellations, or lost belongings."
  },
];

export default function TermsAndConditions() {
  return (
<<<<<<< Updated upstream
            <div>
        <Header />
=======
>>>>>>> Stashed changes
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-6 py-20 md:px-16 text-gray-800 font-sans">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <h1 className="text-5xl font-extrabold text-blue-900 mb-4">Terms & Conditions</h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          Understand your rights, responsibilities, and the policies that guide your Borneo Bliss adventure.
        </p>
      </motion.div>

      {/* Terms Cards */}
      <div className="grid gap-10 md:grid-cols-2">
        {terms.map((term, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-white/70 backdrop-blur-md border border-blue-100 shadow-lg rounded-2xl p-6 md:p-8 space-y-4 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center gap-4">
              {term.icon}
              <h2 className="text-xl font-semibold text-blue-800">{term.title}</h2>
            </div>
            <p className="text-gray-700 text-sm">{term.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center text-sm text-gray-500 mt-16 border-t pt-6">
        Questions? <span className="text-blue-700 font-medium">Contact our support team</span> — we're here to help.
      </div>
    </div>
<<<<<<< Updated upstream
    <Footer />
    </div>
=======
>>>>>>> Stashed changes
  );
}
