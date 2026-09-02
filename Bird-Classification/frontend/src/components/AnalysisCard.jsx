import React from 'react';
import { Loader2, ArrowLeft, Cpu, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AnalysisCard({ imagePreview, isAnalyzing, onAnalyze, onCancel, error }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
      
      {/* Image Preview Side */}
      <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-gray-100 relative">
        <div className={`relative w-full max-w-sm rounded-xl overflow-hidden shadow-sm aspect-square bg-white flex items-center justify-center group transition-all duration-300 ${isAnalyzing ? 'ring-4 ring-brand-green/30 shadow-[0_0_30px_rgba(46,125,91,0.2)]' : ''}`}>
          {imagePreview ? (
            <motion.img 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              src={imagePreview} 
              alt="Preview" 
              className={`w-full h-full object-cover transition-transform duration-500 ${isAnalyzing ? 'scale-105' : 'group-hover:scale-105'}`} 
            />
          ) : (
            <span className="text-gray-400">No image selected</span>
          )}
          
          {/* Scanning Overlay (visible only during analysis) */}
          {isAnalyzing && (
            <div className="absolute inset-0 bg-brand-green/5 pointer-events-none">
              <motion.div 
                className="w-full h-1.5 bg-brand-green/60 shadow-[0_0_20px_rgba(46,125,91,0.6)]"
                animate={{ y: ["0%", "3000%", "0%"] }} // Using percentage of line height approximation
                transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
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
               <div className="absolute inset-0 bg-brand-light-green rounded-full animate-ping opacity-75"></div>
               <div className="relative bg-white p-4 rounded-full shadow-md z-10 border border-gray-100 flex items-center justify-center">
                 <Loader2 size={40} className="text-brand-green animate-spin" />
               </div>
            </div>
            <motion.h3 
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="text-2xl font-bold text-brand-dark-text mb-3"
            >
              Analyzing image...
            </motion.h3>
            <p className="text-brand-subtext flex items-center justify-center gap-2">
              <Cpu size={18} className="text-brand-green" />
              AI is identifying the bird species
            </p>
          </div>
        ) : (
          <div className="flex flex-col">
            <h3 className="text-2xl font-bold text-brand-dark-text mb-2">Image Analysis</h3>
            <p className="text-brand-subtext mb-8">Review your uploaded image before running the AI identification model.</p>
            
            <div className="bg-brand-light-green rounded-xl p-6 border border-brand-green/10 mb-8 transition-transform hover:-translate-y-1 duration-300">
              <h4 className="font-bold text-emerald-800 mb-1">Ready to identify</h4>
              <p className="text-sm text-brand-green">Your image is ready to be analyzed.</p>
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
                className="w-full py-3.5 bg-brand-green text-white font-bold rounded-xl hover:-translate-y-1 hover:shadow-lg active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Sparkles size={18} />
                Identify Bird
              </button>
              
              <button 
                onClick={onCancel}
                disabled={isAnalyzing}
                className="w-full py-3.5 bg-white text-brand-dark-text font-bold rounded-xl border border-gray-200 hover:bg-brand-gray hover:border-gray-300 hover:-translate-y-1 hover:shadow-md active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                Change Image
              </button>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
}
