import { motion, useScroll, useTransform } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { ExternalLink } from 'lucide-react';
import Masonry from 'react-responsive-masonry';
import Carousel3D from './ui/Carousel3D/Carousel3D';
import { useRef } from 'react';
import { LightFlowOverlay } from './LightFlowOverlay';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "NeuralFlow Dashboard",
    description: "Real-time analytics platform with AI-powered insights and predictive modeling.",
    tags: ["React", "TypeScript", "D3.js"],
    image: "https://images.unsplash.com/photo-1758873271902-a63ecd5b5235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZGVzaWduJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2MTc0NTc0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    title: "Celestia Design System",
    description: "Comprehensive component library with accessibility-first approach and dark mode support.",
    tags: ["Figma", "React", "Tailwind"],
    image: "https://images.unsplash.com/photo-1618788372246-79faff0c3742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZGVzaWduJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2MTc0NTc0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    title: "CodeCanvas IDE",
    description: "Interactive coding environment with live preview and collaborative features.",
    tags: ["Monaco", "WebSocket", "Node.js"],
    image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGNvZGluZyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjE3NDU3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 4,
    title: "Lumina Gallery",
    description: "Immersive digital art showcase with 3D transitions and parallax scrolling.",
    tags: ["Three.js", "GSAP", "WebGL"],
    image: "https://images.unsplash.com/photo-1700887944225-f148dd124305?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYXJ0JTIwcHJvamVjdHxlbnwxfHx8fDE3NjE2OTQwNzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 5,
    title: "EcoTrack Platform",
    description: "Sustainability tracking app with gamification and community challenges.",
    tags: ["Next.js", "PostgreSQL", "Charts"],
    image: "https://images.unsplash.com/photo-1640963269654-3fe248c5fba6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NjE2NTYzNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #E8D1FF 0%, #FFF9F4 50%, #F8EDEB 100%)'
      }}
    >
      {/* FLOATING ORBS */}
      <motion.div
        className="absolute top-20 left-10 w-96 h-96 rounded-full blur-3xl"
        style={{
          y: useTransform(scrollYProgress, [0, 1], [100, -100]),
          background: 'linear-gradient(135deg, rgba(199, 125, 255, 0.2), rgba(182, 208, 226, 0.1), transparent)',
          opacity: 0.2
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl"
        style={{
          y: useTransform(scrollYProgress, [0, 1], [-100, 100]),
          background: 'linear-gradient(315deg, rgba(254, 197, 187, 0.2), rgba(232, 209, 255, 0.1), transparent)',
          opacity: 0.15
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <div className="relative z-10 container mx-auto px-6 max-w-7xl">
        <LightFlowOverlay intensity={0.1} speedSec={26} />

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-center text-5xl mb-4 relative"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: '#5E548E',
              lineHeight: 1.2,
              letterSpacing: '0.01em'
            }}
          >
            Featured Projects

            <motion.div
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-1"
              style={{
                background: 'linear-gradient(to right, transparent, #C77DFF, transparent)'
              }}
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: '250px', opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              viewport={{ once: true }}
            />
          </motion.h2>

          <p className="text-center text-lg text-gray-600 mb-16" style={{ fontFamily: "'Inter', sans-serif" }}>
            A selection of work that defines my creative journey
          </p>
        </motion.div>

        {/* 3D CAROUSEL SECTION */}
        <div className="h-[80vh] w-full mb-16">
          <Carousel3D projects={projects} />
        </div>
      </div>
    </section>
  );
}
