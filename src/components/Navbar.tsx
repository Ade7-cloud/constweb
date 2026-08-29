import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Home } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { FarusatLogo } from './FarusatLogo';

interface NavbarProps {
  onOpenQuote: (defaultService?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#hero-section' },
    { label: 'Services', href: '#services' },
    { label: 'Price Estimator', href: '#estimator' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact & Depots', href: '#contact' },
  ];

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b-2 border-slate-800 text-white" id="main-header">
      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo / Home Button */}
          <a
            href="#hero-section"
            onClick={handleScrollToTop}
            className="flex items-center group py-1 bg-transparent hover:opacity-90 transition-opacity"
            id="brand-logo-link"
            aria-label="FARUSAT Construction Co. - Return to Home"
          >
            <FarusatLogo variant="horizontal" size="md" theme="dark" />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={link.href === '#hero-section' ? handleScrollToTop : undefined}
                className="text-sm font-bold tracking-wide text-slate-300 hover:text-[#FF5500] transition-colors py-2 flex items-center gap-1.5"
                id={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.label === 'Home' && <Home className="w-3.5 h-3.5 text-[#FF5500]" />}
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 text-xs uppercase tracking-wider font-bold border-2 border-slate-700 text-slate-200 hover:border-[#FF5500] hover:text-[#FF5500] transition-colors flex items-center gap-1.5"
              id="nav-whatsapp-btn"
            >
              <span>WhatsApp Message</span>
            </a>
            {/* Safety Orange High-Converting CTA */}
            <button
              onClick={() => onOpenQuote()}
              className="px-5 py-2.5 text-xs uppercase tracking-wider font-black bg-[#FF5500] text-slate-950 hover:bg-[#E64D00] transition-all flex items-center gap-1.5 shadow-sm"
              id="nav-quote-btn"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="w-4 h-4 text-slate-950 stroke-[3]" />
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => onOpenQuote()}
              className="sm:hidden px-3.5 py-1.5 text-xs font-black bg-[#FF5500] text-slate-950"
              id="mobile-quote-trigger"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border-2 border-slate-700 text-slate-200 focus:outline-none"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-900 px-4 pt-4 pb-6 space-y-4" id="mobile-menu-drawer">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-slate-200 py-2 border-b border-slate-800 hover:text-[#FF5500]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full py-3.5 text-center text-sm font-black uppercase tracking-wider bg-[#FF5500] text-slate-950"
            >
              Request Supply Quote
            </button>
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 text-center text-sm font-bold uppercase tracking-wider bg-slate-800 text-slate-200 hover:text-[#FF5500] border-2 border-slate-700"
            >
              Chat on WhatsApp ({COMPANY_INFO.phoneFormatted})
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
