import { NavLink } from "react-router-dom";
import "./Courses.css"


const courses = [
  {
    id: 1,
    icon: "💻",
    title: "Web Development",
    description:
      "Learn HTML, CSS, JavaScript, React and modern web development.",
    duration: "6 Months",
    students: "120+ Students",
  },
  {
    id: 2,
    icon: "📱",
    title: "App Development",
    description:
      "Build modern and responsive mobile applications with practical projects.",
    duration: "6 Months",
    students: "90+ Students",
  },
  {
    id: 3,
    icon: "🎨",
    title: "Graphic Design",
    description:
      "Develop creative design skills and learn professional design tools.",
    duration: "4 Months",
    students: "150+ Students",
  },
  {
    id: 4,
    icon: "📊",
    title: "Digital Marketing",
    description:
      "Learn SEO, social media marketing, content strategy and analytics.",
    duration: "4 Months",
    students: "100+ Students",
  },
  {
    id: 5,
    icon: "🗄️",
    title: "Database Management",
    description:
      "Learn database concepts, SQL and modern database management.",
    duration: "5 Months",
    students: "75+ Students",
  },
  {
    id: 6,
    icon: "🤖",
    title: "AI & Machine Learning",
    description:
      "Explore artificial intelligence and machine learning fundamentals.",
    duration: "8 Months",
    students: "60+ Students",
  },
];


const Courses = () => {
  return (
    <section className="courses">
      <div>

        {/* Section Header */}
        <div className="courses-header">
          <span className="section-label">
            OUR COURSES
          </span>
          <h2>
            Learn Skills That
            <span>build Your Future</span>
          </h2>

           <p>
            Explore our industry-focused courses designed
            to develop practical skills and prepare you for
            your professional career.
          </p>
        </div>
        {/* Course Card */}
        <div className="courses-grid">
          {
            courses.map((course) =>(
              <article className="course-card"
              key={course.id}>
                  <div className="course-icon">
                    {course.icon}
                  </div>
                  <h3>{course.title}</h3>
                  <p className="course-description">
                    {course.description}
                  </p>

                  <div className="course-info">
                        <span>
                  ⏱ {course.duration}
                </span>

                <span>
                  👨‍🎓 {course.students}
                </span>

                  </div>

                  <NavLink to="/courses"
                  className="course-button">
                    View Course
                  </NavLink>
              </article>
            ))
          }
        </div>
        {/* All Courses Button */}
        <div className="courses-footer">
          <NavLink
            to="/courses"
            className="all-courses-button"
          >
            View All Courses
          </NavLink>
        </div>
      </div> 
    </section>
  )
}

export default Courses