import React from 'react';
import { MENU_ITEMS } from '../constants';

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-stone-950 relative">
       {/* Background accent */}
       <div className="absolute top-0 right-0 w-1/2 h-full bg-stone-900/20 skew-x-12 z-0 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 uppercase">
            Our <span className="text-amber-500">Selection</span>
          </h2>
          <p className="text-stone-400 max-w-2xl mx-auto">
            Simple, effective, and priced right. We stick to what works.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
            {MENU_ITEMS.map((item) => (
                <div key={item.id} className="group bg-stone-900 border border-stone-800 overflow-hidden flex flex-col sm:flex-row hover:border-amber-700/50 transition-all duration-300">
                    <div className="sm:w-1/3 h-48 sm:h-auto overflow-hidden relative">
                         <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                        />
                         <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                    </div>
                    <div className="p-6 sm:w-2/3 flex flex-col justify-center">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="text-xl font-heading font-bold text-white">{item.name}</h3>
                                <span className="text-xs font-semibold text-amber-500 uppercase tracking-wider">{item.category}</span>
                            </div>
                            <span className="text-xl font-bold text-amber-500">{item.price}</span>
                        </div>
                        <p className="text-stone-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                </div>
            ))}
        </div>
        
        <div className="mt-12 text-center">
            <p className="text-stone-500 italic">Full bar available including cocktails and spirits.</p>
        </div>
      </div>
    </section>
  );
};

export default Menu;