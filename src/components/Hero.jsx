import React from "react";
import "./Hero.css"; 

export const Hero = () => {
  return (
    <section className="hero-section">
      <h2 className="hero-title">Hi, I'm Reejisha 👋</h2>
      <p className="hero-description">
        A passionate <b>Frontend Developer</b> specializing in React.js,
        Next.js, and CSS. I love building responsive, user-friendly, and
        high-performance web applications.
      </p>
      <div className="hero-buttons">
        <a
          href="mailto:reejsihasreenivasan94@gmail.com"
          className="btn btn-primary"
        >
          Hire Me
        </a>
        <a
          href="https://drive.google.com/file/d/1xaJ_ivovjkvUlWtMf41kYyQgMaNwD6pG/view?usp=drive_link"
          className="btn btn-outline"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
};
