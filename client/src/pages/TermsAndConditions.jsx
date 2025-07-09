import Header from "../components/header";
import Footer from "../components/footer";
import { useTranslation } from "react-i18next";
import data from "../data";
import {
  FaRegFileAlt,
  FaMoneyCheckAlt,
  FaGlobeAsia,
  FaUserShield,
  FaPassport,
  FaUmbrellaBeach
} from "react-icons/fa";

// Mapping icon name strings to actual components
const iconMap = {
  FaRegFileAlt,
  FaMoneyCheckAlt,
  FaGlobeAsia,
  FaUserShield,
  FaPassport,
  FaUmbrellaBeach
};

export default function TermsAndConditions() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || "en";
  const terms = data[lang]?.terms || data.en.terms;

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-6 py-20 md:px-16 text-gray-800 font-sans">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-extrabold text-blue-900 mb-4">{t("tnc")}</h1>
          <p className="text-lg text-gray-600 max-w-xl whitespace-nowrap">
            Understand your rights, responsibilities, and the policies that guide your Borneo Bliss adventure.
          </p>
        </div>

        {/* Terms Cards */}
        <div className="grid gap-10 md:grid-cols-2">
          {terms.map((term, index) => {
            const Icon = iconMap[term.icon];
            return (
              <div
                key={index}
                className="bg-white/70 backdrop-blur-md border border-blue-100 shadow-lg rounded-2xl p-6 md:p-8 space-y-4 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-4">
                  {Icon && <Icon className="text-2xl text-blue-800" />}
                  <h2 className="text-xl font-semibold text-blue-800">{term.title}</h2>
                </div>
                <p className="text-gray-700 text-sm">{term.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 mt-16 pt-6">
          Questions? <span className="text-blue-700 font-medium">Contact our support team</span> — we're here to help.
        </div>
      </div>
      <Footer bare />
    </div>
  );
}