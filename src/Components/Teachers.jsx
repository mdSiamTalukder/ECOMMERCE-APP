import { NavLink } from "react-router-dom";
import "./Teachers.css";

const teachers = [
  {
    id: 1,
    name: "Dr. Sarah Ahmed",
    role: "Senior Web Development Instructor",
    subject: "Web Development",
    experience: "8+ Years Experience",
    image: "👩‍💻",
  },
  {
    id: 2,
    name: "Md. Rahim Khan",
    role: "Software Development Instructor",
    subject: "Programming",
    experience: "7+ Years Experience",
    image: "👨‍💻",
  },
  {
    id: 3,
    name: "Nusrat Jahan",
    role: "Graphic Design Instructor",
    subject: "Graphic Design",
    experience: "6+ Years Experience",
    image: "👩‍🎨",
  },
  {
    id: 4,
    name: "Tanvir Hasan",
    role: "Digital Marketing Instructor",
    subject: "Digital Marketing",
    experience: "5+ Years Experience",
    image: "👨‍🏫",
  },
];

const Teachers = () => {
  return (
    <section className="teachers">
      <div className="teachers-container">

        {/* Section Header */}
        <div className="teachers-header">

          <span className="teachers-label">
            OUR INSTRUCTORS
          </span>

          <h2>
            Learn From
            <span>Expert Teachers</span>
          </h2>

          <p>
            Meet our experienced instructors who are
            dedicated to helping students develop practical
            skills and achieve their career goals.
          </p>

        </div>

        {/* Teacher Cards */}
        <div className="teachers-grid">

          {teachers.map((teacher) => (
            <article
              className="teacher-card"
              key={teacher.id}
            >

              {/* Teacher Image */}
              <div className="teacher-image">
                <span>{teacher.image}</span>
              </div>

              {/* Teacher Content */}
              <div className="teacher-content">

                <span className="teacher-subject">
                  {teacher.subject}
                </span>

                <h3>{teacher.name}</h3>

                <p className="teacher-role">
                  {teacher.role}
                </p>

                <div className="teacher-experience">
                  {teacher.experience}
                </div>

                {/* Footer */}
                <div className="teacher-footer">

                  <button
                    className="teacher-social"
                    type="button"
                    aria-label={`${teacher.name} LinkedIn`}
                  >
                    in
                  </button>

                  <button
                    className="teacher-social"
                    type="button"
                    aria-label={`${teacher.name} Facebook`}
                  >
                    f
                  </button>

                  <NavLink
                    to="/teachers"
                    className="teacher-profile"
                  >
                    Profile →
                  </NavLink>

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* View All */}
        <div className="teachers-action">

          <NavLink
            to="/teachers"
            className="teachers-button"
          >
            Meet All Teachers
            <span>→</span>
          </NavLink>

        </div>

      </div>
    </section>
  );
};

export default Teachers;