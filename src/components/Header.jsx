import React from "react";

export default function Header() {
  const headerStyle = {
    padding: "4rem 2rem",
    background: "linear-gradient(to right, #0b0f19, #141a26)",
    textAlign: "center",
    color: "#e0e6f5",
    boxShadow: "0 4px 20px rgba(180, 200, 255, 0.1)",
    borderBottom: "1px solid rgba(200, 220, 255, 0.1)",
  };

  const titleStyle = {
    fontSize: "2.8rem",
    margin: "0 0 1rem 0",
    color: "#cdd4ff",
    textShadow: "0 0 12px rgba(200,220,255,0.6)",
    fontWeight: "bold",
  };

  const subStyle = {
    fontSize: "1.2rem",
    marginBottom: "2rem",
    color: "#aeb8d9",
    textShadow: "0 0 6px rgba(200,220,255,0.3)",
  };

  const buttonStyle = {
    display: "inline-block",
    padding: "0.75rem 1.5rem",
    background: "#4a5dff",
    color: "#fff",
    borderRadius: "8px",
    fontWeight: "bold",
    textDecoration: "none",
    transition: "background 0.3s ease, box-shadow 0.3s ease",
  };

  return (
    <header id="header" style={headerStyle}>
      <div>
        <h1 style={titleStyle}>RUSSEL MORENTE</h1>
        <p style={subStyle}>BSIT Student</p>
        <a
          href="#contact"
          style={buttonStyle}
          onMouseOver={(e) => {
            e.currentTarget.style.background = "#6a7dff";
            e.currentTarget.style.boxShadow =
              "0 0 15px rgba(200,220,255,0.6)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "#4a5dff";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          Contact Me
        </a>
      </div>
    </header>
  );
}
