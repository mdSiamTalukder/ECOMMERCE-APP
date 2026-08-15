import { NavLink } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <span className="hero-badge">
            Excellence in Education
          </span>

          <h1>
            Empowering Students
            <span>Through Quality Education</span>
          </h1>

          <p>
            We provide quality education, practical skills,
            and a supportive learning environment to help
            students build a successful future.
          </p>

          {/* Buttons */}
          <div className="hero-actions">

            <NavLink
              to="/courses"
              className="hero-primary-btn"
            >
              Explore Courses
            </NavLink>

            <NavLink
              to="/about"
              className="hero-secondary-btn"
            >
              Learn More
            </NavLink>

          </div>

          {/* Trust Info */}
          <div className="hero-stats">

            <div className="hero-stat">
              <strong>15+</strong>
              <span>Years Experience</span>
            </div>

            <div className="hero-stat">
              <strong>5K+</strong>
              <span>Students</span>
            </div>

            <div className="hero-stat">
              <strong>25+</strong>
              <span>Expert Teachers</span>
            </div>

          </div>

        </div>

        {/* Right Visual */}
        <div className="hero-visual">

          <div className="hero-image-card">

            <div className="hero-image-placeholder">
              🎓
            </div>

            <div className="hero-floating-card">

              <span className="floating-icon">
                ✓
              </span>

              <div>
                <strong>Quality Education</strong>
                <small>Building Better Futures</small>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;