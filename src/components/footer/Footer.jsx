import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      {/* WAVE CURVE */}
      <div className="footer-wave">
        <svg viewBox="0 0 1440 120">
          <path
            fill="#ddf6e4"
            d="M0,64L80,74.7C160,85,320,107,480,96C640,85,800,43,960,32C1120,21,1280,43,1360,53.3L1440,64L1440,0L0,0Z"
          ></path>
        </svg>
      </div>

      <div className="footer-container">
        {/* BRAND */}
        <div className="footer-col">
          <div className="footer-logo">
            <img
              src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1772902942/4096a759-fb39-43de-a6da-bb230f97634c_m9ksda_1_-removebg-preview_xpdgex.png"
              alt="logo"
            />
          </div>

          <p className="footer-text">
            We provide fresh and pure dairy products directly from farms. Enjoy
            high-quality milk, butter, cheese, and other dairy items delivered
            with freshness and care.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* SOCIAL */}
        <div className="footer-col">
          <h3>Follow Us</h3>

          <div className="social-links">
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaFacebook />
            </a>
            <a href="#">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h3>Contact</h3>
          <p>Email: support@milkhub.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Fresh Dairy Farm, India</p>
        </div>
      </div>

      <div className="footer-bottom">© 2026 MilkHub. All rights reserved.</div>
    </footer>
  );
}

export default Footer;
