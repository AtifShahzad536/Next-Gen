import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { FaCalculator, FaShieldAlt, FaTruck, FaClock, FaCheckCircle } from 'react-icons/fa';

export default function Quote() {
  const { quoteData, setQuoteData } = useApp();

  const [movingType, setMovingType] = useState('residential');
  const [size, setSize] = useState('2bed');
  const [distance, setDistance] = useState('regional');
  
  // Extra options
  const [packingMaterials, setPackingMaterials] = useState(false);
  const [assembly, setAssembly] = useState(false);
  const [fineArt, setFineArt] = useState(false);
  const [whiteGlove, setWhiteGlove] = useState(false);

  // Sync state if quote already exists in Context
  useEffect(() => {
    if (quoteData) {
      setMovingType(quoteData.movingType);
      setSize(quoteData.size);
      setDistance(quoteData.distance);
      setPackingMaterials(quoteData.packingMaterials);
      setAssembly(quoteData.assembly);
      setFineArt(quoteData.fineArt);
      setWhiteGlove(quoteData.whiteGlove);
    }
  }, [quoteData]);

  const handleCalculate = (e) => {
    e.preventDefault();
    
    // Base prices
    let base = 450;
    let estVolume = 350;
    let estHours = 2.5;
    let truck = '1 x 3.5T Luton Van';

    switch(size) {
      case 'studio':
        base = 380;
        estVolume = 250;
        estHours = 2;
        truck = '1 x 3.5T Mercedes Sprinter';
        break;
      case '2bed':
        base = 720;
        estVolume = 600;
        estHours = 4;
        truck = '1 x 3.5T Luton Van';
        break;
      case '3bed':
        base = 1150;
        estVolume = 950;
        estHours = 6;
        truck = '1 x 7.5T HGV Vehicle';
        break;
      case '4bed':
        base = 1750;
        estVolume = 1400;
        estHours = 8;
        truck = '1 x 7.5T + 1 x 3.5T Luton';
        break;
      case 'estate':
        base = 2900;
        estVolume = 2400;
        estHours = 12;
        truck = '2 x 7.5T HGV Vehicles';
        break;
    }

    // Multipliers
    let multiplier = 1.0;
    if (movingType === 'commercial') multiplier = 1.25;
    if (movingType === 'packing') multiplier = 0.55;
    if (movingType === 'storage') multiplier = 0.85;

    let total = base * multiplier;

    if (distance === 'regional') total += 120;
    if (distance === 'nationwide') total += 420;

    if (packingMaterials) total += 85;
    if (assembly) total += 140;
    if (fineArt) total += 220;
    if (whiteGlove) total += 350;

    // Store in Context
    setQuoteData({
      movingType,
      size,
      distance,
      packingMaterials,
      assembly,
      fineArt,
      whiteGlove,
      price: Math.round(total),
      volume: estVolume,
      truckType: truck,
      hours: estHours
    });
  };

  const handleReset = () => {
    setQuoteData(null);
    setPackingMaterials(false);
    setAssembly(false);
    setFineArt(false);
    setWhiteGlove(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 pb-20 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4 pt-12">
        <span className="text-[10px] md:text-xs text-brand-gold uppercase tracking-[0.25em] font-semibold block">
          Algorithmic Pricing
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-white font-semibold">
          Instant AI Quote Calculator
        </h1>
        <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
          Select your relocation parameters below. Our pricing engine cross-references distance, volume indicators, and schedule densities to output a fixed rate.
        </p>
      </div>

      {/* Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form Column */}
        <form onSubmit={handleCalculate} className="lg:col-span-7 glass rounded-2xl p-6 md:p-8 space-y-6">
          <h3 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-white/5 pb-4">
            Relocation Parameters
          </h3>

          {/* Service Type */}
          <div className="space-y-3">
            <label className="text-xs text-brand-textMuted uppercase tracking-wider block">Service Category</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { id: 'residential', label: 'Home Relocation' },
                { id: 'commercial', label: 'Office Relocation' },
                { id: 'packing', label: 'Packing Only' },
                { id: 'storage', label: 'Secure Storage' }
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setMovingType(opt.id)}
                  className={`py-3 px-2 rounded-lg text-xs font-semibold text-center border transition-all duration-300 ${
                    movingType === opt.id 
                      ? 'border-brand-gold bg-brand-gold/10 text-brand-gold' 
                      : 'border-white/5 bg-white/5 text-brand-textMuted hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="space-y-3">
            <label className="text-xs text-brand-textMuted uppercase tracking-wider block">Property Dimensions</label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                { id: 'studio', label: '1 Bed / Studio' },
                { id: '2bed', label: '2 Bed House' },
                { id: '3bed', label: '3 Bed House' },
                { id: '4bed', label: '4 Bed House' },
                { id: 'estate', label: 'Estate / Large' }
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setSize(opt.id)}
                  className={`py-3 px-2 rounded-lg text-xs font-semibold text-center border transition-all duration-300 ${
                    size === opt.id 
                      ? 'border-brand-gold bg-brand-gold/10 text-brand-gold' 
                      : 'border-white/5 bg-white/5 text-brand-textMuted hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Distance */}
          <div className="space-y-3">
            <label className="text-xs text-brand-textMuted uppercase tracking-wider block">Transit Route Distance</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'local', label: 'Local (<10 miles)' },
                { id: 'regional', label: 'Regional (10-50m)' },
                { id: 'nationwide', label: 'National (50m+)' }
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setDistance(opt.id)}
                  className={`py-3 px-2 rounded-lg text-xs font-semibold text-center border transition-all duration-300 ${
                    distance === opt.id 
                      ? 'border-brand-gold bg-brand-gold/10 text-brand-gold' 
                      : 'border-white/5 bg-white/5 text-brand-textMuted hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Upgrades */}
          <div className="space-y-3 pt-2">
            <label className="text-xs text-brand-textMuted uppercase tracking-wider block">Bespoke Add-ons</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <label className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                <input 
                  type="checkbox" 
                  checked={packingMaterials} 
                  onChange={() => setPackingMaterials(!packingMaterials)}
                  className="rounded border-white/10 text-brand-gold focus:ring-brand-gold focus:ring-opacity-25"
                />
                <div>
                  <span className="text-xs text-white font-semibold block">Supply Premium Materials</span>
                  <span className="text-[10px] text-brand-textMuted block mt-0.5">Heavy double-wall boxes & bubble wrap</span>
                </div>
              </label>

              <label className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                <input 
                  type="checkbox" 
                  checked={assembly} 
                  onChange={() => setAssembly(!assembly)}
                  className="rounded border-white/10 text-brand-gold focus:ring-brand-gold focus:ring-opacity-25"
                />
                <div>
                  <span className="text-xs text-white font-semibold block">Furniture Dismantling & Build</span>
                  <span className="text-[10px] text-brand-textMuted block mt-0.5">Movers rebuild bedframes/desks</span>
                </div>
              </label>

              <label className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                <input 
                  type="checkbox" 
                  checked={fineArt} 
                  onChange={() => setFineArt(!fineArt)}
                  className="rounded border-white/10 text-brand-gold focus:ring-brand-gold focus:ring-opacity-25"
                />
                <div>
                  <span className="text-xs text-white font-semibold block">Specialist Art & Piano Handling</span>
                  <span className="text-[10px] text-brand-textMuted block mt-0.5">Tailored wood cases & specialized wraps</span>
                </div>
              </label>

              <label className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                <input 
                  type="checkbox" 
                  checked={whiteGlove} 
                  onChange={() => setWhiteGlove(!whiteGlove)}
                  className="rounded border-white/10 text-brand-gold focus:ring-brand-gold focus:ring-opacity-25"
                />
                <div>
                  <span className="text-xs text-white font-semibold block">White-Glove VIP Service</span>
                  <span className="text-[10px] text-brand-textMuted block mt-0.5">Personal Relocation concierge coordinator</span>
                </div>
              </label>

            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-gradient-gold text-black font-semibold text-xs tracking-widest py-4 px-8 rounded transition-all duration-300 uppercase hover:opacity-90 flex items-center justify-center space-x-2"
          >
            <FaCalculator size={12} />
            <span>Generate Digital Quote</span>
          </button>
        </form>

        {/* Results Column */}
        <div className="lg:col-span-5">
          {quoteData ? (
            <div className="glass-gold rounded-2xl p-6 md:p-8 space-y-6 border border-brand-gold/20 shadow-2xl relative overflow-hidden animate-fade-in">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div>
                  <span className="text-[9px] text-brand-gold uppercase tracking-wider block font-semibold">Locked AI Pricing</span>
                  <h4 className="text-white text-xs font-mono mt-0.5">Quote Reference: #NGR-Q842</h4>
                </div>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                  Fixed Rate
                </span>
              </div>

              {/* Price Callout */}
              <div className="text-center py-6 border-b border-white/5">
                <span className="text-xs text-brand-textMuted uppercase tracking-widest block">Total Estimated Price</span>
                <span className="text-gradient-gold text-5xl font-serif font-bold block mt-2">£{quoteData.price}</span>
                <span className="text-[10px] text-brand-textMuted block mt-1.5">*All VAT and basic transit insurance included</span>
              </div>

              {/* Details Breakdown */}
              <div className="space-y-4 text-xs border-b border-white/5 pb-6">
                <div className="flex justify-between items-center">
                  <span className="text-brand-textMuted flex items-center"><FaTruck className="mr-2 text-brand-gold" /> Truck Requirement</span>
                  <span className="text-white font-semibold">{quoteData.truckType}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-brand-textMuted flex items-center"><FaCalculator className="mr-2 text-brand-gold" /> Estimated Volume</span>
                  <span className="text-white font-semibold">~{quoteData.volume} cu. ft.</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-brand-textMuted flex items-center"><FaClock className="mr-2 text-brand-gold" /> Loading Window</span>
                  <span className="text-white font-semibold">~{quoteData.hours} Hours</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-brand-textMuted flex items-center"><FaShieldAlt className="mr-2 text-brand-gold" /> Insurance Coverage</span>
                  <span className="text-green-400 font-semibold font-mono">£10,000,000 Included</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-3 pt-2">
                <button 
                  onClick={() => alert("Moving quote #NGR-Q842 approved! Redirecting to reservation portal...")}
                  className="w-full bg-gradient-gold text-black font-semibold text-xs tracking-widest py-3 px-4 rounded text-center transition-all duration-300 uppercase hover:opacity-90 block"
                >
                  Book Relocation Now
                </button>
                <button 
                  type="button" 
                  onClick={handleReset}
                  className="w-full text-[11px] text-brand-textMuted hover:text-white uppercase tracking-wider text-center"
                >
                  Recalculate Quote
                </button>
              </div>

            </div>
          ) : (
            <div className="glass rounded-2xl p-8 text-center space-y-4 flex flex-col items-center justify-center min-h-[350px] border border-white/5">
              <div className="w-16 h-16 rounded-full bg-brand-gold/5 border border-brand-gold/15 flex items-center justify-center text-brand-gold text-2xl mb-2">
                <FaCalculator />
              </div>
              <h4 className="text-white font-semibold">Ready to Calculate?</h4>
              <p className="text-xs text-brand-textMuted max-w-xs leading-relaxed">
                Adjust the parameters on the left and click "Generate Digital Quote" to view pricing details instantly.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
