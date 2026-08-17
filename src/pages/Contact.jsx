import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaCheck } from 'react-icons/fa';

export default function Contact() {
  const { addContactMessage } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    
    // Store in global Context
    addContactMessage({
      name,
      email,
      phone,
      message,
      timestamp: new Date().toISOString()
    });

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 pb-20 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4 pt-12">
        <span className="text-[10px] md:text-xs text-brand-gold uppercase tracking-[0.25em] font-semibold block">
          Inquiries
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-white font-semibold">
          Connect With Concierge
        </h1>
        <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
          Reach out directly to our London headquarters. Our relocation directors are available to discuss complex logistics, secure vaults, and custom moving dates.
        </p>
      </div>

      {/* Main Grid: Form and Contact Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-7">
          <div className="glass rounded-2xl p-6 md:p-8 space-y-6">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-white/5 pb-4">
              Send a Secure Message
            </h3>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={name} 
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Lord Alexander Harrington"
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-brand-gold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. alexander@harringtonestates.co.uk"
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-brand-gold"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Contact Phone (Optional)</label>
                  <input 
                    type="tel" 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +44 7700 900077"
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-brand-gold"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Relocation Notes / Special Cargo</label>
                  <textarea 
                    rows="5"
                    required
                    value={message} 
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Please outline dates, locations, bedroom volumes, or high-value items..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-brand-gold resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-gradient-gold text-black font-semibold text-xs tracking-widest py-3 px-4 rounded transition-all duration-300 uppercase hover:opacity-90 flex items-center justify-center space-x-2"
                >
                  <FaPaperPlane size={11} />
                  <span>Transmit Inquiry</span>
                </button>
              </form>
            ) : (
              <div className="text-center p-8 bg-green-500/5 border border-green-500/10 rounded-xl space-y-4">
                <div className="w-12 h-12 rounded-full bg-green-500/25 border border-green-500/40 flex items-center justify-center text-green-400 mx-auto text-xl animate-pulse">
                  <FaCheck />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Message securely transmitted</h4>
                  <p className="text-xs text-brand-textMuted mt-1.5">
                    Thank you. A Relocation Director from our Mayfair concierge desk will review your requirements and reach out via phone or email within 1 hour.
                  </p>
                </div>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-brand-gold hover:underline font-semibold"
                >
                  Send another inquiry
                </button>
              </div>
            )}

          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Direct Channels */}
          <div className="glass rounded-2xl p-6 md:p-8 space-y-6 border border-brand-gold/10">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-white/5 pb-4">
              Direct Channels
            </h3>
            
            <div className="space-y-6 text-xs text-brand-textMuted">
              
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-brand-gold/5 rounded-lg border border-brand-gold/15 text-brand-gold shrink-0">
                  <FaPhoneAlt size={16} />
                </div>
                <div>
                  <h4 className="text-white font-semibold uppercase tracking-wider">Phone Concierge</h4>
                  <a href="tel:02039844916" className="text-sm font-semibold text-white block mt-1 hover:text-brand-gold transition-colors">
                    020 3984 4916
                  </a>
                  <span className="text-[10px] text-brand-textMuted mt-1 block">Mon - Sun: 8:00 AM - 8:00 PM GMT</span>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-brand-gold/5 rounded-lg border border-brand-gold/15 text-brand-gold shrink-0">
                  <FaEnvelope size={16} />
                </div>
                <div>
                  <h4 className="text-white font-semibold uppercase tracking-wider">Secure Email</h4>
                  <a href="mailto:concierge@nextgenremovals.co.uk" className="text-sm font-semibold text-white block mt-1 hover:text-brand-gold transition-colors">
                    concierge@nextgenremovals.co.uk
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-brand-gold/5 rounded-lg border border-brand-gold/15 text-brand-gold shrink-0">
                  <FaMapMarkerAlt size={16} />
                </div>
                <div>
                  <h4 className="text-white font-semibold uppercase tracking-wider">Mayfair Headquarters</h4>
                  <p className="text-white mt-1 leading-relaxed">
                    Next Gen Relocation Ltd<br />
                    Berkeley Square, Mayfair<br />
                    London, W1J 6EQ, UK
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="glass-gold rounded-xl p-5 border border-brand-gold/15 space-y-2">
            <h4 className="text-white text-xs font-semibold uppercase tracking-wider">Accredited Operations</h4>
            <p className="text-xs text-brand-textMuted leading-relaxed">
              Every relocation operates under standard British Association of Removers guidelines, backed by Lloyds of London liability insurers up to £10,000,000.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
