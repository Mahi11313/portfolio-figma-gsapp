import { motion, useScroll, useTransform } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Quote } from 'lucide-react';
import { useRef } from 'react';
import { LightFlowOverlay } from './LightFlowOverlay';

export function About() {
  const keywords = ['curiosity', 'innovation', 'empathy', 'excellence'];
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 overflow-hidden" style={{
      background: 'linear-gradient(to bottom, #F8EDEB 0%, #FFF9F4 50%, #E8D1FF 100%)'
    }}>
      {/* Paper texture overlay */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3CfeColorMatrix type=\'saturate\' values=\'0\'/%3E%3C/filter%3E%3Crect width=\'100\' height=\'100\' filter=\'url(%23noise)\' opacity=\'0.15\'/%3E%3C/svg%3E")',
      }} />

      {/* Flowing gradient background */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl"
        style={{ 
          y,
          background: 'linear-gradient(225deg, #C77DFF 0%, #B6D0E2 50%, transparent 100%)',
          opacity: 0.3
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl"
        style={{ 
          y: useTransform(scrollYProgress, [0, 1], [-100, 100]),
          background: 'linear-gradient(45deg, #FEC5BB 0%, #E8D1FF 50%, transparent 100%)',
          opacity: 0.2
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <div className="relative z-10 container mx-auto px-6 max-w-6xl">
        <LightFlowOverlay intensity={0.1} speedSec={24} />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          style={{ opacity }}
        >
          <motion.h2 
            className="text-center text-5xl mb-16 relative" 
            style={{ fontFamily: "'Cormorant Garamond', serif", color: '#5E548E', lineHeight: 1.2, letterSpacing: '0.01em' }}
          >
            About Me
            {/* Flowing underline */}
            <motion.div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 h-1"
              style={{
                background: 'linear-gradient(to right, transparent, #C77DFF, transparent)'
              }}
              initial={{ width: 0 }}
              whileInView={{ width: '200px' }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              viewport={{ once: true }}
            />
          </motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Portrait with paper texture and ink bleed */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="relative p-8 rounded-3xl shadow-2xl"
              style={{
                background: 'linear-gradient(135deg, #F8EDEB 0%, #FEC5BB 100%)'
              }}
              whileHover={{ scale: 1.02, rotate: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {/* Paper texture background */}
              <div className="absolute inset-0 rounded-3xl opacity-40" style={{
                backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'200\' height=\'200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'paper\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.04\' numOctaves=\'5\' /%3E%3CfeColorMatrix type=\'saturate\' values=\'0\'/%3E%3C/filter%3E%3Crect width=\'200\' height=\'200\' filter=\'url(%23paper)\' opacity=\'1\'/%3E%3C/svg%3E")',
              }} />
              
              <div className="relative rounded-2xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMGRldmVsb3BlciUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjE3NDU3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Portrait"
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>

              {/* Decorative corner elements with animation */}
              <motion.div 
                className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 rounded-tl-3xl"
                style={{ borderColor: 'rgba(94, 84, 142, 0.3)' }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              />
              <motion.div 
                className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 rounded-br-3xl"
                style={{ borderColor: 'rgba(94, 84, 142, 0.3)' }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                viewport={{ once: true }}
              />
              
              {/* Ink splatter effect */}
              <motion.div
                className="absolute -top-2 -right-2 w-8 h-8 rounded-full blur-md"
                style={{
                  background: 'linear-gradient(135deg, rgba(199, 125, 255, 0.4), rgba(254, 197, 187, 0.4))'
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.4, 0.6, 0.4],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </motion.div>

          {/* Right - Text with serif font and flowing animations */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            {/* Quote icon with pulse */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <Quote className="w-12 h-12 opacity-50" style={{ color: '#C77DFF' }} />
            </motion.div>

            {/* Bio with stagger animation */}
            <div className="space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
              <motion.p 
                className="text-xl leading-relaxed"
                style={{ color: '#2E2E2E' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                I believe in the power of{' '}
                {keywords.map((word, index) => (
                  <span key={word}>
                    <motion.span
                      className="relative inline-block group cursor-pointer"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="relative z-10" style={{ color: '#5E548E' }}>{word}</span>
                      <motion.span
                        className="absolute bottom-0 left-0 w-full h-1"
                        style={{
                          background: 'linear-gradient(to right, #C77DFF, #5E548E, #C77DFF)'
                        }}
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        style={{ originX: 0 }}
                      />
                    </motion.span>
                    {index !== keywords.length - 1 ? ', ' : ' '}
                  </span>
                ))}
                to transform abstract concepts into tangible experiences.
              </motion.p>

              <motion.p 
                className="text-xl leading-relaxed"
                style={{ color: '#2E2E2E' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                viewport={{ once: true }}
              >
                With a background in full-stack development and a passion for elegant design, 
                I craft digital solutions that resonate with users and stand the test of time.
              </motion.p>

              <motion.p 
                className="text-xl leading-relaxed"
                style={{ color: '#2E2E2E' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.3 }}
                viewport={{ once: true }}
              >
                Every line of code is an opportunity to tell a story, solve a problem, 
                and create something meaningful.
              </motion.p>
            </div>

            {/* Personal Mantra with flowing gradient */}
            <motion.div
              className="mt-8 p-6 rounded-2xl border-l-4 relative overflow-hidden"
              style={{
                background: 'linear-gradient(to right, rgba(248, 237, 235, 0.5), rgba(254, 197, 187, 0.5))',
                borderColor: '#C77DFF'
              }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to right, rgba(199, 125, 255, 0.2), rgba(232, 209, 255, 0.2), rgba(254, 197, 187, 0.2))'
                }}
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <p className="relative z-10 text-2xl italic" style={{ fontFamily: "'Cormorant Garamond', serif", color: '#5E548E', lineHeight: 1.2, letterSpacing: '0.01em' }}>
                "Code with purpose, design with soul."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
