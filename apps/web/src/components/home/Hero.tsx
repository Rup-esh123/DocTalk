import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Video, FlaskConical, Lock, Users } from 'lucide-react';

export const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-12 md:pb-24 bg-gradient-to-b from-[#EEF8FF] via-[#E5F8FA] to-[#EEF8FF]">
      
      {/* Soft decorative background shapes */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#D1F5FF]/60 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute top-10 right-10 w-80 h-80 bg-[#34F6F2]/10 rounded-full blur-2xl pointer-events-none -z-0" />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Text & Actions */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tagline Badge */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                YOUR HEALTHCARE PARTNER
              </span>
              <span className="h-0.5 w-10 bg-brand-teal rounded-full" />
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold font-serif text-brand-navy leading-[1.15] tracking-tight">
              Healthcare That <br className="hidden sm:block" />
              Fits Your Life.
            </h1>

            {/* Supporting description */}
            <p className="text-base sm:text-lg text-brand-mutedText max-w-xl font-normal leading-relaxed">
              Find trusted doctors, consult online, and access diagnostic services — all through one simple, secure platform.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => navigate('/doctors')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-brand-teal text-white font-medium text-base hover:bg-brand-tealDark transition-all shadow-md shadow-brand-teal/20 active:scale-95"
              >
                <span>Find a Doctor</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/diagnostics')}
                className="inline-flex items-center px-7 py-3.5 rounded-full border border-brand-teal text-brand-teal font-medium text-base hover:bg-brand-tealLight/50 transition-all active:scale-95 bg-white/60 backdrop-blur-xs"
              >
                Explore Diagnostics
              </button>
            </div>

            {/* 4 Trust Indicators in horizontal row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-brand-borderLight/80">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-brand-lightAqua/50 flex items-center justify-center text-brand-teal shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-medium text-brand-darkText">
                  Verified Providers
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-brand-lightAqua/50 flex items-center justify-center text-brand-teal shrink-0">
                  <Video className="w-4 h-4" />
                </div>
                <span className="text-xs font-medium text-brand-darkText">
                  Online Consultations
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-brand-lightAqua/50 flex items-center justify-center text-brand-teal shrink-0">
                  <FlaskConical className="w-4 h-4" />
                </div>
                <span className="text-xs font-medium text-brand-darkText">
                  Wide Range of Tests
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-brand-lightAqua/50 flex items-center justify-center text-brand-teal shrink-0">
                  <Lock className="w-4 h-4" />
                </div>
                <span className="text-xs font-medium text-brand-darkText">
                  Secure Medical Records
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Doctor Photo & Trust Pill */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            
            {/* Organic cyan backdrop shape */}
            <div className="relative w-full max-w-[420px] aspect-4/5 flex items-end justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#98EFEA] to-[#D1F5FF] rounded-[48px] transform -rotate-1 scale-95" />
              
              {/* Doctor portrait image */}
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=85&w=700"
                alt="Doctor smiling with stethoscope"
                className="relative z-10 w-full h-full object-cover object-top rounded-[44px] shadow-xl"
              />

              {/* Floating Trust Pill Badge */}
              <div className="absolute -bottom-4 right-2 sm:-right-4 z-20 bg-white/95 backdrop-blur-md rounded-2xl py-2.5 px-4 shadow-lg border border-gray-100 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-brand-navy">
                    Trusted by patients
                  </div>
                  <div className="text-[11px] text-brand-mutedText">
                    across Kolkata & Bengal
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
