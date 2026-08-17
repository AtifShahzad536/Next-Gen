import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaBuilding, FaBox, FaWarehouse, FaMusic, FaGem, FaCheck, FaArrowRight } from 'react-icons/fa';

export default function Services() {
  const servicesList = [
    {
      icon: <FaHome className="text-brand-gold text-2xl" />,
      title: "Residential Relocation",
      tagline: "Ultra-Premium Home Relocations",
      desc: "Comprehensive luxury removals for townhouses, country estates, and metropolitan penthouses. We manage every detail, from professional sorting to protective carpets and layout placements in your new residence.",
      features: [
        "Floor & wall corner protective casing",
        "Dismantling and custom re-assembly of modern/antique beds & tables",
        "Organized placement matching your previous residence layout",
        "Dedicated Relocation Lead coordinating the crew onsite"
      ]
    },
    {
      icon: <FaBuilding className="text-brand-gold text-2xl" />,
      title: "Commercial & Office Moving",
      tagline: "Corporate Logistics & IT Relocation",
      desc: "Fast, efficient office relocation designed to minimize corporate downtime. We specialize in server migration, workspace packing, and confidential document logistics.",
      features: [
        "Server racks, high-end PC packing & screen safety crates",
        "Out-of-office hours relocation (weekend & night shifts)",
        "Sequenced desk-by-desk packaging for seamless restarts",
        "Comprehensive commercial liability and confidentiality agreements"
      ]
    },
    {
      icon: <FaBox className="text-brand-gold text-2xl" />,
      title: "Professional Packing Services",
      tagline: "White-Glove Curatorial Packing",
      desc: "Delicate packing services using acid-free custom tissues, heavy-duty wardrobe boxes, protective bubble wraps, and custom-built wooden crates for art and artifacts.",
      features: [
        "Wardrobe hanging boxes for designer garments",
        "Individual protective wrapping of luxury glassware & porcelain",
        "Custom-tailored cardboard casings for large scale televisions & mirrors",
        "Full color-coded labelling integrated with QR barcode inventory"
      ]
    },
    {
      icon: <FaWarehouse className="text-brand-gold text-2xl" />,
      title: "Climate-Controlled Storage",
      tagline: "Secure Vault Storage & Safe keeping",
      desc: "State-of-the-art secure facilities in prime UK regions. Perfect for short-term transit holdings or long-term estate assets with heat & humidity regulations.",
      features: [
        "24/7 Red-Care CCTV monitoring and gated boundaries",
        "Atmospheric controls to preserve wooden antiques and oil paintings",
        "Flexible containerized sizes matching any household volume",
        "Immediate cataloging on your digital Inventory Vault"
      ]
    },
    {
      icon: <FaMusic className="text-brand-gold text-2xl" />,
      title: "Specialist Moving Services",
      tagline: "Fine Art, Pianos & Delicate Cargo",
      desc: "Trained logistics experts utilizing tail-lift vehicles, hoisting systems, and custom cradles to transport heavy, high-value, and irregular objects.",
      features: [
        "Grand piano & upright piano cradles with specialty transit covers",
        "Bespoke wood crating for museum-grade paintings & sculptures",
        "External scaffolding hoist for restricted narrow access properties",
        "High-value insurance certificates provided per shipment"
      ]
    },
    {
      icon: <FaGem className="text-brand-gold text-2xl" />,
      title: "Packing Material Supply",
      tagline: "Bespoke Moving Packs Delivered Pre-Move",
      desc: "Need to pack yourself? We supply premium-grade double-walled storage boxes, packing tape, bubble wrap, and structural labels directly to your door.",
      features: [
        "Heavy-duty double walled boxes (Small, Medium, Large)",
        "Eco-friendly shock-absorbing packing chips",
        "Fragile alert labels and structural marker pens",
        "Same-day delivery inside greater London"
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 pb-20 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4 pt-12">
        <span className="text-[10px] md:text-xs text-brand-gold uppercase tracking-[0.25em] font-semibold block">
          Our Offerings
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-white font-semibold">
          Luxury Removals & Logistics
        </h1>
        <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
          Premium movers operating throughout London and the United Kingdom, equipped with the latest transit safeguards and digital monitoring tools.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {servicesList.map((service, index) => (
          <div key={index} className="glass rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-brand-gold/40 transition-all duration-300 group">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-brand-gold/5 rounded-xl border border-brand-gold/15 group-hover:bg-brand-gold/10 transition-colors">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-white text-lg font-semibold tracking-wide">{service.title}</h3>
                    <span className="text-[10px] text-brand-gold uppercase tracking-wider block font-medium mt-0.5">{service.tagline}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs md:text-sm text-brand-textMuted leading-relaxed">
                {service.desc}
              </p>

              <div className="space-y-2 pt-2">
                <span className="text-[10px] text-white uppercase tracking-widest font-semibold block">Service Standards:</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-[11px] text-brand-textMuted">
                      <FaCheck className="text-brand-gold shrink-0 mt-0.5" size={10} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-8 flex justify-end">
              <Link 
                to="/quote"
                className="text-xs text-brand-gold font-bold tracking-widest uppercase flex items-center space-x-2 hover:translate-x-1 transition-transform"
              >
                <span>Get quote for this</span>
                <FaArrowRight size={10} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Premium Trust Banner */}
      <div className="glass-gold rounded-2xl p-8 text-center max-w-4xl mx-auto space-y-4">
        <h3 className="text-white font-serif text-xl md:text-2xl font-medium">Bespoke Enterprise Relocations</h3>
        <p className="text-xs text-brand-textMuted max-w-2xl mx-auto leading-relaxed">
          Need a fully tailored relocation arrangement, multi-destination split deliveries, or diplomatic-level privacy agreements? Let our concierge coordinators outline a custom operational plan.
        </p>
        <div className="pt-2">
          <Link 
            to="/contact"
            className="bg-gradient-gold text-black text-xs font-semibold tracking-wider py-3 px-6 rounded hover:opacity-90 transition-opacity uppercase inline-block"
          >
            Connect With Concierge
          </Link>
        </div>
      </div>

    </div>
  );
}
