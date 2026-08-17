import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { FaVideo, FaUpload, FaCalendarAlt, FaRobot, FaQrcode, FaCamera, FaCube, FaCheck } from 'react-icons/fa';

export default function Survey() {
  const { surveyBooking, setSurveyBooking } = useApp();

  const [method, setMethod] = useState('upload'); // 'upload' or 'live'
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);

  // Live booking states
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');

  // Sync state if booking exists in Context
  useEffect(() => {
    if (surveyBooking) {
      if (surveyBooking.type === 'upload') {
        setMethod('upload');
        setUploadComplete(true);
      } else if (surveyBooking.type === 'live') {
        setMethod('live');
        setDate(surveyBooking.date);
        setTimeSlot(surveyBooking.timeSlot);
      }
    }
  }, [surveyBooking]);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!selectedFile) return;
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setUploadComplete(true);
      setSurveyBooking({
        type: 'upload',
        fileName: selectedFile.name
      });
    }, 3000);
  };

  const handleBooking = (e) => {
    e.preventDefault();
    if (!date || !timeSlot) return;
    setSurveyBooking({
      type: 'live',
      date,
      timeSlot
    });
  };

  const handleCancelBooking = () => {
    setSurveyBooking(null);
    setUploadComplete(false);
    setSelectedFile(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 pb-20 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4 pt-12">
        <span className="text-[10px] md:text-xs text-brand-gold uppercase tracking-[0.25em] font-semibold block">
          Digital Survey Room
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-white font-semibold">
          AI Video Survey Scanning
        </h1>
        <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
          Skip the scheduling delay. Upload a video walkthrough of your property or schedule a live video call to get an absolute fixed-price quotation.
        </p>
      </div>

      {/* Main Grid: Form and HUD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="glass rounded-2xl p-6 md:p-8 space-y-6">
            
            {/* Method Toggle */}
            <div className="flex border-b border-white/5 pb-4">
              <button 
                onClick={() => { setMethod('upload'); setUploadComplete(false); }}
                className={`flex-1 py-2 text-center text-xs font-semibold tracking-wider uppercase border-b-2 transition-colors ${
                  method === 'upload' ? 'border-brand-gold text-brand-gold' : 'border-transparent text-brand-textMuted hover:text-white'
                }`}
              >
                Upload Walkthrough Video
              </button>
              <button 
                onClick={() => { setMethod('live'); }}
                className={`flex-1 py-2 text-center text-xs font-semibold tracking-wider uppercase border-b-2 transition-colors ${
                  method === 'live' ? 'border-brand-gold text-brand-gold' : 'border-transparent text-brand-textMuted hover:text-white'
                }`}
              >
                Schedule Live Video Call
              </button>
            </div>

            {/* Method 1: File Upload */}
            {method === 'upload' && (
              <div className="space-y-6">
                {!uploadComplete ? (
                  <form onSubmit={handleUpload} className="space-y-4">
                    <p className="text-xs text-brand-textMuted leading-relaxed">
                      Simply film a continuous walk-through video of the rooms, wardrobes, and hallways you wish to relocate. Drag and drop it here or select a file.
                    </p>
                    
                    <div className="border border-dashed border-white/10 hover:border-brand-gold/40 rounded-xl p-8 text-center bg-white/5 cursor-pointer transition-colors relative">
                      <input 
                        type="file" 
                        accept="video/*" 
                        onChange={(e) => setSelectedFile(e.target.files[0])}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="space-y-3">
                        <FaUpload className="text-brand-gold text-2xl mx-auto" />
                        <div className="text-xs text-white font-semibold">
                          {selectedFile ? selectedFile.name : 'Choose Video File or Drag Here'}
                        </div>
                        <span className="text-[10px] text-brand-textMuted block">Supported: MP4, MOV (Max 200MB)</span>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={!selectedFile || isUploading}
                      className="w-full bg-gradient-gold text-black font-semibold text-xs tracking-widest py-3 px-4 rounded transition-all duration-300 uppercase hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      {isUploading ? 'Analyzing Video Volume...' : 'Upload & Parse Video'}
                    </button>
                  </form>
                ) : (
                  <div className="text-center p-6 bg-green-500/5 border border-green-500/10 rounded-xl space-y-4">
                    <div className="w-12 h-12 rounded-full bg-green-500/25 border border-green-500/40 flex items-center justify-center text-green-400 mx-auto text-xl">
                      <FaCheck />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Video walk-through parsed successfully!</h4>
                      <p className="text-xs text-brand-textMuted mt-1">Our computer-vision neural network estimated a relocation volume of 840 cu. ft. Your fixed-price quote estimation is ready.</p>
                    </div>
                    <button 
                      onClick={() => alert("Redirecting to your personalized Quote portal...")}
                      className="w-full bg-brand-gold text-black text-xs font-semibold py-2.5 rounded transition-all mb-2 block"
                    >
                      View Generated AI Quote
                    </button>
                    <button 
                      onClick={handleCancelBooking}
                      className="text-xs text-brand-textMuted hover:text-white underline mt-2 block mx-auto"
                    >
                      Upload A Different Video
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Method 2: Live Video Call */}
            {method === 'live' && (
              <div className="space-y-6">
                {!surveyBooking || surveyBooking.type !== 'live' ? (
                  <form onSubmit={handleBooking} className="space-y-4">
                    <p className="text-xs text-brand-textMuted leading-relaxed">
                      Select a date and hour convenient for you. A relocation manager will video-call you via our app link to walk through your house together.
                    </p>

                    <div className="space-y-3">
                      <label className="text-xs text-brand-textMuted uppercase tracking-wider block">Preferred Date</label>
                      <input 
                        type="date" 
                        required
                        value={date} 
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-brand-gold"
                      />
                    </div>

                    <div className="space-y-3">
                      <label className="text-xs text-brand-textMuted uppercase tracking-wider block">Time Slot</label>
                      <select 
                        required
                        value={timeSlot} 
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full bg-[#121212] border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-brand-gold"
                      >
                        <option value="">Choose a slot</option>
                        <option value="09:00 - 10:00 AM">09:00 - 10:00 AM</option>
                        <option value="11:00 - 12:00 PM">11:00 - 12:00 PM</option>
                        <option value="02:00 - 03:00 PM">02:00 - 03:00 PM</option>
                        <option value="04:00 - 05:00 PM">04:00 - 05:00 PM</option>
                      </select>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-gradient-gold text-black font-semibold text-xs tracking-widest py-3 px-4 rounded transition-all duration-300 uppercase hover:opacity-90"
                    >
                      Book Survey Call
                    </button>
                  </form>
                ) : (
                  <div className="text-center p-6 bg-green-500/5 border border-green-500/10 rounded-xl space-y-4">
                    <div className="w-12 h-12 rounded-full bg-green-500/25 border border-green-500/40 flex items-center justify-center text-green-400 mx-auto text-xl">
                      <FaCalendarAlt />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Survey call scheduled!</h4>
                      <p className="text-xs text-brand-textMuted mt-1">Confirmed for: <span className="text-white font-semibold">{surveyBooking.date}</span> at <span className="text-white font-semibold">{surveyBooking.timeSlot}</span>. We sent a secure link to your phone & email.</p>
                    </div>
                    <button 
                      onClick={handleCancelBooking}
                      className="text-xs text-brand-gold font-bold hover:underline"
                    >
                      Cancel or Reschedule Slot
                    </button>
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Guidelines */}
          <div className="glass rounded-xl p-5 space-y-3">
            <h4 className="text-white text-xs uppercase tracking-wider font-semibold">Survey guidelines</h4>
            <div className="space-y-2 text-xs text-brand-textMuted leading-relaxed">
              <div className="flex items-start space-x-2">
                <span className="text-brand-gold mt-0.5">•</span>
                <span>Open all doors and turn on room lights before filming.</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-brand-gold mt-0.5">•</span>
                <span>Ensure wardrobe doors are briefly opened to show depth contents.</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-brand-gold mt-0.5">•</span>
                <span>Specify high-value objects (e.g. pianos, paintings) in voice remarks.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: AI HUD */}
        <div className="lg:col-span-6">
          <div className="glass rounded-2xl overflow-hidden border border-brand-gold/15 shadow-2xl relative">
            <div className="aspect-[4/3] bg-[#050505] relative flex items-center justify-center">
              
              <div className="absolute inset-x-6 top-8 bottom-8 border border-brand-gold/20 flex flex-col justify-between p-4 pointer-events-none">
                <div className="flex justify-between">
                  <div className="w-4 h-4 border-l-2 border-t-2 border-brand-gold"></div>
                  <div className="w-4 h-4 border-r-2 border-t-2 border-brand-gold"></div>
                </div>
                
                <div className="w-full h-0.5 bg-brand-gold/40 shadow-[0_0_15px_#c5a880] animate-bounce"></div>

                <div className="flex justify-between">
                  <div className="w-4 h-4 border-l-2 border-b-2 border-brand-gold"></div>
                  <div className="w-4 h-4 border-r-2 border-b-2 border-brand-gold"></div>
                </div>
              </div>

              {/* Bounding box graphics */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 space-y-4">
                <div className="border border-brand-gold bg-brand-gold/5 p-3 rounded-lg text-center backdrop-blur-sm relative animate-pulse" style={{ width: '180px' }}>
                  <span className="absolute -top-2.5 left-2 bg-brand-gold text-[8px] text-black font-bold uppercase px-1 py-0.2 rounded">Wardrobe</span>
                  <span className="text-[10px] text-white font-semibold">180cm x 60cm x 220cm</span>
                  <span className="text-[9px] text-brand-gold block font-mono">Vol: 84 cu. ft.</span>
                </div>

                <div className="border border-green-500 bg-green-500/5 p-3 rounded-lg text-center backdrop-blur-sm relative" style={{ width: '150px' }}>
                  <span className="absolute -top-2.5 left-2 bg-green-500 text-[8px] text-black font-bold uppercase px-1 py-0.2 rounded">Dining Table</span>
                  <span className="text-[10px] text-white font-semibold">140cm x 80cm x 75cm</span>
                  <span className="text-[9px] text-green-400 block font-mono">Vol: 32 cu. ft.</span>
                </div>
              </div>

              <div className="absolute top-4 left-4 flex items-center space-x-2 text-[10px] text-white bg-black/60 px-2 py-1 rounded-md backdrop-blur-sm">
                <FaCamera className="text-red-500 animate-pulse" />
                <span className="font-semibold uppercase tracking-wider">AI Analyzer v1.4</span>
              </div>

              <div className="absolute bottom-4 right-4 flex items-center space-x-2 text-[10px] text-brand-gold bg-black/60 px-2 py-1 rounded-md backdrop-blur-sm">
                <FaCube />
                <span>Aggregated: 642 cu. ft.</span>
              </div>
            </div>

            <div className="p-4 bg-[#0a0a0a] border-t border-white/5 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white font-semibold">Automatic Object Indexing</span>
                <span className="text-[10px] text-brand-textMuted uppercase tracking-wider">Confidence Level: 97%</span>
              </div>
              <p className="text-[11px] text-brand-textMuted leading-relaxed">
                Our model automatically categorizes furniture types, estimates box counts based on room contents, and maps packing complexity classes to calculate labor requirements.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
