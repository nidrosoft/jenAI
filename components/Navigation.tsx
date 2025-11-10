'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { HiXMark, HiBars3 } from 'react-icons/hi2';
import WaitlistModal from './WaitlistModal';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-dark-border' : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-gradient">JeniferAI</div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-gray-300 hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="text-gray-300 hover:text-primary transition-colors">
              Pricing
            </Link>
            <Link href="#partners" className="text-gray-300 hover:text-primary transition-colors">
              Partners
            </Link>
            <Link href="#blog" className="text-gray-300 hover:text-primary transition-colors">
              Blog
            </Link>
            <Link href="#login" className="text-gray-300 hover:text-primary transition-colors">
              Login
            </Link>
          </div>

          {/* CTA Button */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsWaitlistOpen(true)}
              className="hidden md:block px-6 py-2.5 bg-primary hover:bg-primary-dark text-black font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50"
            >
              Join Waitlist
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white p-2 hover:bg-primary/10 rounded-xl transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <HiXMark className="w-6 h-6" />
              ) : (
                <HiBars3 className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden"
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] bg-dark-card border-l border-dark-border z-50 md:hidden overflow-y-auto"
            >
              <div className="p-6">
                {/* Close Button */}
                <div className="flex justify-end mb-8">
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 hover:bg-primary/10 rounded-xl transition-colors"
                  >
                    <HiXMark className="w-6 h-6 text-gray-400" />
                  </button>
                </div>

                {/* Menu Links */}
                <div className="space-y-4">
                  <Link 
                    href="#features" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-lg text-gray-300 hover:text-primary transition-colors py-3 border-b border-dark-border"
                  >
                    Features
                  </Link>
                  <Link 
                    href="#pricing" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-lg text-gray-300 hover:text-primary transition-colors py-3 border-b border-dark-border"
                  >
                    Pricing
                  </Link>
                  <Link 
                    href="#partners" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-lg text-gray-300 hover:text-primary transition-colors py-3 border-b border-dark-border"
                  >
                    Partners
                  </Link>
                  <Link 
                    href="#blog" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-lg text-gray-300 hover:text-primary transition-colors py-3 border-b border-dark-border"
                  >
                    Blog
                  </Link>
                  <Link 
                    href="#login" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-lg text-gray-300 hover:text-primary transition-colors py-3 border-b border-dark-border"
                  >
                    Login
                  </Link>
                </div>

                {/* Mobile CTA Button */}
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsWaitlistOpen(true);
                  }}
                  className="w-full mt-8 px-6 py-4 bg-primary hover:bg-primary-dark text-black font-semibold rounded-xl transition-all duration-300 hover:scale-105"
                >
                  Join Waitlist
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Waitlist Modal */}
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
    </motion.nav>
  );
}
