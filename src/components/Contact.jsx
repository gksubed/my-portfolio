import React, { useState } from "react";
import portfolio from "../config/portfolio";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    _gotcha: "",
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("https://formspree.io/f/xoewyegd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _replyto: formData.email,
          _subject: formData.subject,
          _gotcha: formData._gotcha,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          _gotcha: "",
        });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <h2>Let's Work Together</h2>

        <div className="contact-intro">
          <p>
            Need a website for your business, want to improve your online
            presence, or looking for support with social media marketing?
          </p>

          <p>
            I can help with website development, responsive web design, website
            improvements and social media support. Whether you have a new
            project, a business idea, a job opportunity or simply want to
            discuss an idea, I'd be happy to hear from you.
          </p>

          <p>Let's connect and explore how we can work together.</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {/* Honeypot field for basic spam detection */}
          <div className="form-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input
              id="contact-website"
              type="text"
              name="_gotcha"
              value={formData._gotcha}
              onChange={handleChange}
              tabIndex="-1"
              autoComplete="off"
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">Your Email</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              maxLength={254}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-subject">How can I help you?</label>
            <select
              id="contact-subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            >
              <option value="">Select an enquiry type</option>
              <option value="Website Development">Website Development</option>
              <option value="Website Design or Improvement">
                Website Design or Improvement
              </option>
              <option value="Social Media Marketing">
                Social Media Marketing
              </option>
              <option value="Job Opportunity">Job Opportunity</option>
              <option value="Collaboration">Collaboration</option>
              <option value="General Enquiry">General Enquiry</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me a little about your project or enquiry..."
              value={formData.message}
              onChange={handleChange}
              rows={6}
              maxLength={5000}
              required
            />
          </div>

          <button
            type="submit"
            className="btn"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p className="form-success" role="status" aria-live="polite">
              Thank you! Your message has been sent successfully.
            </p>
          )}

          {status === "error" && (
            <p className="form-error" role="alert">
              Sorry, something went wrong. Please try again.
            </p>
          )}
        </form>

        <div className="contact-social">
          <p>You can also find me on:</p>

          <a href={portfolio.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>

          <a
            href={portfolio.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
