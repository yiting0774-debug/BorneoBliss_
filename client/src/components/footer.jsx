import React from "react";
import {
  FaFacebook,
  FaLinkedin,
  FaTwitter,
  FaWhatsapp,
  FaYoutube,
  FaInstagram
} from "react-icons/fa";
import Logo from "../assets/Logo.png";
import { useTranslation } from "react-i18next";

const Footer = ({ bare = false }) => {
  const { t } = useTranslation();
  return (
    <div className="bg-[#FFFFF7] w-full">
      {!bare && (
        <div className="flex flex-wrap justify-center gap-10 px-6 py-10">
          {/* Column 0: Logo / Images */}
          <div className="flex flex-col gap-2 min-w-[150px]">
            <img src={Logo} alt="Logo" className="w-20 h-20 object-contain" />
            <img src={Logo} alt="Image" className="w-20 h-20 object-contain" />
            <img src={Logo} alt="Image" className="w-20 h-20 object-contain" />
            <img src={Logo} alt="Image" className="w-20 h-20 object-contain" />
          </div>

          {/* Column 1: More About Borneo */}
          <div className="min-w-[150px]">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">{t("more_about")}</h3>
            <ul className="space-y-1 text-xs text-gray-600">
              <li><a href="*">{t("overview")}</a></li>
              <li><a href="*">{t("edu")}</a></li>
              <li><a href="*">{t("healthcare")}</a></li>
              <li><a href="*">{t("nomad")}</a></li>
            </ul>
          </div>

          {/* Column 2: Deals & Packages */}
          <div className="min-w-[150px]">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">{`${t("deals")} & ${t("packages")}`}</h3>
            <ul className="space-y-1 text-xs text-gray-600">
              <li><a href="/deals-packages">{t("deals")}</a></li>
              <li><a href="/deals-packages">{t("packages")}</a></li>
              <li><a href="/business/registration">{t("business")}</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div className="min-w-[150px]">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">{t("contact")}</h3>
            <ul className="space-y-1 text-xs text-gray-600">
              <li><a href="*">{t("address")}</a></li>
              <li><a href="*">{t("enquiries")}</a></li>
            </ul>
          </div>

          {/* Column 4: Hyperlink */}
          <div className="min-w-[150px]">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">{t("link")}</h3>
            <ul className="space-y-1 text-xs text-gray-600">
              <li><a href="*">{t("corporate_web")}</a></li>
            </ul>
          </div>

          {/* Column 5: Others + Socials */}
          <div className="min-w-[150px]">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">{t("others")}</h3>
            <ul className="space-y-1 text-xs text-gray-600">
              <li><a href="*">{t("alert")}</a></li>
              <li><a href="*">{t("disclaimer")}</a></li>
              <li><a href="*">{t("tou")}</a></li>
            </ul>

            <div className="mt-4">
              <h3 className="text-sm font-semibold text-gray-800 mb-2">{t("follow")}</h3>
              <div className="flex gap-3 text-gray-600 text-lg">
                <a href="*"><FaFacebook className="hover:text-gray-800" /></a>
                <a href="*"><FaTwitter className="hover:text-gray-800" /></a>
                <a href="*"><FaInstagram className="hover:text-gray-800" /></a>
                <a href="*"><FaYoutube className="hover:text-gray-800" /></a>
                <a href="*"><FaWhatsapp className="hover:text-gray-800" /></a>
                <a href="*"><FaLinkedin className="hover:text-gray-800" /></a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Footer */}
      <div className="text-center text-md text-gray-500 py-4">
        &copy; {new Date().getFullYear()}{" "}
        <a href="/">  Borneo Bliss</a>. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;