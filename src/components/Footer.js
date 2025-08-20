import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="luxury-footer">
      <div className="footer-container">
        <p>© {new Date().getFullYear()} Aryan Patel — All Rights Reserved</p>
        <ul className="footer-links">
          <li><a href="https://www.linkedin.com/in/aryan-patel-5651291b1" target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href="https://github.com/AryanPatel1705" target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href="mailto:aynptl007@gmail.com">Email</a></li>
        </ul>
      </div>
    </footer>
  );
}
