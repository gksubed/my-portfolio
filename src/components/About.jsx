import React from "react";
import profilePhoto from "../assets/images/deep-transparent.png";

function About() {
  // const skills = [
  //   "HTML5",
  //   "CSS3",
  //   "JavaScript",
  //   "React",
  //   "PHP",
  //   "Laravel",
  //   "Bootstrap",
  //   "MySQL",
  //   "MariaDB",
  //   "REST APIs",
  //   "Git",
  //   "GitHub",
  // ];

  const education = [
    {
      qualification: "ICT50220 Diploma of Information Technology",
      specialisation: "Back End Web Development",
      institution: "North Metropolitan TAFE",
      period: "July 2026 - December 2026",
    },
    {
      qualification: "Diploma of Information Technology",
      specialisation: "Front End Web Development",
      institution: "North Metropolitan TAFE",
      period: "July 2025 - June 2026",
    },
    {
      qualification: "Certificate IV in Information Technology",
      specialisation: "Web Development",
      institution: "North Metropolitan TAFE",
      period: "July 2024 - June 2025",
    },
    {
      qualification:
        "Certificate III in Information Technology (Cyber Security)",
      specialisation: "Cyber Security",
      institution: "North Metropolitan TAFE",
      period: "Feb 2024 - June 2024",
    },
  ];

  return (
    <section id="about">
      <div className="container">
        <h2>About Me</h2>

        <div className="about-content">
          <img
            src={profilePhoto}
            alt="Deepak - Web Developer"
            className="profile-img"
          />

          <div>
            <h3>Web Developer | Laravel & React</h3>

            <p>
              I'm a web developer focused on building responsive, user-friendly
              web applications. My development interests include frontend and
              backend technologies, particularly React, JavaScript, PHP and
              Laravel.
            </p>

            <p>
              Through my studies and practical projects, I've developed skills
              in web application development, database design, and building
              solutions to real-world problems.
            </p>

            {/* <div className="skills" id="skills">
              <h3>Skills & Technologies</h3>

              {skills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div> */}
          </div>
        </div>

        <div className="education">
          <h3>Education</h3>

          {education.map((item, index) => (
            <div className="education-item" key={index}>
              <h4>{item.qualification}</h4>
              <p>{item.specialisation}</p>
              <p>{item.institution}</p>
              <small>{item.period}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
