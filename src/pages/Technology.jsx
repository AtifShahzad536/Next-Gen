import React from 'react';
import { Link } from 'react-router-dom';
import { FaBrain, FaVideo, FaMapMarkedAlt, FaFileSignature, FaShieldAlt, FaTabletAlt, FaClock } from 'react-icons/fa';

export default function Technology() {
  const techStack = [
    {
      icon: <FaBrain className="text-brand-gold text-3xl" />,
      title: "AI Quote Estimator",
      subtitle: "Instant Volume Estimation",
      desc: "Our neural estimation model analyzes standard room dimensions, bedroom numbers, and moving options to generate a highly precise volumetric quote in seconds. Gone are the days of manual estimation calculations.",
      benefit: "Locks in fixed-rate quotes in under 3 minutes, bypassing sales calls."
    },
    {
      icon: <FaVideo className="text-brand-gold text-3xl" />,
      title: "AI Video Survey Scanner",
      subtitle: "Mobile Scan Analysis",
      desc: "By uploading a quick 360-degree video scan of your rooms or initiating a live survey, our computer-vision models scan individual furniture dimensions (wardrobes, sofas, dining tables) and estimate total cubic volume instantly.",
      benefit: "Accurate to within 3% of physical volume, preventing cargo mismatch."
    },
    {
      icon: <FaMapMarkedAlt className="text-brand-gold text-3xl" />,
      title: "Live GPS Goods Tracking",
      subtitle: "Real-Time Fleet Coordination",
      desc: "Every transit vehicle is equipped with dual GPS transmitters and secure Wi-Fi relays. Clients receive a temporary dashboard link showing exact map coordinates, speed, and real-time Estimated Time of Arrival (ETA).",
      benefit: "Live tracking active on your dashboard from departure to arrival."
    },
    {
      icon: <FaFileSignature className="text-brand-gold text-3xl" />,
      title: "Digital Handover Ledger",
      subtitle: "Arrival Verification System",
      desc: "Every item is tagged with a durable barcode sticker. Upon packing, loading, and arriving at the destination, our movers scan each barcode, generating a digital paper trail showing item count and condition reports.",
      benefit: "Total peace of mind with 100% item verification on arrival."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 pb-20 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4 pt-12">
        <span className="text-[10px] md:text-xs text-brand-gold uppercase tracking-[0.25em] font-semibold block">
          Behind the Operations
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-white font-semibold">
          Proprietary Moving Tech
        </h1>
        <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
          We combine luxury logistics with modern software systems to eliminate the friction, delays, and anxiety associated with traditional removals.
        </p>
      </div>

      {/* Tech Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {techStack.map((tech, index) => (
          <div key={index} className="glass rounded-2xl p-6 md:p-8 space-y-6 flex flex-col justify-between hover:border-brand-gold/30 transition-all duration-300">
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="p-4 bg-brand-gold/5 rounded-2xl border border-brand-gold/15 shrink-0">
                  {tech.icon}
                </div>
                <div>
                  <h3 className="text-white text-lg font-semibold tracking-wide">{tech.title}</h3>
                  <span className="text-[10px] text-brand-gold uppercase tracking-wider block font-medium mt-0.5">{tech.subtitle}</span>
                </div>
              </div>
              <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
                {tech.desc}
              </p>
            </div>
            
            <div className="pt-6 border-t border-white/5 space-y-2">
              <span className="text-[9px] text-brand-gold uppercase tracking-widest block font-bold">Client Impact:</span>
              <p className="text-xs text-white leading-relaxed font-medium">
                {tech.benefit}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Visual Workflow Diagram */}
      <div className="glass rounded-2xl p-8 md:p-12 space-y-8">
        <div className="text-center space-y-2">
          <h3 className="text-white font-serif text-xl md:text-2xl">The Digital Relocation Pipeline</h3>
          <p className="text-xs text-brand-textMuted">How your relocation flow stays completely transparent from quote to keys.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-6 relative before:absolute before:left-1/2 before:top-8 before:w-full before:h-[1px] before:bg-white/5 before:hidden before:md:block">
          
          {/* Step 1 */}
          <div className="space-y-3 text-center relative z-10">
            <div className="w-12 h-12 rounded-full bg-brand-bgDark border border-brand-gold flex items-center justify-center mx-auto text-brand-gold font-bold font-serif text-sm">
              01
            </div>
            <h4 className="text-xs text-white font-semibold uppercase tracking-wider">AI Estimate</h4>
            <p className="text-[11px] text-brand-textMuted leading-relaxed max-w-[200px] mx-auto">
              Submit your property sizes and receive a locked-in fixed price instant quote.
            </p>
          </div>

          {/* Step 2 */}
          <div className="space-y-3 text-center relative z-10">
            <div className="w-12 h-12 rounded-full bg-brand-bgDark border border-brand-gold flex items-center justify-center mx-auto text-brand-gold font-bold font-serif text-sm">
              02
            </div>
            <h4 className="text-xs text-white font-semibold uppercase tracking-wider">Video Survey</h4>
            <p className="text-[11px] text-brand-textMuted leading-relaxed max-w-[200px] mx-auto">
              Take a video scan of items. Our computer-vision models index boxes and lock operational capacity.
            </p>
          </div>

          {/* Step 3 */}
          <div className="space-y-3 text-center relative z-10">
            <div className="w-12 h-12 rounded-full bg-brand-bgDark border border-brand-gold flex items-center justify-center mx-auto text-brand-gold font-bold font-serif text-sm">
              03
            </div>
            <h4 className="text-xs text-white font-semibold uppercase tracking-wider">Live Transit</h4>
            <p className="text-[11px] text-brand-textMuted leading-relaxed max-w-[200px] mx-auto">
              Follow GPS paths and monitor item scans in real-time as your goods move.
            </p>
          </div>

          {/* Step 4 */}
          <div className="space-y-3 text-center relative z-10">
            <div className="w-12 h-12 rounded-full bg-brand-bgDark border border-brand-gold flex items-center justify-center mx-auto text-brand-gold font-bold font-serif text-sm">
              04
            </div>
            <h4 className="text-xs text-white font-semibold uppercase tracking-wider">Handover Scan</h4>
            <p className="text-[11px] text-brand-textMuted leading-relaxed max-w-[200px] mx-auto">
              Verify each scanned barcode at your new house before signing the digital manifest.
            </p>
          </div>

        </div>

        <div className="pt-6 text-center">
          <Link 
            to="/quote"
            className="bg-gradient-gold text-black text-xs font-semibold tracking-widest py-3 px-8 rounded hover:opacity-90 transition-opacity uppercase inline-block"
          >
            Launch Setup Wizard
          </Link>
        </div>
      </div>

    </div>
  );
}
