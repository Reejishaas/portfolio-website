import React from "react";
import "./Header.css"; 

export const Header = () => {
  return (
    <header className="header">
      <h1 className="logo">Reejisha A S</h1>
      <nav className="nav">
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
};