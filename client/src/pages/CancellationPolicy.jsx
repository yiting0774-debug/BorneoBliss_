<<<<<<< Updated upstream
import Header from "../components/header";
import Footer from "../components/footer";
=======
>>>>>>> Stashed changes
import { motion } from "framer-motion";
import { FaCalendarTimes, FaRegSmileBeam, FaPlaneSlash, FaExclamationTriangle } from "react-icons/fa";

const policies = [
  {
    icon: <FaCalendarTimes className="text-2xl text-blue-800" />,
    title: "Guest Cancellations",
    desc: `• 90% refund for cancellations made 30+ days before departure.\n
• 50% refund for cancellations made 15–29 days prior.\n
• No refund for cancellations within 14 days or no-shows.`,
  },
  {
    icon: <FaRegSmileBeam className="text-2xl text-blue-800" />,
    title: "Operator Cancellations",
    desc: `If Borneo Bliss must cancel a tour due to low participation, natural events, or government restrictions, you’ll receive a full refund or be offered a reschedule — at no additional cost.`,
  },
  {
    icon: <FaPlaneSlash className="text-2xl text-blue-800" />,
    title: "Non-Refundable Items",
    desc: `No refunds for unused portions of tours, such as missed meals, skipped activities, or accommodations not used by the guest.`,
  },
  {
    icon: <FaExclamationTriangle className="text-2xl text-blue-800" />,
    title: "Force Majeure",
    desc: `Refunds are not available for cancellations due to natural disasters, wars, civil unrest, or travel bans imposed by authorities.`,
  },
];

export default function CancellationPolicy() {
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
        <h1 className="text-5xl font-extrabold text-blue-900 mb-4">Cancellation & Refund Policy</h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          We value flexibility. Here’s how cancellations and refunds are handled at Borneo Bliss.
        </p>
      </motion.div>

      {/* Policy Cards */}
      <div className="grid gap-10 md:grid-cols-2">
        {policies.map((policy, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-white/70 backdrop-blur-md border border-blue-100 shadow-lg rounded-2xl p-6 md:p-8 space-y-4 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center gap-4">
              {policy.icon}
              <h2 className="text-xl font-semibold text-blue-800">{policy.title}</h2>
            </div>
            <p className="text-gray-700 text-sm whitespace-pre-line">{policy.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center text-sm text-gray-500 mt-16 border-t pt-6">
        Still have questions? <span className="text-blue-700 font-medium">Reach out to our support team</span>.
      </div>
    </div>
<<<<<<< Updated upstream
    <Footer />
    </div>
=======
>>>>>>> Stashed changes
  );
}
