import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <NavLink
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
        >
          <span className="logo-icon">🎓</span>

          <div>
            <strong>EduTech</strong>
            <small>Institute</small>
          </div>
        </NavLink>


        {/* Mobile Menu Button */}
        <button
          type="button"
          className={`navbar-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>


        {/* Navigation */}
        <div className={`navbar-links ${menuOpen ? "show" : ""}`}>

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={closeMenu}
          >
            About
          </NavLink>

          <NavLink
            to="/courses"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={closeMenu}
          >
            Courses
          </NavLink>

          <NavLink
            to="/teachers"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={closeMenu}
          >
            Teachers
          </NavLink>

          <NavLink
            to="/notices"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={closeMenu}
          >
            Notices
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={closeMenu}
          >
            Contact
          </NavLink>

          {/* Mobile Admission */}
          <NavLink
            to="/contact"
            className="navbar-mobile-cta"
            onClick={closeMenu}
          >
            Admission
          </NavLink>

        </div>


        {/* Desktop CTA */}
        <NavLink
          to="/contact"
          className="navbar-cta"
        >
          Admission
        </NavLink>

      </div>
    </nav>
  );
};

export default Navbar;