import React from "react";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "BOOM Radio Website",
      category: "WordPress Website Development",
      description:
        "A website redesign and development project focused on creating a responsive online presence for BOOM Radio, featuring radio shows, podcasts and station information.",
      tech: ["WordPress", "PHP", "HTML", "CSS", "Responsive Web Design"],
      status: "Completed Academic Project",
      link: "https://boomradio.com.au/",
    },
    {
      id: 2,
      title: "FIFA World Cup 2026 Analysis",
      category: "Data Analysis & Machine Learning",
      description:
        "A Python-based project exploring FIFA World Cup 2026 data, team statistics, player information and match prediction features using Jupyter Notebook.",
      tech: [
        "Python",
        "Jupyter Notebook",
        "Pandas",
        "Data Analysis",
        "Machine Learning",
      ],
      status: "Academic Project",
      link: "https://github.com/gksubed/fifa-world-cup-data-analysis.git",
    },
    {
      id: 3,
      title: "BN Australia",
      category: "Full-Stack Web Application",
      description:
        "A business directory platform designed to connect communities, businesses and opportunities across Australia. Includes business registration, category management, submission workflows and administrator approval.",
      tech: ["Laravel", "PHP", "React", "Inertia.js", "MariaDB", "Bootstrap"],
      status: "In Development",
    },
  ];

  return (
    <section id="projects">
      <div className="container">
        <h2>My Projects</h2>

        <p className="projects-intro">
          Here are some projects that demonstrate my development skills and
          practical learning experience.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-info">
                <span className="project-category">{project.category}</span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  <span className="project-status">{project.status}</span>

                  {project.link && (
                    <a
                      href={project.link}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Project ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
