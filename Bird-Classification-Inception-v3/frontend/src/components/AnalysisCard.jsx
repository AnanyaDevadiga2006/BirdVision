import React from 'react';
import { Loader2, ArrowLeft, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AnalysisCard({ imagePreview, isAnalyzing, onAnalyze, onCancel, error }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
      
      {/* Image Preview Side */}
      <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-gray-100">
        <div className="relative w-full max-w-sm rounded-xl overflow-hidden shadow-sm aspect-square bg-white flex items-center justify-center group">
          {imagePreview ? (
            <motion.img 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              src={imagePreview} 
              alt="Preview" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            />
          ) : (
            <span className="text-gray-400">No image selected</span>
          )}
          
          {/* Scanning Overlay (visible only during analysis) */}
          {isAnalyzing && (
            <div className="absolute inset-0 bg-brand-blue/10 pointer-events-none">
              <motion.div 
                className="w-full h-1 bg-brand-blue/50 shadow-[0_0_15px_rgba(0,82,204,0.5)]"
                animate={{ y: ["0%", "100%", "0%"] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              />
            </div>
          )}
        </div>
      </div>
      
      {/* Action Side */}
      <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
        
        {isAnalyzing ? (
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-8">
               <div className="absolute inset-0 bg-brand-light-blue rounded-full animate-ping opacity-75"></div>
               <div className="relative bg-white p-4 rounded-full shadow-md z-10 border border-gray-100">
                 <Loader2 size={40} className="text-brand-blue animate-spin" />
               </div>
            </div>
            <h3 className="text-2xl font-bold text-brand-text mb-3">Analyzing image...</h3>
            <p className="text-brand-subtext flex items-center justify-center gap-2">
              <Cpu size={18} className="text-brand-blue" />
              AI is identifying the bird species
            </p>
          </div>
        ) : (
          <div className="flex flex-col">
            <h3 className="text-2xl font-bold text-brand-text mb-2">Image Analysis</h3>
            <p className="text-brand-subtext mb-8">Review your uploaded image before running the AI identification model.</p>
            
            <div className="bg-brand-light-blue rounded-xl p-6 border border-blue-100 mb-8 transition-transform hover:-translate-y-1 duration-300">
              <h4 className="font-bold text-brand-dark-blue mb-1">Ready to identify</h4>
              <p className="text-sm text-brand-blue">Your image is ready to be analyzed.</p>
            </div>

            {error && (
               <div className="mb-4 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded text-sm animate-pulse">
                 {error}
               </div>
            )}
            
            <div className="flex flex-col space-y-3">
              <button 
                onClick={onAnalyze}
                disabled={isAnalyzing}
                className="w-full py-3 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-dark-blue hover:-translate-y-0.5 active:scale-95 transition-all duration-200 shadow-sm hover:shadow"
              >
                Identify Bird
              </button>
              
              <button 
                onClick={onCancel}
                disabled={isAnalyzing}
                className="w-full py-3 bg-white text-brand-subtext font-medium rounded-lg border border-gray-200 hover:bg-gray-50 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft size={18} />
                Change Image
              </button>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
}
