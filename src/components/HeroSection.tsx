import React from 'react';
import { motion } from 'motion/react';

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      {/* Background Video */}
      <video
        autoPlay
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-60"
      >
        <source src="/video/BG VID.mp4" type="video/mp4" />
      </video>

      {/* Extreme Typography Overlay */}
      <div className="relative z-10 w-full px-4 md:px-12 flex flex-col justify-end pb-20 h-full">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 5 }}
          className="text-7xl md:text-[10vw] font-black leading-none tracking-tighter uppercase text-white mix-blend-difference"
        >
          KING OF
          <br />
          <span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>SOULFOOD</span>
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 5 }}
          className="mt-8 md:w-1/3 text-white mix-blend-difference"
        >
          <p className="font-bold text-lg leading-tight uppercase tracking-widest">
            Welcome to King of Soulfood. Authenticity Since 1986. Southern favorites with edge and soul.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
