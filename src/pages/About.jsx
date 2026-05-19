import React from 'react';

export default function About() {
  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header Section */}
      <section className="bg-[#E5D5BC]/20 py-24 px-6 text-center">
        <span className="text-amber-800 font-bold tracking-[0.3em] text-[10px] uppercase mb-4 block">Our Story</span>
        <h1 className="text-5xl font-serif text-stone-900 mb-6">Brewing Memories <br/> Since 2024</h1>
        <p className="max-w-2xl mx-auto text-stone-600 leading-relaxed text-lg italic">
          "More than just a cup of coffee—we’re a space for connection, 
          creativity, and the perfect sweet moment."
        </p>
      </section>

      {/* Philosophy Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-[3/4] rounded-[40px] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800" 
              className="w-full h-full object-cover" 
              alt="Inside the shop" 
            />
          </div>
          {/* Decorative badge */}
          <div className="absolute -bottom-6 -right-6 bg-[#B68D40] text-white w-32 h-32 rounded-full flex items-center justify-center text-center p-4 text-[10px] font-bold uppercase tracking-tighter shadow-xl rotate-12">
            Locally Sourced Beans
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-serif text-stone-800 mb-4">The Craft</h2>
            <p className="text-stone-600 leading-relaxed">
              Based in the heart of Phnom Penh, Brew Haven started with a simple idea: 
              that specialty coffee should be accessible and enjoyable. We source our 
              beans from ethical growers across Southeast Asia and roast them to 
              bring out their unique floral and chocolatey profiles.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 pt-4">
            <div>
              <h4 className="font-bold text-stone-800 uppercase text-xs mb-2 tracking-widest">The Milk Tea</h4>
              <p className="text-stone-500 text-[11px] leading-relaxed">
                Brewed fresh every 4 hours using loose-leaf tea and organic milk.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-stone-800 uppercase text-xs mb-2 tracking-widest">The Pastries</h4>
              <p className="text-stone-500 text-[11px] leading-relaxed">
                Hand-rolled croissants and mochi made daily by our master baker.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="mx-6">
        <div className="max-w-7xl mx-auto bg-[#3D2B1F] rounded-[40px] p-12 md:p-20 text-center text-white">
          <h2 className="text-3xl font-serif mb-6">A Space for Everyone</h2>
          <p className="max-w-xl mx-auto text-stone-300 mb-10 leading-relaxed">
            Whether you're looking for a quiet corner to work or a vibrant spot to catch up with friends, 
            our doors are open. We believe in the ritual of the coffee break as a way to slow down.
          </p>
          <div className="flex justify-center gap-12">
            <div className="text-center">
              <div className="text-3xl font-serif text-[#B68D40]">15+</div>
              <div className="text-[10px] uppercase tracking-[0.2em] mt-2">Unique Blends</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif text-[#B68D40]">200+</div>
              <div className="text-[10px] uppercase tracking-[0.2em] mt-2">Daily Guests</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif text-[#B68D40]">100%</div>
              <div className="text-[10px] uppercase tracking-[0.2em] mt-2">Organic</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}