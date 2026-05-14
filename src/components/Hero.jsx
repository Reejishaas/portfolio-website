import React from "react";
import "./Hero.css"; 

export const Hero = () => {
  return (
    <section className="hero-section">
      <h2 className="hero-title">Hi, I'm Reejisha 👋</h2>
      <p className="hero-description">
        A passionate <b>Frontend Developer</b> specializing in React.js,
        Next.js, and Tailwind CSS. I love building responsive, user-friendly,
        and high-performance web applications.
      </p>
      <div className="hero-buttons">
        <a
          href="mailto:reejsihasreenivasan94@gmail.com"
          className="btn btn-primary"
        >
          Hire Me
        </a>
        <a
          href="https://drive.google.com/uc?export=download&id=1ZRkWtdQotkjbXphBq9GdVb0au6BxBf_r"
          className="btn btn-outline"
          download
        >
          Download Resume
        </a>
      </div>
    </section>
  );
};
