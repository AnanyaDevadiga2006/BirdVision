import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XCircle } from 'lucide-react';
import UploadArea from '../components/UploadArea';
import AnalysisCard from '../components/AnalysisCard';
import ResultCard from '../components/ResultCard';
import BirdInformationCard from '../components/BirdInformationCard';

export default function Home({ navigateToExplore }) {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [appState, setAppState] = useState('upload'); // 'upload' | 'preview' | 'analyzing' | 'result'
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState(null);

  // Clear toast after 5s
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleImageSelect = (file) => {
    if (!file) return;
    
    // Check file size (e.g. max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError("File is too large. Maximum size is 10MB.");
      return;
    }
    
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setAppState('preview');
    setError(null);
  };

  const resetFlow = () => {
    setImageFile(null);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
    setPrediction(null);
    setError(null);
    setAppState('upload');
  };

  const analyzeImage = async () => {
    setAppState('analyzing');
    setError(null);

    const formData = new FormData();
    formData.append('file', imageFile);

    try {
      // Connect to the FastAPI backend running on port 8000
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      setPrediction(data);
      setAppState('result');
    } catch (err) {
      console.error(err);
      setError("Failed to analyze image. Please ensure the backend is running.");
      setAppState('preview'); // Go back so they can try again
    }
  };

  // Stagger variants for Hero
  const heroVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const heroItemVariants = {
    hidden: { opacity: 0, y: -15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  // Page Transition variants
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    out: { opacity: 0, y: -20, transition: { duration: 0.2, ease: "easeIn" } }
  };

  return (
    <div className="w-full h-full pt-8 pb-12 relative">
      
      {/* Toast Notification System */}
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className="fixed top-24 left-1/2 z-50 flex items-center gap-3 bg-white border border-red-200 shadow-lg py-3 px-5 rounded-full"
          >
            <XCircle className="text-red-500" size={20} />
            <span className="text-sm font-medium text-brand-dark-text">{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Header */}
      {appState === 'upload' && (
        <motion.div 
          initial="hidden"
          animate="show"
          variants={heroVariants}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <motion.h1 variants={heroItemVariants} className="text-4xl md:text-5xl font-extrabold text-brand-dark-text mb-4 tracking-tight">
            Discover the Bird in Every Image
          </motion.h1>
          <motion.p variants={heroItemVariants} className="text-lg text-brand-subtext">
            Upload a bird image and let AI identify its species with confidence.
          </motion.p>
        </motion.div>
      )}

      {/* Main Content Area */}
      <div className={`mx-auto ${appState === 'result' && prediction?.is_bird ? 'max-w-6xl' : 'max-w-4xl'}`}>
        <AnimatePresence mode="wait">
          
          {appState === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
            >
              <UploadArea onFileSelect={handleImageSelect} />
            </motion.div>
          )}

          {(appState === 'preview' || appState === 'analyzing') && (
            <motion.div
              key="preview"
              variants={pageVariants}
              initial="initial"
              animate="in"
              exit="out"
            >
              <AnalysisCard 
                imagePreview={imagePreview}
                isAnalyzing={appState === 'analyzing'}
                onAnalyze={analyzeImage}
                onCancel={resetFlow}
                error={null} // Handled by toast now
              />
            </motion.div>
          )}

          {appState === 'result' && (
            <motion.div
              key="result"
              variants={pageVariants}
              initial="initial"
              animate="in"
              exit="out"
              className="flex flex-col lg:flex-row gap-6"
            >
              <div className="flex-1 min-w-0">
                <ResultCard 
                  imagePreview={imagePreview} 
                  prediction={prediction} 
                  onReset={resetFlow}
                  onLearnMore={() => navigateToExplore && navigateToExplore(prediction.species)}
                />
              </div>
              
              {prediction?.is_bird && (
                <div className="w-full lg:w-80 xl:w-[400px] shrink-0">
                  <BirdInformationCard 
                    birdName={prediction.species}
                    confidence={prediction.confidence}
                  />
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
