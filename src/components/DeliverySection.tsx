import React from 'react';

export function DeliverySection() {
  return (
    <section id="delivery" className="bg-white text-black py-24 px-4 md:px-12 w-full">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none w-full md:w-1/2">
          FEED THE<br/>
          KING IN YOU
        </h2>
        
        <div className="flex flex-col gap-8 w-full md:w-1/2 border-l-8 border-black pl-8">
          <p className="font-bold text-lg max-w-sm uppercase tracking-widest leading-relaxed">
            Get your King of Soulfood Delivered Fast! We partner with Uber Eats and Doordash.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-4">
            <a 
              href="https://www.getsauce.com/order/king-of-soulfood/menu" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-black text-white px-8 py-4 font-black uppercase tracking-widest text-sm hover:bg-gray-800 transition-colors flex items-center gap-4"
            >
              Order via GetSauce
            </a>
            <a 
              href="https://app.blackandmobile.com/marketplace/merchants/cmc97zs6d03fhs60ai1bfa3kr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="border-2 border-black text-black px-8 py-4 font-black uppercase tracking-widest text-sm hover:bg-black hover:text-white transition-all flex items-center gap-4"
            >
              Order via Black & Mobile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
