import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ExploreGallery from '../components/ExploreGallery';
import BirdProfile from './BirdProfile';

export default function Explore({ selectedBird, setSelectedBird }) {
  // Scroll to top when bird is selected or deselected
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedBird]);

  // Page Transition variants
  const pageVariants = {
    initial: { opacity: 0, y: 15 },
    in: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    out: { opacity: 0, y: -15, transition: { duration: 0.2, ease: "easeIn" } }
  };

  return (
    <div className="w-full h-full pt-8 pb-12">
      <AnimatePresence mode="wait">
        {!selectedBird ? (
          <motion.div
            key="gallery"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <ExploreGallery onSelectBird={setSelectedBird} />
          </motion.div>
        ) : (
          <motion.div
            key="profile"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <BirdProfile 
              birdName={selectedBird} 
              onBack={() => setSelectedBird(null)} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
