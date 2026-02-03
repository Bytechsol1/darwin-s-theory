import React from 'react';
import { BUSINESS_INFO } from '../constants';
import { Beer } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-6">
            <Beer className="h-6 w-6 text-stone-600" />
            <span className="font-heading text-lg font-bold tracking-wider text-stone-500">
              DARWIN'S THEORY
            </span>
        </div>
        
        <div className="text-stone-600 text-sm text-center space-y-2">
            <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
            <p className="text-xs">Provided by {BUSINESS_INFO.name}. Unofficial fan page/demo based on yellowpages data.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;