import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Send, MessageSquare, Loader2 } from 'lucide-react';
import { useForm, ValidationError } from '@formspree/react';
import { SERVICES } from '../data/companyData';
import { QuoteRequest } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  initialScope?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, defaultService, initialScope }) => {
  const [state, handleSubmit] = useForm('myeyzgaa');

  const [formData, setFormData] = useState<QuoteRequest>({
    fullName: '',
    phoneNumber: '',
    email: '',
    serviceCategory: defaultService || SERVICES[0].title,
    projectLocation: '',
    quantityOrScope: initialScope || '',
    notes: ''
  });

  useEffect(() => {
    if (defaultService) {
      setFormData(prev => ({ ...prev, serviceCategory: defaultService }));
    }
  }, [defaultService]);

  useEffect(() => {
    if (initialScope) {
      setFormData(prev => ({ ...prev, quantityOrScope: initialScope }));
    }
  }, [initialScope]);

  if (!isOpen) return null;

  const handleClose = () => {
    onClose();
  };

  const generateWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Hello FARUSAT,\nI would like a fast quote for: ${formData.serviceCategory}\nName: ${formData.fullName}\nPhone: ${formData.phoneNumber}\nLocation: ${formData.projectLocation}\nScope: ${formData.quantityOrScope}`
    );
    return `https://wa.me/2347016433383?text=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs" id="quote-modal-backdrop">
      <div className="relative w-full max-w-xl bg-slate-950 text-white border-2 border-slate-800 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto" id="quote-modal-container">
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          aria-label="Close dialog"
          id="modal-close-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {state.succeeded ? (
          <div className="py-8 text-center space-y-4" id="modal-success-content">
            <div className="w-16 h-16 bg-[#FF5500] text-slate-950 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
            </div>
            <h3 className="font-black text-2xl text-white">
              Quote Request Logged
            </h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Our site supply desk has received your request for <strong className="text-white">{formData.serviceCategory}</strong>. We will reach out to <strong className="text-white">{formData.phoneNumber}</strong> within 30 minutes with official delivery rates.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#FF5500] text-slate-950 text-xs font-black uppercase tracking-wider hover:bg-[#E64D00] transition-all inline-flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-slate-950 stroke-[2.5]" />
                <span>Chat on WhatsApp Now</span>
              </a>
              <button
                onClick={handleClose}
                className="px-6 py-3.5 border-2 border-slate-700 text-slate-200 text-xs font-bold uppercase tracking-wider hover:border-[#FF5500] hover:text-[#FF5500] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="border-b border-slate-800 pb-3 mb-6">
              <div className="text-[10px] uppercase font-black tracking-widest text-[#FF5500] mb-1">
                Direct Contractor Desk
              </div>
              <h3 className="font-black text-2xl text-white">
                Request Supply & Service Quote
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="_subject" value="New Fast Quote Request - FARUSAT" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Arc. Chidi Okafor"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full p-2.5 border-2 border-slate-800 bg-slate-900 text-sm text-white font-medium focus:outline-none focus:border-[#FF5500]"
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="text-xs text-red-400 mt-1" />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="e.g. 0803 892 4410"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className="w-full p-2.5 border-2 border-slate-800 bg-slate-900 text-sm text-white font-medium focus:outline-none focus:border-[#FF5500]"
                  />
                  <ValidationError prefix="Phone" field="phone" errors={state.errors} className="text-xs text-red-400 mt-1" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
                    Service Required
                  </label>
                  <select
                    name="service"
                    value={formData.serviceCategory}
                    onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                    className="w-full p-2.5 border-2 border-slate-800 bg-slate-900 text-sm text-white font-medium focus:outline-none focus:border-[#FF5500]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Complete Foundation & Casting Package">Full Building Package</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
                    Site Location in Nigeria *
                  </label>
                  <input
                    type="text"
                    name="location"
                    required
                    placeholder="e.g. Offa Garage / Osin Ita-Elepa, Ilorin"
                    value={formData.projectLocation}
                    onChange={(e) => setFormData({ ...formData, projectLocation: e.target.value })}
                    className="w-full p-2.5 border-2 border-slate-800 bg-slate-900 text-sm text-white font-medium focus:outline-none focus:border-[#FF5500]"
                  />
                  <ValidationError prefix="Location" field="location" errors={state.errors} className="text-xs text-red-400 mt-1" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
                  Estimated Quantity / Scope
                </label>
                <input
                  type="text"
                  name="scope"
                  placeholder="e.g. 3,000 vibrated 9-inch blocks OR 500 bags Dangote cement"
                  value={formData.quantityOrScope}
                  onChange={(e) => setFormData({ ...formData, quantityOrScope: e.target.value })}
                  className="w-full p-2.5 border-2 border-slate-800 bg-slate-900 text-sm text-white font-medium focus:outline-none focus:border-[#FF5500]"
                />
              </div>

              {state.errors && Object.keys(state.errors).length > 0 && (
                <div className="p-3 bg-red-950/60 border border-red-800 text-red-300 text-xs">
                  There was an issue sending your quote request. Please retry or message us directly via WhatsApp.
                </div>
              )}

              <div className="pt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-3 border-2 border-slate-700 text-xs uppercase font-bold tracking-wider text-slate-300 hover:border-[#FF5500] hover:text-[#FF5500] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={state.submitting}
                  className="px-6 py-3.5 bg-[#FF5500] text-slate-950 text-xs uppercase font-black tracking-wider hover:bg-[#E64D00] disabled:opacity-50 transition-all flex items-center gap-1.5 shadow-sm"
                >
                  {state.submitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-950" />
                      <span>Sending Request...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 text-slate-950 stroke-[2.5]" />
                      <span>Submit For Rapid Quote</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};

