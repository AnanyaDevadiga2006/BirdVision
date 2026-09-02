import React, { useState, useMemo } from 'react';
import { Search, XCircle, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BirdCard from './BirdCard';
import classNames from '../data/class_names.json';

export default function ExploreGallery({ onSelectBird }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(48);

  const filteredBirds = useMemo(() => {
    if (!searchQuery.trim()) return classNames;
    const query = searchQuery.trim().toLowerCase().replace(/[-_]/g, ' ');
    return classNames.filter(bird => {
      const normalizedName = bird.toLowerCase().replace(/[-_]/g, ' ');
      return normalizedName.includes(query);
    });
  }, [searchQuery]);

  // Reset visible count when search changes
  React.useEffect(() => {
    setVisibleCount(48);
  }, [searchQuery]);

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 48, filteredBirds.length));
  };

  return (
    <div className="w-full">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-4xl font-extrabold text-brand-dark-text mb-4 tracking-tight">
          Explore Birds
        </h1>
        <p className="text-lg text-brand-subtext mb-8">
          Discover and learn about the {classNames.length} bird species supported by BirdVision.
        </p>
        
        <div className="relative max-w-md mx-auto shadow-sm group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="text-gray-400 group-focus-within:text-brand-green transition-colors" size={20} />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-10 py-3.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green transition-all"
            placeholder="Search birds..."
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
            >
              <XCircle size={18} />
            </button>
          )}
        </div>
        
        <div className="mt-6 inline-block bg-brand-light-green px-4 py-1.5 rounded-full text-sm font-semibold text-emerald-800 uppercase tracking-wider">
          {filteredBirds.length} {filteredBirds.length === 1 ? 'species' : 'species'} found
        </div>
      </div>

      {filteredBirds.length > 0 ? (
        <>
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredBirds.slice(0, visibleCount).map((bird) => (
                <BirdCard 
                  key={bird} 
                  species={bird} 
                  onClick={onSelectBird} 
                />
              ))}
            </AnimatePresence>
          </motion.div>
          
          {visibleCount < filteredBirds.length && (
            <div className="mt-12 text-center">
              <button 
                onClick={loadMore}
                className="inline-flex items-center gap-2 px-8 py-3 bg-white border border-gray-200 text-brand-dark-text font-bold rounded-xl hover:bg-brand-gray hover:-translate-y-1 hover:shadow-md active:translate-y-0 transition-all shadow-sm group"
              >
                Load More <ChevronDown size={18} />
              </button>
            </div>
          )}
        </>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="flex flex-col items-center justify-center py-16 text-center"
        >
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-sm">
            <Search size={32} className="text-gray-400" />
          </div>
          <h3 className="text-2xl font-bold text-brand-dark-text mb-3">No birds found</h3>
          <p className="text-brand-subtext mb-8">We couldn't find a bird matching your search.</p>
          <button 
            onClick={() => setSearchQuery('')}
            className="px-8 py-3 bg-brand-green text-white font-bold rounded-xl hover:shadow-lg hover:-translate-y-1 active:translate-y-0 transition-all shadow-sm flex items-center gap-2"
          >
            <XCircle size={18} />
            Clear Search
          </button>
        </motion.div>
      )}
    </div>
  );
}
