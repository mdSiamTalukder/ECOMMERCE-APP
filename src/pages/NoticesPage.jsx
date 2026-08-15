import { useState } from "react";
import "./NoticesPage.css";

const NoticesPage = () => {

  const [selectedNotice, setSelectedNotice] = useState(null);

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

  return (
    <main className="notices-page">

      {/* Hero */}
      <section className="notices-page-hero">

        <div className="notices-page-hero-content">

          <span className="notices-page-label">
            NOTICE BOARD
          </span>

          <h1>
            Latest
            <span> Updates & Notices</span>
          </h1>

          <p>
            Stay updated with the latest announcements,
            academic information and important news from
            EduInstitute.
          </p>

        </div>

      </section>


      {/* Notices Section */}
      <section className="notices-page-section">

        <div className="notices-page-header">

          <span className="notices-page-small-title">
            IMPORTANT INFORMATION
          </span>

          <h2>
            All Notices
          </h2>

          <p>
            Find all the latest announcements, academic
            updates, events and important information here.
          </p>

        </div>


        {/* Notices List */}
        <div className="notices-page-list">

          {notices.map((notice) => (

            <article
              className={`notices-page-card ${
                notice.important ? "important" : ""
              }`}
              key={notice.id}
            >

              {/* Date */}
              <div className="notices-page-date">

                <strong>
                  {notice.date.split(" ")[1].replace(",", "")}
                </strong>

                <span>
                  {notice.date.split(" ")[0]}
                </span>

              </div>


              {/* Content */}
              <div className="notices-page-content">

                <div className="notices-page-meta">

                  <span className="notices-page-category">
                    {notice.category}
                  </span>

                  {notice.important && (
                    <span className="notices-page-important">
                      Important
                    </span>
                  )}

                </div>

                <h3>
                  {notice.title}
                </h3>

                <p>
                  {notice.description}
                </p>

              </div>


              {/* Read More */}
              <button
                type="button"
                className="notices-page-link"
                onClick={() => setSelectedNotice(notice)}
              >
                Read More
                <span>→</span>
              </button>

            </article>

          ))}

        </div>


        {/* Notice Details */}
        {selectedNotice && (

          <div className="notice-details">

            <div className="notice-details-card">

              <button
                type="button"
                className="notice-close"
                onClick={() => setSelectedNotice(null)}
              >
                ×
              </button>

              <div className="notice-details-meta">

                <span className="notice-details-category">
                  {selectedNotice.category}
                </span>

                {selectedNotice.important && (
                  <span className="notice-details-important">
                    Important
                  </span>
                )}

              </div>

              <h2>
                {selectedNotice.title}
              </h2>

              <span className="notice-details-date">
                Published: {selectedNotice.date}
              </span>

              <p>
                {selectedNotice.description}
              </p>

              <p>
                Please stay updated with the latest information
                from EduInstitute. For any questions or additional
                information, please contact our administration team.
              </p>

            </div>

          </div>

        )}

      </section>

    </main>
  );
};

export default NoticesPage;