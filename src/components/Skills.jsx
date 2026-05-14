import React from "react";
import "./Skills.css"; 

export const Skills = () => {
  const frontend = [
    "React.js",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Redux",
    "HTML",
    "CSS",
    "Tailwind CSS",
  ];
  const backend = ["Python", "Django", "Node.js", "MySQL", "MongoDB"];
  const tools = ["Git", "VS Code", "Postman"];

  return (
    <section id="skills" className="skills-section">
      <h3 className="skills-title">Skills</h3>
      <div className="skills-grid">
        <div className="skills-card">
          <h4 className="skills-category">Frontend</h4>
          <p>{frontend.join(", ")}</p>
        </div>
        <div className="skills-card">
          <h4 className="skills-category">Backend</h4>
          <p>{backend.join(", ")}</p>
        </div>
        <div className="skills-card">
          <h4 className="skills-category">Tools</h4>
          <p>{tools.join(", ")}</p>
        </div>
      </div>
    </section>
  );
};
