import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaMapMarkerAlt, FaQrcode, FaTruck, FaCheckCircle, FaClock, FaShieldAlt, FaWarehouse, FaBoxOpen, FaUserTie, FaPhoneAlt, FaPlus, FaMinus } from 'react-icons/fa';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeFaq, setActiveFaq] = useState(null);
  const slides = ['/hero1.jpeg', '/hero.jpg', '/hero3.jpeg'];

  const faqs = [
    {
      question: "How does the instant AI quote and video survey work?",
      answer: "Our system allows you to estimate your costs instantly online. For a precise and guaranteed quote, you can book a 5-minute video survey. Using your mobile camera, our computer-vision models automatically analyze the volume, size, and packaging requirements of your items to generate a fixed-price quote with zero hidden fees."
    },
    {
      question: "Is Next Gen Relocation fully insured?",
      answer: "Yes, absolutely. We carry a gold-standard £10M goods-in-transit and public liability insurance policy. Every single item is tracked, cataloged, and covered from the moment we start packing until the final handover at your new property."
    },
    {
      question: "Can I track my moving crew and vehicle in real-time?",
      answer: "Yes. Once your relocation is confirmed, you will receive a secure, temporary tracking link. You can monitor the exact GPS coordinates of our vehicle, view live check-ins as barcodes are scanned, and call your dedicated concierge team directly from the digital console."
    },
    {
      question: "What packing options do you offer?",
      answer: "We offer complete White-Glove packing services. Our team uses custom-made wooden crates for high-value art, specialized padded cases for televisions and electronics, and acid-free tissue paper for delicate wardrobes. You can also opt for self-packing or partial packing where we handle only fragile items."
    },
    {
      question: "What happens if there are delays on the moving day?",
      answer: "We offer a guaranteed fixed-price service, meaning we do not charge for hourly overruns or delays caused by traffic or key handovers. Our team works closely with you to adjust the schedule dynamically, keeping you updated in real-time via the client dashboard."
    }
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pb-20">
      
      {/* Live System Marquee Ticker */}
      <div className="w-full bg-[#050505] border-b border-white/5 py-3 overflow-hidden whitespace-nowrap relative z-30">
        <div className="animate-marquee space-x-16 uppercase tracking-widest text-[10px] text-brand-textMuted font-mono w-max">
          <span className="flex items-center text-green-400 font-semibold shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            LIVE TRACKING ACTIVE: CREW EN ROUTE (ETA 14:15)
          </span>
          <span className="flex items-center text-brand-gold shrink-0">
            <FaQrcode className="mr-2" /> ITEMS SCANNED: 12 ITEMS VERIFIED IN VEHICLE
          </span>
          <span className="flex items-center shrink-0">
            <FaTruck className="mr-2" /> VEHICLE STATUS: LOADED & DEPARTING LONDON
          </span>
          <span className="flex items-center text-green-400 shrink-0">
            <FaCheckCircle className="mr-2" /> ARRIVAL RECORDED: ALL ITEMS SAFELY ACCOUNTED
          </span>
          
          {/* Duplicate items for infinite seamless scroll */}
          <span className="flex items-center text-green-400 font-semibold shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            LIVE TRACKING ACTIVE: CREW EN ROUTE (ETA 14:15)
          </span>
          <span className="flex items-center text-brand-gold shrink-0">
            <FaQrcode className="mr-2" /> ITEMS SCANNED: 12 ITEMS VERIFIED IN VEHICLE
          </span>
          <span className="flex items-center shrink-0">
            <FaTruck className="mr-2" /> VEHICLE STATUS: LOADED & DEPARTING LONDON
          </span>
          <span className="flex items-center text-green-400 shrink-0">
            <FaCheckCircle className="mr-2" /> ARRIVAL RECORDED: ALL ITEMS SAFELY ACCOUNTED
          </span>
        </div>
      </div>

      {/* Hero Section with Full-Bleed Background Slider */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-6 md:px-10 overflow-hidden pt-12 md:pt-0">
        
        {/* Background Image Slider */}
        <div className="absolute inset-0 z-0">
          {slides.map((src, index) => (
            <img 
              key={src}
              src={src} 
              alt={`Luxury Relocation Slide ${index + 1}`} 
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 transform scale-105 filter brightness-[0.8] ${
                index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0'
              }`}
            />
          ))}
          {/* Readability gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-bgDark/95 via-brand-bgDark/80 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bgDark/90 via-transparent to-transparent z-10"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column (Clean text layout) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-[10px] text-brand-gold uppercase tracking-[0.25em] font-semibold block animate-fade-in">
              The Next Generation of Premium UK Moving
            </span>
            <h1 className="text-4xl md:text-6xl font-serif text-white leading-tight font-semibold">
              Luxury Removals, <br />
              <span className="text-gradient-gold">Reimagined by AI.</span>
            </h1>
            <p className="text-xs md:text-sm text-brand-textMuted max-w-xl leading-relaxed">
              Experience total peace of mind with instant quote generation, 3D video survey scanners, and real-time GPS tracking.
            </p>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
              <Link 
                to="/quote"
                className="bg-gradient-gold hover:opacity-90 text-black font-semibold text-xs tracking-widest py-3.5 px-8 rounded flex items-center justify-center space-x-2 transition-all duration-300 uppercase"
              >
                <span>Get Instant Quote</span>
                <FaArrowRight size={10} />
              </Link>
              <Link 
                to="/survey"
                className="border border-white/20 hover:border-brand-gold text-white font-semibold text-xs tracking-wider py-3.5 px-8 rounded transition-all duration-300 uppercase hover:bg-white/5 text-center"
              >
                Book Video Survey
              </Link>
            </div>

            {/* Micro Badges */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4 text-[10px] text-brand-textMuted uppercase tracking-wider">
              <span className="flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-brand-gold mr-2"></span>Trustpilot 5★ Rated</span>
              <span className="flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-brand-gold mr-2"></span>Fully Insured</span>
              <span className="flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-brand-gold mr-2"></span>GPS Tracked</span>
            </div>
          </div>

          {/* Right Column (Completely empty to keep layout but show background clearly) */}
          <div className="lg:col-span-5"></div>

        </div>

        {/* Slide Indicator Dots at bottom */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2.5 h-1.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'bg-brand-gold w-6' : 'bg-white/20 hover:bg-white/45'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </section>

      {/* Why We Are Different Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] md:text-xs text-brand-gold uppercase tracking-[0.25em] font-semibold block">
              Why We Are Different
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white leading-tight font-semibold">
              Not Just a Removal Company.<br />
              A <span className="italic text-gradient-gold">Private Moving Experience.</span>
            </h2>
            <p className="text-sm md:text-base text-brand-textMuted leading-relaxed">
              Standard removal companies offer packing, vans, and crew. Next Gen Relocation offers a bespoke digital and service infrastructure designed to eliminate moving anxiety entirely.
            </p>
            <p className="text-sm md:text-base text-brand-textMuted leading-relaxed">
              With real-time GPS tracking, secure item-by-item barcode scanning, digital inventory vaults, and immediate AI surveys, you have total control of your relocation from your smartphone.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-brand-gold font-medium text-sm">
                  <FaShieldAlt />
                  <span>Fully Insured & Registered</span>
                </div>
                <p className="text-xs text-brand-textMuted">
                  Every move is covered under our £10M gold-standard insurance policy. Registered under Company House No: 17212822.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-brand-gold font-medium text-sm">
                  <FaUserTie />
                  <span>Vetted Professional Concierge</span>
                </div>
                <p className="text-xs text-brand-textMuted">
                  Our relocation managers are trained to handle high-value estates, art, and custom schedules with extreme discretion.
                </p>
              </div>
            </div>
          </div>

          {/* Comparison table */}
          <div className="lg:col-span-5 glass rounded-2xl p-6 md:p-8 space-y-6">
            <h3 className="text-white font-semibold text-lg tracking-wide border-b border-white/5 pb-4">
              Next Gen vs Traditional
            </h3>
            
            <div className="space-y-1">
              {/* Table Header */}
              <div className="grid grid-cols-3 gap-2 border-b border-white/10 pb-3 text-[10px] font-bold uppercase tracking-wider">
                <span className="text-brand-textMuted">Feature</span>
                <span className="text-red-400 text-center">Traditional</span>
                <span className="text-brand-gold text-right">Next Gen</span>
              </div>
              
              {/* Row 1 */}
              <div className="grid grid-cols-3 gap-2 py-4 border-b border-white/5 items-center text-xs">
                <span className="text-white font-medium">Survey Booking</span>
                <span className="text-brand-textMuted text-center">Wait days for visit</span>
                <span className="text-brand-gold font-semibold text-right">Instant AI Video (5m)</span>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-3 gap-2 py-4 border-b border-white/5 items-center text-xs">
                <span className="text-white font-medium">Transit Tracking</span>
                <span className="text-brand-textMuted text-center">No live updates</span>
                <span className="text-brand-gold font-semibold text-right">GPS Map & RFID</span>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-3 gap-2 py-4 border-b border-white/5 items-center text-xs">
                <span className="text-white font-medium">Inventory System</span>
                <span className="text-brand-textMuted text-center">Handwritten list</span>
                <span className="text-brand-gold font-semibold text-right">Digital Photo-Vault</span>
              </div>

              {/* Row 4 */}
              <div className="grid grid-cols-3 gap-2 py-4 items-center text-xs">
                <span className="text-white font-medium">Pricing Quotes</span>
                <span className="text-brand-textMuted text-center">Hourly overruns</span>
                <span className="text-brand-gold font-semibold text-right">Guaranteed Fixed Price</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Core Services Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 space-y-12 mt-24">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-[10px] md:text-xs text-brand-gold uppercase tracking-[0.25em] font-semibold block">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-white font-semibold">
            Bespoke Relocation Solutions
          </h2>
          <p className="text-xs md:text-sm text-brand-textMuted">
            Each service is customizable and integrated into our live digital tracking console.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Home Moving */}
          <div className="glass rounded-xl overflow-hidden hover:border-brand-gold/45 transition-colors duration-300 flex flex-col justify-between">
            <div>
              <div className="h-48 overflow-hidden relative">
                <img 
                  src="/WhatsApp Image 2026-08-17 at 4.13.50 PM (1).jpeg" 
                  alt="Premium House Moves" 
                  className="w-full h-full object-cover filter brightness-[0.8] hover:brightness-[0.9] transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bgDark/95 via-transparent to-transparent"></div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-white font-semibold text-lg uppercase tracking-wide">Premium House Moves</h3>
                <p className="text-xs text-brand-textMuted leading-relaxed">
                  Complete home packing, transportation, and setup. Specialist care for historic estates, penthouses, and suburban mansions across the UK.
                </p>
              </div>
            </div>
            <div className="px-6 pb-6 pt-2">
              <Link to="/services" className="text-xs text-brand-gold font-semibold flex items-center space-x-1 hover:underline">
                <span>Explore Home Moving</span>
                <FaArrowRight size={8} />
              </Link>
            </div>
          </div>

          {/* Secure Storage */}
          <div className="glass rounded-xl overflow-hidden hover:border-brand-gold/45 transition-colors duration-300 flex flex-col justify-between">
            <div>
              <div className="h-48 overflow-hidden relative">
                <img 
                  src="/WhatsApp Image 2026-08-17 at 4.13.52 PM (2).jpeg" 
                  alt="Climate-Controlled Vaults" 
                  className="w-full h-full object-cover filter brightness-[0.8] hover:brightness-[0.9] transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bgDark/95 via-transparent to-transparent"></div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-white font-semibold text-lg uppercase tracking-wide">Climate-Controlled Vaults</h3>
                <p className="text-xs text-brand-textMuted leading-relaxed">
                  24/7 security monitored, heat & humidity regulated storage vaults. View your stored items remotely in your digital dashboard.
                </p>
              </div>
            </div>
            <div className="px-6 pb-6 pt-2">
              <Link to="/services" className="text-xs text-brand-gold font-semibold flex items-center space-x-1 hover:underline">
                <span>Explore Storage Options</span>
                <FaArrowRight size={8} />
              </Link>
            </div>
          </div>

          {/* Packing */}
          <div className="glass rounded-xl overflow-hidden hover:border-brand-gold/45 transition-colors duration-300 flex flex-col justify-between">
            <div>
              <div className="h-48 overflow-hidden relative">
                <img 
                  src="/WhatsApp Image 2026-08-17 at 4.13.51 PM (2).jpeg" 
                  alt="White-Glove Packing" 
                  className="w-full h-full object-cover filter brightness-[0.8] hover:brightness-[0.9] transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bgDark/95 via-transparent to-transparent"></div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-white font-semibold text-lg uppercase tracking-wide">White-Glove Packing</h3>
                <p className="text-xs text-brand-textMuted leading-relaxed">
                  Fine art crates, custom television protectors, and acid-free wrapping for delicate wardrobe items. Handled exclusively by trained curators.
                </p>
              </div>
            </div>
            <div className="px-6 pb-6 pt-2">
              <Link to="/services" className="text-xs text-brand-gold font-semibold flex items-center space-x-1 hover:underline">
                <span>Explore Packing Services</span>
                <FaArrowRight size={8} />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Tech Preview Section */}
      <section className="bg-gradient-to-b from-brand-bgDark to-[#050505] border-y border-white/5 py-16 px-6 md:px-10 mt-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-[10px] md:text-xs text-brand-gold uppercase tracking-[0.25em] font-semibold block">
              Proprietary Technology
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white font-semibold leading-tight">
              Watch Your Relocation Live, <br />
              <span className="text-gradient-gold">Every Step of the Way.</span>
            </h2>
            <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
              Every relocation includes a secure, temporary client link to monitor truck positions, scan-in confirmations, digital packing slips, and direct calls to your crew lead.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-xs text-white">
                <div className="w-2 h-2 rounded-full bg-brand-gold"></div>
                <span>Real-time GPS updates refreshed every 5 seconds.</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-white">
                <div className="w-2 h-2 rounded-full bg-brand-gold"></div>
                <span>Immediate alerts on arrival, departures, and border entries.</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-white">
                <div className="w-2 h-2 rounded-full bg-brand-gold"></div>
                <span>Digitally sign inventories directly from your device.</span>
              </div>
            </div>
            <Link 
              to="/tracking"
              className="bg-brand-gold/10 hover:bg-brand-gold/20 text-brand-gold font-semibold text-xs tracking-widest py-3 px-6 rounded transition-all duration-300 border border-brand-gold/30 uppercase inline-flex items-center space-x-2 w-max"
            >
              <span>Launch Demo Console</span>
              <FaArrowRight size={10} />
            </Link>
          </div>
          
          {/* Tech Mockup UI Box */}
          <div className="glass-gold rounded-2xl p-6 space-y-6 border border-brand-gold/20 shadow-2xl relative overflow-hidden">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-xs text-white font-semibold uppercase tracking-wider">Live System Active</span>
              </div>
              <span className="text-[10px] text-brand-textMuted font-mono">ID: NGR-849-UK</span>
            </div>

            {/* Tracking Status Timeline */}
            <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
              
              <div className="flex items-start space-x-4 relative">
                <div className="w-6 h-6 rounded-full bg-brand-gold flex items-center justify-center text-[10px] text-black font-semibold shrink-0 z-10">1</div>
                <div>
                  <h4 className="text-xs text-white font-semibold">Video Survey Scanned & Approved</h4>
                  <p className="text-[10px] text-brand-textMuted mt-0.5">3 Bedrooms volume parsed by NextGen-AI. Fixed price locked.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 relative">
                <div className="w-6 h-6 rounded-full bg-brand-gold flex items-center justify-center text-[10px] text-black font-semibold shrink-0 z-10">2</div>
                <div>
                  <h4 className="text-xs text-white font-semibold">Goods Loaded & Barcodes Scanned</h4>
                  <p className="text-[10px] text-brand-textMuted mt-0.5">84 Boxes and items verified with individual QR code check-ins.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 relative">
                <div className="w-6 h-6 rounded-full bg-brand-gold animate-pulse flex items-center justify-center text-[10px] text-black font-semibold shrink-0 z-10">3</div>
                <div>
                  <h4 className="text-xs text-brand-gold font-semibold">Transit in Progress (Live GPS)</h4>
                  <p className="text-[10px] text-brand-textMuted mt-0.5">M4 Highway, passing Reading. Remaining duration: 42 mins.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section (Interlocking Chevron Arrows) */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-24 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-[10px] text-brand-gold uppercase tracking-[0.25em] font-semibold block">
            Operational Flow
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-white font-semibold">
            How Next Gen Relocation Works
          </h2>
          <p className="text-xs text-brand-textMuted">
            A simple, transparent 4-step pipeline designed to secure and streamline your move.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-0 pt-6">
          {[
            { step: '1', title: 'AI Estimation', desc: 'Adjust room dimensions in our quote calculator and lock your fixed price.' },
            { step: '2', title: 'Video Survey', desc: 'Scan items using your mobile camera. Our computer-vision models index boxes.' },
            { step: '3', title: 'Live Coordination', desc: 'Watch your relocation live via real-time GPS coordinate trackers.' },
            { step: '4', title: 'Secure Handover', desc: 'Verify each barcode checklist on arrival before signing off the manifest.' }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className={`glass p-6 md:p-8 flex flex-col justify-between h-full hover:bg-brand-gold/10 transition-colors duration-300 border border-white/5 md:border-none arrow-step-${idx}`}
            >
              <div>
                <span className="text-3xl md:text-4xl font-serif font-black text-brand-gold block mb-3">{item.step}</span>
                <h3 className="text-white font-bold text-xs uppercase tracking-widest">{item.title}</h3>
                <p className="text-xs text-brand-textMuted mt-3 leading-relaxed pr-2 md:pr-4">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-24 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-[10px] text-brand-gold uppercase tracking-[0.25em] font-semibold block">
            Questions & Answers
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-white font-semibold">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-brand-textMuted">
            Everything you need to know about our next-generation premium relocation service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 items-start">
          {/* Left Column */}
          <div className="space-y-6">
            {faqs.filter((_, idx) => idx % 2 === 0).map((faq, idx) => {
              const actualIndex = idx * 2;
              const isOpen = activeFaq === actualIndex;
              return (
                <div 
                  key={actualIndex}
                  className="glass rounded-xl overflow-hidden border border-white/5 transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(actualIndex)}
                    className="w-full py-5 px-6 flex justify-between items-center text-left text-white font-medium hover:bg-white/5 transition-colors duration-250 cursor-pointer"
                  >
                    <span className="text-sm md:text-base pr-4">{faq.question}</span>
                    <span className="text-brand-gold shrink-0">
                      {isOpen ? <FaMinus size={14} /> : <FaPlus size={14} />}
                    </span>
                  </button>
                  <div 
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? 'max-h-60 opacity-100 border-t border-white/5' : 'max-h-0 opacity-0 pointer-events-none'
                    }`}
                  >
                    <p className="p-6 text-xs md:text-sm text-brand-textMuted leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {faqs.filter((_, idx) => idx % 2 !== 0).map((faq, idx) => {
              const actualIndex = idx * 2 + 1;
              const isOpen = activeFaq === actualIndex;
              return (
                <div 
                  key={actualIndex}
                  className="glass rounded-xl overflow-hidden border border-white/5 transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(actualIndex)}
                    className="w-full py-5 px-6 flex justify-between items-center text-left text-white font-medium hover:bg-white/5 transition-colors duration-250 cursor-pointer"
                  >
                    <span className="text-sm md:text-base pr-4">{faq.question}</span>
                    <span className="text-brand-gold shrink-0">
                      {isOpen ? <FaMinus size={14} /> : <FaPlus size={14} />}
                    </span>
                  </button>
                  <div 
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? 'max-h-60 opacity-100 border-t border-white/5' : 'max-h-0 opacity-0 pointer-events-none'
                    }`}
                  >
                    <p className="p-6 text-xs md:text-sm text-brand-textMuted leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Concierge CTA */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-6 mt-24">
        <h2 className="text-2xl md:text-3xl font-serif text-white font-medium">
          Ready to Coordinate Your Move?
        </h2>
        <p className="text-xs md:text-sm text-brand-textMuted max-w-xl mx-auto leading-relaxed">
          Request an instant price estimation using our AI calculator, book an absolute video survey, or connect directly with our premium client directors.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link 
            to="/quote"
            className="w-full sm:w-auto bg-gradient-gold text-black font-semibold text-xs tracking-wider py-3.5 px-8 rounded transition-all duration-300 uppercase text-center"
          >
            Get AI Quote
          </Link>
          <a 
            href="tel:02039844916" 
            className="w-full sm:w-auto border border-white/10 hover:border-brand-gold text-white font-semibold text-xs tracking-wider py-3.5 px-8 rounded transition-all duration-300 uppercase hover:bg-white/5 flex items-center justify-center space-x-2"
          >
            <FaPhoneAlt size={10} className="text-brand-gold" />
            <span>Call 020 3984 4916</span>
          </a>
        </div>
      </section>

    </div>
  );
}
