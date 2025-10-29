import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface FloatingCardProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FloatingCard({ children, delay = 0, className = '' }: FloatingCardProps) {
  return (
    <motion.div
      className={`backdrop-blur-lg bg-white/20 rounded-3xl p-6 shadow-lg border border-white/30 ${className}`}
      initial={{ y: 0, opacity: 0 }}
      animate={{ 
        y: [0, -10, 0],
        opacity: 1,
      }}
      transition={{
        y: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        },
        opacity: {
          duration: 0.8,
          delay: delay,
        }
      }}
      whileHover={{
        scale: 1.05,
        transition: { duration: 0.3 }
      }}
    >
      {children}
    </motion.div>
  );
}
