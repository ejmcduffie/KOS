/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedSection } from './components/FeaturedSection';
import { MenuSection } from './components/MenuSection';
import { DeliverySection } from './components/DeliverySection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <main className="font-sans overflow-x-clip min-h-screen relative">
      <Navbar />
      <HeroSection />
      <FeaturedSection />
      <MenuSection />
      <DeliverySection />
      <Footer />
    </main>
  );
}
