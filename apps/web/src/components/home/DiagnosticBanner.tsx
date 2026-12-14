import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  FlaskConical,
  Calendar,
  TestTube,
  BadgeCheck,
  FileText,
  ShieldCheck,
  Droplet,
  Scan,
  HeartPulse,
} from 'lucide-react';

export const DiagnosticBanner: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden py-16 md:py-24 bg-transparent">

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* ── LEFT COLUMN: Text, CTA & 4 Feature Icons ── */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E3F7F5] text-[#008C7E] text-xs font-semibold">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Diagnostic Services</span>
            </div>

            {/* Headline */}
            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold font-serif text-[#102A4C] leading-[1.16]">
              Reliable Diagnostic Care, <br className="hidden sm:block" />
              Closer to You
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed max-w-[420px]">
              Discover trusted diagnostic centers, compare tests and packages, and book with ease.
            </p>

            {/* Primary CTA Button */}
            <div className="pt-1">
              <button
                onClick={() => navigate('/diagnostics')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#00A896] to-[#0D9488] text-white font-semibold text-sm hover:from-[#008f80] hover:to-[#0b7d72] transition-all shadow-md shadow-[#00A896]/25 active:scale-95"
              >
                <span>Explore Diagnostic Centers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* 4 Feature Icons Row */}
            <div className="grid grid-cols-4 gap-3 pt-4">
              <div className="flex flex-col items-center text-center">
                <div className="w-11 h-11 rounded-full bg-[#E3F7F5] text-[#00A896] flex items-center justify-center mb-2">
                  <Calendar className="w-5 h-5" />
                </div>
                <span className="text-[11.5px] font-semibold text-[#102A4C] leading-tight">
                  Book Tests<br />Online
                </span>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-11 h-11 rounded-full bg-[#E3F7F5] text-[#00A896] flex items-center justify-center mb-2">
                  <TestTube className="w-5 h-5" />
                </div>
                <span className="text-[11.5px] font-semibold text-[#102A4C] leading-tight">
                  Wide Range<br />of Tests
                </span>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-11 h-11 rounded-full bg-[#E3F7F5] text-[#00A896] flex items-center justify-center mb-2">
                  <BadgeCheck className="w-5 h-5" />
                </div>
                <span className="text-[11.5px] font-semibold text-[#102A4C] leading-tight">
                  Trusted<br />Centers
                </span>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-11 h-11 rounded-full bg-[#E3F7F5] text-[#00A896] flex items-center justify-center mb-2">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-[11.5px] font-semibold text-[#102A4C] leading-tight">
                  Digital<br />Reports
                </span>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Lab Photo, Verified Badge & Bottom Category Strip ── */}
          <div className="lg:col-span-7 relative pb-10 sm:pb-12">
            
            {/* Soft Aqua Backdrop Shape */}
            <div className="relative">
              <div
                className="absolute -top-4 -left-4 w-[92%] h-[92%] rounded-[36px] bg-[#D1F5F8]/75 pointer-events-none"
              />

              {/* Laboratory Photo */}
              <div className="relative overflow-hidden rounded-[28px] shadow-[0_16px_40px_rgba(16,42,76,0.1)] h-[240px] sm:h-[290px] lg:h-[310px] border-2 border-white">
                <img
                  src="/diagnostic-lab.jpg"
                  alt="Scientist conducting medical diagnostic testing with microscope"
                  className="w-full h-full object-cover object-center select-none"
                  draggable={false}
                />
              </div>

              {/* Top-Right Floating Pill: Verified Diagnostic Centers */}
              <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-xs rounded-2xl px-4 py-2.5 shadow-[0_10px_28px_rgba(16,42,76,0.1)] border border-gray-100 absolute -top-5 right-4 z-20">
                <div className="w-9 h-9 rounded-full bg-[#E3F7F5] text-[#00A896] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-[12px] font-bold text-[#102A4C] leading-tight">
                    Verified
                  </div>
                  <div className="text-[11.5px] font-medium text-[#475569] leading-tight">
                    Diagnostic Centers
                  </div>
                </div>
              </div>

              {/* Bottom Overlapping Category Strip */}
              <div className="relative sm:absolute sm:-bottom-10 sm:left-4 sm:right-4 mt-4 sm:mt-0 bg-white rounded-2xl px-4 sm:px-6 py-4 shadow-[0_14px_36px_rgba(16,42,76,0.08)] border border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-4 z-20">
                <button
                  type="button"
                  onClick={() => navigate('/diagnostics?q=Blood')}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  <Droplet className="w-5 h-5 text-[#00A896] mb-1.5 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-[#102A4C] group-hover:text-[#00A896] transition-colors">
                    Blood Tests
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/diagnostics?q=Imaging')}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  <Scan className="w-5 h-5 text-[#00A896] mb-1.5 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-[#102A4C] group-hover:text-[#00A896] transition-colors leading-tight">
                    Imaging
                  </span>
                  <span className="text-[10.5px] text-[#64748B] leading-tight">
                    (X-Ray, MRI, CT)
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/diagnostics')}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  <HeartPulse className="w-5 h-5 text-[#00A896] mb-1.5 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-[#102A4C] group-hover:text-[#00A896] transition-colors leading-tight">
                    Health<br />Checkups
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/diagnostics')}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  <FlaskConical className="w-5 h-5 text-[#00A896] mb-1.5 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-[#102A4C] group-hover:text-[#00A896] transition-colors leading-tight">
                    Specialized<br />Test Packages
                  </span>
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
