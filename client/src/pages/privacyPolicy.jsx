<<<<<<< Updated upstream
import Header from "../components/header";
import Footer from "../components/footer";
=======
>>>>>>> Stashed changes
import { motion } from "framer-motion";
import { ShieldCheck, MailOpen, LockKeyhole } from "lucide-react";

export default function privacyPolicy() {
  return (
<<<<<<< Updated upstream
            <div>
        <Header />
=======
>>>>>>> Stashed changes
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 px-6 py-12 md:px-24 text-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto bg-white shadow-xl rounded-3xl p-8 md:p-14 space-y-10"
      >
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-blue-700">Privacy Policy</h1>
          <p className="text-md text-gray-600">
            At <span className="font-semibold text-blue-800">Borneo Bliss</span>, your privacy matters. Here’s how we keep your data safe.
          </p>
        </div>

        <section className="space-y-4">
          <div className="flex items-start gap-4">
            <ShieldCheck className="text-blue-600 mt-1" size={24} />
            <div>
              <h2 className="text-xl font-semibold text-blue-800">What We Collect</h2>
              <p className="text-gray-700">
                When you book a tour or interact with our site, we collect information like your name, contact number, email, passport details, and payment info.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <LockKeyhole className="text-blue-600 mt-1" size={24} />
            <div>
              <h2 className="text-xl font-semibold text-blue-800">How We Use It</h2>
              <p className="text-gray-700">
                Your data is used only for booking, communication, and delivering your travel experience. Payments are securely encrypted and not stored.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <MailOpen className="text-blue-600 mt-1" size={24} />
            <div>
              <h2 className="text-xl font-semibold text-blue-800">Marketing</h2>
              <p className="text-gray-700">
                Promotional emails are only sent if you opt-in. You can unsubscribe or request data deletion anytime by contacting our support team.
              </p>
            </div>
          </div>
        </section>

        <div className="border-t pt-6 text-sm text-gray-500">
          Last updated: June 27, 2025
        </div>
      </motion.div>
    </div>
<<<<<<< Updated upstream
    <Footer />
    </div>
=======
>>>>>>> Stashed changes
  );
}
