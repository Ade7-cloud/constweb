import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { MaterialEstimator } from './components/MaterialEstimator';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { MessageSquare, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from './data/companyData';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const [quoteScope, setQuoteScope] = useState<string | undefined>(undefined);

  const handleOpenQuote = (service?: string, customScope?: string) => {
    setSelectedService(service);
    setQuoteScope(customScope);
    setIsQuoteModalOpen(true);
  };

  const handleOpenQuoteWithEstimate = (estimateSummary: string, category?: string) => {
    setSelectedService(category || 'Materials & Engineering Estimate');
    setQuoteScope(estimateSummary);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col selection:bg-[#FF5500] selection:text-slate-950 pb-16 md:pb-0" id="farusat-app">
      
      {/* Navigation Header */}
      <Navbar onOpenQuote={handleOpenQuote} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Banner with Real High-Res Photography */}
        <Hero onOpenQuote={handleOpenQuote} />

        {/* 2. Four Core Services (Image-Driven & Technical Specs & Quote Requests) */}
        <ServicesSection onOpenQuote={handleOpenQuote} />

        {/* 3. Materials & Workforce Cost Estimator / Calculator */}
        <MaterialEstimator onOpenQuoteWithEstimate={handleOpenQuoteWithEstimate} />

        {/* 4. About Us & Standards */}
        <AboutSection />

        {/* 5. Contact & Depots */}
        <ContactSection initialService={selectedService} />
      </main>

      {/* 6. Footer */}
      <Footer />

      {/* Fast Interactive Quote Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => {
          setIsQuoteModalOpen(false);
          setQuoteScope(undefined);
        }}
        defaultService={selectedService}
        initialScope={quoteScope}
      />

      {/* Mobile Floating Quick Action Bar for Site Dispatch (WhatsApp & Quote only) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950 text-white border-t-2 border-slate-800 px-3 py-2.5 flex items-center justify-between gap-3 shadow-xl" id="mobile-floating-bar">
        <a
          href={COMPANY_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 text-center text-xs font-black uppercase tracking-wider bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center justify-center gap-2"
          id="mobile-float-whatsapp"
        >
          <MessageSquare className="w-4 h-4 text-[#FF5500]" />
          <span>WhatsApp Message</span>
        </a>

        <button
          onClick={() => handleOpenQuote()}
          className="flex-1 py-2.5 text-center text-xs font-black uppercase tracking-wider bg-[#FF5500] text-slate-950 flex items-center justify-center gap-1.5 shadow-sm hover:bg-[#E64D00] transition-colors font-black"
          id="mobile-float-quote"
        >
          <span>Request Quote</span>
          <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
      </div>

    </div>
  );
}

