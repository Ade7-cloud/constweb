import React, { useState } from 'react';
import { Check, ArrowRight, MessageSquare, ChevronRight } from 'lucide-react';
import { SERVICES, COMPANY_INFO } from '../data/companyData';

interface ServicesSectionProps {
  onOpenQuote: (serviceTitle?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenQuote }) => {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);

  const activeService = SERVICES.find(s => s.id === activeServiceId) || SERVICES[0];

  return (
    <section className="py-16 md:py-24 bg-slate-900 border-b-2 border-slate-800 text-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16 border-b-2 border-slate-800 pb-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-black text-[25px] text-white tracking-tight leading-snug">
              Materials, Manufacturing & Site Engineering.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed font-normal">
            Supplying contractors, developers, and private builders with certified structural products and verified on-site personnel.
          </p>
        </div>

        {/* 4 Image-Driven Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12" id="services-cards-grid">
          {SERVICES.map((service, index) => {
            const isSelected = service.id === activeServiceId;
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                onClick={() => setActiveServiceId(service.id)}
                className={`cursor-pointer transition-all duration-200 border-2 flex flex-col justify-between overflow-hidden group ${
                  isSelected
                    ? 'border-[#FF5500] bg-slate-850 bg-slate-800 text-white shadow-lg ring-1 ring-[#FF5500]'
                    : 'border-slate-800 bg-slate-900/90 text-slate-200 hover:border-slate-700'
                }`}
              >
                <div>
                  {/* Card Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-950 border-b border-slate-800">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className={`absolute top-3 right-3 px-2.5 py-0.5 text-xs font-mono font-bold ${
                      isSelected ? 'bg-[#FF5500] text-slate-950' : 'bg-slate-900 text-slate-300 border border-slate-700'
                    }`}>
                      0{index + 1}
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="p-6">
                    <div className={`text-[10px] uppercase font-black tracking-widest mb-1 ${isSelected ? 'text-[#FF5500]' : 'text-slate-400'}`}>
                      {service.category}
                    </div>
                    <h3 className="font-black text-xl mb-3 tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Card Footer Button */}
                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-black uppercase tracking-wider">
                    <span className={isSelected ? 'text-[#FF5500]' : 'text-slate-400'}>{isSelected ? 'Active Selection' : 'Inspect Specs'}</span>
                    <ChevronRight className={`w-4 h-4 transform transition-transform ${isSelected ? 'rotate-90 text-[#FF5500]' : 'group-hover:translate-x-1 text-slate-400'}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Service Detailed Technical Inspector */}
        <div className="border-2 border-slate-800 bg-slate-900 p-6 sm:p-10 shadow-sm" id="service-detailed-inspector">
          <div className="space-y-6">
            
            {/* Detailed Overview & Features */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Technical Specifications
                </span>
                <h3 className="font-black text-2xl sm:text-3xl text-white tracking-tight mt-1">
                  {activeService.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mt-3 max-w-4xl">
                  {activeService.fullDesc}
                </p>
              </div>

              {/* Key Features List */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-300">
                  Standard Scope & Specifications:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {activeService.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-200 bg-slate-950 p-3 border border-slate-800">
                      <div className="w-4 h-4 rounded-none bg-[#FF5500] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-slate-950 stroke-[3]" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons: Safety Orange CTA */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenQuote(activeService.title)}
                  className="px-8 py-4 bg-[#FF5500] text-slate-950 text-xs font-black uppercase tracking-wider hover:bg-[#E64D00] transition-all flex items-center gap-2 shadow-sm"
                  id={`quote-btn-${activeService.id}`}
                >
                  <span>Request Quote for {activeService.title}</span>
                  <ArrowRight className="w-4 h-4 text-slate-950 stroke-[3]" />
                </button>
                <a
                  href="#estimator"
                  className="px-6 py-4 border-2 border-slate-700 text-slate-200 text-xs font-bold uppercase tracking-wider hover:border-[#FF5500] hover:text-[#FF5500] transition-colors flex items-center gap-1.5 bg-slate-800/80"
                  id="services-to-estimator-btn"
                >
                  <span>Calculate Material Costs</span>
                  <span>&darr;</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 border-2 border-slate-700 text-slate-200 text-xs font-bold uppercase tracking-wider hover:border-[#FF5500] hover:text-[#FF5500] transition-colors flex items-center gap-1.5 bg-slate-800/80"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#FF5500]" />
                  <span>WhatsApp Inquiries</span>
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
