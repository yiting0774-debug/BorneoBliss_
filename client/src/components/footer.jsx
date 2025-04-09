import React from 'react';
import '../css/footer.css';
import { FaFacebook, FaLinkedin, FaTwitter, FaWhatsapp, FaYoutube, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <div>
      <div className="container">
        {/* Image Grid */}
        <div className="box_img">
          <img src="" alt="Logo" />
          <img src="" alt="Image" />
          <img src="" alt="Image" />
          <img src="" alt="Image" />
        </div>

        {/* Box 1: More About Borneo */}
        <div className="box">
          <h3>More About Borneo</h3>
          <a href="#">
            <p>Overview</p>
          </a>
          <a href="#">
            <p>Education</p>
          </a>
          <a href="#">
            <p>Healthcare</p>
          </a>
          <a href="#">
            <p>Digital Nomad</p>
          </a>
        </div>

        {/* Box 2: Deals & Packages */}
        <div className="box">
          <h3>Deals & Packages</h3>
          <a href="#">
            <p>Deals</p>
          </a>
          <a href="#">
            <p>Packages</p>
          </a>
          <a href="#">
            <p>Business</p>
          </a>
        </div>

        {/* Box 3: Contact Us */}
        <div className="box">
          <h3>Contact Us</h3>
          <a href="#">
            <p>Address</p>
          </a>
          <a href="#">
            <p>Enquiries</p>
          </a>
        </div>

        {/* Box 4: Hyperlink */}
        <div className="box">
          <h3>Hyperlink</h3>
          <a href="#">
            <p>Corporate Website</p>
          </a>
        </div>

        {/* Box 5: Others */}
        <div className="box">
          <h3>Others</h3>
          <a href="#">
            <p>Travel Alert</p>
          </a>
          <a href="#">
            <p>Disclaimer</p>
          </a>
          <a href="#">
            <p>Terms of Use</p>
          </a>
          <FaFacebook />
          <FaTwitter />
          <FaInstagram />
          <FaYoutube />
          <FaWhatsapp />
          <FaLinkedin />
        </div>
      </div>

      {/* Footer */}
      <div className="footer">
        <p>&copy; {new Date().getFullYear()} Borneo Bliss. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
