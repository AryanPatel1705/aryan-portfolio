import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './EnhancedContact.css';

const EnhancedContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        projectType: '',
        budget: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <section id="contact" className="luxury-contact-enhanced">
      <div className="contact-linen"></div>
      
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="contact-content"
        >
          <h2 className="section-title gradient-text fade-in-up">
            Let's Create Something Extraordinary
          </h2>
          <p className="contact-subtitle fade-in-up">
            Ready to bring your vision to life? I'm currently accepting new projects and collaborations.
          </p>

          <div className="contact-grid">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="contact-form-section slide-in-left"
            >
              <h3 className="luxury-subheading">Start a Conversation</h3>
              
              <form onSubmit={handleSubmit} className="luxury-form-enhanced">
                <div className="form-row">
                  <div className="form-field">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder=" "
                      required
                    />
                    <label>Full Name</label>
                  </div>
                  <div className="form-field">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder=" "
                      required
                    />
                    <label>Email Address</label>
                  </div>
                </div>
                
                <div className="form-field">
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="ai-ml">AI/ML Solution</option>
                    <option value="full-stack">Full-Stack Development</option>
                    <option value="healthcare">Healthcare Technology</option>
                    <option value="trading">Trading Platform</option>
                    <option value="consultation">Technical Consultation</option>
                    <option value="other">Other</option>
                  </select>
                  <label>Project Type</label>
                </div>
                
                <div className="form-field">
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                  >
                    <option value="">Select budget range</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="50k+">$50,000+</option>
                  </select>
                  <label>Budget Range</label>
                </div>
                
                <div className="form-field">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder=" "
                    rows="5"
                    required
                  ></textarea>
                  <label>Project Details</label>
                </div>
                
                <motion.button
                  type="submit"
                  className="btn-luxury-submit"
                  disabled={isSubmitting || isSubmitted}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <span className="submitting">
                      <span className="spinner"></span>
                      Sending...
                    </span>
                  ) : isSubmitted ? (
                    <span className="submitted">✓ Message Sent!</span>
                  ) : (
                    <span>Send Message</span>
                  )}
                </motion.button>
              </form>

              <div className="response-info">
                <p className="response-time">Response within 24 hours</p>
                <p className="privacy-note">Your information is kept confidential</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="contact-info-section slide-in-right"
            >
              <h3 className="luxury-subheading">Connect With Me</h3>
              
              <div className="contact-methods">
                <motion.div
                  className="contact-card"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="icon">📧</div>
                  <div className="details">
                    <h4>Email</h4>
                    <p>aynptl007@gmail.com</p>
                    <small>Fastest response time</small>
                  </div>
                </motion.div>
                
                <motion.div
                  className="contact-card"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="icon">📱</div>
                  <div className="details">
                    <h4>Phone</h4>
                    <p>+91 7600 180 633</p>
                    <small>Available 9 AM - 6 PM IST</small>
                  </div>
                </motion.div>
                
                <motion.div
                  className="contact-card"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="icon">📍</div>
                  <div className="details">
                    <h4>Location</h4>
                    <p>Ahmedabad, India</p>
                    <small>Remote-friendly worldwide</small>
                  </div>
                </motion.div>
              </div>

              <div className="social-presence">
                <h4>Professional Presence</h4>
                <div className="social-links">
                  <motion.a
                    href="https://www.linkedin.com/in/aryan-patel-5651291b1"
                    target="_blank"
                    rel="noreferrer"
                    className="social-link"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span>LinkedIn</span>
                    <small>Connect professionally</small>
                  </motion.a>
                  <motion.a
                    href="https://github.com/AryanPatel1705"
                    target="_blank"
                    rel="noreferrer"
                    className="social-link"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span>GitHub</span>
                    <small>View my code</small>
                  </motion.a>
                </div>
              </div>

              <div className="availability">
                <h4>Current Availability</h4>
                <div className="availability-status">
                  <span className="status-indicator available"></span>
                  <span className="status-text">Available for new projects</span>
                </div>
                <p className="availability-note">
                  Booking projects for Q1 2025 • Limited slots remaining
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="contact-footer fade-in-up"
          >
            <div className="trust-signals">
              <div className="trust-item">
                <span className="trust-number">50+</span>
                <span className="trust-label">Projects Completed</span>
              </div>
              <div className="trust-item">
                <span className="trust-number">5★</span>
                <span className="trust-label">Client Rating</span>
              </div>
              <div className="trust-item">
                <span className="trust-number">24hr</span>
                <span className="trust-label">Response Time</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default EnhancedContact;
