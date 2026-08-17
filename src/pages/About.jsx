import React from 'react';
import { Link } from 'react-router-dom';
import { FaShieldAlt, FaKey, FaHandshake, FaGlobeAmericas, FaArrowRight } from 'react-icons/fa';

export default function About() {
  const values = [
    {
      icon: <FaShieldAlt className="text-brand-gold text-xl" />,
      title: "Absolute Safety",
      desc: "Fully insured with £10,000,000 public and transit liability. Registered with Companies House No: 17212822."
    },
    {
      icon: <FaKey className="text-brand-gold text-xl" />,
      title: "Bespoke Privacy",
      desc: "Diplomatic and high-profile client protocols. Secure data purging of client layouts pre & post relocations."
    },
    {
      icon: <FaHandshake className="text-brand-gold text-xl" />,
      title: "Guaranteed Timings",
      desc: "Fixed schedules. If our logistics team experiences unexpected delay, we offset coordinate overruns directly."
    },
    {
      icon: <FaGlobeAmericas className="text-brand-gold text-xl" />,
      title: "UK Nationwide Reach",
      desc: "Headquartered in Mayfair, London, coordinating moves across Scotland, Wales, England, and offshore vaults."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 pb-20 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4 pt-12">
        <span className="text-[10px] md:text-xs text-brand-gold uppercase tracking-[0.25em] font-semibold block">
          Our Philosophy
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-white font-semibold">
          About Next Gen Relocation
        </h1>
        <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
          Pioneering premium digital moving. We combine the bespoke precision of traditional white-glove relocations with modern logistics tracking infrastructure.
        </p>
      </div>

      {/* Story section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif text-white">The Private Relocation Standard</h2>
          <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
            Founded with the sole intention of removing moving anxiety. Next Gen Relocation Ltd was established to offer a highly secure, private moving experience. We recognized that standard removal workflows lacked transparency, leaving homeowners in suspense regarding truck locations and item conditions.
          </p>
          <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
            By building proprietary barcode scanning interfaces, integrating real-time GPS nodes, and establishing remote AI surveying, we have turned relocation into a completely clear digital workflow.
          </p>
          <div className="pt-2">
            <Link 
              to="/quote"
              className="bg-gradient-gold text-black text-xs font-semibold tracking-wider py-3 px-6 rounded hover:opacity-90 transition-opacity uppercase inline-flex items-center space-x-2"
            >
              <span>Get AI Price Estimate</span>
              <FaArrowRight size={10} />
            </Link>
          </div>
        </div>

        {/* Company card details */}
        <div className="glass p-6 md:p-8 rounded-2xl space-y-6">
          <h3 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-white/5 pb-4">
            Company Registries & Accreditations
          </h3>
          
          <div className="space-y-4 text-xs text-brand-textMuted">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span>Registered Entity</span>
              <span className="text-white font-semibold text-right">Next Gen Relocation Ltd</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span>Company House Number</span>
              <span className="text-brand-gold font-semibold font-mono">17212822</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span>Public Liability Insurance</span>
              <span className="text-green-400 font-semibold font-mono">£10,000,000 Limit</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span>Concierge Headquarters</span>
              <span className="text-white font-semibold text-right">Mayfair, London, UK</span>
            </div>
            <div className="flex justify-between">
              <span>Operating Framework</span>
              <span className="text-white font-semibold">UK Road Haulage Standard</span>
            </div>
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <div className="space-y-8">
        <h3 className="text-center text-white font-serif text-2xl">Our Operational Values</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {values.map((val, idx) => (
            <div key={idx} className="glass rounded-xl p-5 space-y-4 hover:border-brand-gold/25 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-brand-gold/5 border border-brand-gold/15 flex items-center justify-center">
                {val.icon}
              </div>
              <h4 className="text-white font-semibold text-sm tracking-wide">{val.title}</h4>
              <p className="text-xs text-brand-textMuted leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
