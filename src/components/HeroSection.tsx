import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const VIDEO_SRC = '/demo/king-of-soulfood/video/BG VID.mp4';

export function HeroSection() {
  const [textVisible, setTextVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const textTimer = setTimeout(() => setTextVisible(true), 5000);

    const video = videoRef.current;
    if (video) {
      if (video.readyState >= 3) {
        // already playing
      } else {
        video.addEventListener('canplay', () => {}, { once: true });
      }
    }

    return () => clearTimeout(textTimer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-60"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Typography */}
      <div className="relative z-10 w-full px-4 md:px-12 flex flex-col justify-end pb-20 h-full">
        <AnimatePresence>
          {textVisible && (
            <motion.h1
              key="heading"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-7xl md:text-[10vw] font-black leading-none tracking-tighter uppercase text-white mix-blend-difference"
            >
              KING OF
              <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>SOULFOOD</span>
            </motion.h1>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {textVisible && (
            <motion.div
              key="tagline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 md:w-1/3 text-white mix-blend-difference"
            >
              <p className="font-bold text-lg leading-tight uppercase tracking-widest">
                Welcome to King of Soulfood. Authenticity Since 1986. Southern favorites with edge and soul.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
