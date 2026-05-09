import React from 'react';

export function MenuSection() {
  return (
    <section id="menu" className="bg-black text-white py-24 px-4 md:px-12 w-full relative">
      <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-16 text-center">
        COME CORRECT
      </h2>

      {/* Category: The Kings Special */}
      <div className="mb-24">
        <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-12 border-b-4 border-white pb-4 inline-block">
          The Kings Special
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div className="flex flex-col relative group">
            <div className="overflow-hidden mb-6 aspect-square bg-zinc-900 border-2 border-white/10 group-hover:border-white transition-colors">
              <img src="https://say2eatfilestorage.blob.core.windows.net/dashboard-storage/2ce54b04-65e0-441b-80a7-6804a61c322c%2FmuXAznxwq5PcuWqQms9oGS.jpeg" alt="Southern Fried Chicken" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>
            <h4 className="font-black text-2xl uppercase tracking-tighter mb-2">Southern Fried Chicken (3pc)</h4>
            <p className="font-bold text-zinc-500 mb-4">$16.99</p>
            <p className="font-bold text-xs uppercase tracking-widest text-zinc-400">Fried to perfection. High impact flavor.</p>
          </div>

          <div className="flex flex-col relative group md:mt-12">
            <div className="overflow-hidden mb-6 aspect-square bg-zinc-900 border-2 border-white/10 group-hover:border-white transition-colors">
              <img src="https://say2eatfilestorage.blob.core.windows.net/dashboard-storage/2ce54b04-65e0-441b-80a7-6804a61c322c%2FiUSiCoU2WKmcSYm9vnxk5S.jpeg" alt="Smothered Pork Chop" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>
            <h4 className="font-black text-2xl uppercase tracking-tighter mb-2">Smothered Pork Chop (1pc)</h4>
            <p className="font-bold text-zinc-500 mb-4">$13.99</p>
            <p className="font-bold text-xs uppercase tracking-widest text-zinc-400">Smothered in signature savory gravy.</p>
          </div>

          <div className="flex flex-col relative group lg:mt-24">
            <div className="overflow-hidden mb-6 aspect-square bg-zinc-900 border-2 border-white/10 group-hover:border-white transition-colors">
              <img src="https://say2eatfilestorage.blob.core.windows.net/dashboard-storage/2ce54b04-65e0-441b-80a7-6804a61c322c%2FazEfyxu6z1dV2NfG5FzVam.jpeg" alt="Catfish" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>
            <h4 className="font-black text-2xl uppercase tracking-tighter mb-2">Catfish (1pc)</h4>
            <p className="font-bold text-zinc-500 mb-4">$13.99</p>
            <p className="font-bold text-xs uppercase tracking-widest text-zinc-400">Deep fried, seasoned fillet.</p>
          </div>
        </div>
      </div>

      {/* Category: Lunch Meals */}
      <div className="mb-24">
        <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-12 border-b-4 border-white pb-4 inline-block">
          Big Impact Meals
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col relative group">
            <div className="overflow-hidden mb-6 aspect-[4/3] bg-zinc-900 border-2 border-white/10 group-hover:border-white transition-colors">
              <img src="https://say2eatfilestorage.blob.core.windows.net/dashboard-storage/2ce54b04-65e0-441b-80a7-6804a61c322c%2FgXRe73MtMaJpBRHsFgjs1J.jpeg" alt="Pot Roast" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>
            <h4 className="font-black text-xl uppercase tracking-tighter mb-2">Pot Roast</h4>
            <p className="font-bold text-zinc-500 mb-4">$19.99</p>
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 leading-relaxed">Slow cooked bliss. Includes three sides.</p>
          </div>
          
          <div className="flex flex-col relative group">
            <div className="overflow-hidden mb-6 aspect-[4/3] bg-zinc-900 border-2 border-white/10 group-hover:border-white transition-colors">
              <img src="https://say2eatfilestorage.blob.core.windows.net/dashboard-storage/2ce54b04-65e0-441b-80a7-6804a61c322c%2FhRJTpyPC7VV7yM6Bxg6DP1.jpeg" alt="Chittling" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>
            <h4 className="font-black text-xl uppercase tracking-tighter mb-2">Chittling</h4>
            <p className="font-bold text-zinc-500 mb-4">$19.99</p>
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 leading-relaxed">The Soulfood Classic. Includes three sides.</p>
          </div>

          <div className="flex flex-col relative group">
            <div className="overflow-hidden mb-6 aspect-[4/3] bg-zinc-900 border-2 border-white/10 group-hover:border-white transition-colors">
              <img src="https://say2eatfilestorage.blob.core.windows.net/dashboard-storage/2ce54b04-65e0-441b-80a7-6804a61c322c%2F2VTBZymK6jrERAHGb2NFVH.jpeg" alt="Smothered Pork Chops" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>
            <h4 className="font-black text-xl uppercase tracking-tighter mb-2">Smothered Pork Chops</h4>
            <p className="font-bold text-zinc-500 mb-4">$17.99</p>
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 leading-relaxed">Smothered in signature savory gravy. Includes three sides.</p>
          </div>

          <div className="flex flex-col relative group">
            <div className="overflow-hidden mb-6 aspect-[4/3] bg-zinc-900 border-2 border-white/10 group-hover:border-white transition-colors">
              <img src="https://say2eatfilestorage.blob.core.windows.net/dashboard-storage/2ce54b04-65e0-441b-80a7-6804a61c322c%2Fn9x5amDKKj1qjZr4DzqFTo.jpeg" alt="Southern Tender Turkey Wings" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>
            <h4 className="font-black text-xl uppercase tracking-tighter mb-2">Tender Turkey Wings</h4>
            <p className="font-bold text-zinc-500 mb-4">$16.99</p>
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 leading-relaxed">Large tender wings. Pure soul comfort.</p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <a 
          href="https://www.getsauce.com/order/king-of-soulfood/menu" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block bg-white text-black px-12 py-6 font-black uppercase tracking-widest text-sm hover:invert transition-all"
        >
          View Full Interactive Menu
        </a>
      </div>
    </section>
  );
}
