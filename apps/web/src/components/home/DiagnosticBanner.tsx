import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const DiagnosticBanner: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                DIAGNOSTIC SERVICES
              </span>
              <span className="h-0.5 w-8 bg-brand-teal rounded-full" />
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-brand-navy leading-tight">
              Reliable Diagnostic Care, <br className="hidden sm:block" />
              Closer to You
            </h2>

            <p className="text-sm sm:text-base text-brand-mutedText leading-relaxed">
              Discover trusted diagnostic centers, compare tests and packages, and book with ease.
            </p>

            <div className="pt-2">
              <button
                onClick={() => navigate('/diagnostics')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-brand-teal text-white font-medium text-sm hover:bg-brand-tealDark transition-all shadow-md shadow-brand-teal/20 active:scale-95"
              >
                <span>Explore Diagnostic Centers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Laboratory Image Banner */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-card h-[260px] sm:h-[320px] lg:h-[300px]">
              <img
                src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=85&w=1200"
                alt="Scientist conducting medical diagnostic testing with microscope"
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
