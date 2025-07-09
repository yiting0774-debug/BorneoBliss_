import Header from "../components/header";
import Footer from "../components/footer";
import { useTranslation } from "react-i18next";
import data from "../data";

import {
  FaCalendarTimes,
  FaRegSmileBeam,
  FaPlaneSlash,
  FaExclamationTriangle,
} from "react-icons/fa";

// Icon name-to-component mapping
const iconMap = {
  FaCalendarTimes,
  FaRegSmileBeam,
  FaPlaneSlash,
  FaExclamationTriangle,
};

export default function CancellationPolicy() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || "en";
  const policies = data[lang]?.policies || data.en.policies;

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-6 py-20 md:px-16 text-gray-800 font-sans">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 transition-opacity duration-700 ease-out opacity-100 translate-y-0">
          <h1 className="text-5xl font-extrabold text-blue-900 mb-4">
            {t("cnrp")}
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto whitespace-nowrap">
            {t("dec.cnrp")}
          </p>
        </div>

        {/* Policy Cards */}
        <div className="grid gap-10 md:grid-cols-2">
          {policies.map((policy, index) => {
            const Icon = iconMap[policy.icon];
            return (
              <div
                key={index}
                className="bg-white/70 backdrop-blur-md border border-blue-100 shadow-lg rounded-2xl p-6 md:p-8 space-y-4 hover:shadow-xl transform transition duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center gap-4">
                  {Icon && <Icon className="text-2xl text-blue-800" />}
                  <h2 className="text-xl font-semibold text-blue-800">
                    {policy.title}
                  </h2>
                </div>
                <p className="text-gray-700 text-sm whitespace-pre-line">
                  {policy.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 mt-16 pt-6">
          {t("still_have_questions")}{" "}
          <span className="text-blue-700 font-medium">
            {t("reach_our_team")}
          </span>
          .
        </div>
      </div>
      <Footer bare />
    </div>
  );
}