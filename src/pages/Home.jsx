import React from 'react';

// Reusable component for the Drink and Dessert sections
const CategoryCard = ({ title, img }) => (
  <div className="flex flex-col items-center gap-4 group cursor-pointer">
    <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-sm transition-transform duration-300 group-hover:scale-105">
      <img 
        src={img || "https://i.pinimg.com/736x/5e/94/09/5e9409defee3292f28950a9dca38932a.jpg"} 
        alt={title} 
        className="w-full h-full object-cover" 
      />
    </div>
    <span className="text-sm font-medium text-white tracking-wide">{title}</span>
  </div>
);

export default function Home() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="px-6 mb-16">
        <div className="max-w-7xl mx-auto bg-black rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center relative overflow-hidden min-h-[450px]">
          {/* Text Content */}
          <div className="md:w-1/2 z-10 text-white">
            <h1 className="text-4xl md:text-5xl font-serif mb-2">Sweet Moment</h1>
            <h2 className="text-3xl md:text-4xl font-serif mb-8 flex items-center gap-3">
              <span className="w-10 h-10 bg-black/10 rounded-full flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-stone-800 rounded-sm rotate-45" />
              </span> 
              Start Here
            </h2>
            <p className="text-white max-w-sm mb-10 text-lg leading-relaxed">
              From rich, bold coffee to creamy, refreshing milk tea, enjoy your favorite drinks anytime.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#3D2B1F] text-white px-10 py-3 rounded-full text-sm font-bold shadow-lg hover:bg-black transition-colors">
                Order Now
              </button>
              <button className="bg-[#B68D40] text-white px-10 py-3 rounded-full text-sm font-bold shadow-lg hover:bg-[#a17a32] transition-colors">
                Contact
              </button>
            </div>
          </div>

          {/* Hero Image (Coffee Splash) */}
          <div className="md:w-1/2 mt-12 md:mt-3  flex justify-center">
            <img 
              src="https://i.pinimg.com/736x/9c/83/28/9c8328b10f7e8fda36cfa2c026c837e6.jpg" 
              alt="Coffee" 
              className="w-full max-w-md object-contain drop-shadow-2xl "
            />
          </div>
          
          {/* Decorative Coffee Beans (Optional) */}
          <div className="absolute bottom-10 right-10 opacity-20 hidden lg:block">
             {/* You can put bean icons here */}
          </div>
        </div>
      </section>

      {/* Our Drink Section */}
      <section className="max-w-6xl mx-auto px-6 mb-20">
        <h3 className="text-center text-2xl font-extrabold mb-10 text-stone-800">Our Drink</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          <CategoryCard title="Milk Tea" img="https://i.pinimg.com/1200x/4c/f7/4e/4cf74e7497df57f9386ad61e1a782b07.jpg" />
          <CategoryCard title="Coffee" img="https://i.pinimg.com/736x/ed/8c/99/ed8c9988ec045983296a619ebbae8dec.jpg" />
          <CategoryCard title="Matcha" img="https://i.pinimg.com/1200x/0b/1e/33/0b1e33aacaeda61bcff8918b9d7a56cb.jpg" />
        </div>
      </section>

      {/* Our Dessert Section */}
      <section className="max-w-6xl mx-auto px-6 mb-20">
        <h3 className="text-center text-2xl font-extrabold mb-10 text-stone-800">Our Dessert</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          <CategoryCard title="Croissant" img="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=500" />
          <CategoryCard title="Cheesecake" img="https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=500" />
          <CategoryCard title="Mochi" img="https://i.pinimg.com/736x/ca/f0/ac/caf0ac5f8a81ffdcff311c5c883188c6.jpg" />
        </div>
      </section>

      {/* Large Featured Banner */}
      <section className="max-w-7xl mx-auto px-6 mb-12">
        <div className="rounded-[40px] overflow-hidden h-80 shadow-xl group">
          <img 
            src="https://i.pinimg.com/1200x/2b/5f/43/2b5f43b39083af8dffc4b6f0dcebc4c8.jpg" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            alt="Traditional Tea Prep" 
          />
        </div>
      </section>
    </div>
  );
}