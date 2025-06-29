import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
<<<<<<< Updated upstream
import Header from "../components/header";
import Footer from "../components/footer";
=======
>>>>>>> Stashed changes

const faqs = [
  {
    question: "Do I need to purchase travel insurance?",
    answer:
      "Yes. While it is not mandatory for all packages, we strongly recommend purchasing comprehensive travel insurance to protect yourself against medical emergencies, cancellations, or lost baggage.",
  },
  {
    question: "Can I customize a tour?",
    answer:
      "Absolutely. We offer tailor-made itineraries to suit your interests, schedule, and group size. Contact us to start building your personalized adventure.",
  },
  {
    question: "Is airport pickup included in the package?",
    answer:
      "Most of our packages include airport transfers. Please refer to the individual tour descriptions or reach out to us for confirmation.",
  },
  {
    question: "What happens in case of bad weather?",
    answer:
      "Your safety is our priority. In the event of extreme weather conditions, certain activities may be rescheduled or replaced with safer alternatives. We appreciate your flexibility and understanding.",
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
<<<<<<< Updated upstream
            <div>
            <Header />
=======
>>>>>>> Stashed changes
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 px-6 py-12 md:px-24 text-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto bg-white shadow-xl rounded-3xl p-8 md:p-14 space-y-10"
      >
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-blue-700">FAQs</h1>
          <p className="text-md text-gray-600">
            Got questions? Here are some of the most common ones we hear.
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b pb-4 cursor-pointer"
              onClick={() => toggle(index)}
            >
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-medium text-blue-800">
                  {faq.question}
                </h2>
                <ChevronDown
                  className={`transition-transform duration-300 text-blue-600 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </div>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 text-gray-700"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="border-t pt-6 text-sm text-gray-500">
          Still have questions? <span className="text-blue-700 font-semibold">Contact our team</span> — we're happy to help!
        </div>
      </motion.div>
<<<<<<< Updated upstream
      </div>
    <Footer />
=======
>>>>>>> Stashed changes
    </div>
  );
}
