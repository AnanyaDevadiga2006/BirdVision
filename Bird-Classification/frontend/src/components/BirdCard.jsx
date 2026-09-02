import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import BirdImage from './BirdImage';
import { getDisplayName } from '../utils/speciesUtils';

export default function BirdCard({ species, onClick }) {
  // Title case for the common name using the utility
  const displayCommonName = species ? getDisplayName(species) : 'Unknown Bird';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick(species)}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-md hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex flex-col h-full"
    >
      {/* Image Area */}
      <div className="w-full h-48 border-b border-gray-100 relative overflow-hidden group-hover:bg-brand-light-green/20 transition-colors">
        <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-500">
          <BirdImage 
            birdName={species} 
            alt={displayCommonName} 
            className="w-full h-full rounded-none" 
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-extrabold text-brand-dark-text group-hover:text-brand-green transition-colors duration-300 mb-1 uppercase tracking-tight line-clamp-2 leading-tight">
            {displayCommonName}
          </h3>
          <p className="text-xs text-brand-subtext uppercase tracking-wider mb-4">
            Species Data
          </p>
        </div>
        
        <div className="flex items-center text-sm font-semibold text-brand-green/80 group-hover:text-brand-green transition-colors gap-1">
          View Bird <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}
