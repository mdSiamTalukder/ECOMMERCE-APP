import { NavLink } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">

          <NavLink
            to="/"
            className="footer-logo"
          >
            <span className="footer-logo-icon">
              🎓
            </span>

            <span>
              Edu<span>Institute</span>
            </span>
          </NavLink>

          <p>
            Empowering students with quality education,
            practical skills and the confidence to build
            a successful future.
          </p>

          <div className="footer-socials">

            <a href="#" aria-label="Facebook">
              f
            </a>

            <a href="#" aria-label="LinkedIn">
              in
            </a>

            <a href="#" aria-label="Instagram">
              ◎
            </a>

            <a href="#" aria-label="YouTube">
              ▶
            </a>

          </div>

        </div>


        {/* Quick Links */}
        <div className="footer-column">

          <h3>
            Quick Links
          </h3>

          <ul>

            <li>
              <NavLink to="/">
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/about">
                About Us
              </NavLink>
            </li>

            <li>
              <NavLink to="/courses">
                Courses
              </NavLink>
            </li>

            <li>
              <NavLink to="/teachers">
                Teachers
              </NavLink>
            </li>

            <li>
              <NavLink to="/notices">
                Notices
              </NavLink>
            </li>

          </ul>

        </div>


        {/* Courses */}
       {/* Courses */}
<div className="footer-column">

  <h3>
    Popular Courses
  </h3>

  <ul>

    <li>
      <NavLink to="/courses#web-development">
        Web Development
      </NavLink>
    </li>

    <li>
      <NavLink to="/courses#app-development">
        App Development
      </NavLink>
    </li>

    <li>
      <NavLink to="/courses#graphic-design">
        Graphic Design
      </NavLink>
    </li>

    <li>
      <NavLink to="/courses#digital-marketing">
        Digital Marketing
      </NavLink>
    </li>

    <li>
      <NavLink to="/courses#ai-and-machine-learning">
        AI & Machine Learning
      </NavLink>
    </li>

  </ul>

</div>

        {/* Contact */}
        <div className="footer-column footer-contact">

          <h3>
            Contact Us
          </h3>

          <div className="contact-item">

            <span>📍</span>

            <p>
              Dhaka, Bangladesh
            </p>

          </div>

          <div className="contact-item">

            <span>📞</span>

            <p>
              +880 1624-433357
            </p>

          </div>

          <div className="contact-item">

            <span>✉️</span>

            <p>
              info@eduinstitute.com
            </p>

          </div>

        </div>

      </div>


      {/* Bottom */}
      <div className="footer-bottom">

        <div className="footer-bottom-container">

          <p>
            © 2026 EduInstitute. All rights reserved.
          </p>

          <div>

            <NavLink to="/privacy">
              Privacy Policy
            </NavLink>

            <NavLink to="/terms">
              Terms & Conditions
            </NavLink>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;