import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface FeatureCardItem {
  title: string;
  description: string;
  imageSrc: string;
}

const FEATURES: FeatureCardItem[] = [
  {
    title: 'Verified Doctors & Centers',
    description: 'Consult with qualified and trusted professionals.',
    imageSrc: '/why-choose/card-1.png',
  },
  {
    title: 'Quick & Easy Booking',
    description: 'Find, choose, and book your appointment in minutes.',
    imageSrc: '/why-choose/card-2.png',
  },
  {
    title: 'Private & Secure Records',
    description: 'Your health information stays safe, private, and confidential.',
    imageSrc: '/why-choose/card-3.png',
  },
  {
    title: 'Dedicated Support',
    description: 'Get prompt assistance whenever you need it.',
    imageSrc: '/why-choose/card-4.png',
  },
];

export const WhyChooseDocTalk: React.FC = () => {
  return (
    <section className="py-14 md:py-18 bg-transparent">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6">
        
        {/* Soft Rounded Glassmorphic Container Card */}
        <div
          className="relative overflow-hidden rounded-[28px] border border-white/80 shadow-[0_14px_40px_rgba(16,42,76,0.06)] p-6 sm:p-10 backdrop-blur-sm"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(242,250,254,0.68) 55%, rgba(230,247,250,0.65) 100%)',
          }}
        >
          {/* Subtle decorative wave at bottom left */}
          <svg
            className="absolute bottom-0 left-0 w-[340px] h-[160px] pointer-events-none opacity-65"
            viewBox="0 0 340 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 70C80 65 150 105 230 135C275 152 310 158 340 160H0V70Z"
              fill="#D4F4F9"
              fillOpacity="0.6"
            />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* ── LEFT COLUMN: Pill Badge & Heading ── */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E3F7F5] text-[#008C7E] text-xs font-semibold mb-3.5 w-fit">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Why Choose DocTalk</span>
              </div>

              <h2 className="text-2xl sm:text-[28px] font-bold font-heading text-[#102A4C] leading-[1.22]">
                A More Convenient and Trusted Healthcare Experience
              </h2>
            </div>

            {/* ── RIGHT COLUMN: 4 White Feature Cards ── */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {FEATURES.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-gray-100/90 shadow-[0_6px_22px_rgba(16,42,76,0.04)] hover:shadow-[0_12px_28px_rgba(0,168,150,0.1)] hover:border-[#00A896]/40 px-4 py-6 flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="h-[88px] flex items-center justify-center mb-4">
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      className="h-full w-auto object-contain mix-blend-multiply select-none"
                      draggable={false}
                    />
                  </div>

                  <h3 className="text-[14px] font-heading font-semibold text-[#102A4C] leading-snug mb-2">
                    {item.title}
                  </h3>

                  <p className="text-[11.5px] text-[#64748B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
