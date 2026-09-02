import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Identify from './pages/Identify';
import About from './pages/About';
import Explore from './pages/Explore';

function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing' | 'identify' | 'about' | 'explore'
  const [selectedBird, setSelectedBird] = useState(null);

  const navigateToExplore = (birdName = null) => {
    setSelectedBird(birdName);
    setCurrentPage('explore');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-brand-bg-light text-brand-dark-text">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="flex-1 w-full flex flex-col">
        <AnimatePresence mode="wait">
          {currentPage === 'landing' && (
            <motion.div 
              key="landing"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="flex-1 w-full"
            >
              <Landing setCurrentPage={setCurrentPage} navigateToExplore={navigateToExplore} />
            </motion.div>
          )}
          {currentPage === 'identify' && (
            <motion.div 
              key="identify"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-8"
            >
              <Identify navigateToExplore={navigateToExplore} />
            </motion.div>
          )}
          {currentPage === 'explore' && (
            <motion.div 
              key="explore"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-8"
            >
              <Explore selectedBird={selectedBird} setSelectedBird={setSelectedBird} />
            </motion.div>
          )}
          {currentPage === 'about' && (
            <motion.div 
              key="about"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-8"
            >
              <About />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      <motion.footer 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="w-full bg-white border-t border-gray-200 py-6 mt-auto shadow-[0_-2px_10px_rgba(0,0,0,0.02)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm text-brand-subtext">
          <div>
            <span className="font-semibold text-brand-dark-text">BirdVision</span> &copy; {new Date().getFullYear()}
          </div>
          <div className="mt-2 md:mt-0">
            AI-powered bird species classification
          </div>
        </div>
      </motion.footer>
    </div>
  )
}

export default App;
