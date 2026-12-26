import React from "react";
import portfolio from "../config/portfolio";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Hi, I'm GK {portfolio.name} Subedi</h1>

        <h2>{portfolio.title}</h2>

        <p>
          I build responsive web applications and practical digital solutions
          using modern frontend and backend technologies.
        </p>

        <a href="#contact" className="btn">
          Get In Touch
        </a>
      </div>
    </section>
  );
}

export default Hero;
