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
    <section
      className="relative w-full overflow-hidden pt-10 pb-20 lg:pt-14 lg:pb-24"
      style={{
        background: 'linear-gradient(135deg, #F3FAFF 0%, #E4F7FC 52%, #D4F3FA 100%)',
      }}
    >
      {/* Subtle organic wave shapes in background */}
      <svg
        className="absolute bottom-0 left-0 w-[420px] h-[220px] pointer-events-none opacity-60"
        viewBox="0 0 420 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M-30 150C40 110 120 130 190 175C250 210 340 205 420 220H-30V150Z"
          fill="#BCEEF4"
          fillOpacity="0.55"
        />
      </svg>
      <svg
        className="absolute bottom-0 right-0 w-[520px] h-[340px] pointer-events-none opacity-65"
        viewBox="0 0 520 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M520 60C440 70 390 140 340 190C280 250 180 260 110 340H520V60Z"
          fill="#ACEBF2"
          fillOpacity="0.6"
        />
      </svg>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 relative z-10">
        <div className="max-w-[680px] flex flex-col gap-5 py-2 lg:py-4">

          {/* Headline */}
          <h1 className="font-serif leading-[1.12] tracking-tight">
            <span className="block text-[#102A4C] text-[38px] sm:text-[46px] lg:text-[54px] font-bold">
              Healthcare That
            </span>
            <span className="block text-[#00A896] text-[38px] sm:text-[46px] lg:text-[54px] font-bold">
              Fits Your Life.
            </span>
          </h1>

          {/* Supporting text */}
          <p className="text-[#475569] text-[14.5px] sm:text-[15.5px] leading-relaxed max-w-[480px] pt-1">
            Find trusted doctors, consult online, and access diagnostic services — all through one simple, secure platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              onClick={() => navigate('/doctors')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#009688] to-[#00A896] text-white text-sm font-semibold hover:from-[#008275] hover:to-[#008f80] transition-all shadow-md shadow-[#00A896]/25 active:scale-95"
            >
              <span>Find a Doctor</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate('/doctors?type=ONLINE')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#00A896]/40 bg-white/80 backdrop-blur-xs text-[#00A896] text-sm font-semibold hover:bg-white transition-all shadow-2xs active:scale-95"
            >
              <Video className="w-4 h-4" />
              <span>Consult Online</span>
            </button>
          </div>

          {/* 4 Trust Indicators (no divider lines between them) */}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-3">
            {[
              { icon: <ShieldCheck className="w-[18px] h-[18px]" />, top: 'Verified', bottom: 'Doctors' },
              { icon: <Video className="w-[18px] h-[18px]" />, top: 'Online', bottom: 'Consultations' },
              { icon: <FlaskConical className="w-[18px] h-[18px]" />, top: 'Wide Range', bottom: 'of Tests' },
              { icon: <Lock className="w-[18px] h-[18px]" />, top: 'Secure', bottom: '& Private' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/80 border border-[#00A896]/20 flex items-center justify-center text-[#00A896] shrink-0 shadow-2xs">
                  {item.icon}
                </div>
                <div>
                  <div className="text-[12px] font-bold text-[#102A4C] leading-tight">{item.top}</div>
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
