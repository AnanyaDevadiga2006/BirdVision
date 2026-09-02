import React from 'react';
import { Bird, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  // Add subtle drop shadow when scrolled
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'landing', label: 'Home' },
    { id: 'identify', label: 'Identify' },
    { id: 'explore', label: 'Explore Birds' },
    { id: 'about', label: 'About' }
  ];

  return (
    <nav className={`w-full z-50 sticky top-0 transition-all duration-300 backdrop-blur-md bg-white/90 ${isScrolled ? 'shadow-[0_4px_20px_rgba(0,0,0,0.03)] py-2 border-b border-gray-100/50' : 'border-b border-gray-100 py-4'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setCurrentPage('landing')}
          >
            <div className="p-2 bg-brand-light-green rounded-lg group-hover:bg-green-100 transition-colors">
              <Bird className="text-brand-green group-hover:scale-110 transition-transform duration-300" size={24} />
            </div>
            <span className="text-xl font-black text-brand-dark-text tracking-tight">
              Bird<span className="text-brand-green">Vision</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => setCurrentPage(link.id)}
                className="relative text-sm font-semibold uppercase tracking-wider group py-1"
              >
                <span className={`transition-colors duration-200 ${currentPage === link.id ? 'text-brand-green' : 'text-brand-subtext group-hover:text-brand-dark-text'}`}>
                  {link.label}
                </span>
                
                {/* Active Indicator Underline (Animated with Framer Motion) */}
                {currentPage === link.id && (
                  <motion.span 
                    layoutId="navbar-underline"
                    className="absolute -bottom-1.5 left-0 w-full h-0.5 bg-brand-green rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {/* Hover Indicator Underline */}
                {currentPage !== link.id && (
                  <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-brand-subtext/30 rounded-full group-hover:w-full transition-all duration-300"></span>
                )}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-brand-subtext hover:text-brand-dark-text hover:bg-brand-gray rounded-lg transition-colors"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 border-t border-gray-100 mt-4 space-y-2">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => {
                  setCurrentPage(link.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider transition-colors ${
                  currentPage === link.id 
                    ? 'bg-brand-light-green text-brand-green' 
                    : 'text-brand-subtext hover:bg-brand-gray hover:text-brand-dark-text'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
