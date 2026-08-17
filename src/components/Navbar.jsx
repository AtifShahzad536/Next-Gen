import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPhoneAlt, FaBars, FaTimes, FaMapMarkerAlt, FaShieldAlt, FaStar, FaChevronDown } from 'react-icons/fa';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;

  const menuItems = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    // Technology items are grouped into dropdown
    { path: '/reviews', label: 'Reviews' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  const techSubItems = [
    { path: '/tracking', label: 'Live Goods Tracking' },
    { path: '/quote', label: 'Instant AI Quote' },
    { path: '/survey', label: 'AI Video Survey' }
  ];

  const isTechActive = techSubItems.some(item => item.path === currentPath);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Top Banner */}
      <div className="bg-[#050505] border-b border-white/5 py-2 px-4 text-[11px] text-brand-textMuted tracking-wider hidden lg:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1">
              <FaStar className="text-brand-gold mr-1" /> Trustpilot 5-Star Rated
            </span>
            <span className="flex items-center space-x-1">
              <FaShieldAlt className="text-brand-gold mr-1" /> Fully Insured
            </span>
            <span className="flex items-center space-x-1">
              <FaMapMarkerAlt className="text-brand-gold mr-1" /> Live Goods Tracking
            </span>
            <span className="flex items-center space-x-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse mr-1"></span>
              AI Quote in Under 3 Minutes
            </span>
          </div>
          <div>
            <span>Company House No: 17212822</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="glass border-b border-white/5 py-4 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 cursor-pointer group shrink-0"
            onClick={() => setIsOpen(false)}
          >
            <img 
              src="/logo.png" 
              alt="Next Gen Relocation Logo" 
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-white font-semibold text-sm tracking-widest leading-none">NEXT GEN</span>
              <span className="text-brand-gold text-[10px] tracking-widest mt-0.5 font-light">RELOCATION LTD</span>
            </div>
          </Link>

          {/* Nav Links (Desktop) */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-6">
            
            {/* Home & Services */}
            <Link
              to="/"
              className={`px-1 py-1.5 text-xs tracking-wider transition-colors duration-200 uppercase whitespace-nowrap ${
                currentPath === '/' ? 'text-brand-gold font-semibold border-b border-brand-gold/60' : 'text-brand-textMuted hover:text-white'
              }`}
            >
              Home
            </Link>

            <Link
              to="/services"
              className={`px-1 py-1.5 text-xs tracking-wider transition-colors duration-200 uppercase whitespace-nowrap ${
                currentPath === '/services' ? 'text-brand-gold font-semibold border-b border-brand-gold/60' : 'text-brand-textMuted hover:text-white'
              }`}
            >
              Services
            </Link>

            {/* AI Tech Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                className={`px-1 py-1.5 text-xs tracking-wider transition-colors duration-200 uppercase whitespace-nowrap flex items-center space-x-1.5 ${
                  isTechActive ? 'text-brand-gold font-semibold' : 'text-brand-textMuted hover:text-white'
                }`}
              >
                <span>AI Technology</span>
                <FaChevronDown size={8} className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {dropdownOpen && (
                <div className="absolute left-0 mt-0 w-52 bg-brand-bgCard border border-white/10 rounded-lg shadow-2xl py-2 px-1 backdrop-blur-xl animate-fade-in">
                  {techSubItems.map((sub) => (
                    <Link
                      key={sub.path}
                      to={sub.path}
                      onClick={() => setDropdownOpen(false)}
                      className={`block px-4 py-2 text-xs tracking-wider transition-colors uppercase rounded ${
                        currentPath === sub.path 
                          ? 'text-brand-gold bg-brand-gold/5 font-semibold' 
                          : 'text-brand-textMuted hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Other links */}
            {menuItems.slice(2).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-1 py-1.5 text-xs tracking-wider transition-colors duration-200 uppercase whitespace-nowrap ${
                  currentPath === item.path 
                    ? 'text-brand-gold font-semibold border-b border-brand-gold/60' 
                    : 'text-brand-textMuted hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA & Contact info */}
          <div className="hidden lg:flex items-center space-x-4 shrink-0">
            <div className="flex flex-col items-end mr-6">
              <span className="text-[10px] text-brand-textMuted uppercase tracking-wider">Call concierge</span>
              <a href="tel:02039844916" className="text-white font-semibold text-xs flex items-center space-x-1 hover:text-brand-gold transition-colors">
                <FaPhoneAlt className="text-brand-gold text-[10px] mr-1" /> 020 3984 4916
              </a>
            </div>
            <Link 
              to="/quote"
              className="bg-gradient-gold hover:opacity-90 text-black font-semibold text-xs tracking-wider py-2 px-4 rounded transition-all duration-300 uppercase whitespace-nowrap"
            >
              Get AI Quote
            </Link>
            <Link 
              to="/survey"
              className="border border-brand-gold/40 hover:bg-brand-gold/10 hover:border-brand-gold text-brand-gold text-xs tracking-wider py-2 px-4 rounded transition-all duration-300 uppercase whitespace-nowrap"
            >
              Book Survey
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden space-x-3 shrink-0">
            <a href="tel:02039844916" className="text-white text-xs p-2 rounded-full border border-white/5 bg-white/5">
              <FaPhoneAlt className="text-brand-gold" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-brand-gold transition-colors p-1"
            >
              {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden absolute top-[73px] left-0 w-full bg-brand-bgDark/95 border-b border-white/10 z-40 py-6 px-6 slide-in-top flex flex-col space-y-4 shadow-xl max-h-[80vh] overflow-y-auto">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`text-left py-2 border-b border-white/5 text-sm tracking-wider uppercase ${
                currentPath === '/' ? 'text-brand-gold font-semibold' : 'text-brand-textMuted hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              to="/services"
              onClick={() => setIsOpen(false)}
              className={`text-left py-2 border-b border-white/5 text-sm tracking-wider uppercase ${
                currentPath === '/services' ? 'text-brand-gold font-semibold' : 'text-brand-textMuted hover:text-white'
              }`}
            >
              Services
            </Link>
            
            {/* Tech Sub Items List on Mobile directly */}
            <div className="py-1 space-y-1">
              <span className="text-[10px] text-brand-gold uppercase tracking-wider block font-semibold pl-1">AI Technology</span>
              {techSubItems.map((sub) => (
                <Link
                  key={sub.path}
                  to={sub.path}
                  onClick={() => setIsOpen(false)}
                  className={`block pl-4 py-2 border-b border-white/5 text-xs tracking-wider uppercase ${
                    currentPath === sub.path ? 'text-white font-semibold' : 'text-brand-textMuted hover:text-white'
                  }`}
                >
                  {sub.label}
                </Link>
              ))}
            </div>

            {menuItems.slice(2).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`text-left py-2 border-b border-white/5 text-sm tracking-wider uppercase ${
                  currentPath === item.path ? 'text-brand-gold font-semibold' : 'text-brand-textMuted hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            <div className="flex flex-col space-y-3 pt-4">
              <Link 
                to="/quote"
                onClick={() => setIsOpen(false)}
                className="w-full bg-gradient-gold text-black font-semibold py-3 px-4 rounded text-center text-xs tracking-widest uppercase"
              >
                Get AI Quote
              </Link>
              <Link 
                to="/survey"
                onClick={() => setIsOpen(false)}
                className="w-full border border-brand-gold text-brand-gold font-semibold py-3 px-4 rounded text-center text-xs tracking-widest uppercase hover:bg-brand-gold/10"
              >
                Book Survey
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
