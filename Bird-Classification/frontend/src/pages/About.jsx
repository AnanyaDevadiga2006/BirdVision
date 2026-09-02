import React from 'react';
import { UploadCloud, Zap, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-extrabold text-brand-dark-text mb-4">How It Works</h1>
        <p className="text-lg text-brand-subtext">Powered by Deep Learning to instantly identify bird species.</p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent"
      >
        
        <motion.div variants={itemVariants} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-brand-green text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-110">
            <UploadCloud size={20} />
          </div>
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-brand-green/30 group-hover:bg-brand-light-green/20">
            <h3 className="font-bold text-brand-dark-text text-xl mb-2 transition-colors group-hover:text-brand-green">01 — Upload</h3>
            <p className="text-brand-subtext">Upload an image containing a bird. We support standard formats like JPG, JPEG, and PNG.</p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-brand-green text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-110">
            <Zap size={20} />
          </div>
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-brand-green/30 group-hover:bg-brand-light-green/20">
            <h3 className="font-bold text-brand-dark-text text-xl mb-2 transition-colors group-hover:text-brand-green">02 — Analyze</h3>
            <p className="text-brand-subtext">The deep learning model analyzes the image to validate if it's a bird and extracts features.</p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-brand-green text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-110">
            <CheckCircle2 size={20} />
          </div>
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-brand-green/30 group-hover:bg-brand-light-green/20">
            <h3 className="font-bold text-brand-dark-text text-xl mb-2 transition-colors group-hover:text-brand-green">03 — Identify</h3>
            <p className="text-brand-subtext">The system predicts the bird species from 525 possible classes with high precision.</p>
          </div>
        </motion.div>

      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-20 bg-brand-light-green p-8 rounded-2xl text-center shadow-inner"
      >
        <h3 className="text-xl font-bold text-emerald-800 mb-4">Technology Stack</h3>
        <p className="text-brand-subtext mb-6">Built with robust machine learning frameworks.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <motion.span whileHover={{ scale: 1.05, y: -2 }} className="px-4 py-2 bg-white text-brand-dark-text rounded-full text-sm font-medium shadow-sm transition-shadow hover:shadow">InceptionV3</motion.span>
          <motion.span whileHover={{ scale: 1.05, y: -2 }} className="px-4 py-2 bg-white text-brand-dark-text rounded-full text-sm font-medium shadow-sm transition-shadow hover:shadow">TensorFlow / Keras</motion.span>
          <motion.span whileHover={{ scale: 1.05, y: -2 }} className="px-4 py-2 bg-white text-brand-dark-text rounded-full text-sm font-medium shadow-sm transition-shadow hover:shadow">525 Bird Species</motion.span>
        </div>
      </motion.div>
    </div>
  );
}
