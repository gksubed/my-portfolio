import React, { useState } from "react";
import portfolio from "../config/portfolio";
import logo from "../assets/images/deepak-logo-design1000.png";

function Footer() {
  const [copied, setCopied] = useState(false);

  const currentYear = new Date().getFullYear();

  const copyEmail = async () => {
    if (!portfolio.email) return;

    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
    } catch (error) {
      console.error("Unable to copy email:", error);
      setCopied(false);
    }
  };

  const quickLinks = [
    { label: "Projects", id: "projects" },
    { label: "Skills", id: "skills" },
    { label: "About", id: "about" },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <a href="#home" className="footer-logo">
          <img src={logo} alt={`${portfolio.name} logo`} />
          <span>{portfolio.name}</span>
        </a>

        <p>{portfolio.title}</p>
      </div>
      <div className="footer-container">
        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul className="footer-links">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social and Contact */}
        <div className="footer-section">
          <h3>Social & Code Profiles</h3>

          <ul className="footer-links">
            {portfolio.github && (
              <li>
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </li>
            )}

            {portfolio.linkedin && (
              <li>
                <a
                  href={portfolio.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
              </li>
            )}

            {portfolio.email && (
              <li>
                <a href={`mailto:${portfolio.email}`}>Email</a>

                <button
                  className="copy-email-btn"
                  onClick={copyEmail}
                  type="button"
                >
                  {copied ? "Copied ✓" : "Copy Email"}
                </button>
              </li>
            )}
          </ul>
        </div>

        {/* Tech Credit */}
        <div className="footer-section footer-credit">
          <h3>Technology</h3>
          <p>Portfolio built with React. Showcasing Laravel projects.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {currentYear} {portfolio.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
