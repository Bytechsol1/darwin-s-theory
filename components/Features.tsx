import React from 'react';
import { Beer, Popcorn, DollarSign, Users } from 'lucide-react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-stone-950 border-y border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-stone-900/50 p-6 rounded-lg border border-stone-800 hover:border-amber-500/50 transition-colors">
            <Users className="w-10 h-10 text-amber-500 mb-4" />
            <h3 className="text-xl font-heading font-bold text-white mb-2">Local & Tourist Favorite</h3>
            <p className="text-stone-400 text-sm">A welcoming atmosphere for everyone, from Anchorage locals to world travelers.</p>
          </div>
          
          <div className="bg-stone-900/50 p-6 rounded-lg border border-stone-800 hover:border-amber-500/50 transition-colors">
            <Popcorn className="w-10 h-10 text-amber-500 mb-4" />
            <h3 className="text-xl font-heading font-bold text-white mb-2">Free Popcorn</h3>
            <p className="text-stone-400 text-sm">Enjoy our famous fresh popcorn on the house with every drink.</p>
          </div>

          <div className="bg-stone-900/50 p-6 rounded-lg border border-stone-800 hover:border-amber-500/50 transition-colors">
            <Beer className="w-10 h-10 text-amber-500 mb-4" />
            <h3 className="text-xl font-heading font-bold text-white mb-2">Brew Pub Vibes</h3>
            <p className="text-stone-400 text-sm">Classic dive bar feel with a great selection of beers and spirits.</p>
          </div>

          <div className="bg-stone-900/50 p-6 rounded-lg border border-stone-800 hover:border-amber-500/50 transition-colors">
            <DollarSign className="w-10 h-10 text-amber-500 mb-4" />
            <h3 className="text-xl font-heading font-bold text-white mb-2">Affordable Prices</h3>
            <p className="text-stone-400 text-sm">Reasonable prices for drinks in the heart of Downtown Anchorage.</p>
          </div>
        </div>
        
        <div className="mt-12 text-center">
             <p className="text-stone-500 text-sm uppercase tracking-widest">Also featuring: {FEATURES.join(" • ")}</p>
        </div>
      </div>
    </section>
  );
};

export default Features;