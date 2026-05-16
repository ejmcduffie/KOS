import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const LOGO_SRC = '/demo/king-of-soul-food/images/KOSLOGO.png';
const VIDEO_SRC = '/demo/king-of-soul-food/video/bg-vid.mp4';

export function HeroSection() {
  const [ready, setReady] = useState(false);
  const [logoVisible, setLogoVisible] = useState(true);
  const [textVisible, setTextVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Preload logo image
    const img = new Image();
    img.src = LOGO_SRC;

    const startSequence = () => {
      setReady(true);
      // Logo fades out after 4s
      const logoTimer = setTimeout(() => setLogoVisible(false), 4000);
      // Text appears at 5s
      const textTimer = setTimeout(() => setTextVisible(true), 5000);
      return () => {
        clearTimeout(logoTimer);
        clearTimeout(textTimer);
      };
    };

    // Wait for both the logo image and the video to be ready
    let logoLoaded = false;
    let videoReady = false;
    let cleanup: (() => void) | undefined;

    const tryStart = () => {
      if (logoLoaded && videoReady && !cleanup) {
        cleanup = startSequence();
      }
    };

    img.onload = () => { logoLoaded = true; tryStart(); };
    img.onerror = () => { logoLoaded = true; tryStart(); }; // fail gracefully

    const video = videoRef.current;
    if (video) {
      if (video.readyState >= 3) {
        videoReady = true;
        tryStart();
      } else {
        const onReady = () => { videoReady = true; tryStart(); };
        video.addEventListener('canplay', onReady, { once: true });
      }
    } else {
      videoReady = true;
      tryStart();
    }

    return () => { if (cleanup) cleanup(); };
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

      {/* Logo intro — held until ready, then fades out at 4s */}
      <AnimatePresence>
        {ready && logoVisible && (
          <motion.div
            key="logo"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1 } }}
            className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
          >
            <img
              src={LOGO_SRC}
              alt="King of Soulfood Logo"
              className="w-64 md:w-96 object-contain drop-shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Typography — appears at 5s */}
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
