import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import Header from "../components/header";
import Footer from "../components/footer";
import data from "../data";

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(null);
  const { i18n, t } = useTranslation();

  const currentLang = i18n.language || "en";
  const faqs = data[currentLang]?.faq || data.en.faq;

  const description = faqs[0]?.description;
  const faqList = faqs.slice(1);

  const toggle = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 px-6 py-16 md:px-28 text-gray-800">
        <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-3xl p-8 md:p-16 space-y-12 border border-blue-100">
          <div className="text-center space-y-3">
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 tracking-tight drop-shadow">
              {t("faqs")}
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              {description}
            </p>
          </div>

          <div className="space-y-6">
            {faqList.map((item, index) => (
              <div
                key={index}
                className="bg-blue-50 rounded-xl shadow-sm p-6 transition duration-200 hover:shadow-md"
              >
                <button
                  className="flex justify-between items-center w-full text-left"
                  onClick={() => toggle(index)}
                >
                  <h2 className="text-lg md:text-xl font-semibold text-blue-800">
                    {item.question}
                  </h2>
                  <FaChevronDown
                    className={`transition-transform duration-300 text-blue-600 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <p className="mt-4 text-gray-700 text-sm md:text-base leading-relaxed">
                    {item.answer}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="pt-10 text-center text-sm text-gray-500 border-t">
            {t("still_have_questions")}{" "}
            <span className="text-blue-700 font-semibold underline underline-offset-2 cursor-pointer hover:text-blue-900">
              {t("contact_our_team")}
            </span>{" "}
            — {t("we_are_happy_to_help")}
          </div>
        </div>
      </div>
      <Footer bare />
    </div>
  );
}