import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, Copy, Check, Clock, Loader2 } from 'lucide-react';
import { useForm, ValidationError } from '@formspree/react';
import { COMPANY_INFO, SERVICES } from '../data/companyData';
import { QuoteRequest } from '../types';

interface ContactSectionProps {
  initialService?: string;
  initialMessage?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService, initialMessage }) => {
  const [state, handleSubmit] = useForm('myeyzgaa');

  const [formData, setFormData] = useState<QuoteRequest>({
    fullName: '',
    phoneNumber: '',
    email: '',
    serviceCategory: initialService || SERVICES[0].title,
    projectLocation: '',
    quantityOrScope: initialMessage || '',
    notes: ''
  });

  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(COMPANY_INFO.phonePrimary);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const generateWhatsAppDirectLink = () => {
    const text = encodeURIComponent(
      `Hello FARUSAT,\n\nName: ${formData.fullName || 'Prospective Client'}\nService Needed: ${formData.serviceCategory}\nLocation: ${formData.projectLocation || 'Nigeria'}\nDetails: ${formData.quantityOrScope || 'General Inquiry'}`
    );
    return `https://wa.me/2347016433383?text=${text}`;
  };

  return (
    <section className="py-16 md:py-24 bg-slate-900 border-b-2 border-slate-800 text-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <h2 className="font-black text-[25px] text-white tracking-tight leading-snug">
            Speak Directly with Our Site Logistics & Supply Desk.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed font-normal">
            Get prompt quotes for vibrated blocks, wholesale cement, aggregates, or reserve a vetted civil engineer and labour crew for your site.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Info & Addresses / Col 5 */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary WhatsApp Box in Slate Grey with Safety Orange Highlights */}
            <div className="border-2 border-slate-800 bg-slate-950 text-white p-6 sm:p-8 space-y-4 shadow-md" id="contact-quick-box">
              <div className="text-xs uppercase font-black tracking-widest text-[#FF5500]">
                Direct WhatsApp Inquiries
              </div>
              <div>
                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-black text-2xl sm:text-3xl text-white hover:text-[#FF5500] transition-colors block"
                  id="direct-whatsapp-link"
                >
                  {COMPANY_INFO.phoneFormatted}
                </a>
                <div className="text-xs text-slate-400 mt-1 font-medium">
                  WhatsApp Messaging Only • Rapid Response
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={handleCopyPhone}
                  className="px-3.5 py-2.5 border-2 border-slate-700 text-slate-200 text-xs font-bold uppercase tracking-wider hover:border-[#FF5500] hover:text-[#FF5500] transition-colors flex items-center gap-1.5"
                  id="copy-phone-btn"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-[#FF5500]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? 'Copied Number' : 'Copy Number'}</span>
                </button>

                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-[#FF5500] text-slate-950 text-xs font-black uppercase tracking-wider hover:bg-[#E64D00] transition-colors flex items-center gap-1.5 shadow-sm"
                  id="whatsapp-direct-btn"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-slate-950 stroke-[2.5]" />
                  <span>Send WhatsApp Message</span>
                </a>
              </div>
            </div>

            {/* Email & Operating Hours */}
            <div className="border-2 border-slate-800 p-6 space-y-4 bg-slate-950 shadow-sm text-slate-200">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#FF5500] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs uppercase font-black tracking-wider text-slate-400">Email Inquiries</div>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="font-bold text-sm sm:text-base text-white hover:text-[#FF5500]">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-slate-800">
                <Clock className="w-5 h-5 text-[#FF5500] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs uppercase font-black tracking-wider text-slate-400">Yard & Dispatch Hours</div>
                  <div className="text-xs sm:text-sm font-bold text-white">
                    Monday – Saturday: 7:00 AM – 6:00 PM
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">Sunday: Scheduled Site Concrete Castings & Bulk Trailer Offloading</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Supply Request Form / Col 7 */}
          <div className="lg:col-span-7">
            <div className="border-2 border-slate-800 p-6 sm:p-10 bg-slate-950 shadow-sm" id="contact-form-container">
              
              <div className="border-b border-slate-800 pb-4 mb-6">
                <h3 className="font-black text-2xl text-white">
                  Request Material Quote / Book Crew
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Fill out this brief form and our dispatch officer will confirm current factory price & transport cost.
                </p>
              </div>

              {state.succeeded ? (
                <div className="py-12 text-center space-y-4" id="form-success-state">
                  <div className="w-16 h-16 bg-[#FF5500] text-slate-950 flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                  </div>
                  <h4 className="font-black text-2xl text-white">
                    Inquiry Received Successfully
                  </h4>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. Our site logistics officer has received your request and will contact you at <strong className="text-white">{formData.phoneNumber}</strong> within 30 minutes with an official quote and delivery timeframe.
                  </p>
                  
                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <a
                      href={generateWhatsAppDirectLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 bg-[#FF5500] text-slate-950 font-black text-xs uppercase tracking-wider hover:bg-[#E64D00] transition-all inline-flex items-center gap-2 shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4 text-slate-950" />
                      <span>Speed Up on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" id="materials-quote-form">
                  <input type="hidden" name="_subject" value="New Supply & Quote Request - FARUSAT" />
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
                        Full Name / Company Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Engr. Babatunde Adeyemi"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full p-3 border-2 border-slate-800 bg-slate-900 text-sm text-white font-medium focus:outline-none focus:border-[#FF5500]"
                        id="input-name"
                      />
                      <ValidationError prefix="Name" field="name" errors={state.errors} className="text-xs text-red-400 mt-1" />
                    </div>

                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
                        Phone Number (WhatsApp / Contact) *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="e.g. 0803 123 4567"
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        className="w-full p-3 border-2 border-slate-800 bg-slate-900 text-sm text-white font-medium focus:outline-none focus:border-[#FF5500]"
                        id="input-phone"
                      />
                      <ValidationError prefix="Phone" field="phone" errors={state.errors} className="text-xs text-red-400 mt-1" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
                        Primary Service Needed *
                      </label>
                      <select
                        name="service"
                        value={formData.serviceCategory}
                        onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                        className="w-full p-3 border-2 border-slate-800 bg-slate-900 text-sm text-white font-medium focus:outline-none focus:border-[#FF5500]"
                        id="input-service-select"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title} ({s.category})
                          </option>
                        ))}
                        <option value="All-in-One Building Package">All-in-One Foundation & Building Package</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
                        Site Location / City in Nigeria *
                      </label>
                      <input
                        type="text"
                        name="location"
                        required
                        placeholder="e.g. Offa Garage / Osin Ita-Elepa, Ilorin"
                        value={formData.projectLocation}
                        onChange={(e) => setFormData({ ...formData, projectLocation: e.target.value })}
                        className="w-full p-3 border-2 border-slate-800 bg-slate-900 text-sm text-white font-medium focus:outline-none focus:border-[#FF5500]"
                        id="input-location"
                      />
                      <ValidationError prefix="Location" field="location" errors={state.errors} className="text-xs text-red-400 mt-1" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
                      Quantity / Scope Required
                    </label>
                    <input
                      type="text"
                      name="scope"
                      placeholder="e.g. 2,500 units of 9-inch blocks OR 300 bags Dangote cement OR 2 masons + 4 labourers"
                      value={formData.quantityOrScope}
                      onChange={(e) => setFormData({ ...formData, quantityOrScope: e.target.value })}
                      className="w-full p-3 border-2 border-slate-800 bg-slate-900 text-sm text-white font-medium focus:outline-none focus:border-[#FF5500]"
                      id="input-scope"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-1">
                      Additional Site Notes / Instructions (Optional)
                    </label>
                    <textarea
                      rows={3}
                      name="notes"
                      placeholder="Special offloading access requirements, preferred delivery dates, or specific engineering requirements..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full p-3 border-2 border-slate-800 bg-slate-900 text-sm text-white font-medium focus:outline-none focus:border-[#FF5500]"
                      id="input-notes"
                    />
                  </div>

                  {state.errors && Object.keys(state.errors).length > 0 && (
                    <div className="p-3 bg-red-950/60 border border-red-800 text-red-300 text-xs">
                      There was a problem submitting your request. Please try again or message us directly on WhatsApp.
                    </div>
                  )}

                  {/* High-Converting Safety Orange CTA */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      disabled={state.submitting}
                      className="w-full sm:w-auto px-8 py-4 bg-[#FF5500] text-slate-950 font-black text-xs uppercase tracking-wider hover:bg-[#E64D00] disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-sm"
                      id="btn-submit-quote"
                    >
                      {state.submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                          <span>Submitting Quote Request...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-slate-950 stroke-[2.5]" />
                          <span>Submit Quote Request</span>
                        </>
                      )}
                    </button>

                    <a
                      href={generateWhatsAppDirectLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-4 border-2 border-slate-700 text-slate-200 font-bold text-xs uppercase tracking-wider hover:border-[#FF5500] hover:text-[#FF5500] transition-colors text-center inline-flex items-center justify-center gap-2 bg-slate-900"
                      id="btn-whatsapp-inquiry"
                    >
                      <MessageSquare className="w-4 h-4 text-[#FF5500]" />
                      <span>Inquire via WhatsApp</span>
                    </a>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
