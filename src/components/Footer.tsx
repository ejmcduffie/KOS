import React from 'react';

export function Footer() {
  return (
    <footer id="about" className="bg-black text-white py-24 px-4 md:px-12 w-full">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t-8 border-white pt-12">
        
        <div className="col-span-1 md:col-span-1">
          <img src="/demo/king-of-soul-food/images/LOGO.png" alt="King of Soulfood logo" className="w-32 h-auto mb-6" />
          <p className="font-bold text-xs uppercase tracking-widest text-zinc-400">
            &copy; {new Date().getFullYear()} King of Soulfood.<br/>All rights reserved.
          </p>
        </div>

        <div className="col-span-1 md:col-span-1 flex flex-col">
          <h3 className="font-black text-2xl uppercase tracking-tighter mb-4">Phone</h3>
          <p className="font-bold text-sm tracking-widest text-zinc-300 mb-2">407.290.2182</p>
          <p className="font-bold text-sm tracking-widest text-zinc-300 mb-2">407.290.2380</p>
          <p className="font-bold text-sm tracking-widest text-zinc-300">321.239.9039</p>
        </div>

        <div className="col-span-1 md:col-span-1 flex flex-col">
          <h3 className="font-black text-2xl uppercase tracking-tighter mb-4">Location</h3>
          <p className="font-bold text-sm tracking-widest text-zinc-300 mb-2">1208 Bruton Blvd</p>
          <p className="font-bold text-sm tracking-widest text-zinc-300">Orlando, FL 32805</p>
        </div>

        <div className="col-span-1 md:col-span-1 flex flex-col">
          <h3 className="font-black text-2xl uppercase tracking-tighter mb-4">Hours</h3>
          <p className="font-bold text-sm tracking-widest text-zinc-300 mb-2">TUES - SUN: 11AM - 9PM</p>
          <p className="font-bold text-sm tracking-widest text-zinc-300 text-yellow-500 uppercase">Specials (Tues-Fri): 11AM - 3PM</p>
        </div>

      </div>
    </footer>
  );
}
