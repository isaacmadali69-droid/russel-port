import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  const footerStyle = {
    padding: "1.5rem",
    background: "linear-gradient(to right, #0b0f19, #141a26)",
    color: "#aeb8d9",
    textAlign: "center",
    marginTop: "3rem",
    borderTop: "1px solid rgba(200, 220, 255, 0.1)",
    boxShadow: "0 -2px 10px rgba(180, 200, 255, 0.1)",
  };

  const textStyle = {
    margin: 0,
    fontSize: "0.9rem",
    color: "#cdd4ff",
    textShadow: "0 0 6px rgba(200,220,255,0.4)",
  };

  return (
    <footer style={footerStyle}>
      <div>
        <p style={textStyle}>© {year} Russel Morente. All rights reserved.</p>
      </div>
    </footer>
  );
}
