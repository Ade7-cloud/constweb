import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Plus,
  Minus,
  ArrowRight,
  MessageSquare,
  Copy,
  Check,
  RotateCcw,
  Layers,
  Trash2
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface MaterialEstimatorProps {
  onOpenQuoteWithEstimate: (estimateSummary: string, category?: string) => void;
}

interface MaterialOption {
  id: string;
  name: string;
  unit: string;
  unitPrice: number;
  category: string;
  step: number;
}

const MATERIAL_OPTIONS: MaterialOption[] = [
  // Blocks
  { id: 'b-9', name: '9-Inch Sandcrete Block', unit: 'pcs', unitPrice: 1.5, category: 'Blocks & Masonry', step: 50 },
  { id: 'b-6', name: '6-Inch Sandcrete Block', unit: 'pcs', unitPrice: 1.2, category: 'Blocks & Masonry', step: 50 },
  { id: 'b-paver', name: 'Interlocking Paving Stone', unit: 'pcs', unitPrice: 0.85, category: 'Blocks & Masonry', step: 100 },

  // Cement
  { id: 'c-dangote', name: 'Dangote 3X Cement (50kg)', unit: 'bags', unitPrice: 10.0, category: 'Cement Brands', step: 10 },
  { id: 'c-bua', name: 'BUA Cement (50kg)', unit: 'bags', unitPrice: 9.7, category: 'Cement Brands', step: 10 },
  { id: 'c-lafarge', name: 'Lafarge Supaset (50kg)', unit: 'bags', unitPrice: 8.0, category: 'Cement Brands', step: 10 },

  // Aggregates
  { id: 'a-sand', name: 'Clean Sharp Sand', unit: 'tons', unitPrice: 20.0, category: 'Sand & Aggregates', step: 5 },
  { id: 'a-granite', name: 'Granite Stones (3/4")', unit: 'tons', unitPrice: 25.0, category: 'Sand & Aggregates', step: 5 },
  { id: 'a-stone-dust', name: 'Stone Dust', unit: 'tons', unitPrice: 18.0, category: 'Sand & Aggregates', step: 5 },

  // Steel
  { id: 's-10mm', name: '10mm TMT Steel Rod (12m)', unit: 'rods', unitPrice: 5.0, category: 'TMT Steel & Wire', step: 10 },
  { id: 's-12mm', name: '12mm TMT Steel Rod (12m)', unit: 'rods', unitPrice: 7.5, category: 'TMT Steel & Wire', step: 10 },
  { id: 's-16mm', name: '16mm TMT Steel Rod (12m)', unit: 'rods', unitPrice: 13.5, category: 'TMT Steel & Wire', step: 5 },
  { id: 's-wire', name: 'Binding Wire (25kg Roll)', unit: 'rolls', unitPrice: 18.0, category: 'TMT Steel & Wire', step: 1 },

  // Workforce
  { id: 'w-engineer', name: 'Site Engineer', unit: 'hours', unitPrice: 5.0, category: 'Workforce & Labour', step: 8 },
  { id: 'w-labourer', name: 'Site Labourer / Mason', unit: 'hours', unitPrice: 5.0, category: 'Workforce & Labour', step: 8 },
];

