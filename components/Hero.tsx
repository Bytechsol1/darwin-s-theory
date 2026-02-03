import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/divebar/1920/1080?grayscale" 
          alt="Bar Interior" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/50 via-stone-950/20 to-stone-950" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-4 inline-block px-4 py-1 border border-amber-500/50 rounded-full text-amber-500 text-sm font-semibold tracking-widest uppercase bg-stone-950/50 backdrop-blur-sm">
          Est. 11 Years
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-9xl font-heading font-bold text-white mb-6 tracking-tighter shadow-black drop-shadow-lg">
          DARWIN'S <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700">THEORY</span>
        </h1>
        <p className="text-lg md:text-2xl text-stone-300 mb-10 max-w-2xl mx-auto font-light">
          Anchorage's favorite dive bar. Where the drinks are strong, the popcorn is free, and the stories are real.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <a 
            href="#menu"
            className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-sm uppercase tracking-wider transition-all transform hover:scale-105"
          >
            View Menu
          </a>
          <a 
            href="#contact"
            className="px-8 py-3 border border-stone-500 hover:border-white text-stone-300 hover:text-white font-bold rounded-sm uppercase tracking-wider transition-all"
          >
            Get Directions
          </a>
        </div>

        <div className="mt-16 flex flex-col md:flex-row justify-center gap-8 text-stone-400 text-sm">
            <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500" />
                <span>Open Today: 10:00 AM - 2:30 AM</span>
            </div>
            <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>{BUSINESS_INFO.address}, {BUSINESS_INFO.city}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;