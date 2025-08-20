import React from "react";
import { motion } from "framer-motion";

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
    >
      <h3 className="proj-title">{project.title}</h3>
      <p className="muted">{project.subtitle}</p>
      <ul className="proj-bullets">
        {project.bullets.map((b, i) => (<li key={i}>{b}</li>))}
      </ul>
      <div className="proj-actions">
        <a className="link" href="#">View Code</a>
        <a className="link subdued" href="#">Demo</a>
      </div>
    </motion.article>
  );
}
