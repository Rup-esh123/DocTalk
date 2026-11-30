import React from 'react';
import { Search, Calendar, Video, FileText } from 'lucide-react';

const STEPS = [
  {
    step: '1',
    title: '1. Search',
    description: 'Find trusted doctors or diagnostic centers near you.',
    icon: <Search className="w-6 h-6 text-brand-teal" />,
  },
  {
    step: '2',
    title: '2. Book',
    description: 'Choose a convenient date and time.',
    icon: <Calendar className="w-6 h-6 text-brand-teal" />,
  },
  {
    step: '3',
    title: '3. Consult or Visit',
    description: 'Attend an online consultation or visit a center.',
    icon: <Video className="w-6 h-6 text-brand-teal" />,
  },
  {
    step: '4',
    title: '4. Manage',
    description: 'Access prescriptions, reports, and medical records in one place.',
    icon: <FileText className="w-6 h-6 text-brand-teal" />,
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-gradient-to-b from-brand-bg to-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
              HOW DOCTALK WORKS
            </span>
            <span className="h-0.5 w-8 bg-brand-teal rounded-full" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-brand-navy">
            Healthcare in Just a Few Simple Steps
          </h2>
          <p className="text-sm sm:text-base text-brand-mutedText mt-1.5">
            Book, consult, and manage your healthcare without any hassle.
          </p>
        </div>

        {/* 4 Steps Container with Dotted Arrows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 relative">
          
          {STEPS.map((step, idx) => (
            <div key={step.step} className="relative flex flex-col items-center text-center px-3 group">
              
              {/* Step Circle with Teal Outline */}
              <div className="w-16 h-16 rounded-full border-2 border-[#A8EFE9] bg-[#EAF8FF] flex items-center justify-center mb-5 transition-transform duration-200 group-hover:scale-110 shadow-xs">
                {step.icon}
              </div>

              {/* Step Title */}
              <h3 className="text-base sm:text-lg font-bold text-brand-navy mb-2">
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="text-xs sm:text-sm text-brand-mutedText leading-relaxed max-w-[240px]">
                {step.description}
              </p>

              {/* Dotted Arrow Connector (between 1-2, 2-3, 3-4 on large screens) */}
              {idx < STEPS.length - 1 && (
                <div className="hidden lg:flex items-center absolute top-8 -right-4 w-12 justify-center pointer-events-none text-brand-teal/60">
                  <span className="border-t-2 border-dotted border-brand-teal/50 w-full" />
                  <span className="text-brand-teal text-xs -ml-1">›</span>
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
