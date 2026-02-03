import React from 'react';
import { REVIEWS } from '../constants';
import { Star, Quote } from 'lucide-react';
import { ReviewSentiment } from '../types';

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-stone-900 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 uppercase">
            The <span className="text-amber-500">Word</span> on the Street
          </h2>
          <div className="flex justify-center items-center gap-2 text-stone-400">
             <div className="flex text-amber-500">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current opacity-50" />
             </div>
             <span>129 Reviews on YP</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div 
              key={review.id} 
              className={`bg-stone-950 p-8 rounded-sm relative border-l-4 ${
                  review.sentiment === ReviewSentiment.POSITIVE ? 'border-green-600' : 
                  review.sentiment === ReviewSentiment.NEGATIVE ? 'border-red-800' : 'border-stone-600'
              }`}
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-stone-800" />
              <div className="mb-4">
                  <h3 className="font-heading font-bold text-lg text-white mb-1">"{review.title}"</h3>
                  <div className="flex gap-1 mb-2">
                     {/* Dynamic Star rendering based on sentiment assumption for visual flair */}
                     {review.sentiment === ReviewSentiment.POSITIVE && (
                         <>
                            <Star className="w-3 h-3 text-amber-600 fill-current" />
                            <Star className="w-3 h-3 text-amber-600 fill-current" />
                            <Star className="w-3 h-3 text-amber-600 fill-current" />
                            <Star className="w-3 h-3 text-amber-600 fill-current" />
                            <Star className="w-3 h-3 text-amber-600 fill-current" />
                         </>
                     )}
                     {review.sentiment === ReviewSentiment.NEUTRAL && (
                         <>
                            <Star className="w-3 h-3 text-amber-600 fill-current" />
                            <Star className="w-3 h-3 text-amber-600 fill-current" />
                            <Star className="w-3 h-3 text-amber-600 fill-current" />
                         </>
                     )}
                     {review.sentiment === ReviewSentiment.NEGATIVE && (
                         <>
                            <Star className="w-3 h-3 text-amber-600 fill-current" />
                         </>
                     )}
                  </div>
              </div>
              
              <p className="text-stone-400 text-sm mb-6 leading-relaxed italic">
                {review.content}
              </p>
              
              <div className="mt-auto border-t border-stone-900 pt-4 flex justify-between items-center text-xs text-stone-500">
                <div>
                    <span className="font-bold text-stone-300 block">{review.author}</span>
                    {review.location && <span>{review.location}</span>}
                </div>
                <div className="text-right">
                    <span className="block">{review.date}</span>
                    <span className="text-stone-600">via {review.source}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;