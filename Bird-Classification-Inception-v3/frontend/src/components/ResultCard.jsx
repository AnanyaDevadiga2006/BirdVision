import React from 'react';
import { AlertCircle, RotateCcw, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ResultCard({ imagePreview, prediction, onReset }) {
  if (!prediction) return null;

  const isBird = prediction.is_bird;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={containerVariants}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
    >
      
      {/* Header */}
      <motion.div variants={itemVariants} className="border-b border-gray-100 p-6 text-center flex items-center justify-center gap-2">
        {isBird && <CheckCircle2 className="text-brand-green" size={24} />}
        <h2 className="text-2xl font-bold text-brand-text">
          {isBird ? "Analysis Complete" : "No Bird Detected"}
        </h2>
      </motion.div>

      <div className="flex flex-col md:flex-row">
        {/* Image Preview Side */}
        <motion.div variants={itemVariants} className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-gray-100">
          <div className="relative w-full max-w-sm rounded-xl overflow-hidden shadow-sm aspect-square bg-white flex items-center justify-center">
             <motion.img 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.5, delay: 0.2 }}
               src={imagePreview} 
               alt="Analyzed" 
               className="w-full h-full object-cover" 
             />
          </div>
        </motion.div>
        
        {/* Results Side */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          
          {isBird ? (
            <div className="flex flex-col h-full justify-between">
              <div>
                <motion.p variants={itemVariants} className="text-xs font-bold text-brand-subtext tracking-wider uppercase mb-1">Prediction</motion.p>
                <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8">
                  <span className="text-4xl">🐦</span>
                  <h3 className="text-3xl font-extrabold text-brand-blue leading-tight">
                    {prediction.species}
                  </h3>
                </motion.div>

                <motion.div variants={itemVariants} className="mb-4">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-semibold text-brand-subtext">Confidence Score</span>
                    <span className="text-xl font-bold text-brand-green">{prediction.confidence.toFixed(2)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-2 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${prediction.confidence}%` }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
                      className="bg-brand-green h-full rounded-full" 
                    />
                  </div>
                  <p className="text-xs text-brand-subtext italic">
                    {prediction.confidence > 80 ? "High confidence prediction" : 
                     prediction.confidence > 50 ? "Moderate confidence prediction" : 
                     "Low confidence prediction"}
                  </p>
                </motion.div>
                
                {prediction.top_5 && prediction.top_5.length > 1 && (
                  <motion.div variants={itemVariants} className="mt-6 pt-6 border-t border-gray-100">
                    <p className="text-xs font-bold text-brand-subtext tracking-wider uppercase mb-3">Other Possibilities</p>
                    <div className="space-y-2">
                      {prediction.top_5.slice(1, 4).map((p, idx) => (
                        <div key={idx} className="flex justify-between text-sm text-brand-subtext">
                          <span>{p.class_name}</span>
                          <span>{p.probability.toFixed(1)}%</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
              
              <motion.div variants={itemVariants} className="mt-8">
                <button 
                  onClick={onReset}
                  className="w-full py-3 bg-white text-brand-text font-medium rounded-lg border border-gray-200 hover:bg-gray-50 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 shadow-sm flex items-center justify-center gap-2"
                >
                  <RotateCcw size={18} />
                  Analyze Another Image
                </button>
              </motion.div>
            </div>
          ) : (
            <motion.div variants={itemVariants} className="flex flex-col items-center justify-center h-full text-center">
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6"
              >
                <AlertCircle size={40} className="text-red-500" />
              </motion.div>
              <h3 className="text-2xl font-bold text-brand-text mb-4">No Bird Detected</h3>
              <p className="text-brand-subtext mb-8">
                The uploaded image does not appear to contain a bird. Our model is trained specifically to identify bird species.
              </p>
              
              <button 
                onClick={onReset}
                className="w-full py-3 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-dark-blue hover:-translate-y-0.5 active:scale-95 transition-all duration-200 shadow-sm flex items-center justify-center gap-2"
              >
                <RotateCcw size={18} />
                Upload Another Image
              </button>
            </motion.div>
          )}
          
        </div>
      </div>
    </motion.div>
  );
}
