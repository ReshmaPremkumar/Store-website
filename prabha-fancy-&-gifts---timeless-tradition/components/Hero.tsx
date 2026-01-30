
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[60vh] md:h-[75vh] flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 hero-bg"></div>
      <div className="relative z-10 px-4">
        <h2 className="font-serif text-4xl md:text-7xl mb-6 drop-shadow-lg leading-tight">
          Timeless Tradition,<br /><span className="italic">Exquisite Craft</span>
        </h2>
        <p className="text-lg md:text-xl mb-8 font-light tracking-wide max-w-2xl mx-auto drop-shadow-md">
          Curating the finest imitation jewelry and traditional gifts for your special moments since 1995.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-transparent border-2 border-white hover:bg-white hover:text-[#800000] transition-all px-10 py-3 text-lg font-medium tracking-widest uppercase">
            Shop Collection
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
