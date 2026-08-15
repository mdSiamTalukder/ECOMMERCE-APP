import { NavLink } from "react-router-dom"
import "./About.css"


const About = () => {
  return (
    <section className="about">
      <div className="about-container">
        {/* Image/ Visual */}
        <div className="about-visual">
          <div className="about-image">
                        🎓

          </div>

          <div className="about-experience">
            <strong>15+</strong>
            <span>Year of Excellence</span>
          </div>
        </div>

        {/* Content */}
        <div className="about-content">
          <span className="section-label">
            ABOUT OUR INSTITUTE
          </span>

          <h2>
            Building Skills.
            <span>Shaping </span>
          </h2>

          <p>
            Our institute is committed to providing quality
            education and practical skills that prepare
            students for successful careers.
          </p>

           <p>
            With experienced teachers, modern learning
            facilities, and a student-focused environment,
            we help learners develop the knowledge and
            confidence they need to succeed.
          </p>

          {/* Features */}

                <div className="about-features">
                  <div className="about-feature">
                      <span>✓</span>
                      <div>
                <strong>Experienced Teachers</strong>
                <p>
                  Learn from skilled and dedicated educators.
                </p>
              </div>
                  </div>

                    <div className="about-feature">
                      <span>✓</span>
                      <div>
                        <strong>Practical Learning</strong>
                        <p>Develop real-world technical skills</p>
                      </div>
                    </div>

                </div>

                <NavLink to="/about"
                className="about-button">
                  Discover More
                </NavLink>

        </div>
      </div>
    </section>
  )
}

export default About