import React from "react";
import "./Projects.css"; 

const projects = [
  {
    title: "Portfolio Website",
    desc: "Developed a personal portfolio using React.js and CSS to showcase skills and projects.",
    tech: "React.js, CSS",
    link: "https://github.com/Reejisha/portfolio-website",
  },
  {
    title: "Todo App",
    desc: "Created using React and Redux for task management with local storage and clean UI.",
    tech: "React, Redux, CSS",
    link: "https://github.com/Reejisha/todo-app",
  },
  {
    title: "Weather Dashboard",
    desc: "Built using Next.js and OpenWeather API for real-time weather forecasting.",
    tech: "Next.js, API, CSS",
    link: "https://github.com/Reejisha/weather-dashboard",
  },
];

export const Projects = () => (
  <section id="projects" className="projects-section">
    <h3 className="projects-title">GitHub Projects</h3>
    <div className="projects-grid">
      {projects.map((p, i) => (
        <div key={i} className="project-card">
          <h4 className="project-title">{p.title}</h4>
          <p className="project-desc">{p.desc}</p>
          <p className="project-tech">{p.tech}</p>
          <a
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="project-link"
          >
            View on GitHub →
          </a>
        </div>
      ))}
    </div>
  </section>
);
