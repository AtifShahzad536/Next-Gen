import React from 'react';
import { FaStar, FaCheckCircle, FaQuoteLeft, FaShieldAlt } from 'react-icons/fa';

export default function Reviews() {
  const reviews = [
    {
      name: "Lord Harrington",
      location: "Mayfair, London to Cotswolds",
      rating: 5,
      title: "Faultless Estate Relocation",
      content: "Next Gen managed our house relocation with exceptional courtesy. The digital manifest allowed us to verify every painting and antique cabinet as it arrived. Superb white-glove service.",
      date: "August 2026"
    },
    {
      name: "Dr. Evelyn Croft",
      location: "Oxford to Edinburgh",
      rating: 5,
      title: "Extremely Organized & Modern",
      content: "The AI video survey was incredibly convenient and saved me taking time off work. The moving team was efficient, polite, and everything arrived without a single scratch. Excellent tracking app.",
      date: "July 2026"
    },
    {
      name: "Julian Sterling",
      location: "Chelsea, London",
      rating: 5,
      title: "Perfect Fine Art Coordination",
      content: "Moved a valuable collection of modern sculptures. Next Gen built custom timber crates and coordinated high-limit insurance certificates in hours. Highly recommended for premium valuables.",
      date: "June 2026"
    },
    {
      name: "S. K. Patel",
      location: "Richmond to Weybridge",
      rating: 5,
      title: "No Stress, Highly Professional",
      content: "I've moved house four times and this was by far the smoothest. Knowing exactly where the truck was on the M25 took away all the typical moving day stress. 5 stars all around.",
      date: "May 2026"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 pb-20 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4 pt-12">
        <span className="text-[10px] md:text-xs text-brand-gold uppercase tracking-[0.25em] font-semibold block">
          Client Testimonials
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-white font-semibold">
          Trust & Experience
        </h1>
        <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
          Read experiences from homeowners, estate managers, and corporate coordinators across the UK.
        </p>
      </div>

      {/* Ratings Summary Card */}
      <div className="glass-gold rounded-2xl p-6 md:p-8 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center border border-brand-gold/15 shadow-xl">
        <div className="text-center md:border-r border-white/5 space-y-2">
          <span className="text-xs text-brand-textMuted uppercase tracking-wider block font-semibold">Trustpilot score</span>
          <span className="text-5xl font-serif font-bold text-white block">4.9</span>
          <div className="flex justify-center space-x-1 text-brand-gold">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
          </div>
          <span className="text-[10px] text-brand-textMuted block">Based on 284 verified moves</span>
        </div>

        <div className="space-y-2 md:col-span-2">
          <h3 className="text-white text-base font-semibold">100% Insured Peace of Mind</h3>
          <p className="text-xs text-brand-textMuted leading-relaxed">
            Every rating represents a fully verified residential or commercial move. Our clients enjoy direct access to our Mayfair concierge desk, guaranteed schedules, and certified transit handlers.
          </p>
          <div className="flex items-center space-x-2 text-[10px] text-brand-gold font-semibold uppercase tracking-wider pt-1.5">
            <FaShieldAlt />
            <span>Guaranteed Claims Guarantee Policy</span>
          </div>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reviews.map((rev, index) => (
          <div key={index} className="glass rounded-2xl p-6 md:p-8 space-y-4 hover:border-brand-gold/30 transition-colors relative">
            <FaQuoteLeft className="absolute right-6 top-6 text-brand-gold/10" size={32} />
            
            <div className="flex justify-between items-center">
              <div>
                <h4 className="text-white font-semibold text-base">{rev.name}</h4>
                <span className="text-[10px] text-brand-textMuted block mt-0.5">{rev.location}</span>
              </div>
              <div className="text-right">
                <div className="flex text-brand-gold space-x-0.5 justify-end">
                  {[...Array(rev.rating)].map((_, i) => <FaStar key={i} size={11} />)}
                </div>
                <span className="text-[10px] text-brand-textMuted block mt-1 font-mono">{rev.date}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="text-white font-semibold text-xs uppercase tracking-wider flex items-center space-x-1.5">
                <FaCheckCircle className="text-green-400" size={11} />
                <span>{rev.title}</span>
              </h5>
              <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
                "{rev.content}"
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
