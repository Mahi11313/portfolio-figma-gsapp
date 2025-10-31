import React from 'react';
import { motion } from 'motion/react';

interface LightFlowOverlayProps {
  intensity?: number; // 0..1
  speedSec?: number; // base duration
}

export function LightFlowOverlay({ intensity = 0.15, speedSec = 18 }: LightFlowOverlayProps) {
  const opacity = Math.max(0, Math.min(1, intensity));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Soft diagonal bands moving slowly to simulate light flow */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute -inset-1 rotate-12"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0) 35%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0) 65%, transparent 100%)',
            opacity: opacity * 0.2,
            mixBlendMode: 'soft-light',
          }}
          animate={{ x: ['-30%', '130%'] }}
          transition={{ duration: speedSec + i * 4, repeat: Infinity, ease: 'linear', delay: i * 2 }}
        />
      ))}

      {/* Subtle radial highlights drifting */}
      {[0, 1].map((i) => (
        <motion.div
          key={`radial-${i}`}
          className="absolute w-96 h-96 rounded-full blur-3xl"
          style={{
            top: i === 0 ? '10%' : '70%',
            left: i === 0 ? '15%' : '65%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.25), transparent 60%)',
            opacity: opacity * 0.35,
            mixBlendMode: 'overlay',
          }}
          animate={{
            x: [ -20, 20, -20 ],
            y: [ -10, 10, -10 ],
            opacity: [opacity * 0.25, opacity * 0.4, opacity * 0.25],
          }}
          transition={{ duration: speedSec / 2 + i * 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}


