import React from 'react';
import { ShieldCheck, Award, FileCheck } from 'lucide-react';
import { CORE_VALUES } from '../data/companyData';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-slate-900 border-b-2 border-slate-800 text-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="max-w-4xl mb-16 pb-8 border-b-2 border-slate-800">
          <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            A Culture of Structural Strength & Complete Reliability.
          </h2>
        </div>

        {/* 4 Core Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16" id="values-grid">
          {CORE_VALUES.map((val) => (
            <div
              key={val.number}
              className="border-2 border-slate-800 p-6 sm:p-8 bg-slate-900/90 flex flex-col justify-between hover:border-[#FF5500] transition-all relative overflow-hidden group shadow-sm"
              id={`value-card-${val.number}`}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-[#FF5500] transform -translate-y-full group-hover:translate-y-0 transition-transform"></div>
              <div>
                <div className="font-black text-3xl sm:text-4xl text-[#FF5500] mb-4">
                  {val.number}
                </div>
                <h3 className="font-black text-lg text-white mb-3">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {val.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quality & Standards Strip in Slate Grey with Safety Orange Accents */}
        <div className="border-2 border-slate-800 bg-slate-950 text-white p-8 sm:p-12 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-slate-800">
            
            <div className="space-y-2 md:pr-6">
              <div className="flex items-center justify-center md:justify-start gap-2 text-white">
                <ShieldCheck className="w-6 h-6 text-[#FF5500]" />
                <span className="font-black text-lg">SON Standards</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Blocks tested for compressive strength at standard civil engineering testing laboratories in Nigeria.
              </p>
            </div>

            <div className="space-y-2 pt-6 md:pt-0 md:px-6">
              <div className="flex items-center justify-center md:justify-start gap-2 text-white">
                <FileCheck className="w-6 h-6 text-[#FF5500]" />
                <span className="font-black text-lg">COREN Registered</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                All structural supervisory personnel and resident engineers hold active engineering council accreditation.
              </p>
            </div>

            <div className="space-y-2 pt-6 md:pt-0 md:pl-6">
              <div className="flex items-center justify-center md:justify-start gap-2 text-white">
                <Award className="w-6 h-6 text-[#FF5500]" />
                <span className="font-black text-lg">Direct Factory Sourcing</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Authorized primary distributor for Dangote 3X 42.5R, BUA, Lafarge, and certified TMT steel mills.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
