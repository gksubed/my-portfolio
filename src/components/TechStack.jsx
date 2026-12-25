import React from "react";

function TechStack() {
  const techGroups = [
    {
      title: "Frontend Development",
      technologies: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap"],
    },
    {
      title: "Backend Development",
      technologies: ["PHP", "Laravel", "REST APIs"],
    },
    {
      title: "Database & Development Tools",
      technologies: ["MySQL", "MariaDB", "Git", "GitHub"],
    },
  ];

  return (
    <section id="skills" className="tech-stack-section">
      <div className="container">
        <h2>Technologies</h2>

        <p className="tech-stack-intro">Technologies and tools I work with.</p>

        <div className="tech-stack-grid">
          {techGroups.map((group) => (
            <div className="tech-card" key={group.title}>
              <h3>{group.title}</h3>

              <div className="tech-card-tags">
                {group.technologies.map((technology) => (
                  <span className="tech-tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
