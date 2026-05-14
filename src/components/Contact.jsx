import React from "react";
import "./Contact.css";

export const Contact = () => (
  <section id="contact" className="contact-section">
    <h3 className="contact-title">Contact</h3>

    <p className="contact-text">
      Let's connect for opportunities or collaborations!
    </p>

    <div className="contact-links">
      <a
        href="mailto:reejsihasreenivasan94@gmail.com"
        className="contact-button"
      >
        Email Me
      </a>

      <a href="tel:+919876543210" className="contact-button">
        Call Me
      </a>

      <a
        href="https://www.linkedin.com/in/reejisha-as/"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-button"
      >
        LinkedIn
      </a>
    </div>
  </section>
);
