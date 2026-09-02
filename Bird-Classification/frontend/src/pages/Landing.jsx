import React from 'react';
import { motion } from 'framer-motion';
import { Camera, BrainCircuit, Sparkles, Search, Compass, BookOpen, ChevronRight } from 'lucide-react';
import BirdImage from '../components/BirdImage';

export default function Landing({ setCurrentPage, navigateToExplore }) {
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[90vh] flex items-center pt-8 pb-16 overflow-hidden">
        {/* Subtle background decorative shapes */}
        <div className="absolute top-20 -left-32 w-96 h-96 bg-brand-light-green rounded-full blur-3xl opacity-30 -z-10" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-brand-pink/10 rounded-full blur-3xl opacity-20 -z-10" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left: Content */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="w-full md:w-1/2 flex flex-col items-start text-left z-10"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-light-green text-brand-green font-semibold text-sm mb-6 border border-brand-green/20">
              <Sparkles size={16} />
              <span>AI-Powered Bird Classification</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-7xl font-black text-brand-dark-text tracking-tight leading-[1.1] mb-6">
              Discover the <br/>
              <span className="text-brand-green relative">
                Birds Around You
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-orange/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-lg lg:text-xl text-brand-subtext mb-10 max-w-lg leading-relaxed">
              Identify bird species from images using deep learning and explore the fascinating world of birds.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button 
                onClick={() => setCurrentPage('identify')}
                className="px-8 py-4 bg-brand-green text-white font-bold rounded-xl shadow-md shadow-brand-green/20 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-green/30 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Identify a Bird
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={() => setCurrentPage('explore')}
                className="px-8 py-4 bg-white text-brand-dark-text font-bold rounded-xl border border-gray-200 shadow-sm hover:border-brand-green/30 hover:bg-brand-light-green/30 hover:-translate-y-1 hover:shadow-md active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Explore 525 Species
                <Compass className="text-brand-orange group-hover:-rotate-12 transition-transform" size={20} />
              </button>
            </motion.div>
          </motion.div>
          
          {/* Right: Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="w-full md:w-1/2 relative z-10 mt-12 md:mt-0"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-brand-green/10 aspect-[4/3] border-[6px] border-white motion-safe:hover:scale-[1.02] motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_20px_40px_-15px_rgba(46,125,91,0.3)] transition-all duration-500">
              <img 
                src="/hero_bird.jpg" 
                alt="Majestic Bird" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-green/20 to-transparent mix-blend-overlay pointer-events-none"></div>
            </div>
            
            {/* Floating prediction card */}
            <motion.div 
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 motion-safe:hover:-translate-y-2 motion-safe:hover:shadow-2xl transition-all duration-300 cursor-default"
            >
              <div className="w-12 h-12 bg-brand-light-green rounded-full flex items-center justify-center text-xl">🐦</div>
              <div>
                <p className="text-sm font-semibold text-brand-subtext uppercase tracking-wider">AI Bird Identification</p>
                <p className="text-lg font-black text-brand-dark-text">Indian Roller</p>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </section>

      {/* 2. HOW BIRDVISION WORKS */}
      <section className="w-full py-24 bg-white relative">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <motion.div variants={fadeUp} className="text-center mb-16">
            <h2 className="text-4xl font-black text-brand-dark-text mb-4">How BirdVision Works</h2>
            <p className="text-brand-subtext text-lg max-w-2xl mx-auto">Three simple steps to unlock the identity of any bird you encounter.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line on desktop */}
            <div className="hidden md:block absolute top-1/2 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-brand-light-green via-brand-green/30 to-brand-light-green -translate-y-1/2 z-0 border-dashed border-t-2 border-brand-green/20"></div>
            
            {[
              { num: '01', icon: Camera, title: 'Upload', desc: 'Upload an image of a bird.', color: 'text-brand-green', bg: 'bg-brand-light-green' },
              { num: '02', icon: BrainCircuit, title: 'Analyze', desc: 'Our deep learning system analyzes the image.', color: 'text-brand-orange', bg: 'bg-orange-50' },
              { num: '03', icon: Sparkles, title: 'Identify', desc: 'Discover the predicted bird species.', color: 'text-brand-pink', bg: 'bg-pink-50' }
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                variants={fadeUp}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 transition-all duration-300 relative z-10 flex flex-col items-center text-center group cursor-default"
              >
                <div className={`w-16 h-16 rounded-2xl ${step.bg} ${step.color} flex items-center justify-center mb-6 group-hover:scale-[1.15] transition-transform duration-300`}>
                  <step.icon size={32} />
                </div>
                <div className="text-sm font-black text-gray-300 mb-2">{step.num}</div>
                <h3 className="text-2xl font-bold text-brand-dark-text mb-3">{step.title}</h3>
                <p className="text-brand-subtext">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3. EXPLORE THE BIRD WORLD */}
      <section className="w-full py-24 bg-brand-bg-light">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <motion.div variants={fadeUp} className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black text-brand-dark-text mb-4">Explore the Bird World</h2>
              <p className="text-brand-subtext text-lg">Browse and learn about the 525 bird species available in BirdVision.</p>
            </div>
            <button 
              onClick={() => navigateToExplore()}
              className="mt-6 md:mt-0 text-brand-green font-bold hover:text-emerald-800 flex items-center gap-2 group transition-colors"
            >
              Explore All 525 Species 
              <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Indian Roller' },
              { name: 'Peacock' },
              { name: 'Crow' },
              { name: 'Java Sparrow' },
              { name: 'Bald Eagle' },
              { name: 'Kingfisher' },
            ].map((bird, idx) => (
              <motion.div 
                key={idx}
                variants={fadeUp}
                onClick={() => navigateToExplore(bird.name)}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-48 border-b border-gray-100 relative overflow-hidden group-hover:bg-brand-light-green/20 transition-colors">
                  <BirdImage 
                    birdName={bird.name}
                    alt={bird.name}
                    className="w-full h-full rounded-none"
                  />
                </div>
                <div className="p-5 flex justify-between items-center">
                  <h3 className="font-bold text-brand-dark-text text-lg group-hover:text-brand-green transition-colors">{bird.name}</h3>
                  <span className="text-sm font-semibold text-brand-green flex items-center gap-1 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                    View Bird <ChevronRight size={16} />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 4. WHY BIRDVISION */}
      <section className="w-full py-24 bg-white">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <motion.div variants={fadeUp} className="text-center mb-16">
            <h2 className="text-4xl font-black text-brand-dark-text mb-4">Discover More Than Just a Prediction</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { emoji: '🐦', title: 'Discover Species', desc: 'Identify birds from images.' },
              { emoji: '🔍', title: 'Explore Birds', desc: 'Search through 525 bird species.' },
              { emoji: '🌿', title: 'Learn About Birds', desc: 'Explore bird profiles and information.' },
              { emoji: '📚', title: 'Bird Discovery', desc: 'Turn identification into an interactive learning experience.' },
            ].map((feat, idx) => (
              <motion.div key={idx} variants={fadeUp} className="bg-brand-bg-light rounded-2xl p-6 flex gap-4 hover:bg-brand-light-green/30 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md transition-all duration-300 border border-transparent hover:border-brand-green/10">
                <div className="text-4xl hover:scale-110 transition-transform cursor-default">{feat.emoji}</div>
                <div>
                  <h3 className="text-xl font-bold text-brand-dark-text mb-1">{feat.title}</h3>
                  <p className="text-brand-subtext">{feat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="w-full py-20 bg-brand-green relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange rounded-full blur-3xl opacity-20 -z-0" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-pink rounded-full blur-3xl opacity-20 -z-0" />
        
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="max-w-4xl mx-auto px-4 text-center relative z-10"
        >
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white mb-6">Ready to Discover a Bird?</motion.h2>
          <motion.p variants={fadeUp} className="text-brand-light-green text-lg md:text-xl mb-10 opacity-90">
            Upload an image and let BirdVision identify the species.
          </motion.p>
          <motion.button 
            variants={fadeUp}
            onClick={() => setCurrentPage('identify')}
            className="px-10 py-5 bg-white text-brand-green font-extrabold rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex items-center gap-2 mx-auto group"
          >
            Identify a Bird
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </section>

    </div>
  );
}
