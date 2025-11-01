import React from 'react';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { MotionPathPlugin, DrawSVGPlugin } from 'gsap/all';
import BubbleMenu from './BubbleMenu';

gsap.registerPlugin(MotionPathPlugin, DrawSVGPlugin);

export function Hero() {
  const menuItems = [
    { label: "Home", href: "#home", ariaLabel: "Home", rotation: -8, hoverStyles: { bgColor: "#3b82f6", textColor: "#ffffff" } },
    { label: "About", href: "#about", ariaLabel: "About", rotation: 8, hoverStyles: { bgColor: "#10b981", textColor: "#ffffff" } },
    { label: "Projects", href: "#projects", ariaLabel: "Projects", rotation: -8, hoverStyles: { bgColor: "#f59e0b", textColor: "#ffffff" } },
    { label: "Contact", href: "#contact", ariaLabel: "Contact", rotation: 8, hoverStyles: { bgColor: "#8b5cf6", textColor: "#ffffff" } }
  ];
  // ✈️ GSAP MotionPath + DrawSVG animation
  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1, defaults: { ease: "power2.inOut" } });
    tl.fromTo(
      ".plane",
      { scale: 0.6 },
      {
        duration: 4,
        scale: 1.2,
        motionPath: {
          path: ".mp",
          align: ".mp",
          alignOrigin: [0.5, 0.5],
          autoRotate: true
        }
      },
      0
    )
    .to("#svg-stage", { duration: 0.7, opacity: 1 }, 0.25);

    if (DrawSVGPlugin) {
      tl.from(".mp", { duration: 3.8, drawSVG: 0 }, 0.28)
        .to(".mp", { duration: 2, drawSVG: "94% 94%", ease: "power2" }, "-=2")
        .to("#svg-stage", { duration: 0.7, opacity: 0 }, "-=0.9");
    } else {
      gsap.set(".mp", { opacity: 1 });
    }

    gsap.to(".hero-svg-container", {
      y: 10,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <>
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
        <div className="pointer-events-auto">
          <BubbleMenu
            logo={<span style={{ fontWeight: 700, letterSpacing: "1px" }}>ASG</span>}
            items={menuItems}
            menuAriaLabel="Toggle navigation"
            menuBg="rgba(255,255,255,0.06)"
            menuContentColor="#111111"
            useFixedPosition={true}
            animationEase="elastic.out(1, 0.7)"
            animationDuration={0.7}
            staggerDelay={0.12}
          />
        </div>
      </div>
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Soft beige gradient background */}
      <div 
        className="absolute inset-0"
        style={{ 
          background: 'linear-gradient(135deg, #F8EDEB 0%, #FEC5BB 50%, #FAE1DD 100%)'
        }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(45deg, #E8D1FF 0%, transparent 50%, #D7C4B7 100%)'
          }}
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
        />
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(225deg, #FAE1DD 0%, #B6D0E2 50%, transparent 100%)'
          }}
          animate={{ opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      {/* Hero content - text and SVG centered */}
      <div className="w-full flex flex-col items-center justify-center min-h-screen overflow-hidden relative z-10 px-4 sm:px-6 md:px-8">
        {/* Hero text centered */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20 w-full max-w-5xl">
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-serif leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: '#5E548E', lineHeight: 1.15, letterSpacing: '0.01em' }}
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1, delay: 0.3 }}
          >
            Hey, I'm{' '}
            <motion.span 
              className="relative inline-block bg-clip-text text-transparent"
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              style={{
                background: 'linear-gradient(90deg, #C77DFF 0%, #5E548E 50%, #C77DFF 100%)',
                backgroundSize: '200% 200%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Abhi
            </motion.span>{' '}—
          </motion.h1>
          <motion.h2 
            className="mt-4 sm:mt-6 md:mt-8 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif" 
            style={{ fontFamily: "'Cormorant Garamond', serif", color: '#2E2E2E', lineHeight: 1.2, letterSpacing: '0.01em' }}
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1, delay: 0.6 }}
          >
            I chase ideas that don’t leave me alone.
          </motion.h2>
        </div>

        {/* Centered cinematic SVG animation */}
        <div className="hero-svg-container flex flex-col items-center justify-center w-full h-auto max-w-[95%] sm:max-w-[85%] md:max-w-[75%] lg:max-w-[65%] xl:max-w-[600px] max-h-[60vh] sm:max-h-[65vh] md:max-h-[70vh] lg:max-h-[75vh]">
          <svg 
            id="svg-stage" 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="-40 -180 1250 1100" 
            opacity="0" 
            className="w-full h-auto overflow-visible"
            preserveAspectRatio="xMidYMid meet"
          >
            <path 
              className="mp" 
              fill="none" 
              stroke="url(#grad)" 
              strokeWidth="4" 
              d="M-92 17.713c154.32 237.253 348.7 486.913 585.407 466.93 137.542-17.257 247.733-123.595 279.259-239.307 27.368-100.43-21.323-229.59-140.017-241.76-118.693-12.172-208.268 98.897-231.122 199.803-34.673 151.333 12.324 312.301 125.096 429.074C639.395 749.225 815.268 819.528 995 819"
            />
            <g className="plane">
              <path fill="url(#grad)" opacity="0.3" d="m82.8 35 215.9 94.6L79 92l3.8-57Z"/>
              <path fill="url(#grad)" d="m82.8 35 52-23.5 163.9 118.1-216-94.5Z"/>
              <path fill="url(#grad)" opacity="0.3" d="m76.8 107.1 214.4 19.6L74.7 131l2.1-23.9Z"/>
              <path fill="url(#grad)" d="M298.8 130.4 1.9 103.3l54-45 242.9 72.1Z"/>
            </g>
            <defs>
              <linearGradient id="grad" x1="154" x2="160" y1="49" y2="132" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#C77DFF" />
                <stop offset="1" stopColor="#B6D0E2" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>
    </>
  );
}