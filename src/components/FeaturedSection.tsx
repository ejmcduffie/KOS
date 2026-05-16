import React from 'react';
import { motion } from 'motion/react';

export function FeaturedSection() {
  return (
    <section id="featured" className="bg-white text-black py-24 px-4 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center overflow-hidden">
      
      {/* Bold Typography */}
      <div className="flex flex-col justify-center relative order-2 md:order-1">
        <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6">
          $5 HOLLA<br/>
          BOWL
        </h2>
        <div className="bg-black w-24 h-2 mb-8"></div>
        <p className="font-bold text-lg leading-relaxed max-w-md w-full">
          Experience our signature Holla Bowl! Mix of fried chicken, smothered dishes, and classic soul food favorites in a bowl. Perfect for lunch or dinner. Mixes change daily!
        </p>
        <p className="font-bold text-lg leading-relaxed max-w-md w-full mt-4 text-red-600">
          $5 Holla Specials (Tues-Fri): 11AM - 3PM
        </p>
        <a 
          href="https://www.getsauce.com/order/king-of-soulfood/menu" 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-12 inline-block uppercase font-black tracking-widest text-sm bg-black text-white px-8 py-4 w-fit hover:bg-gray-800 transition-colors"
        >
          Order The Bowl
        </a>
      </div>

      {/* Edgy Image Display */}
      <motion.div 
        initial={{ filter: 'grayscale(100%)', scale: 0.9 }}
        whileInView={{ filter: 'grayscale(0%)', scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative order-1 md:order-2"
      >
        <img 
          src="/demo/king-of-soul-food/images/holla_bowl_featured.png" 
          alt="$5 Holla Bowl" 
          className="w-full h-auto object-cover rounded-sm grayscale-[20%] hover:grayscale-0 transition-all duration-500 shadow-2xl"
        />
        <div className="absolute top-4 right-4 bg-black text-white px-4 py-2 font-black uppercase text-xl transform rotate-3">
          $5 Only
        </div>
      </motion.div>

    </section>
  );
}
