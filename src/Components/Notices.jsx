import { NavLink } from "react-router-dom";
import "./Notices.css";

const notices = [
  {
    id: 1,
    title: "Admission Is Now Open",
    description:
      "Admission is now open for our new academic session. Apply early to secure your preferred course.",
    date: "Aug 10, 2026",
    category: "Admission",
    important: true,
  },
  {
    id: 2,
    title: "New Web Development Batch",
    description:
      "A new Web Development batch will begin soon. Registration is currently available.",
    date: "Aug 07, 2026",
    category: "Course",
    important: false,
  },
  {
    id: 3,
    title: "Student Orientation Program",
    description:
      "New students are invited to attend the orientation program before the start of classes.",
    date: "Aug 04, 2026",
    category: "Event",
    important: false,
  },
  {
    id: 4,
    title: "Monthly Assessment Schedule",
    description:
      "The monthly assessment schedule has been published. Students are requested to check the details.",
    date: "Aug 01, 2026",
    category: "Academic",
    important: false,
  },
];

const Notices = () => {
  return (
    <section className="notices">
      <div className="notices-container">

        {/* Section Header */}
        <div className="notices-header">

          <div>
            <span className="notices-label">
              NOTICE BOARD
            </span>

            <h2>
              Latest
              <span>Updates & Notices</span>
            </h2>
          </div>

          <p>
            Stay updated with the latest announcements,
            academic information and important news.
          </p>

        </div>

        {/* Notices */}
        <div className="notices-list">

          {notices.map((notice) => (
            <article
              className={`notice-card ${
                notice.important ? "important" : ""
              }`}
              key={notice.id}
            >

              {/* Date */}
              <div className="notice-date">
                <strong>
                  {notice.date.split(" ")[1].replace(",", "")}
                </strong>

                <span>
                  {notice.date.split(" ")[0]}
                </span>
              </div>

              {/* Content */}
              <div className="notice-content">

                <div className="notice-meta">

                  <span className="notice-category">
                    {notice.category}
                  </span>

                  {notice.important && (
                    <span className="notice-important">
                      Important
                    </span>
                  )}

                </div>

                <h3>{notice.title}</h3>

                <p>
                  {notice.description}
                </p>

              </div>

              {/* Action */}
              <NavLink
                to="/notices"
                className="notice-link"
              >
                View Notice
                <span>→</span>
              </NavLink>

            </article>
          ))}

        </div>

        {/* View All */}
        <div className="notices-footer">

          <NavLink
            to="/notices"
            className="notices-button"
          >
            View All Notices
            <span>→</span>
          </NavLink>

        </div>

      </div>
    </section>
  );
};

export default Notices;