import React from "react";
import {
  FaFacebook,
  FaLinkedin,
  FaTwitter,
  FaWhatsapp,
  FaYoutube,
  FaInstagram
} from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-[#FFFFF7] w-full">
      <div className="flex flex-wrap justify-center gap-10 px-6 py-10">
        {/* Column 0: Logo / Images */}
        <div className="flex flex-col gap-2 min-w-[150px]">
          <img src="" alt="Logo" className="w-20 h-20 object-contain" />
          <img src="" alt="Image" className="w-20 h-20 object-contain" />
          <img src="" alt="Image" className="w-20 h-20 object-contain" />
          <img src="" alt="Image" className="w-20 h-20 object-contain" />
        </div>

        {/* Column 1: More About Borneo */}
        <div className="min-w-[150px]">
          <h3 className="text-sm font-semibold text-gray-800 mb-2">More About Borneo</h3>
          <ul className="space-y-1 text-xs text-gray-600">
            <li><a href="*">Overview</a></li>
            <li><a href="*">Education</a></li>
            <li><a href="*">Healthcare</a></li>
            <li><a href="*">Digital Nomad</a></li>
          </ul>
        </div>

        {/* Column 2: Deals & Packages */}
        <div className="min-w-[150px]">
          <h3 className="text-sm font-semibold text-gray-800 mb-2">Deals & Packages</h3>
          <ul className="space-y-1 text-xs text-gray-600">
            <li><a href="/deals-packages">Deals</a></li>
            <li><a href="/deals-packages">Packages</a></li>
            <li><a href="/business/registration">Business</a></li>
          </ul>
        </div>

        {/* Column 3: Contact Us */}
        <div className="min-w-[150px]">
          <h3 className="text-sm font-semibold text-gray-800 mb-2">Contact Us</h3>
          <ul className="space-y-1 text-xs text-gray-600">
            <li><a href="*">Address</a></li>
            <li><a href="*">Enquiries</a></li>
          </ul>
        </div>

        {/* Column 4: Hyperlink */}
        <div className="min-w-[150px]">
          <h3 className="text-sm font-semibold text-gray-800 mb-2">Hyperlink</h3>
          <ul className="space-y-1 text-xs text-gray-600">
            <li><a href="*">Corporate Website</a></li>
          </ul>
        </div>

        {/* Column 5: Others + Socials */}
        <div className="min-w-[150px]">
          <h3 className="text-sm font-semibold text-gray-800 mb-2">Others</h3>
          <ul className="space-y-1 text-xs text-gray-600">
            <li><a href="*">Travel Alert</a></li>
            <li><a href="*">Disclaimer</a></li>
            <li><a href="*">Terms of Use</a></li>
          </ul>

          <div className="mt-4">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">Follow Us</h3>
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

      {/* Bottom Footer */}
      <div className="text-center text-md text-gray-500 py-4">
        &copy; {new Date().getFullYear()}{" "}
        <a href="/">  Borneo Bliss</a>. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
