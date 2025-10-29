import { motion, useScroll, useTransform } from 'motion/react';
import { FloatingCard } from './FloatingCard';
import { Button } from './ui/button';
import { ArrowRight, Code2, Sparkles, Zap } from 'lucide-react';
import { useRef } from 'react';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Flowing gradient background with ink-like animation - Primary Gradient */}
      <motion.div 
        className="absolute inset-0"
        style={{ 
          opacity,
          background: 'linear-gradient(135deg, #F8EDEB 0%, #FEC5BB 50%, #FAE1DD 100%)'
        }}
      >
        {/* Multiple animated gradient overlays - flowing ink effect */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(45deg, #E8D1FF 0%, transparent 50%, #D7C4B7 100%)'
          }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            repeatType: "reverse"
          }}
        />
        
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(225deg, #FAE1DD 0%, #B6D0E2 50%, transparent 100%)'
          }}
          animate={{
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        {/* Flowing light rays */}
        <motion.div
          className="absolute inset-0 opacity-40"
          animate={{
            background: [
              'radial-gradient(circle at 20% 30%, rgba(199, 125, 255, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 70%, rgba(254, 197, 187, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 50%, rgba(232, 209, 255, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 30%, rgba(199, 125, 255, 0.3) 0%, transparent 50%)',
            ],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </motion.div>

      {/* Enhanced light flare animation */}
      <motion.div
        className="absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: 'linear-gradient(135deg, #FEC5BB 0%, #E8D1FF 100%)',
          opacity: 0.4
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
          x: [-10, 10, -10],
          y: [-10, 10, -10],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Additional flowing light elements */}
      <motion.div
        className="absolute bottom-20 left-20 w-64 h-64 rounded-full blur-2xl"
        style={{
          background: 'linear-gradient(45deg, #C77DFF 0%, #B6D0E2 100%)',
          opacity: 0.3
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Enhanced abstract floating orb - right side with ink bleed effect */}
      <motion.div
        className="absolute right-10 top-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96"
        animate={{
          y: [-20, 20, -20],
          rotate: [0, 360],
        }}
        transition={{
          y: {
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          },
          rotate: {
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }
        }}
        style={{ opacity, scale }}
      >
        <div className="relative w-full h-full">
          {/* Multiple gradient layers that blend like ink */}
          <motion.div 
            className="absolute inset-0 rounded-full blur-3xl"
            style={{
              background: 'linear-gradient(135deg, #C77DFF 0%, #FEC5BB 50%, #B6D0E2 100%)',
              opacity: 0.3
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div 
            className="absolute inset-8 rounded-full blur-xl"
            style={{
              background: 'linear-gradient(45deg, #E8D1FF 0%, #FEC5BB 50%, #FAE1DD 100%)',
              opacity: 0.4
            }}
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.4, 0.6, 0.4],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
          <motion.div 
            className="absolute inset-16 rounded-full blur-lg"
            style={{
              background: 'linear-gradient(225deg, #F8EDEB 0%, #D7C4B7 50%, #B6D0E2 100%)',
              opacity: 0.5
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.7, 0.5],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
          
          {/* Ink drip effect */}
          <motion.div
            className="absolute top-0 left-1/2 w-2 h-32 -translate-x-1/2 blur-sm"
            style={{
              background: 'linear-gradient(to bottom, rgba(199, 125, 255, 0.6), rgba(254, 197, 187, 0.4), transparent)'
            }}
            animate={{
              scaleY: [0, 1, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeOut",
              repeatDelay: 2,
            }}
          />
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div 
        className="relative z-10 container mx-auto px-6 max-w-7xl"
        style={{ scale }}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {/* Floating Cards with stagger effect */}
            <div className="flex gap-4 mb-8">
              <FloatingCard delay={0.2}>
                <div className="flex items-center gap-3">
                  <Code2 className="w-5 h-5" style={{ color: '#C77DFF' }} />
                  <span style={{ color: '#5E548E' }}>Developer</span>
                </div>
              </FloatingCard>
              <FloatingCard delay={0.4}>
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5" style={{ color: '#C77DFF' }} />
                  <span style={{ color: '#5E548E' }}>Storyteller</span>
                </div>
              </FloatingCard>
              <FloatingCard delay={0.6}>
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5" style={{ color: '#C77DFF' }} />
                  <span style={{ color: '#5E548E' }}>Thinker</span>
                </div>
              </FloatingCard>
            </div>

            {/* Headline with flowing gradient reveal */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <h1 className="text-5xl md:text-7xl font-serif relative" style={{ fontFamily: "'Playfair Display', serif", color: '#5E548E' }}>
                Hey, I'm{' '}
                <motion.span 
                  className="relative inline-block bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    background: 'linear-gradient(90deg, #C77DFF 0%, #5E548E 50%, #C77DFF 100%)',
                    backgroundSize: '200% 200%',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Abhi
                </motion.span>{' '}
                —
              </h1>
              <motion.h1 
                className="text-5xl md:text-7xl font-serif mt-4" 
                style={{ fontFamily: "'Playfair Display', serif", color: '#2E2E2E' }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                Crafting ideas that breathe life into code.
              </motion.h1>
            </motion.div>

            {/* Subtext */}
            <motion.p
              className="text-xl tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              style={{ fontFamily: "'Inter', sans-serif", color: '#6F6F6F' }}
            >
              Developer. Thinker. Storyteller.
            </motion.p>

            {/* CTA Button with flowing gradient - Accent 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
            >
              <Button 
                className="group relative overflow-hidden text-white px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-500"
                style={{
                  background: 'linear-gradient(135deg, #C77DFF 0%, #5E548E 100%)'
                }}
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  style={{
                    background: 'linear-gradient(135deg, #5E548E 0%, #C77DFF 100%)'
                  }}
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  Let's Connect
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 rounded-full bg-white/20"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1.1, opacity: 1 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </Button>
            </motion.div>
          </div>

          {/* Right side is handled by the floating orb */}
        </div>
      </motion.div>
    </section>
  );
}
