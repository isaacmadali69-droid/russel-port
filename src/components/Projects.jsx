import React from "react";

const projects = [
  {
    title: "Website_Project",
    image: "/website.jpg",
    description: "A responsive HTML and CSS design for front-end user.",
  },
  {
    title: "Portfolio_Project",
    image: "/portfolio.png                      ",
    description: "A portfolio web app using components and hooks.",
  },
];

export default function Projects() {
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

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "2rem",
  };

  const cardStyle = {
    background: "#1b2233",
    padding: "1.5rem",
    borderRadius: "12px",
    boxShadow: "0 0 15px rgba(200, 220, 255, 0.1)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const imgStyle = {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "1rem",
    boxShadow: "0 0 12px rgba(200, 220, 255, 0.3)",
  };

  const titleStyle = {
    fontSize: "1.3rem",
    color: "#cdd4ff",
    margin: "0.5rem 0",
    textShadow: "0 0 6px rgba(200,220,255,0.3)",
  };

  const descStyle = {
    fontSize: "1rem",
    color: "#aeb8d9",
    marginBottom: "0",
  };

  return (
    <section id="projects" style={sectionStyle}>
      <h2 style={headingStyle}>Projects</h2>
      <div style={gridStyle}>
        {projects.map((p) => (
          <article
            key={p.title}
            style={cardStyle}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow =
                "0 0 20px rgba(200,220,255,0.4)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 0 15px rgba(200,220,255,0.1)";
            }}
          >
            <img src={p.image} alt={p.title} style={imgStyle} />
            <h3 style={titleStyle}>{p.title}</h3>
            <p style={descStyle}>{p.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
