import React from "react";

const skills = ["JavaScript", "React", "HTML5", "CSS3"];

export default function Skills() {
  const sectionStyle = {
    padding: "4rem 2rem",
    background: "linear-gradient(to right, #0b0f19, #141a26)",
    borderRadius: "16px",
    boxShadow: "0 0 20px rgba(180, 200, 255, 0.1)",
    color: "#e0e6f5",
    margin: "3rem auto",
    maxWidth: "1000px",
    textAlign: "center",
  };

  const headingStyle = {
    fontSize: "2rem",
    marginBottom: "2rem",
    color: "#cdd4ff",
    textShadow: "0 0 10px rgba(180, 200, 255, 0.4)",
  };

  const listStyle = {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "1rem",
  };

  const skillStyle = {
    background: "#1b2233",
    padding: "0.6rem 1.2rem",
    borderRadius: "8px",
    fontSize: "1rem",
    color: "#cdd4ff",
    boxShadow: "0 0 10px rgba(200,220,255,0.3)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "default",
  };

  return (
    <section id="skills" style={sectionStyle}>
      <h2 style={headingStyle}>Skills</h2>
      <div style={listStyle}>
        {skills.map((s) => (
          <span
            key={s}
            style={skillStyle}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.boxShadow =
                "0 0 15px rgba(200,220,255,0.6)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 0 10px rgba(200,220,255,0.3)";
            }}
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}
