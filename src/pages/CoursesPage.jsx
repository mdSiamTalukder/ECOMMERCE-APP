import { NavLink } from "react-router-dom";
import "./CoursesPage.css";


const CoursesPage = () => {

  const courses = [
  {
    id: 1,
    icon: "💻",
    title: "Web Development",
    description:
      "Learn HTML, CSS, JavaScript, React and modern web development.",
    duration: "6 Months",
    students: "120+ Students",
    level: "Beginner",
  },
  {
    id: 2,
    icon: "📱",
    title: "App Development",
    description:
      "Build modern mobile applications and develop practical app development skills.",
    duration: "6 Months",
    students: "90+ Students",
    level: "Intermediate",
  },
  {
    id: 3,
    icon: "🎨",
    title: "Graphic Design",
    description:
      "Learn professional design principles and create creative digital designs.",
    duration: "4 Months",
    students: "150+ Students",
    level: "Beginner",
  },
  {
    id: 4,
    icon: "📊",
    title: "Digital Marketing",
    description:
      "Learn SEO, social media marketing, content strategy and analytics.",
    duration: "4 Months",
    students: "100+ Students",
    level: "Beginner",
  },
  {
    id: 5,
    icon: "🗄️",
    title: "Database Management",
    description:
      "Learn SQL, database design and modern database management systems.",
    duration: "5 Months",
    students: "75+ Students",
    level: "Intermediate",
  },
  {
    id: 6,
    icon: "🤖",
    title: "AI & Machine Learning",
    description:
      "Explore artificial intelligence and machine learning fundamentals.",
    duration: "8 Months",
    students: "60+ Students",
    level: "Advanced",
  },
];

  return (
    <main className="courses-page">
        {/* Page hero */}
        <section className="courses-page-hero">
            <div className="courses-page-hero-container">
              <span className="courses-page-label">
                OUR PROGRAMS
              </span>

              <h1>
                Explore Our 
                <span>Professional Courses</span>

                <p>
            Develop practical skills with industry-focused
            courses designed to prepare you for your career.
          </p>
              </h1>
            </div>
        </section>
        {/* Courses */}
        <section className="all-courses">
              <div className="all-courses-container">

                <div className="all-courses-header">
                  <div>
                    <span className="section-label">
                      LEARNING PROGRAM 
                    </span>
                    <h2>
                      Choose Your Course 
                    </h2>
                  </div>

                  <p>
              Find the right course and start building
              your future today.
            </p>
                </div>
                <div className="all-courses-grid">

  {courses.map((course) => {

    const courseId = course.title
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/\s+/g, "-");

    return (
      <article
        className="full-course-card"
        key={course.id}
        id={courseId}
      >

        <div className="full-course-top">

          <div className="full-course-icon">
            {course.icon}
          </div>

          <span className="course-level">
            {course.level}
          </span>

        </div>

        <h3>
          {course.title}
        </h3>

        <p>
          {course.description}
        </p>

        <div className="full-course-info">

          <span>
            ⏱ {course.duration}
          </span>

          <span>
            👨‍🎓 {course.students}
          </span>

        </div>

        <NavLink
          to="/contact"
          className="enroll-button"
        >
          Enroll now
          <span>→</span>
        </NavLink>

      </article>
    );
  })}

</div>
              </div>
        </section>

        {/* CTA */}
        <section className="course-cta">
                  <div className="course-cta-container">
                    <div>
                      <span>START YOUR JOURNEY</span>

                      <h2>Ready to Build Your Future</h2>

                      <p>
                        Join our learning community and take the next step toward your career.
                      </p>
                    </div>

                    <NavLink to="/contact"
                    className="cta-button">
                      Contact Us
                    </NavLink>
                  </div>
        </section>
    </main>
  )
}

export default CoursesPage