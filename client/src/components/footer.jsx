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
        <div className="w-full relative z-10 overflow-hidden -mb-[120px] bg-[var(--color-quaternary)]">
          <div className="aspect-[5/1] w-full overflow-hidden">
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

      <footer className="bg-[var(--color-primary)] text-[var(--color-tertiary)] relative overflow-hidden z-10">
        {!bare && (
          <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
            
            {/* Column 1: Explore Borneo */}
            <div>
              <h3 className="text-base font-semibold text-[var(--color-secondary)] mb-3">{t("explore_borneo") || "Explore Borneo"}</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/borneo" className="hover:text-[var(--color-quaternary-medium)]">{t("overview")}</a></li>
                <li><a href="/blogs" className="hover:text-[var(--color-quaternary-medium)]">{t("blogs")}</a></li>
              </ul>
            </div>

            {/* Column 2: Travel Options */}
            <div>
              <h3 className="text-base font-semibold text-[var(--color-secondary)] mb-3">{t("travel_options") || "Travel Options"}</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/deals" className="hover:text-[var(--color-quaternary-medium)]">{t("deals")}</a></li>
                <li><a href="/packages" className="hover:text-[var(--color-quaternary-medium)]">{t("packages")}</a></li>
                <li><a href="/business/registration" className="hover:text-[var(--color-quaternary-medium)]">{t("business")}</a></li>
              </ul>
            </div>

            {/* Column 3: Support */}
            <div>
              <h3 className="text-base font-semibold text-[var(--color-secondary)] mb-3">{t("support")}</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/us" className="hover:text-[var(--color-quaternary-medium)]">{t("abt")}</a></li>
                <li><a href="/FAQs" className="hover:text-[var(--color-quaternary-medium)]">{t("faqs")}</a></li>
              </ul>
            </div>

            {/* Column 4: Legal */}
            <div>
              <h3 className="text-base font-semibold text-[var(--color-secondary)] mb-3">{t("legal")}</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/tnc" className="hover:text-[var(--color-quaternary-medium)]">{t("tnc")}</a></li>
                <li><a href="/cancellation-policy" className="hover:text-[var(--color-quaternary-medium)]">{t("cancellation")}</a></li>
                <li><a href="/privacy-policy" className="hover:text-[var(--color-quaternary-medium)]">{t("privacy")}</a></li>
              </ul>
            </div>

            {/* Column 5: Follow Us */}
            <div>
              <h3 className="text-base font-semibold text-[var(--color-secondary)] mb-3">{t("follow")}</h3>
              <div className="flex flex-wrap items-center gap-4 text-xl text-[var(--color-tertiary)]">
                <a href="https://facebook.com/" aria-label="Facebook" className="hover:text-[var(--color-quaternary-medium)]" target="_blank" rel="noopener noreferrer">
                  <FaFacebook />
                </a>
                <a href="https://twitter.com/" aria-label="Twitter" className="hover:text-[var(--color-quaternary-medium)]" target="_blank" rel="noopener noreferrer">
                  <FaTwitter />
                </a>
                <a href="https://instagram.com/leejessica1001_" aria-label="Instagram" className="hover:text-[var(--color-quaternary-medium)]" target="_blank" rel="noopener noreferrer">
                  <FaInstagram />
                </a>
                <a href="https://youtube.com/" aria-label="YouTube" className="hover:text-[var(--color-quaternary-medium)]" target="_blank" rel="noopener noreferrer">
                  <FaYoutube />
                </a>
                <a href="https://wa.me/0128488264" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-quaternary-medium)]">
                  <FaWhatsapp />
                </a>
                <a href="https://www.linkedin.com/in/jsiica05/" aria-label="LinkedIn" className="hover:text-[var(--color-quaternary-medium)]" target="_blank" rel="noopener noreferrer">
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Footer */}
        <div className="text-center text-sm sm:text-base text-[var(--color-tertiary)] py-4 border-t border-[var(--color-royal)]">
          &copy; {new Date().getFullYear()}{" "}
          <a href="/" className="hover:text-[var(--color-secondary)] font-medium">Borneo Bliss</a>. {t("all_rights_reserved") || "All rights reserved."}
        </div>
      </footer>
    </>
  );
};

export default Footer;