import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Info, Target, Map, Leaf, Bug } from 'lucide-react';
import { cleanText } from '../utils/speciesUtils';

export default function BirdInformationCard({ birdName, confidence }) {
  const [info, setInfo] = useState({
    scientificName: "Loading...",
    habitat: "Loading...",
    diet: "Loading...",
    distribution: "Loading..."
  });

  useEffect(() => {
    if (!birdName) return;

    let isMounted = true;
    setInfo({
      scientificName: "Loading...",
      habitat: "Loading...",
      diet: "Loading...",
      distribution: "Loading..."
    });

    fetch(`http://localhost:8000/api/birds/${encodeURIComponent(birdName)}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(data => {
        if (isMounted) {
          setInfo({
            scientificName: data.scientific_name || "Information unavailable",
            habitat: cleanText(data.habitat) || "Information unavailable",
            diet: cleanText(data.diet) || "Information unavailable",
            distribution: cleanText(data.distribution) || "Information unavailable"
          });
        }
      })
      .catch(err => {
        if (isMounted) {
          setInfo({
            scientificName: "Information unavailable",
            habitat: "Information unavailable",
            diet: "Information unavailable",
            distribution: "Information unavailable"
          });
        }
      });

    return () => {
      isMounted = false;
    };
  }, [birdName]);

  // Title case for the common name
  const displayCommonName = birdName 
    ? birdName.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ') 
    : 'Unknown Bird';

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={containerVariants}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-full flex flex-col"
    >
      <div className="bg-brand-gray p-6 border-b border-gray-100 flex items-center gap-3">
        <span className="text-2xl">🐦</span>
        <h3 className="text-xl font-bold text-brand-dark-text tracking-wide">Bird Information</h3>
      </div>
      
      <div className="p-6 md:p-8 flex flex-col gap-6 flex-1 bg-white">
        
        {/* Names Header */}
        <motion.div variants={itemVariants} className="border-b border-gray-50 pb-4">
          <h2 className="text-2xl font-extrabold text-brand-dark-text mb-1 uppercase tracking-tight">{displayCommonName}</h2>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-brand-subtext uppercase tracking-wider mb-1">Scientific Name</span>
            <span className="text-sm italic text-brand-subtext">{info.scientificName}</span>
          </div>
        </motion.div>

        {/* Confidence (Animated) */}
        <motion.div variants={itemVariants} className="bg-brand-light-green rounded-xl p-4 border border-brand-green/20">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Target size={16} className="text-brand-green" />
              <span className="text-sm font-semibold text-emerald-800 uppercase tracking-wider text-xs">Confidence</span>
            </div>
            <span className="text-sm font-bold text-brand-green">{confidence.toFixed(2)}%</span>
          </div>
          <div className="w-full bg-white/60 rounded-full h-2 overflow-hidden shadow-inner">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${confidence}%` }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
              className="bg-brand-green h-full rounded-full" 
            />
          </div>
        </motion.div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 gap-5">
          <motion.div variants={itemVariants} className="flex gap-4">
            <div className="mt-0.5">
              <Leaf size={18} className="text-brand-green" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-brand-subtext uppercase tracking-wider mb-1">Habitat</h4>
              <p className="text-sm text-brand-dark-text leading-relaxed">{info.habitat}</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-4">
            <div className="mt-0.5">
              <Bug size={18} className="text-brand-orange" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-brand-subtext uppercase tracking-wider mb-1">Diet</h4>
              <p className="text-sm text-brand-dark-text leading-relaxed">{info.diet}</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-4">
            <div className="mt-0.5">
              <Map size={18} className="text-purple-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-brand-subtext uppercase tracking-wider mb-1">Distribution</h4>
              <p className="text-sm text-brand-dark-text leading-relaxed">{info.distribution}</p>
            </div>
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}
