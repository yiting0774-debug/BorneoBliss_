import React from 'react';
import '../css/footer.css';

const Footer = () => {
  return (
    <div>
      <div className="container">
        {/* Image Grid */}
        <div className="box_img">
          <img src="" alt="Image" />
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
          <p>Corporate Website</p>
          <p>eBrochures</p>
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
          <i className="fab fa-facebook"></i>
          <i className="fab fa-twitter"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-youtube"></i>
          <i className="fab fa-whatsapp"></i>
          <i className="fab fa-google"></i>
        </div>
      </div>

      {/* Footer */}
      <div className="footer">
        <p>&copy; 2025 Your Company Name. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
