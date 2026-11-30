import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../../data/mockData';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 md:py-20 bg-brand-bg">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        
        {/* Light Aqua Outer Container Card */}
        <div className="bg-[#EAF8FF] border border-[#D5EEFA] rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Heading & Stethoscope Graphic */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                    FREQUENTLY ASKED QUESTIONS
                  </span>
                  <span className="h-0.5 w-8 bg-brand-teal rounded-full" />
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-brand-navy mb-4">
                  FAQs
                </h2>
                <p className="text-sm sm:text-base text-brand-mutedText max-w-sm leading-relaxed">
                  Find quick answers to common questions about bookings, consultations, diagnostics, and more.
                </p>
              </div>

              {/* Stethoscope Illustration Graphic */}
              <div className="hidden lg:block pt-8 max-w-[200px]">
                <img
                  src="/stethoscope.svg"
                  alt="Stethoscope illustration"
                  className="w-full h-auto opacity-85 transform -rotate-12"
                />
              </div>
            </div>

            {/* Right Column: Full-width Accordion Rows */}
            <div className="lg:col-span-7 space-y-3.5">
              {FAQS.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-white rounded-2xl border border-[#D5EEFA] shadow-2xs overflow-hidden transition-all duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-4.5 flex items-center justify-between text-left gap-4 hover:bg-gray-50/50 transition-colors"
                    >
                      <span className="text-sm sm:text-[15px] font-semibold text-brand-navy">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-gray-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'transform rotate-180 text-brand-teal' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-4 pt-1 text-xs sm:text-sm text-brand-mutedText leading-relaxed border-t border-gray-50 animate-in fade-in duration-150">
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
