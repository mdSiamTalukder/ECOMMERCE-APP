import Contact from "../Components/Contact";
import "./ContactPage.css";

const ContactPage = () => {
  return (
    <main className="contact-page">

      {/* Hero */}
      <section className="contact-page-hero">

        <div className="contact-page-hero-content">

          <span className="contact-page-label">
            GET IN TOUCH
          </span>

          <h1>
            Contact
            <span> EduInstitute</span>
          </h1>

          <p>
            Have a question about our courses, admission,
            or learning programs? We're here to help.
          </p>

        </div>

      </section>

      {/* Contact Section */}
      <Contact />

    </main>
  );
};

export default ContactPage;