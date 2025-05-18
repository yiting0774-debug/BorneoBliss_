import React from "react";
import { useTranslation } from "react-i18next";

export default function SubscribeNewsletter() {
  const { t } = useTranslation();
  return (
    <div className="w-full px-4 md:px-24 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between p-6 md:p-10 gap-6">
            {/* Left Heading */}
            <div className="text-left w-full md:w-1/3">
                <h3 className="text-xl font-bold">
                    {t("subscribe")}<br />{t("newsletter")}
                </h3>
            </div>

            {/* Right Form Area */}
            <div className="w-full md:w-2/3">
                <p className="text-sm text-gray-600 mb-2">
                    Be informed about Borneo as a travel destination.
                </p>
                <form className="flex flex-col sm:flex-row gap-2 mt-2">
                    <input 
                        type="email" 
                        placeholder="E-mail"
                        className="border border-gray-300 rounded px-4 py-2 w-full sm:w-auto"
                    />
                    <button 
                        type="submit" 
                        className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
                    >
                        {t("subscribe").toUpperCase()}
                    </button>
                </form>
            </div>
        </div>
    </div>
  );
}