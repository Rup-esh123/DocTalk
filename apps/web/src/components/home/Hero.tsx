import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Video,
  FlaskConical,
  Lock,
} from 'lucide-react';

export const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24 bg-transparent">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-[780px] mx-auto flex flex-col items-center text-center gap-5">

          {/* Headline */}
          <h1 className="font-heading font-bold leading-[1.12] tracking-tight">
            <span className="text-[#102A4C] text-[38px] sm:text-[48px] lg:text-[56px]">
              Healthcare That{' '}
            </span>
            <span className="text-[#00A896] text-[38px] sm:text-[48px] lg:text-[56px]">
              Fits Your Life.
            </span>
          </h1>

          {/* Supporting text */}
          <p className="text-[#475569] text-[15px] sm:text-[16.5px] leading-relaxed max-w-[560px]">
            Find trusted doctors, consult online, and access diagnostic services — all through one simple, secure platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              onClick={() => navigate('/doctors')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#009688] to-[#00A896] text-white text-sm font-semibold hover:from-[#008275] hover:to-[#008f80] transition-all shadow-md shadow-[#00A896]/25 active:scale-95 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#00A896] focus-visible:ring-offset-2"
            >
              <span>Find a Doctor</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate('/diagnostics')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#00A896]/40 bg-white/85 backdrop-blur-xs text-[#00A896] text-sm font-semibold hover:bg-white transition-all shadow-2xs active:scale-95 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#00A896] focus-visible:ring-offset-2"
            >
              <FlaskConical className="w-4 h-4" />
              <span>Explore Diagnostics</span>
            </button>
          </div>

          {/* 4 Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 pt-5">
            {[
              { icon: <ShieldCheck className="w-[18px] h-[18px]" />, top: 'Verified', bottom: 'Doctors' },
              { icon: <Video className="w-[18px] h-[18px]" />, top: 'Online', bottom: 'Consultations' },
              { icon: <FlaskConical className="w-[18px] h-[18px]" />, top: 'Wide Range', bottom: 'of Tests' },
              { icon: <Lock className="w-[18px] h-[18px]" />, top: 'Secure', bottom: '& Private' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5 text-left">
                <div className="w-9 h-9 rounded-xl bg-white/85 backdrop-blur-xs border border-[#00A896]/20 flex items-center justify-center text-[#00A896] shrink-0 shadow-2xs">
                  {item.icon}
                </div>
                <div>
                  <div className="text-[12.5px] font-bold text-[#102A4C] leading-tight">{item.top}</div>
                  <div className="text-[11px] text-[#64748B] leading-tight">{item.bottom}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
