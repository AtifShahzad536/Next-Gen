import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaTwitter, FaLinkedin, FaInstagram, FaFacebook } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-white/5 pt-16 pb-8 px-6 text-brand-textMuted text-sm overflow-hidden">
      
      {/* Background Image with Muted Filter for high visibility */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero.jpg" 
          alt="Luxury Logistics Background" 
          className="w-full h-full object-cover filter brightness-[0.38] grayscale opacity-90 contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/50 via-[#050505]/75 to-[#050505]/90"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* About column */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <img 
              src="/logo.png" 
              alt="Next Gen Relocation Logo" 
              className="h-8 w-auto object-contain"
            />
            <div className="flex flex-col">
              <span className="text-white font-semibold text-xs tracking-widest leading-none">NEXT GEN</span>
              <span className="text-brand-gold text-[8px] tracking-widest font-light">RELOCATION LTD</span>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-brand-textMuted">
            Redefining relocation with AI-powered quotes, live digital tracking, high-definition video surveys, and unmatched white-glove UK service.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#" className="hover:text-brand-gold text-white/60 transition-colors"><FaFacebook size={16} /></a>
            <a href="#" className="hover:text-brand-gold text-white/60 transition-colors"><FaTwitter size={16} /></a>
            <a href="#" className="hover:text-brand-gold text-white/60 transition-colors"><FaLinkedin size={16} /></a>
            <a href="#" className="hover:text-brand-gold text-white/60 transition-colors"><FaInstagram size={16} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-white text-xs uppercase tracking-widest font-semibold">Services</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link to="/services" className="hover:text-white transition-colors">Residential Relocation</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Commercial & Office Moves</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Professional Packing Services</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Secure Storage Vaults</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Specialist & Fine Art Logistics</Link></li>
          </ul>
        </div>

        {/* Tech features */}
        <div className="space-y-4">
          <h4 className="text-white text-xs uppercase tracking-widest font-semibold">Technology</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link to="/technology" className="hover:text-white transition-colors">Instant AI Quotation Engine</Link></li>
            <li><Link to="/survey" className="hover:text-white transition-colors">AI Video Survey Scanner</Link></li>
            <li><Link to="/tracking" className="hover:text-white transition-colors">Live Fleet & Inventory Tracker</Link></li>
            <li><Link to="/tracking" className="hover:text-white transition-colors">Digital Handover Signatures</Link></li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="space-y-4">
          <h4 className="text-white text-xs uppercase tracking-widest font-semibold">Concierge Desk</h4>
          <ul className="space-y-3 text-xs">
            <li className="flex items-start space-x-3">
              <FaMapMarkerAlt className="text-brand-gold mt-0.5 shrink-0" />
              <span>Berkeley Square, Mayfair, London, W1J 6EQ, UK</span>
            </li>
            <li className="flex items-center space-x-3">
              <FaPhoneAlt className="text-brand-gold shrink-0" />
              <a href="tel:02039844916" className="hover:text-white transition-colors">020 3984 4916</a>
            </li>
            <li className="flex items-center space-x-3">
              <FaEnvelope className="text-brand-gold shrink-0" />
              <a href="mailto:concierge@nextgenremovals.co.uk" className="hover:text-white transition-colors">concierge@nextgenremovals.co.uk</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
        <p>&copy; {new Date().getFullYear()} Next Gen Relocation Ltd. All rights reserved. Registered in England & Wales.</p>
        <div className="flex space-x-6 mt-4 md:mt-0 text-[11px]">
          <Link to="#" className="hover:text-white">Privacy Policy</Link>
          <Link to="#" className="hover:text-white">Terms of Service</Link>
          <Link to="#" className="hover:text-white">Insurance Terms</Link>
        </div>
      </div>
    </footer>
  );
}
