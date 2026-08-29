import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { COMPANY_INFO, IMAGES } from '../data/companyData';

interface HeroProps {
  onOpenQuote: (service?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  return (
    <section className="relative bg-slate-900 border-b-2 border-slate-800 text-white" id="hero-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 md:pt-20 md:pb-24">
        
        {/* Top Header Text */}
        <div className="max-w-4xl space-y-6">
          <h1 className="font-black text-[30px] text-white leading-tight tracking-tight" id="hero-title">
            Precision Block Moulding & Direct Supply Across Nigeria.
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl" id="hero-description">
            We manufacture high-density machine-vibrated sandcrete blocks, distribute factory-direct cement & structural materials, and deploy vetted civil engineers and site labour crews.
          </p>

          {/* Action CTAs: Safety Orange Primary CTA */}
          <div className="flex flex-wrap items-center gap-4 pt-2" id="hero-cta-group">
            <button
              onClick={() => onOpenQuote()}
              className="px-8 py-4 bg-[#FF5500] text-slate-950 text-xs font-black uppercase tracking-wider hover:bg-[#E64D00] transition-all flex items-center gap-2 shadow-sm"
              id="hero-request-quote-btn"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4 text-slate-950 stroke-[3]" />
            </button>

            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-slate-700 text-slate-200 text-xs font-black uppercase tracking-wider hover:border-[#FF5500] hover:text-[#FF5500] transition-colors flex items-center gap-2 bg-slate-800/80"
              id="hero-whatsapp-link"
            >
              <MessageSquare className="w-4 h-4 text-[#FF5500]" />
              <span>WhatsApp Message</span>
            </a>

            <a
              href="#services"
              className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-[#FF5500] transition-colors flex items-center gap-1"
            >
              <span>Explore Services</span>
              <span>&darr;</span>
            </a>
          </div>
        </div>

        {/* Hero Architectural Image Showcase */}
        <div className="mt-12 md:mt-16 relative border-2 border-slate-800 overflow-hidden group">
          <img
            src={IMAGES.hero}
            alt="FARUSAT Nigerian Construction Site"
            className="w-full h-[360px] sm:h-[480px] lg:h-[560px] object-cover filter contrast-[1.05]"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Stats Strip in Slate Grey & Safety Orange */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t-2 border-slate-800 text-center" id="hero-stats-bar">
          {COMPANY_INFO.stats.map((stat, idx) => (
            <div key={idx} className="p-5 border-2 border-slate-800 bg-slate-900/90 relative overflow-hidden group hover:border-[#FF5500] transition-all">
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#FF5500]"></div>
              <div className="font-black text-3xl sm:text-4xl text-[#FF5500] tracking-tight">
                {stat.value}
              </div>
              <div className="text-[11px] uppercase tracking-widest font-black text-slate-300 mt-1.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
