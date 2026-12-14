import React from 'react';
import { Stethoscope } from 'lucide-react';

interface HowItWorksStep {
  num: number;
  title: string;
  description: string;
  imageSrc: string;
}

const STEPS: HowItWorksStep[] = [
  {
    num: 1,
    title: 'Search',
    description: 'Find trusted doctors or diagnostic centers near you.',
    imageSrc: '/how-it-works/step-1.png',
  },
  {
    num: 2,
    title: 'Book',
    description: 'Choose a convenient date and time.',
    imageSrc: '/how-it-works/step-2.png',
  },
  {
    num: 3,
    title: 'Consult or Visit',
    description: 'Attend an online consultation or visit a center.',
    imageSrc: '/how-it-works/step-3.png',
  },
  {
    num: 4,
    title: 'Manage',
    description: 'Access prescriptions, reports, and medical records in one place.',
    imageSrc: '/how-it-works/step-4.png',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden py-16 md:py-20 bg-transparent"
    >

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E3F7F5] text-[#008C7E] text-xs font-semibold mb-3">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>How DocTalk Works</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-serif text-[#102A4C] leading-tight">
            Healthcare in Just a Few Simple Steps
          </h2>

          <p className="text-sm sm:text-[15px] text-[#475569] mt-2">
            Book, consult, and manage your healthcare without any hassle.
          </p>
        </div>

        {/* 4 White Step Cards with Dotted Arrows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 relative">
          {STEPS.map((step, idx) => (
            <div
              key={step.num}
              className="relative bg-white rounded-[22px] px-5 py-7 border border-gray-100 shadow-[0_8px_28px_rgba(16,42,76,0.05)] flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,168,150,0.1)]"
            >
              {/* Illustration */}
              <div className="h-[96px] flex items-center justify-center mb-4">
                <img
                  src={step.imageSrc}
                  alt={step.title}
                  className="h-full w-auto object-contain mix-blend-multiply select-none"
                  draggable={false}
                />
              </div>

              {/* Numbered Badge + Title */}
              <div className="flex items-center justify-center gap-2.5 mb-2.5">
                <span className="w-7 h-7 rounded-full bg-[#8CF0E6] text-[#102A4C] text-xs font-bold flex items-center justify-center shrink-0">
                  {step.num}
                </span>
                <h3 className="text-[16px] font-bold text-[#102A4C] leading-tight">
                  {step.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-[12.5px] text-[#475569] leading-relaxed max-w-[220px]">
                {step.description}
              </p>

              {/* Dotted Teal Arrow Connector between cards on desktop */}
              {idx < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center absolute top-1/2 -right-7 w-7 -translate-y-1/2 pointer-events-none z-20"
                >
                  <svg className="w-6 h-4 text-[#00A896]" viewBox="0 0 28 16" fill="none">
                    <path
                      d="M2 8H24M24 8L19 3M24 8L19 13"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="2 3"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
