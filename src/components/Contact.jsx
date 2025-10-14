import React from "react";

export default function Contact() {
  const sectionStyle = {
    padding: "4rem 2rem",
    background: "linear-gradient(to right, #0b0f19, #141a26)",
    borderRadius: "16px",
    boxShadow: "0 0 20px rgba(180, 200, 255, 0.1)",
    color: "#e0e6f5",
    margin: "3rem auto",
    maxWidth: "800px",
    textAlign: "center",
  };

  const headingStyle = {
    fontSize: "2rem",
    marginBottom: "1rem",
    color: "#cdd4ff",
    textShadow: "0 0 10px rgba(180, 200, 255, 0.4)",
  };

  const linkContainerStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "1.5rem",
    margin: "1rem 0",
  };

  const linkStyle = {
    color: "#aeb8d9",
    textDecoration: "none",
    fontWeight: "bold",
    transition: "color 0.3s ease, text-shadow 0.3s ease",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    marginTop: "1.5rem",
  };

  const inputStyle = {
    padding: "0.75rem",
    borderRadius: "8px",
    border: "1px solid #2a3142",
    background: "#1b2233",
    color: "#e0e6f5",
    fontSize: "1rem",
  };

  const textareaStyle = {
    ...inputStyle,
    resize: "none",
  };

  const buttonStyle = {
    padding: "0.75rem",
    borderRadius: "8px",
    border: "none",
    background: "#4a5dff",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background 0.3s ease, box-shadow 0.3s ease",
  };

  return (
    <section id="contact" style={sectionStyle}>
      <h2 style={headingStyle}>Contact</h2>
      <p>Connect with me:</p>

      <div style={linkContainerStyle}>
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noreferrer"
          style={linkStyle}
          onMouseOver={(e) => {
            e.currentTarget.style.color = "#cdd4ff";
            e.currentTarget.style.textShadow = "0 0 10px rgba(200,220,255,0.6)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.color = "#aeb8d9";
            e.currentTarget.style.textShadow = "none";
          }}
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noreferrer"
          style={linkStyle}
          onMouseOver={(e) => {
            e.currentTarget.style.color = "#cdd4ff";
            e.currentTarget.style.textShadow = "0 0 10px rgba(200,220,255,0.6)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.color = "#aeb8d9";
            e.currentTarget.style.textShadow = "none";
          }}
        >
          LinkedIn
        </a>
        <a
          href="mailto:you@example.com"
          style={linkStyle}
          onMouseOver={(e) => {
            e.currentTarget.style.color = "#cdd4ff";
            e.currentTarget.style.textShadow = "0 0 10px rgba(200,220,255,0.6)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.color = "#aeb8d9";
            e.currentTarget.style.textShadow = "none";
          }}
        >
          Email
        </a>
      </div>

      <p style={{ marginTop: 16 }}>Or send a quick message:</p>

      <form
        action="https://formspree.io/f/YOUR_FORM_ID"
        method="POST"
        style={formStyle}
      >
        <input
          name="name"
          type="text"
          placeholder="Your name"
          required
          style={inputStyle}
        />
        <input
          name="email"
          type="email"
          placeholder="you@example.com"
          required
          style={inputStyle}
        />
        <textarea
          name="message"
          rows="4"
          placeholder="Hi! I’d like to talk about..."
          required
          style={textareaStyle}
        />
        <button
          type="submit"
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
          Send
        </button>
      </form>
    </section>
  );
}
