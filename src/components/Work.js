import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import '../styles/Work.css';

const Work = () => {
  useEffect(() => {
    // Animate skill bars on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.skill-bar-enhanced').forEach(bar => {
      observer.observe(bar);
    });

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "Crypto Trading Tracker",
      subtitle: "Flutter-based cryptocurrency portfolio management",
      category: "Mobile Development",
      year: "2024",
      description: "A sophisticated cryptocurrency tracking application built with Flutter, featuring real-time price monitoring, portfolio analytics, and advanced charting capabilities. Designed for the discerning investor who demands both elegance and functionality.",
      technologies: ["Flutter", "Dart", "Firebase", "REST APIs", "Chart.js"],
      impact: "Streamlined crypto portfolio management with 99.9% uptime and sub-second price updates",
      image: "/assets/crypto-tracker-mockup.jpg",
      featured: true
    },
    {
      title: "AI Healthcare Triage",
      subtitle: "Explainable triage prototype for clinical prioritization",
      category: "AI/Healthcare",
      year: "2024",
      description: "An intelligent healthcare triage system that leverages machine learning to prioritize patient care while maintaining transparency in decision-making processes.",
      technologies: ["MERN Stack", "Python", "TensorFlow", "NLP"],
      impact: "Improved triage speed by 40% in pilot programs",
      image: "/assets/healthcare-ai.jpg"
    },
    {
      title: "Algorithmic Trading Dashboard",
      subtitle: "Backtesting and visualization platform",
      category: "FinTech",
      year: "2023",
      description: "A comprehensive trading analysis platform featuring sophisticated backtesting capabilities, real-time market data visualization, and advanced risk management tools.",
      technologies: ["Node.js", "Python", "D3.js", "PostgreSQL"],
      impact: "Enabled 25% improvement in strategy performance through enhanced analytics",
      image: "/assets/trading-dashboard.jpg"
    },
    {
      title: "Futuristic Music Player",
      subtitle: "Sleek UI + smooth motion, built with Kotlin",
      category: "Mobile Development",
      year: "2023",
      description: "An exquisitely crafted Android music player featuring fluid animations, premium materials design, and audiophile-grade sound processing.",
      technologies: ["Kotlin", "Jetpack Compose", "ExoPlayer", "Material Design 3"],
      impact: "Achieved 60fps micro-animations with seamless user experience",
      image: "/assets/music-player.jpg"
    }
  ];

  const skills = [
    { name: "Flutter & Dart", level: "95%" },
    { name: "React & JavaScript", level: "90%" },
    { name: "Python & AI/ML", level: "85%" },
    { name: "Node.js & Backend", level: "88%" },
    { name: "UI/UX Design", level: "92%" }
  ];

  return (
    <div className="work-container">
      <section className="work-hero">
        <div className="hero-background">
          <div className="linen-weave"></div>
          <div className="floating-gold-elements">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="floating-gold" style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${4 + Math.random() * 2}s`
              }}></div>
            ))}
          </div>
        </div>
        
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="luxury-heading">Curated Excellence</h1>
          <p className="luxury-subheading">A portfolio of distinguished digital craftsmanship</p>
          <div className="section-divider"></div>
        </motion.div>
      </section>

      <section className="featured-work">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            Featured Projects
          </motion.h2>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article 
                key={index}
                className={`project-card ${project.featured ? 'featured' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="project-image">
                  <div className="image-placeholder">
                    <span className="image-text">{project.title}</span>
                  </div>
                  <div className="project-overlay">
                    <span className="project-category">{project.category}</span>
                    <span className="project-year">{project.year}</span>
                  </div>
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-technologies">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>

                  <div className="project-impact">
                    <h4>Impact</h4>
                    <p>{project.impact}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="technical-expertise">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            Technical Mastery
          </motion.h2>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div 
                key={index}
                className="skill-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-level">{skill.level}</span>
                </div>
                <div className="skill-bar-enhanced">
                  <div className="bar">
                    <div className="fill" style={{ '--skill-level': skill.level }}></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="heritage-note">
        <div className="container">
          <motion.div 
            className="note-content"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3>A Note on Craftsmanship</h3>
            <p>
              Each project represents countless hours of refinement, where modern technology meets timeless design principles. 
              Like a master craftsman shaping precious materials, I believe in creating digital experiences that stand the test of time—
              elegant, purposeful, and built to endure.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Work;
