import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ReparoCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Reparo charm wrapper: shattered card corner halves fly back together on first view with a golden seam glow.
 */
const ReparoCard: React.FC<ReparoCardProps> = ({ children, className = '' }) => {
  const [mended, setMended] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.4, scale: 0.94, rotate: -2 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      onViewportEnter={() => setMended(true)}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`relative ${className}`}
    >
      {/* Golden mending seam flash */}
      {mended && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.9, scaleX: 0.2 }}
          animate={{ opacity: 0, scaleX: 1.08 }}
          transition={{ duration: 0.72, ease: 'easeOut' }}
          className="pointer-events-none absolute top-1/2 right-4 left-4 z-20 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#f2d572] to-transparent"
        />
      )}
      {children}
    </motion.div>
  );
};

export default ReparoCard;
