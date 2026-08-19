import { Bird } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 bg-white transition-all duration-300 ${isScrolled ? 'shadow-md border-b-transparent py-1' : 'shadow-sm border-b border-gray-100 py-0'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          
          <div className="flex items-center space-x-2 cursor-pointer group" onClick={() => setCurrentPage('home')}>
            <Bird className="text-brand-blue group-hover:scale-110 transition-transform duration-300" size={28} />
            <span className="font-extrabold text-xl tracking-tight text-brand-text">BirdVision</span>
          </div>
          
          <div className="flex items-center space-x-6 sm:space-x-8">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`relative h-full text-sm font-medium transition-colors ${currentPage === 'home' ? 'text-brand-blue' : 'text-brand-subtext hover:text-brand-text'}`}
            >
              Home
              {currentPage === 'home' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-blue rounded-t-full"></span>
              )}
            </button>
            <button 
              onClick={() => setCurrentPage('home')}
              className={`relative h-full text-sm font-medium transition-colors ${currentPage === 'home' ? 'text-brand-blue' : 'text-brand-subtext hover:text-brand-text'}`}
            >
              Identify
              {currentPage === 'home' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-blue rounded-t-full"></span>
              )}
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className={`relative h-full text-sm font-medium transition-colors ${currentPage === 'about' ? 'text-brand-blue' : 'text-brand-subtext hover:text-brand-text'}`}
            >
              About
              {currentPage === 'about' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-blue rounded-t-full"></span>
              )}
            </button>
          </div>
          
        </div>
      </div>
    </nav>
  )
}