export const MaterialEstimator: React.FC<MaterialEstimatorProps> = ({ onOpenQuoteWithEstimate }) => {
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('b-9');
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'b-9': 500,
  });
  const [copied, setCopied] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentMaterial = useMemo(() => {
    return MATERIAL_OPTIONS.find(m => m.id === selectedMaterialId) || MATERIAL_OPTIONS[0];
  }, [selectedMaterialId]);

  const currentQty = quantities[selectedMaterialId] || 0;
  const currentItemSubtotal = currentQty * currentMaterial.unitPrice;

  // Group materials for the sub-options dropdown
  const groupedOptions = useMemo(() => {
    const map: Record<string, MaterialOption[]> = {};
    MATERIAL_OPTIONS.forEach(opt => {
      if (!map[opt.category]) map[opt.category] = [];
      map[opt.category].push(opt);
    });
    return Object.entries(map);
  }, []);

  // Update quantity
  const updateQty = (id: string, delta: number) => {
    setQuantities(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const setDirectQty = (id: string, val: number) => {
    const next = isNaN(val) ? 0 : Math.max(0, val);
    setQuantities(prev => {
      if (next === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  // Grand total calculation for all active quantities
  const { totalCost, activeItemsList } = useMemo(() => {
    let total = 0;
    const list: Array<{ item: MaterialOption; qty: number; subtotal: number }> = [];

    Object.entries(quantities).forEach(([id, rawQty]) => {
      const qty = Number(rawQty) || 0;
      if (qty > 0) {
        const item = MATERIAL_OPTIONS.find(m => m.id === id);
        if (item) {
          const subtotal = item.unitPrice * qty;
          total += subtotal;
          list.push({ item, qty, subtotal });
        }
      }
    });

    return { totalCost: total, activeItemsList: list };
  }, [quantities]);

  const summaryText = useMemo(() => {
    if (activeItemsList.length === 0) return 'No materials selected.';
    const lines = [
      'FARUSAT ESTIMATED MATERIAL BILL:',
      ...activeItemsList.map(
        l => `• ${l.item.name}: ${l.qty.toLocaleString()} ${l.item.unit} @ $${l.item.unitPrice.toFixed(2)} = $${l.subtotal.toFixed(2)}`
      ),
      `\nTOTAL ESTIMATE: $${totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    ];
    return lines.join('\n');
  }, [activeItemsList, totalCost]);

  const handleCopy = () => {
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello FARUSAT, I used your website Material Estimator and would like a quote for:\n\n${summaryText}`
    );
    window.open(`https://wa.me/2347016433383?text=${text}`, '_blank');
  };

  const handleQuoteClick = () => {
    onOpenQuoteWithEstimate(summaryText, 'Materials & Engineering Estimate');
  };

  return (
    <section className="py-14 sm:py-18 bg-slate-950 border-b border-slate-800 text-white" id="estimator">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 bg-[#FF5500]" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FF5500]">
              Instant Estimation
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Material & Cost Estimator
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Select a material from the box below to calculate cost and build your site bill.
          </p>
        </div>

        {/* SINGLE ESTIMATION BOX */}
        <div className="bg-slate-900 border-2 border-slate-800 p-5 sm:p-7 shadow-xl space-y-5" id="single-material-box">
          
          {/* Material Selector with Arrow Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <label className="block text-[11px] font-black uppercase tracking-wider text-slate-400 mb-1.5">
              Select Material to Estimate
            </label>

            {/* Clickable Main Dropdown Button */}
            <button
              type="button"
              onClick={() => setIsDropdownOpen(prev => !prev)}
              className="w-full bg-slate-950 border-2 border-slate-700 hover:border-[#FF5500] p-3.5 text-left flex items-center justify-between transition-colors group focus:outline-none focus:border-[#FF5500]"
              id="material-select-dropdown-btn"
              aria-expanded={isDropdownOpen}
            >
              <div className="flex-1 min-w-0 pr-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm sm:text-base font-black text-white">
                    {currentMaterial.name}
                  </span>
                </div>
                <div className="text-xs text-slate-400 font-mono mt-0.5">
                  Unit Price: <strong className="text-[#FF5500] font-bold">${currentMaterial.unitPrice.toFixed(2)}</strong> / {currentMaterial.unit}
                </div>
              </div>

              {/* Selection Arrow */}
              <div className={`p-2 bg-slate-900 border border-slate-700 group-hover:border-[#FF5500] group-hover:text-[#FF5500] transition-transform duration-200 ${isDropdownOpen ? 'rotate-180 text-[#FF5500]' : 'text-slate-300'}`}>
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>

            {/* Sub-options Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute z-30 left-0 right-0 mt-1.5 max-h-80 overflow-y-auto bg-slate-950 border-2 border-slate-700 shadow-2xl divide-y divide-slate-800/80">
                {groupedOptions.map(([categoryName, subItems]) => (
                  <div key={categoryName} className="p-2">
                    <div className="text-[10px] font-black uppercase tracking-widest text-[#FF5500] px-2 py-1 bg-slate-900/60 mb-1">
                      {categoryName}
                    </div>
                    <div className="space-y-0.5">
                      {subItems.map(item => {
                        const isSelected = item.id === selectedMaterialId;
                        const hasQty = (quantities[item.id] || 0) > 0;

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setSelectedMaterialId(item.id);
                              // If unselected and has 0 qty, default to step qty
                              if (!quantities[item.id]) {
                                updateQty(item.id, item.step);
                              }
                              setIsDropdownOpen(false);
                            }}
                            className={`w-full px-3 py-2 text-left flex items-center justify-between text-xs transition-colors ${
                              isSelected
                                ? 'bg-[#FF5500] text-slate-950 font-black'
                                : 'text-slate-200 hover:bg-slate-900 hover:text-white'
                            }`}
                          >
                            <div>
                              <span className="font-bold">{item.name}</span>
                            </div>
                            <div className="font-mono text-[11px] flex items-center gap-2">
                              <span>${item.unitPrice.toFixed(2)}/{item.unit}</span>
                              {hasQty && !isSelected && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" title="In current bill" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quantity Stepper for Selected Material */}
          <div className="p-4 bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-slate-300">
                Quantity ({currentMaterial.unit})
              </span>
              {currentQty > 0 && (
                <button
                  type="button"
                  onClick={() => setDirectQty(selectedMaterialId, 0)}
                  className="text-[11px] text-slate-500 hover:text-red-400 flex items-center gap-1 transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateQty(selectedMaterialId, -currentMaterial.step)}
                className="w-11 h-11 flex items-center justify-center bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white border border-slate-700 active:scale-95 transition-all text-sm font-bold"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>

              <input
                type="number"
                min="0"
                value={currentQty === 0 ? '' : currentQty}
                onChange={e => setDirectQty(selectedMaterialId, parseInt(e.target.value) || 0)}
                placeholder="0"
                className="flex-1 text-center bg-slate-900 border-2 border-slate-700 py-2 text-base font-mono font-bold text-white focus:outline-none focus:border-[#FF5500]"
              />

              <button
                type="button"
                onClick={() => updateQty(selectedMaterialId, currentMaterial.step)}
                className="w-11 h-11 flex items-center justify-center bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white border border-slate-700 active:scale-95 transition-all text-sm font-bold"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4 text-[#FF5500]" />
              </button>
            </div>
          </div>

          {/* Total Cost Display */}
          <div className="p-4 bg-slate-950 border-2 border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase font-black tracking-widest text-slate-400">
                Grand Total Estimate
              </div>
              <div className="text-2xl sm:text-3xl font-black text-[#FF5500] font-mono mt-0.5">
                ${totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>

            <div className="text-right text-[11px] text-slate-400 font-mono">
              <div>USD ($)</div>
              <div>Factory Direct</div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={handleQuoteClick}
              disabled={activeItemsList.length === 0}
              className="w-full py-3.5 bg-[#FF5500] text-slate-950 text-xs font-black uppercase tracking-wider hover:bg-[#E64D00] disabled:opacity-40 disabled:hover:bg-[#FF5500] transition-all flex items-center justify-center gap-2 shadow-sm"
              id="single-box-quote-btn"
            >
              <span>Request Quote with this Estimate</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleWhatsApp}
                disabled={activeItemsList.length === 0}
                className="py-2.5 bg-slate-950 text-slate-200 border border-slate-700 hover:border-[#FF5500] hover:text-[#FF5500] text-xs font-bold uppercase tracking-wider disabled:opacity-40 transition-colors flex items-center justify-center gap-1.5"
                id="single-box-whatsapp-btn"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#FF5500]" />
                <span>WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                disabled={activeItemsList.length === 0}
                className="py-2.5 bg-slate-950 text-slate-200 border border-slate-700 hover:border-[#FF5500] hover:text-[#FF5500] text-xs font-bold uppercase tracking-wider disabled:opacity-40 transition-colors flex items-center justify-center gap-1.5"
                id="single-box-copy-btn"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
