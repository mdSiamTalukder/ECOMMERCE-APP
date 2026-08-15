import { NavLink } from "react-router-dom";
import "./TeacherPage.css"

const TeachersPage = () => {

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
  {
    id: 5,
    name: "Ayesha Rahman",
    role: "UI/UX Design Instructor",
    subject: "UI/UX Design",
    experience: "6+ Years Experience",
    image: "👩‍🎨",
  },
  {
    id: 6,
    name: "Imran Hossain",
    role: "AI & Machine Learning Instructor",
    subject: "AI & Machine Learning",
    experience: "7+ Years Experience",
    image: "👨‍🔬",
  },
  {
    id: 7,
    name: "Farhan Karim",
    role: "Mobile App Development Instructor",
    subject: "App Development",
    experience: "5+ Years Experience",
    image: "👨‍💻",
  },
  {
    id: 8,
    name: "Sadia Islam",
    role: "Cyber Security Instructor",
    subject: "Cyber Security",
    experience: "6+ Years Experience",
    image: "👩‍💻",
  },
];

  return (

    <main className="teachers-page">

      {/* Hero */}
      <section className="teachers-page-hero">

        <div className="teachers-page-hero-content">

          <span className="teachers-page-label">
            OUR INSTRUCTORS
          </span>

          <h1>
            Meet Our
            <span> Expert Teachers </span>
          </h1>

          <p>
            Learn from experienced instructors who are
            dedicated to helping students build practical
            skills and achieve their career goals.
          </p>

        </div>

      </section>


      {/* Teachers */}
      <section className="teachers-page-section">

        <div className="teachers-page-header">

          <span className="teachers-page-small-title">
            OUR TEACHERS
          </span>

          <h2>
            Learn From the Best
          </h2>

          <p>
            Our instructors bring real-world experience,
            knowledge, and passion into every lesson.
          </p>

        </div>


        <div className="teachers-page-grid">

          {teachers.map((teacher) => (

            <article
              className="teachers-page-card"
              key={teacher.id}
            >

              {/* Image */}
              <div className="teachers-page-image">
                <span>{teacher.image}</span>
              </div>


              {/* Content */}
              <div className="teachers-page-content">

                <span className="teachers-page-subject">
                  {teacher.subject}
                </span>

                <h3>
                  {teacher.name}
                </h3>

                <p className="teachers-page-role">
                  {teacher.role}
                </p>

                <div className="teachers-page-experience">
                  {teacher.experience}
                </div>


                {/* Footer */}
                <div className="teachers-page-card-footer">

                  <div className="teachers-page-social">

                    <button
                      type="button"
                      aria-label={`${teacher.name} LinkedIn`}
                    >
                      in
                    </button>

                    <button
                      type="button"
                      aria-label={`${teacher.name} Facebook`}
                    >
                      f
                    </button>

                  </div>

                  <NavLink
                    to="/teachers"
                    className="teachers-page-profile"
                  >
                    Profile →
                  </NavLink>

                </div>

              </div>

            </article>

          ))}

        </div>

      </section>

    </main>
  );
};

export default TeachersPage;