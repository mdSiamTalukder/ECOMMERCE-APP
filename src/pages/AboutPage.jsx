import { NavLink } from "react-router-dom";
import "./AboutPage.css";

const AboutPage = () => {
  return (
    <main className="about-page">

      {/* =========================
          Page Hero
      ========================= */}

      <section className="about-page-hero">
        <div className="about-page-container">

          <span className="about-page-label">
            ABOUT OUR INSTITUTE
          </span>

          <h1>
            Empowering Students,
            <span>Building Futures</span>
          </h1>

          <p>
            Discover our mission, values, and commitment
            to providing quality education and practical
            skills for every student.
          </p>

          <div className="about-page-breadcrumb">
            <NavLink to="/">
              Home
            </NavLink>

            <span> / </span>

            <span>About</span>
          </div>

        </div>
      </section>


      {/* =========================
          About Institute
      ========================= */}

      <section className="about-page-intro">
        <div className="about-page-container about-page-intro-grid">

          <div className="about-page-visual">

            <div className="about-page-image">
              🎓
            </div>

            <div className="about-page-experience">
              <strong>15+</strong>
              <span>Years of Excellence</span>
            </div>

          </div>


          <div className="about-page-content">

            <span className="about-page-label">
              WHO WE ARE
            </span>

            <h2>
              More Than Education.
              <span>A Path to Success.</span>
            </h2>

            <p>
              Our institute is dedicated to providing
              students with quality education, practical
              knowledge, and the confidence they need to
              build successful careers.
            </p>

            <p>
              We combine experienced teachers, modern
              learning methods, and practical projects to
              create an engaging environment where students
              can develop both technical and professional
              skills.
            </p>

            <div className="about-page-features">

              <div className="about-page-feature">
                <span>✓</span>

                <div>
                  <strong>
                    Experienced Teachers
                  </strong>

                  <p>
                    Learn from skilled and dedicated
                    instructors.
                  </p>
                </div>
              </div>


              <div className="about-page-feature">
                <span>✓</span>

                <div>
                  <strong>
                    Practical Learning
                  </strong>

                  <p>
                    Build skills through real-world
                    projects and practice.
                  </p>
                </div>
              </div>


              <div className="about-page-feature">
                <span>✓</span>

                <div>
                  <strong>
                    Career Focused
                  </strong>

                  <p>
                    Develop skills that prepare you for
                    professional opportunities.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =========================
          Mission & Vision
      ========================= */}

      <section className="about-page-purpose">
        <div className="about-page-container">

          <div className="about-page-section-header">

            <span className="about-page-label">
              OUR PURPOSE
            </span>

            <h2>
              Mission & <span>Vision</span>
            </h2>

            <p>
              Our goal is to make learning practical,
              meaningful, and career-focused.
            </p>

          </div>


          <div className="about-page-purpose-grid">

            <article className="about-page-purpose-card">

              <div className="about-page-icon">
                🎯
              </div>

              <h3>
                Our Mission
              </h3>

              <p>
                To provide accessible, practical, and
                high-quality education that helps students
                gain valuable skills and achieve their
                career goals.
              </p>

            </article>


            <article className="about-page-purpose-card">

              <div className="about-page-icon">
                🚀
              </div>

              <h3>
                Our Vision
              </h3>

              <p>
                To become a trusted educational institution
                where students gain the knowledge, skills,
                and confidence to succeed in a changing
                world.
              </p>

            </article>

          </div>

        </div>
      </section>


      {/* =========================
          Why Choose Us
      ========================= */}

      <section className="about-page-why">
        <div className="about-page-container">

          <div className="about-page-section-header">

            <span className="about-page-label">
              WHY CHOOSE US
            </span>

            <h2>
              Learn Better.
              <span>Grow Faster.</span>
            </h2>

          </div>


          <div className="about-page-why-grid">

            <article className="about-page-why-card">
              <span>01</span>

              <h3>
                Career Focused
              </h3>

              <p>
                Our programs focus on practical skills
                that can help students prepare for real
                career opportunities.
              </p>
            </article>


            <article className="about-page-why-card">
              <span>02</span>

              <h3>
                Practical Projects
              </h3>

              <p>
                Students learn by building projects and
                solving practical problems.
              </p>
            </article>


            <article className="about-page-why-card">
              <span>03</span>

              <h3>
                Supportive Environment
              </h3>

              <p>
                We create a friendly environment where
                students can learn, ask questions, and
                improve continuously.
              </p>
            </article>


            <article className="about-page-why-card">
              <span>04</span>

              <h3>
                Expert Instructors
              </h3>

              <p>
                Our experienced instructors bring practical
                knowledge into the learning experience.
              </p>
            </article>

          </div>

        </div>
      </section>


      {/* =========================
          Statistics
      ========================= */}

      <section className="about-page-stats">
        <div className="about-page-container about-page-stats-grid">

          <div className="about-page-stat">
            <strong>15+</strong>
            <span>Years Experience</span>
          </div>

          <div className="about-page-stat">
            <strong>5K+</strong>
            <span>Students</span>
          </div>

          <div className="about-page-stat">
            <strong>25+</strong>
            <span>Expert Teachers</span>
          </div>

          <div className="about-page-stat">
            <strong>20+</strong>
            <span>Professional Courses</span>
          </div>

        </div>
      </section>


      {/* =========================
          Call To Action
      ========================= */}

      <section className="about-page-cta">
        <div className="about-page-container">

          <div className="about-page-cta-content">

            <span className="about-page-label">
              START YOUR JOURNEY
            </span>

            <h2>
              Ready to Build Your
              <span>Future?</span>
            </h2>

            <p>
              Explore our courses and start developing
              the skills you need for your dream career.
            </p>

            <div className="about-page-cta-actions">

              <NavLink
                to="/courses"
                className="about-page-primary-btn"
              >
                Explore Courses
              </NavLink>

              <NavLink
                to="/contact"
                className="about-page-secondary-btn"
              >
                Contact Us
              </NavLink>

            </div>

          </div>

        </div>
      </section>

    </main>
  );
};

export default AboutPage;