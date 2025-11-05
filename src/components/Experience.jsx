import React from "react";
import "./Experience.css"; 

export const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <h3 className="experience-title">Work Experience</h3>
      <div className="experience-container">
        <div className="experience-card">
          <h4 className="experience-role">
            Software Engineer | Market Simplified India Ltd, Chennai (Oct 2023 –
            May 2025)
          </h4>
          <ul className="experience-list">
            <li>
              Designed and optimised key modules for Axis Mutual Fund, improving
              app performance and reducing UI load time.
            </li>
            <li>
              Built and maintained reusable React components across multiple
              modules (folio creation, Instant Pay, Portfolio, SWP, STP,
              Schemes, and Knowledge Centre).
            </li>
            <li>
              Collaborated with design and QA teams to enhance user experience.
            </li>
          </ul>
        </div>

        <div className="experience-card">
          <h4 className="experience-role">
            Software Developer | Fliptango Global Solutions, Kochi (Jun 2017 –
            Feb 2018)
          </h4>
          <ul className="experience-list">
            <li>
              Created interactive web modules using Django, JavaScript, and jQuery, ensuring responsive layouts and clean UI.
            </li>
            <li>
              Improved website performance and enhanced usability through front-end optimisation and code restructuring.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
