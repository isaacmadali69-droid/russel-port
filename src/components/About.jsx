import React from "react";

export default function About() {
  const containerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "2rem",
    padding: "4rem 2rem",
    background: "linear-gradient(to right, #0b0f19, #141a26)",
    borderRadius: "16px",
    boxShadow: "0 0 20px rgba(180, 200, 255, 0.1)",
    color: "#e0e6f5",
    margin: "3rem auto",
    maxWidth: "1000px",
  };

  const leftStyle = {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  };

  const profilePicStyle = {
    width: "220px",
    height: "220px",
    objectFit: "cover",
    borderRadius: "50%",
    border: "4px solid #c0c8ff",
    boxShadow: "0 0 20px rgba(200, 220, 255, 0.5)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const rightStyle = {
    flex: 2,
  };

  const headingStyle = {
    fontSize: "2rem",
    marginBottom: "1rem",
    color: "#cdd4ff",
    textShadow: "0 0 10px rgba(180, 200, 255, 0.4)",
  };

  const paragraphStyle = {
    lineHeight: "1.8",
    marginBottom: "1rem",
    color: "#aeb8d9",
  };

  return (
    <section id="about" style={containerStyle}>
      <div style={leftStyle}>
        <img
          src="/russel.jpg"
          alt="Russel Morente"
          style={profilePicStyle}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow =
              "0 0 30px rgba(200, 220, 255, 0.8)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow =
              "0 0 20px rgba(200, 220, 255, 0.5)";
          }}
        />
      </div>
      <div style={rightStyle}>
        <h2 style={headingStyle}>About Me</h2>
        <p style={paragraphStyle}>
          Hi — I’m <strong>Russel Morente</strong>, an aspiring developer who has
          faced many challenges while working on this portfolio project. The
          journey was not easy, but it has taught me resilience, problem-solving,
          and the importance of pushing through difficulties.
        </p>
        <p style={paragraphStyle}>
          Every section of this site represents hours of learning, debugging, and
          adapting to new tools and concepts. It’s more than just a portfolio —
          it’s proof of my determination to grow and improve as a developer.
        </p>
      </div>
    </section>
  );
}
