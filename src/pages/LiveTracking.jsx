import React, { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaTruck, FaQrcode, FaCheckCircle, FaPhoneAlt, FaComments, FaClock, FaRoute, FaCheck } from 'react-icons/fa';

export default function LiveTracking() {
  const [eta, setEta] = useState(42);
  const [lng, setLng] = useState(-0.95);
  const [speed, setSpeed] = useState(54);
  const [scannedCount, setScannedCount] = useState(72);
  const [status, setStatus] = useState('In Transit');

  // Simulate real-time GPS updating
  useEffect(() => {
    const timer = setInterval(() => {
      setEta((prev) => (prev > 5 ? prev - 1 : 5));
      setLng((prev) => parseFloat((prev - 0.005).toFixed(4)));
      setSpeed(() => Math.floor(Math.random() * 10) + 50); // Speed oscillates between 50-60mph
      setScannedCount((prev) => (prev < 84 ? prev + 1 : 84));
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    { id: 'item-01', name: 'Velvet Sofa (Living Room)', status: 'Verified in Vehicle', time: '13:04', tag: 'A1-LIV-01' },
    { id: 'item-02', name: 'Master Bed Frame (Dismantled)', status: 'Verified in Vehicle', time: '13:12', tag: 'A1-BED-04' },
    { id: 'item-03', name: 'Oversized Gilded Mirror (Crated)', status: 'Verified in Vehicle', time: '13:20', tag: 'A1-HAL-08' },
    { id: 'item-04', name: 'Kitchen Box #12 (Fragile Glassware)', status: 'Verified in Vehicle', time: '13:28', tag: 'A1-KIT-12' },
    { id: 'item-05', name: 'Antique Bookshelf (Protected Wrap)', status: 'Verified in Vehicle', time: '13:35', tag: 'A1-LIB-02' },
    { id: 'item-06', name: 'Fine Art Frame #3 (Museum Crated)', status: 'Verified in Vehicle', time: '13:42', tag: 'A1-ART-03' },
    { id: 'item-07', name: 'Home Office Standing Desk (Boxed)', status: 'Scanning in Progress', time: 'Pending', tag: 'A1-OFF-09', pending: true },
    { id: 'item-08', name: 'Peloton Bike (Protective Casing)', status: 'Awaiting Scan', time: 'Pending', tag: 'A1-GYM-01', pending: true }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 pb-20 space-y-12">
      
      {/* Header with active badge */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0 pt-12 border-b border-white/5 pb-8">
        <div>
          <span className="text-[10px] text-brand-gold uppercase tracking-[0.25em] font-semibold block">
            Client Live Dashboard
          </span>
          <h1 className="text-3xl font-serif text-white font-semibold mt-1">
            Job Tracker: <span className="text-gradient-gold">NGR-849-UK</span>
          </h1>
          <p className="text-xs text-brand-textMuted mt-1">
            Relocation from Kensington, London to Clifton, Bristol
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs text-white uppercase tracking-widest font-semibold">Active Tracking Node</span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* Status */}
        <div className="glass rounded-xl p-5 space-y-1">
          <span className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Job Status</span>
          <span className="text-white text-base font-bold flex items-center space-x-1.5">
            <FaRoute className="text-brand-gold" size={14} />
            <span>{status}</span>
          </span>
        </div>

        {/* ETA */}
        <div className="glass rounded-xl p-5 space-y-1">
          <span className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Estimated Arrival</span>
          <span className="text-white text-base font-bold flex items-center space-x-1.5">
            <FaClock className="text-brand-gold animate-pulse" size={14} />
            <span>{eta} mins</span>
          </span>
        </div>

        {/* Speed */}
        <div className="glass rounded-xl p-5 space-y-1">
          <span className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Vehicle Speed</span>
          <span className="text-white text-base font-bold flex items-center space-x-1.5">
            <FaTruck className="text-brand-gold" size={14} />
            <span>{speed} MPH</span>
          </span>
        </div>

        {/* Checked-in Boxes */}
        <div className="glass rounded-xl p-5 space-y-1">
          <span className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Inventory Verification</span>
          <span className="text-white text-base font-bold flex items-center space-x-1.5">
            <FaQrcode className="text-brand-gold" size={14} />
            <span>{scannedCount} / 84 Scanned</span>
          </span>
        </div>

      </div>

      {/* Main Grid: Map Mock and Inventory list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Map Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass rounded-2xl overflow-hidden border border-brand-gold/15 shadow-2xl">
            
            {/* Map Header */}
            <div className="p-4 bg-[#0a0a0a] border-b border-white/5 flex justify-between items-center text-xs">
              <span className="text-white font-semibold">Mercedes Luton Box Van (LN23 GXO)</span>
              <span className="text-brand-gold font-mono">GPS: 51.4545° N, {lng}° W</span>
            </div>

            {/* Visual Map Mockup using custom CSS */}
            <div className="h-[350px] relative bg-[#0b0c10] flex items-center justify-center overflow-hidden">
              {/* Grids */}
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px]"></div>

              {/* Styled Road Path line */}
              <div className="absolute w-[80%] h-1 bg-gradient-to-r from-brand-gold/20 via-brand-gold to-white/10 rounded-full rotate-[-12deg]"></div>
              
              {/* Departure Point */}
              <div className="absolute left-[15%] top-[55%] flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-brand-goldDark border-2 border-brand-bgDark flex items-center justify-center"></div>
                <span className="text-[9px] text-brand-textMuted uppercase font-semibold mt-1">London</span>
              </div>

              {/* Current Truck Location Pin */}
              <div 
                className="absolute top-[48%] flex flex-col items-center z-20 transition-all duration-1000"
                style={{ left: `${60 + lng * 10}%` }}
              >
                <div className="w-10 h-10 rounded-full bg-brand-gold/25 border border-brand-gold flex items-center justify-center animate-pulse">
                  <FaTruck className="text-brand-gold text-lg" />
                </div>
                <span className="text-[9px] bg-brand-gold text-black font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow mt-1">M4 Motorway</span>
              </div>

              {/* Destination Point */}
              <div className="absolute right-[15%] top-[35%] flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-brand-bgDark flex items-center justify-center animate-ping"></div>
                <div className="absolute w-4 h-4 rounded-full bg-green-500 border-2 border-brand-bgDark flex items-center justify-center"></div>
                <span className="text-[9px] text-green-400 uppercase font-bold mt-1">Bristol</span>
              </div>

              {/* Map visual overlays */}
              <div className="absolute bottom-4 left-4 glass px-3 py-1.5 rounded text-[10px] text-brand-textMuted flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
                <span>Active route: M4 Corridor</span>
              </div>
            </div>

          </div>

          {/* Concierge Info */}
          <div className="glass rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center text-brand-gold">
                <span className="font-serif font-bold">MV</span>
              </div>
              <div>
                <h4 className="text-white text-xs uppercase tracking-wider font-semibold">Your Concierge Lead</h4>
                <p className="text-sm font-semibold text-white">Marcus Vance</p>
                <p className="text-[11px] text-brand-textMuted mt-0.5">Relocation Concierge Director</p>
              </div>
            </div>
            <div className="flex space-x-3 w-full sm:w-auto">
              <a href="tel:02039844916" className="flex-1 sm:flex-initial bg-brand-gold/10 hover:bg-brand-gold/20 text-brand-gold border border-brand-gold/30 text-center py-2.5 px-4 rounded text-xs font-semibold flex items-center justify-center space-x-2 transition-colors">
                <FaPhoneAlt size={11} />
                <span>Call Crew</span>
              </a>
              <button onClick={() => alert("Connecting to Marcus Vance via instant portal...")} className="flex-1 sm:flex-initial bg-gradient-gold text-black text-center py-2.5 px-4 rounded text-xs font-semibold flex items-center justify-center space-x-2 transition-colors">
                <FaComments size={11} />
                <span>Live Chat</span>
              </button>
            </div>
          </div>
        </div>

        {/* Inventory Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass rounded-2xl p-6 border border-brand-gold/10 shadow-2xl">
            <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4">
              <h3 className="text-white text-xs uppercase tracking-widest font-semibold">Scanned Manifest</h3>
              <span className="text-[10px] text-brand-gold font-mono">{scannedCount} items checked in</span>
            </div>

            <div className="space-y-3.5 max-h-[420px] overflow-y-auto pr-2 no-scrollbar">
              {items.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 text-xs">
                  <div className="flex items-start space-x-3">
                    <div className={`p-1.5 rounded mt-0.5 shrink-0 ${item.pending ? 'bg-brand-gold/10 text-brand-gold' : 'bg-green-500/10 text-green-500'}`}>
                      {item.pending ? <FaQrcode size={12} className="animate-pulse" /> : <FaCheck size={12} />}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold leading-none">{item.name}</h4>
                      <span className="text-[10px] text-brand-textMuted block mt-1.5 font-mono">{item.tag}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-[10px] font-semibold block ${item.pending ? 'text-brand-gold' : 'text-green-400'}`}>
                      {item.status}
                    </span>
                    <span className="text-[9px] text-brand-textMuted block mt-1 font-mono">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/5 mt-4 text-center">
              <button 
                onClick={() => alert("Generating full digital inventory receipt...")}
                className="text-xs text-brand-gold hover:underline font-semibold"
              >
                Download Full Manifest PDF
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
