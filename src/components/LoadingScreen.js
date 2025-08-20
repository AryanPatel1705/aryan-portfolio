import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/luxury-animations.css';

const LoadingScreen = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div 
      className="loading-screen"
      initial={{ opacity: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        backgroundColor: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        overflow: 'hidden'
      }}
    >
      {/* Elegant Background Gradient */}
      <div className="loading-gradient-bg"></div>
      
      {/* Main Logo Container */}
      <motion.div
        className="logo-container"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 1.5,
          ease: "easeOut"
        }}
      >
        <motion.div
          className="logo-wrapper"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 2,
            ease: "easeInOut"
          }}
        >
          <img 
            src="/logo.png" 
            alt="Logo" 
            style={{
              maxWidth: '70vw',
              maxHeight: '70vh',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
            }}
          />
        </motion.div>
        
        {/* Elegant Subtitle */}
        <motion.div
          className="loading-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <span className="luxury-subtitle">Crafting Digital Excellence</span>
        </motion.div>
        
        {/* Sophisticated Loading Bar */}
        <motion.div
          className="loading-bar"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
          style={{
            height: '2px',
            background: 'linear-gradient(90deg, var(--antique-gold), var(--soft-gold))',
            marginTop: '2rem',
            borderRadius: '1px'
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;
