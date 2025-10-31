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
      className={`group relative backdrop-blur-lg bg-white/20 rounded-3xl p-6 shadow-lg border border-white/30 ${className}`}
      initial={{ y: 0, rotate: 0, opacity: 0 }}
      animate={{ 
        y: [0, -8, 0, 6, 0],
        rotate: [0, -0.4, 0.2, -0.2, 0],
        opacity: 1,
      }}
      transition={{
        y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay },
        rotate: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: delay + 0.2 },
        opacity: {
          duration: 0.8,
          delay: delay,
        }
      }}
      whileHover={{
        y: -12,
        scale: 1.03,
        rotate: -0.5,
        transition: { duration: 0.35, ease: "easeOut" }
      }}
    >
      {/* gentle sheen on hover */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0"
        style={{ background: 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.25) 50%, transparent 70%)' }}
        whileHover={{ opacity: 1 }}
        animate={{ x: ['-40%', '120%'] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
      />
      {children}
    </motion.div>
  );
}
