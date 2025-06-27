import React from "react";
import {
  FaFacebook,
  FaLinkedin,
  FaTwitter,
  FaWhatsapp,
  FaYoutube,
  FaInstagram
} from "react-icons/fa";
import { useTranslation } from "react-i18next";
import city from "../assets/city.png";

const Footer = ({ bare = false }) => {
  const { t } = useTranslation();

  return (
    <>
      {!bare && (
        <div className="w-full relative z-10 overflow-hidden -mb-[120px]">
          <div className="aspect-[3/1] md:aspect-[3/2] lg:aspect-[5/2] w-full overflow-hidden">
            <div
              className="w-full h-full bg-[var(--color-primary)]"
              style={{
                WebkitMaskImage: `url(${city})`,
                WebkitMaskRepeat: 'no-repeat',
                WebkitMaskSize: 'cover',
                WebkitMaskPosition: 'top',
                maskImage: `url(${city})`,
                maskRepeat: 'no-repeat',
                maskSize: 'cover',
                maskPosition: 'top',
              }}
            />
          </div>
        </div>
      )}

      <div className="bg-[var(--color-tertiary)] w-full relative overflow-hidden">
        {!bare && (
          <div className="flex flex-wrap justify-center gap-10 px-6 py-10 pt-28 z-10 relative">
            {/* Column 1: More About Borneo */}
            <div className="min-w-[150px]">
              <h3 className="text-base font-semibold text-gray-800 mb-2">{t("more_about")}</h3>
              <ul className="space-y-1 text-sm text-[var(--color-accent)]">
                <li><a href="*" className="hover:text-[var(--color-primary)]">{t("overview")}</a></li>
                <li><a href="*" className="hover:text-[var(--color-primary)]">{t("edu")}</a></li>
                <li><a href="*" className="hover:text-[var(--color-primary)]">{t("healthcare")}</a></li>
                <li><a href="*" className="hover:text-[var(--color-primary)]">{t("nomad")}</a></li>
              </ul>
            </div>

            {/* Column 2: Deals & Packages */}
            <div className="min-w-[150px]">
              <h3 className="text-base font-semibold text-gray-800 mb-2">{`${t("deals")} & ${t("packages")}`}</h3>
              <ul className="space-y-1 text-sm text-[var(--color-accent)]">
                <li><a href="/deals" className="hover:text-[var(--color-primary)]">{t("deals")}</a></li>
                <li><a href="/packages" className="hover:text-[var(--color-primary)]">{t("packages")}</a></li>
                <li><a href="/business/registration" className="hover:text-[var(--color-primary)]">{t("business")}</a></li>
              </ul>
            </div>

            {/* Column 3: Contact Us */}
            <div className="min-w-[150px]">
              <h3 className="text-base font-semibold text-gray-800 mb-2">{t("contact")}</h3>
              <ul className="space-y-1 text-sm text-[var(--color-accent)]">
                <li><a href="*" className="hover:text-[var(--color-primary)]">{t("address")}</a></li>
                <li><a href="*" className="hover:text-[var(--color-primary)]">{t("enquiries")}</a></li>
              </ul>
            </div>

            {/* Column 4: Hyperlink */}
            <div className="min-w-[150px]">
              <h3 className="text-base font-semibold text-gray-800 mb-2">{t("link")}</h3>
              <ul className="space-y-1 text-sm text-[var(--color-accent)]">
                <li><a href="/business/registration" className="hover:text-[var(--color-primary)]">{t("Register As Business")}</a></li>
              </ul>
            </div>

            {/* Column 5: Others + Socials */}
            <div className="min-w-[150px]">
              <h3 className="text-base font-semibold text-gray-800 mb-2">{t("others")}</h3>
              <ul className="space-y-1 text-sm text-[var(--color-accent)]">
                <li><a href="/AboutUs" className="hover:text-[var(--color-primary)]">{t("About Us")}</a></li>
                <li><a href="/FAQs" className="hover:text-[var(--color-primary)]">{t("FAQs")}</a></li>
                <li><a href="/TermsAndConditions" className="hover:text-[var(--color-primary)]">{t("Terms And Conditions")}</a></li>
                <li><a href="/CancellationPolicy" className="hover:text-[var(--color-primary)]">{t("Cancellation Policy")}</a></li>
                <li><a href="/privacyPolicy" className="hover:text-[var(--color-primary)]">{t("Privacy Policy")}</a></li>
              </ul>

              <div className="mt-4">
                <h3 className="text-base font-semibold text-gray-800 mb-2">{t("follow")}</h3>
                <div className="flex gap-3 text-gray-600 text-xl">
                  <a href="*"><FaFacebook className="hover:text-[var(--color-primary)]" /></a>
                  <a href="*"><FaTwitter className="hover:text-[var(--color-primary)]" /></a>
                  <a href="*"><FaInstagram className="hover:text-[var(--color-primary)]" /></a>
                  <a href="*"><FaYoutube className="hover:text-[var(--color-primary)]" /></a>
                  <a href="*"><FaWhatsapp className="hover:text-[var(--color-primary)]" /></a>
                  <a href="*"><FaLinkedin className="hover:text-[var(--color-primary)]" /></a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Footer */}
        <div className="text-center text-base text-gray-500 py-4 bg-[var(--color-tertiary)] z-10 relative">
          &copy; {new Date().getFullYear()}{" "}
          <a href="/" className="hover:text-[var(--color-primary)]">Borneo Bliss</a>. All rights reserved.
        </div>
      </div>
    </>
  );
};

export default Footer;