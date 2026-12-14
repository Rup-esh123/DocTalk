import React, { useState } from 'react';
import { ChevronDown, MessageSquareMore } from 'lucide-react';
import { FAQS } from '../../data/mockData';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 md:py-20 bg-transparent relative overflow-hidden">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6">
        
        {/* Soft Light-Aqua Outer Container Card */}
        <div
          className="rounded-[28px] border border-white/80 shadow-[0_14px_40px_rgba(16,42,76,0.05)] p-6 sm:p-10 lg:p-12 relative overflow-hidden backdrop-blur-sm"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(238,249,253,0.68) 60%, rgba(231,246,252,0.65) 100%)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* ── LEFT COLUMN: Pill Badge, Heading, Description & Fixed Illustration ── */}
            <div className="lg:col-span-5 flex flex-col">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E3F7F5] text-[#008C7E] text-xs font-semibold mb-3.5">
                  <MessageSquareMore className="w-3.5 h-3.5" />
                  <span>Frequently Asked Questions</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold font-heading text-[#102A4C] leading-tight mb-3">
                  FAQs
                </h2>

                <p className="text-sm sm:text-[14.5px] text-[#475569] max-w-sm leading-relaxed">
                  Find quick answers to common questions about bookings, consultations, diagnostics, and more.
                </p>
              </div>

              {/* FAQ Clipboard & Stethoscope Illustration (fixed position, does not shift when accordions expand) */}
              <div className="hidden lg:flex pt-8 justify-start">
                <img
                  src="/faq-illustration.png"
                  alt="FAQ clipboard and stethoscope illustration"
                  className="w-[235px] h-auto object-contain select-none"
                  draggable={false}
                />
              </div>
            </div>

            {/* ── RIGHT COLUMN: Accordion Rows ── */}
            <div className="lg:col-span-7 space-y-3">
              {FAQS.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-white rounded-2xl border border-[#DCEEF8] shadow-[0_4px_16px_rgba(16,42,76,0.03)] overflow-hidden transition-all duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFAQ(faq.id)}
                      aria-expanded={isOpen}
                      className={`w-full px-5 sm:px-6 py-4 flex items-center justify-between text-left gap-4 transition-colors ${
                        isOpen
                          ? 'bg-[#EBF9F7] text-[#102A4C]'
                          : 'bg-white hover:bg-gray-50/60 text-[#102A4C]'
                      }`}
                    >
                      <span className="text-sm sm:text-[15px] font-heading font-semibold text-[#102A4C]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#008C7E]' : 'text-[#102A4C]'
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 py-4 text-[13px] sm:text-sm text-[#475569] leading-relaxed bg-white">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
