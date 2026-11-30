import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Video, FlaskConical, Lock, Users } from 'lucide-react';

export const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #EBF8FF 0%, #DFF4FB 60%, #D1F5FF 100%)' }}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] items-center min-h-[380px] lg:min-h-[400px]">

          {/* ── LEFT: All Text Content ── */}
          <div className="flex flex-col gap-5 py-10 lg:py-14 pr-0 lg:pr-10 z-10 relative">

            {/* Tagline row */}
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00A896]">
                YOUR HEALTHCARE PARTNER
              </span>
              <span className="h-px w-10 bg-[#00A896] flex-shrink-0" />
            </div>

            {/* Headline */}
            <h1 className="font-serif leading-[1.15] tracking-tight">
              <span className="block text-[#152C49] text-[40px] lg:text-[52px] font-bold">
                Healthcare That
              </span>
              <span className="block text-[#00A896] text-[40px] lg:text-[52px] font-bold">
                Fits Your Life.
              </span>
            </h1>

            {/* Supporting text */}
            <p className="text-[#64748B] text-[14px] lg:text-[15px] leading-relaxed max-w-[400px]">
              Find trusted doctors, consult online, and access diagnostic services — all through one simple, secure platform.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => navigate('/doctors')}
                className="inline-flex items-center gap-2 px-6 py-[10px] rounded-full bg-[#00A896] text-white text-sm font-semibold hover:bg-[#008a7a] transition-colors shadow-sm"
              >
                Find a Doctor <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/diagnostics')}
                className="inline-flex items-center px-6 py-[10px] rounded-full border-2 border-[#00A896] text-[#00A896] text-sm font-semibold hover:bg-white/60 transition-colors bg-transparent"
              >
                Explore Diagnostics
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
              {[
                { icon: <ShieldCheck className="w-4 h-4" />, top: 'Verified', bottom: 'Providers' },
                { icon: <Video className="w-4 h-4" />, top: 'Online', bottom: 'Consultations' },
                { icon: <FlaskConical className="w-4 h-4" />, top: 'Wide Range', bottom: 'of Tests' },
                { icon: <Lock className="w-4 h-4" />, top: 'Secure', bottom: 'Medical Records' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-[#00A896] flex-shrink-0">{item.icon}</span>
                  <div>
                    <div className="text-[12px] font-semibold text-[#152C49] leading-tight">{item.top}</div>
                    <div className="text-[11px] text-[#64748B] leading-tight">{item.bottom}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Aqua Blob + Doctor Photo + Badge ── */}
          <div className="relative hidden lg:block h-[400px]">

            {/* Large organic aqua blob behind the doctor */}
            <div
              className="absolute"
              style={{
                width: '360px',
                height: '360px',
                background: 'radial-gradient(circle at 55% 48%, #A8ECEB 0%, #78E3FD 55%, #B6F2F0 85%, transparent 100%)',
                borderRadius: '48% 52% 42% 58% / 50% 44% 56% 50%',
                top: '50%',
                right: '-24px',
                transform: 'translateY(-50%)',
                zIndex: 1,
              }}
            />


            {/* Trusted by patients badge */}
            <div
              className="absolute flex items-center gap-2.5 bg-white/95 rounded-2xl px-4 py-2.5 shadow-lg border border-gray-100"
              style={{ bottom: '24px', right: '0px', zIndex: 3 }}
            >
              <div className="w-9 h-9 rounded-full bg-[#EBF8FF] flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-[#00A896]" />
              </div>
              <div>
                <div className="text-[12px] font-semibold text-[#152C49] leading-tight">Trusted by patients</div>
                <div className="text-[12px] font-bold text-[#00A896] leading-tight">across Kolkata</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
