import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './EnhancedAbout.css';

const EnhancedAbout = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          }
        });
      },
      { threshold: 0.1 }
    );

    const skillBars = document.querySelectorAll('.skill-bar-enhanced');
    skillBars.forEach((bar) => observer.observe(bar));

    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: 'Python & TensorFlow', level: '95%' },
    { name: 'Explainable AI', level: '90%' },
    { name: 'Healthcare Analytics', level: '85%' },
    { name: 'MERN Stack', level: '92%' },
    { name: 'Node.js & Express', level: '88%' },
    { name: 'React & TypeScript', level: '90%' },
    { name: 'Product Management', level: '85%' },
    { name: 'Data-Driven Decisions', level: '93%' }
  ];

  const achievements = [
    'Reduced triage time by 40% with AI healthcare prototype',
    'Built trading algorithms managing $50K+ portfolios',
    'Led cross-functional teams of 5+ developers',
    'Published research on explainable AI in healthcare'
  ];

  return (
    <motion.section 
      ref={sectionRef}
      className="about-section luxury-about-enhanced"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="linen-weave"></div>
      <div className="floating-elements">
        <div className="floating-gold"></div>
        <div className="floating-gold"></div>
        <div className="floating-gold"></div>
        <div className="floating-gold"></div>
        <div className="floating-gold"></div>
      </div>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="about-content"
        >
          <h2 className="section-title gradient-text fade-in-up">About Me</h2>
          
          <div className="about-grid">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="about-story slide-in-left"
            >
              <h3 className="luxury-subheading">The Journey</h3>
              <p className="about-text">
                I'm a <span className="highlight">product-minded engineer</span> who transforms complex problems into elegant, 
                data-driven solutions. My journey began with a curiosity about how technology could 
                solve real human problems — from healthcare triage systems that save lives to 
                trading algorithms that protect investments.
              </p>
              
              <p className="about-text">
                With an <span className="highlight">MCA from Gujarat University</span> and hands-on experience across 
                <span className="highlight">AI/ML, full-stack development, and product strategy</span>, 
                I don't just write code — I architect experiences that matter.
              </p>

              <div className="achievements">
                <h4>Key Achievements</h4>
                <ul>
                  {achievements.map((achievement, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {achievement}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="skills-showcase slide-in-right"
            >
              <h3 className="luxury-subheading">Technical Expertise</h3>
              
              {skills.map((skill, index) => (
                <div key={index} className="skill-bar-enhanced">
                  <div className="skill-header">
                    <span>{skill.name}</span>
                    <span>{skill.level}</span>
                  </div>
                  <div className="bar">
                    <div className="fill" style={{ '--skill-level': skill.level }}></div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="personal-info fade-in-up"
          >
            <div className="info-grid">
              <div className="info-item">
                <span className="label">Location</span>
                <span className="value">Ahmedabad, India</span>
              </div>
              <div className="info-item">
                <span className="label">Experience</span>
                <span className="value">3+ Years</span>
              </div>
              <div className="info-item">
                <span className="label">Education</span>
                <span className="value">MCA, Gujarat University</span>
              </div>
              <div className="info-item">
                <span className="label">Languages</span>
                <span className="value">English, Hindi, Gujarati</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default EnhancedAbout;
