import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { LightFlowOverlay } from './LightFlowOverlay';

interface SocialLink {
  icon: React.ElementType;
  href: string;
  label: string;
}

const socialLinks: SocialLink[] = [
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Mail, href: '#', label: 'Email' },
];

export function Contact() {
  return (
    <footer id="contact" className="relative py-16 overflow-hidden" style={{
      background: 'linear-gradient(to bottom, #F8EDEB, #FEC5BB)'
    }}>
      {/* Paper texture */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'200\' height=\'200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'paper\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.04\' numOctaves=\'5\' /%3E%3CfeColorMatrix type=\'saturate\' values=\'0\'/%3E%3C/filter%3E%3Crect width=\'200\' height=\'200\' filter=\'url(%23paper)\' opacity=\'1\'/%3E%3C/svg%3E")',
      }} />

      {/* Flowing gradient background */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: 'linear-gradient(135deg, rgba(199, 125, 255, 0.3), rgba(182, 208, 226, 0.2), transparent)',
          opacity: 0.2
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: 'linear-gradient(315deg, rgba(232, 209, 255, 0.3), rgba(254, 197, 187, 0.2), transparent)',
          opacity: 0.15
        }}
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <div className="relative z-10 container mx-auto px-6 max-w-4xl">
        <LightFlowOverlay intensity={0.12} speedSec={20} />
        {/* Flowing divider line */}
        <motion.div
          className="relative w-full h-px mb-12"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to right, transparent, rgba(94, 84, 142, 0.3), transparent)'
          }} />
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, rgba(199, 125, 255, 0.5), rgba(94, 84, 142, 0.5), rgba(199, 125, 255, 0.5))'
            }}
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
              delay: 1.5,
            }}
          />
        </motion.div>

        <div className="text-center space-y-8">
          {/* Title with gradient reveal */}
          <motion.h2
            className="text-4xl relative"
            style={{ fontFamily: "'Cormorant Garamond', serif", lineHeight: 1.2, letterSpacing: '0.01em' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <motion.span
              className="inline-block"
              initial={{ backgroundPosition: '0% 50%' }}
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                background: 'linear-gradient(90deg, #2E2E2E, #C77DFF, #5E548E, #C77DFF, #2E2E2E)',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Let's Create Something Beautiful
            </motion.span>
          </motion.h2>

          {/* Social Icons as Wax Seals */}
          <motion.div
            className="flex justify-center gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                className="group relative w-16 h-16 flex items-center justify-center"
                whileHover={{ 
                  scale: 1.15, 
                  rotate: [0, -5, 5, 0],
                }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 30, scale: 0.5 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.15,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                aria-label={social.label}
              >
                {/* Wax seal background with flowing gradients */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-rose-200 to-amber-200 rounded-full shadow-lg"
                  animate={{
                    background: [
                      'linear-gradient(135deg, rgb(254, 205, 211) 0%, rgb(254, 215, 170) 100%)',
                      'linear-gradient(135deg, rgb(254, 215, 170) 0%, rgb(251, 207, 232) 100%)',
                      'linear-gradient(135deg, rgb(251, 207, 232) 0%, rgb(254, 205, 211) 100%)',
                    ],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                <div className="absolute inset-1 bg-gradient-to-br from-rose-300 to-amber-300 rounded-full" />
                
                {/* Embossed effect */}
                <div className="absolute inset-2 bg-gradient-to-br from-amber-200 to-rose-200 rounded-full opacity-60" />
                
                {/* Icon */}
                <social.icon className="relative z-10 w-6 h-6 text-gray-800 group-hover:text-violet-700 transition-colors duration-300" />
                
                {/* Hover glow with ink spread effect */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-400/30 to-rose-400/30 opacity-0 group-hover:opacity-100 blur-md"
                  initial={{ scale: 0.5 }}
                  whileHover={{ scale: 1.4 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </motion.a>
            ))}
          </motion.div>

          {/* Handwritten Signature */}
          <motion.div
            className="pt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <p 
              className="text-2xl text-gray-700 italic opacity-80"
              style={{ fontFamily: "'Satisfy', cursive", lineHeight: 1.2, letterSpacing: '0.01em' }}
            >
              — crafted with curiosity.
            </p>
          </motion.div>

          {/* Copyright */}
          <motion.div
            className="pt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-sm text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
              © 2025 NeoVibe Portfolio. All rights reserved.
            </p>
          </motion.div>
        </div>

        {/* Bottom Divider */}
        <motion.div
          className="w-full h-px bg-gray-800/20 mt-12"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
        />
      </div>
    </footer>
  );
}
