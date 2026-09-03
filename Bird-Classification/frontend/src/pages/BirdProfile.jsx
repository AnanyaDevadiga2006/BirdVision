import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Image as ImageIcon, Info, Target, Map, Leaf, Bug, Loader2 } from 'lucide-react';
import BirdImage from '../components/BirdImage';
import { useEffect } from 'react';
import { getDisplayName, cleanText } from '../utils/speciesUtils';

export default function BirdProfile({ birdName, onBack }) {
  const [info, setInfo] = useState(null);
  const [infoState, setInfoState] = useState('loading'); // 'loading' | 'loaded' | 'error'

  useEffect(() => {
    if (!birdName) return;
    
    let isMounted = true;
    setInfoState('loading');
    setInfo(null);
    
    fetch(`http://localhost:8000/api/birds/${encodeURIComponent(birdName)}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Not found');
        }
        return res.json();
      })
      .then(data => {
        if (isMounted) {
          const cleanedData = { ...data };
          ['habitat', 'diet', 'distribution', 'behaviour', 'did_you_know'].forEach(key => {
            if (cleanedData[key]) {
              cleanedData[key] = cleanText(cleanedData[key]);
            }
          });
          setInfo(cleanedData);
          setInfoState('loaded');
        }
      })
      .catch(err => {
        if (isMounted) {
          console.error("Error fetching bird info:", err);
          setInfoState('error');
        }
      });
      
    return () => {
      isMounted = false;
    };
  }, [birdName]);

  // Title case for the common name using utility
  const displayCommonName = birdName ? getDisplayName(birdName) : 'Unknown Bird';

  // Format image source to use the backend API
  // Using encodeURIComponent safely handles spaces and special characters
  const imageSrc = birdName ? `http://localhost:8000/api/birds/${encodeURIComponent(birdName)}/image` : '';

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, staggerChildren: 0.1 }
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      exit="exit"
      className="w-full max-w-4xl mx-auto"
    >
      {/* Back Button */}
      <motion.button
        variants={itemVariants}
        onClick={onBack}
        className="group flex items-center gap-2 text-brand-subtext hover:text-brand-green font-semibold mb-8 transition-colors"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        Back to Explore Birds
      </motion.button>

      {/* Header Profile */}
      <motion.div variants={itemVariants} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8 flex flex-col md:flex-row">
        {/* Image Area */}
        <div className="w-full md:w-1/3 p-0 md:border-r border-gray-100 relative min-h-[250px] overflow-hidden group">
          <BirdImage 
            birdName={birdName} 
            alt={displayCommonName}
            className="w-full h-full rounded-none"
            priority={true}
          />
        </div>

        {/* Title Area */}
        <div className="p-8 md:p-12 flex-1 flex flex-col justify-center overflow-hidden">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-4xl mb-4"
          >
            🐦
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-4xl md:text-5xl font-extrabold text-brand-dark-text mb-2 uppercase tracking-tight"
          >
            {displayCommonName}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-lg italic text-brand-subtext font-serif flex items-center gap-2"
          >
            {infoState === 'loading' ? (
              <><Loader2 size={16} className="animate-spin" /> Loading bird information...</>
            ) : (
              info?.scientific_name || "Information not available for this species."
            )}
          </motion.p>
        </div>
      </motion.div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-brand-light-green rounded-lg">
              <Leaf size={20} className="text-brand-green" />
            </div>
            <h3 className="text-lg font-bold text-brand-dark-text uppercase tracking-wide">Habitat</h3>
          </div>
          <p className="text-brand-subtext leading-relaxed">
            {infoState === 'loading' ? 'Loading bird information...' : (info?.habitat || 'Information not available for this species.')}
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-brand-light-green rounded-lg">
              <Bug size={20} className="text-brand-orange" />
            </div>
            <h3 className="text-lg font-bold text-brand-dark-text uppercase tracking-wide">Diet</h3>
          </div>
          <p className="text-brand-subtext leading-relaxed">
            {infoState === 'loading' ? 'Loading bird information...' : (info?.diet || 'Information not available for this species.')}
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-brand-light-green rounded-lg">
              <Map size={20} className="text-purple-600" />
            </div>
            <h3 className="text-lg font-bold text-brand-dark-text uppercase tracking-wide">Distribution</h3>
          </div>
          <p className="text-brand-subtext leading-relaxed">
            {infoState === 'loading' ? 'Loading bird information...' : (info?.distribution || 'Information not available for this species.')}
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-brand-light-green rounded-lg">
              <Info size={20} className="text-cyan-600" />
            </div>
            <h3 className="text-lg font-bold text-brand-dark-text uppercase tracking-wide">Details</h3>
          </div>
          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-semibold text-brand-dark-text uppercase tracking-wider mb-1">Behaviour</h4>
              <p className="text-sm text-brand-subtext">{infoState === 'loading' ? 'Loading bird information...' : (info?.behaviour || "Information not available for this species.")}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-brand-dark-text uppercase tracking-wider mb-1">Did you know?</h4>
              <p className="text-sm text-brand-subtext">{infoState === 'loading' ? 'Loading bird information...' : (info?.did_you_know || "Information not available for this species.")}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
