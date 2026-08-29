import React from 'react';
import { ArrowUp, MessageSquare, Linkedin, Instagram, Facebook, Twitter, Home } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/companyData';
import { FarusatLogo } from './FarusatLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white border-t-2 border-slate-800" id="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col / Col 4 */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#hero-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="flex items-center group inline-flex bg-transparent hover:opacity-90 transition-opacity"
              aria-label="FARUSAT Construction Co. - Back to top"
            >
              <FarusatLogo variant="horizontal" size="lg" theme="dark" />
            </a>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Standard-compliant sandcrete block moulding, factory-direct cement distribution, structural aggregates, and certified site engineers & labourers across Nigeria.
            </p>

            <div className="pt-2 flex items-center gap-3" id="footer-social-links">
              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-slate-700 flex items-center justify-center text-slate-300 hover:bg-[#FF5500] hover:text-slate-950 hover:border-[#FF5500] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-slate-700 flex items-center justify-center text-slate-300 hover:bg-[#FF5500] hover:text-slate-950 hover:border-[#FF5500] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-slate-700 flex items-center justify-center text-slate-300 hover:bg-[#FF5500] hover:text-slate-950 hover:border-[#FF5500] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-slate-700 flex items-center justify-center text-slate-300 hover:bg-[#FF5500] hover:text-slate-950 hover:border-[#FF5500] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-slate-700 flex items-center justify-center text-slate-300 hover:bg-[#FF5500] hover:text-slate-950 hover:border-[#FF5500] transition-colors"
                aria-label="X / Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Services / Col 3 */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs uppercase font-black tracking-widest text-[#FF5500] border-b border-slate-800 pb-2">
              Core Services
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li>
                <a href="#estimator" className="hover:text-[#FF5500] text-[#FF5500] font-bold transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#FF5500] inline-block"></span>
                  Materials & Cost Estimator Desk
                </a>
              </li>
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-[#FF5500] transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF5500] inline-block"></span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations / Col 3 */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs uppercase font-black tracking-widest text-[#FF5500] border-b border-slate-800 pb-2">
              Operational Hubs
            </div>
            <div className="space-y-3 text-xs text-slate-300">
              {COMPANY_INFO.depots.map((depot, idx) => (
                <div key={idx}>
                  <strong className="text-white block font-bold">{depot.title}:</strong>
                  {depot.address}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Direct / Col 2 */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs uppercase font-black tracking-widest text-[#FF5500] border-b border-slate-800 pb-2">
              WhatsApp Desk
            </div>
            <div className="space-y-2 text-xs text-slate-300">
              <div>
                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-[#FF5500] transition-colors block"
                >
                  {COMPANY_INFO.phoneFormatted}
                </a>
                <span className="text-[11px] text-slate-400 block mt-0.5">WhatsApp Only</span>
              </div>
              <div>
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-slate-300 hover:text-[#FF5500] transition-colors break-all block">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="pt-2">
                <button
                  onClick={scrollToTop}
                  className="w-full py-2.5 border-2 border-slate-700 text-xs font-black uppercase tracking-wider text-slate-200 hover:bg-[#FF5500] hover:text-slate-950 hover:border-[#FF5500] transition-colors flex items-center justify-center gap-1.5"
                  id="btn-scroll-top"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>Back to Top</span>
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved. Registered in the Federal Republic of Nigeria ({COMPANY_INFO.rcNumber}).
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer">Quality Policy</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">SON Compliance</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Site Safety Terms</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
