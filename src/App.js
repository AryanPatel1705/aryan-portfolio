import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { motion } from "framer-motion";
import './styles/enhanced-buttons.css'; // Add this import
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Work from "./components/Work";
import Insights from "./components/Insights";
import EnhancedAbout from "./components/EnhancedAbout";
import EnhancedContact from "./components/EnhancedContact";
import LoadingScreen from "./components/LoadingScreen";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <Router>
      <div className="site-root">
        <Navbar />
        <Routes>
          <Route path="/" element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Hero Section */}
              <header className="hero">
                <div className="hero-inner">
                  <motion.h1
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="hero-title"
                  >
                    Aryan Patel
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.35, duration: 0.9, ease: "easeOut" }}
                    className="hero-sub"
                  >
                    AI Innovator • Data-Driven Analyst • Product-minded Engineer
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, ease: "easeOut" }}
                    className="enhanced-cta-container"
                  >
                    <motion.a 
                      href="/assets/Aryan-Patel-Resume.pdf" 
                      className="btn-download-resume btn-ripple btn-glow"
                      download
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="btn-icon-animate">📄</span>
                      <span className="btn-text">Download Résumé</span>
                    </motion.a>
                    
                    <motion.a 
                      href="#work" 
                      className="btn-view-work btn-ripple btn-glow"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="btn-icon-animate">✨</span>
                      <span className="btn-text">View Work</span>
                    </motion.a>
                  </motion.div>
                </div>

                {/* decorative gold accents */}
                <motion.div
                  className="gold-blob gold-blob-1"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="gold-blob gold-blob-2"
                  animate={{ y: [0, -14, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                />
              </header>
              
              <EnhancedAbout />
              <Work />
              <Insights />
              <EnhancedContact />
            </motion.div>
          } />
          
          {/* Individual page routes */}
          <Route path="/work" element={<Work />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/about" element={<EnhancedAbout />} />
          <Route path="/contact" element={<EnhancedContact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

