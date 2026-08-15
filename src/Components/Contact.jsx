import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData({
      ...formData,
      [id]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      setStatus("Please fill in all fields.");
      return;
    }

    setStatus("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="contact">

      <div className="contact-container">

        <div className="contact-header">
          <span className="contact-label">
            GET IN TOUCH
          </span>

          <h2>
            We'd Love To
            <span> Hear From You</span>
          </h2>

          <p>
            Have a question about our courses or need more
            information? Feel free to get in touch with us.
          </p>
        </div>


        {/* Contact Info */}
        <div className="contact-info">

          <h3>Let's Talk</h3>

          <p>
            Our team is always ready to help you with any
            questions about courses, admission, or learning.
          </p>

          <div className="contact-details">

            <div className="contact-item">
              <div className="contact-icon">📍</div>

              <div>
                <h4>Address</h4>
                <p>Dhaka, Bangladesh</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📞</div>

              <div>
                <h4>Phone</h4>
                <p>+880 1624-433357</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">✉️</div>

              <div>
                <h4>Email</h4>
                <p>info@eduinstitute.com</p>
              </div>
            </div>

          </div>

        </div>


        {/* Contact Form */}
        <div className="contact-form-wrapper">

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="name">
                  Your Name
                </label>

                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                />
              </div>


              <div className="form-group">
                <label htmlFor="email">
                  Your Email
                </label>

                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                />
              </div>

            </div>


            <div className="form-group">

              <label htmlFor="subject">
                Subject
              </label>

              <input
                type="text"
                id="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter your subject"
              />

            </div>


            <div className="form-group">

              <label htmlFor="message">
                Message
              </label>

              <textarea
                id="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
              />

            </div>


            <button
              type="submit"
              className="contact-submit"
            >
              Send Message
              <span>→</span>
            </button>


            {status && (
              <p className="contact-status">
                {status}
              </p>
            )}

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;