import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();

  const navItems = [
    { path: '/', label: t('home') },
    { path: '/about', label: t('about') },
    { path: '/services', label: t('services') },
    { path: '/contact', label: t('contact') }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3">
            <img className="h-12 w-auto" alt="SmartVyapari Logo" src="https://horizons-cdn.hostinger.com/3ee28e7c-cebc-403c-ab7d-7f97c8896d75/a23a6770cd88f8851c2b6fcd2ecc8917.png" />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-yellow-600 font-semibold'
                    : 'text-gray-700 hover:text-yellow-500'
                } ${language === 'hindi' ? 'hindi-font' : ''}`}
              >
                {item.label}
                {location.pathname === item.path && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500"
                    layoutId="navbar-indicator"
                  />
                )}
              </Link>
            ))}
            
            <Button
              onClick={toggleLanguage}
              variant="outline"
              size="sm"
              className="flex items-center space-x-2 bg-transparent border-gray-300 text-gray-700 hover:bg-yellow-50 hover:border-yellow-400"
            >
              <Globe className="h-4 w-4" />
              <span>{language === 'hindi' ? 'EN' : 'हिं'}</span>
            </Button>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <Button
              onClick={toggleLanguage}
              variant="outline"
              size="sm"
              className="bg-transparent border-gray-300 text-gray-700 hover:bg-yellow-50"
            >
              <Globe className="h-4 w-4" />
            </Button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-yellow-500 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden glass-effect rounded-lg mt-2 p-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 text-base font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-yellow-600'
                    : 'text-gray-800 hover:text-yellow-500'
                } ${language === 'hindi' ? 'hindi-font' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;