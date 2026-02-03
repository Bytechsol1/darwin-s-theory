import React from 'react';
import { BUSINESS_INFO, OPENING_HOURS, PAYMENT_METHODS } from '../constants';
import { MapPin, Phone, CreditCard, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-stone-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-heading font-bold text-white mb-6 uppercase">
                Find <span className="text-amber-500">Us</span>
              </h2>
              <div className="flex items-start gap-4 mb-4">
                <MapPin className="w-6 h-6 text-amber-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xl text-white font-bold">{BUSINESS_INFO.address}</p>
                  <p className="text-stone-400">{BUSINESS_INFO.city}, {BUSINESS_INFO.state} {BUSINESS_INFO.zip}</p>
                  <p className="text-amber-600 text-sm mt-1 font-semibold">{BUSINESS_INFO.neighborhood}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-amber-500 flex-shrink-0" />
                <p className="text-xl text-white font-bold">{BUSINESS_INFO.phone}</p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-heading font-bold text-white mb-4 flex items-center gap-2">
                <Clock className="w-6 h-6 text-amber-500" />
                Hours of Operation
              </h3>
              <div className="bg-stone-900/50 p-6 rounded-sm border border-stone-800">
                <ul className="space-y-3">
                  {OPENING_HOURS.map((slot, idx) => (
                    <li key={idx} className="flex justify-between items-center text-sm border-b border-stone-800 pb-2 last:border-0 last:pb-0">
                      <span className="text-stone-300 font-semibold">{slot.day}</span>
                      <span className="text-amber-500">{slot.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
               <h3 className="text-xl font-heading font-bold text-white mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-amber-500" />
                Accepted Payment
              </h3>
              <div className="flex flex-wrap gap-2">
                {PAYMENT_METHODS.map((method) => (
                    <span key={method} className="px-3 py-1 bg-stone-900 text-stone-400 text-xs rounded-full border border-stone-800">
                        {method}
                    </span>
                ))}
              </div>
            </div>
          </div>

          {/* Map Side */}
          <div className="h-full min-h-[400px] w-full bg-stone-900 rounded-lg overflow-hidden border border-stone-800 relative group">
             {/* Simulating a map using an image since I can't embed a real Google Map iframe safely without keys */}
             <img 
                src="https://picsum.photos/seed/anchorage_map/800/600?grayscale" 
                alt="Map Location" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
             />
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="bg-stone-950/80 p-6 rounded text-center border border-amber-500/30">
                     <MapPin className="w-10 h-10 text-amber-500 mx-auto mb-2 animate-bounce" />
                     <p className="text-white font-bold">426 G St</p>
                     <p className="text-stone-400 text-sm">Downtown Anchorage</p>
                     <a 
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.address + " " + BUSINESS_INFO.city + " " + BUSINESS_INFO.state)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-block px-4 py-2 bg-amber-600 text-white text-xs font-bold uppercase rounded hover:bg-amber-700 pointer-events-auto transition-colors"
                     >
                         Open in Maps
                     </a>
                 </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;