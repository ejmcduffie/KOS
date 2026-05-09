import React from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed w-full z-50 mix-blend-difference text-white py-6 px-4 md:px-12 flex justify-end items-center top-0">

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 font-bold tracking-widest text-sm uppercase">
        <li><a href="#menu" className="hover:line-through">Menu</a></li>
        <li><a href="#about" className="hover:line-through">Contact</a></li>
        <li><a href="#delivery" className="hover:line-through">Delivery</a></li>
      </ul>

      {/* Mobile Menu Button */}
      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black text-white flex flex-col items-center justify-center text-4xl font-black uppercase tracking-tighter gap-8 z-40 bg-opacity-95">
          <a href="#menu" onClick={() => setIsOpen(false)}>Menu</a>
          <a href="#about" onClick={() => setIsOpen(false)}>Contact</a>
          <a href="#delivery" onClick={() => setIsOpen(false)}>Delivery</a>
        </div>
      )}
    </nav>
  );
}
