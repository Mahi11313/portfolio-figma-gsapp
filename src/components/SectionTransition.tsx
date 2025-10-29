import { motion } from 'motion/react';

interface SectionTransitionProps {
  variant?: 'ink' | 'gradient' | 'wave';
  fromColor?: string;
  toColor?: string;
}

export function SectionTransition({ 
  variant = 'gradient',
  fromColor = 'from-violet-100',
  toColor = 'to-amber-100'
}: SectionTransitionProps) {
  if (variant === 'ink') {
    return (
      <div className="relative h-32 overflow-hidden">
        {/* Flowing ink effect */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
        >
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <motion.path
              fill="url(#inkGradient)"
              d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,128C1248,117,1344,107,1392,101.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              viewport={{ once: true }}
            />
            <defs>
              <linearGradient id="inkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(167, 139, 250, 0.3)" />
                <stop offset="50%" stopColor="rgba(251, 207, 232, 0.3)" />
                <stop offset="100%" stopColor="rgba(252, 211, 77, 0.3)" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Ink drips */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-0 w-1 bg-gradient-to-b from-violet-300/40 via-rose-300/40 to-transparent"
            style={{
              left: `${20 + i * 20}%`,
              height: '100%',
            }}
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            transition={{
              duration: 1.5,
              delay: i * 0.2,
              ease: "easeOut"
            }}
            viewport={{ once: true }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'wave') {
    return (
      <div className="relative h-24 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
          >
            <motion.path
              fill="url(#waveGradient)"
              d="M0,32L60,37.3C120,43,240,53,360,58.7C480,64,600,64,720,58.7C840,53,960,43,1080,42.7C1200,43,1320,53,1380,58.7L1440,64L1440,100L1380,100C1320,100,1200,100,1080,100C960,100,840,100,720,100C600,100,480,100,360,100C240,100,120,100,60,100L0,100Z"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              viewport={{ once: true }}
            />
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(196, 181, 253, 0.2)" />
                <stop offset="50%" stopColor="rgba(252, 231, 243, 0.2)" />
                <stop offset="100%" stopColor="rgba(254, 243, 199, 0.2)" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </div>
    );
  }

  // Default gradient merge
  return (
    <motion.div
      className={`relative h-40 bg-gradient-to-b ${fromColor} ${toColor}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-violet-200/30 via-rose-200/30 to-amber-200/30"
        animate={{
          x: ['0%', '100%', '0%'],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </motion.div>
  );
}
