import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h2 className="footer-logo">
            Explore<span>India</span>
          </h2>

          <p>
            Discover India's incredible destinations,
            rich culture, beautiful landscapes and
            unforgettable travel experiences.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/packages">Tour Packages</Link>
          <Link to="/favorites">Favorites</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-section">
          <h3>Popular Destinations</h3>

          <Link to="/destinations">Goa</Link>
          <Link to="/destinations">Manali</Link>
          <Link to="/destinations">Kashmir</Link>
          <Link to="/destinations">Kerala</Link>
          <Link to="/destinations">Jaipur</Link>
        </div>

        <div className="footer-section">
          <h3>About This Project</h3>

          <p>Smart Travel & Tourism Portal</p>
          <p>React Frontend Application</p>
          <p>Technosignia Internship 2026</p>
          <p>Developed by Samiksha Gaikwad</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Explore India.
          All rights reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;