import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ParallaxSection = ({ children, speed = 0.5, className = '' }) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100 * speed]);

  return (
    <motion.div
      className={`parallax-section ${className}`}
      style={{ y }}
    >
      {children}
    </motion.div>
  );
};

export default ParallaxSection;
