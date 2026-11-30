import React from 'react';
import { ShieldCheck, Zap, Lock, Headphones } from 'lucide-react';

export const WhyChooseDocTalk: React.FC = () => {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        
        {/* Soft Aqua Container Card */}
        <div className="bg-[#EAF8FF] border border-[#D5EEFA] rounded-2xl sm:rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                  WHY CHOOSE DOCTALK
                </span>
                <span className="h-0.5 w-8 bg-brand-teal rounded-full" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-brand-navy leading-snug">
                A More Convenient and <br className="hidden sm:block" />
                Trusted Healthcare Experience
              </h2>
            </div>

            {/* Right Column: 4 Features with Vertical Dividers */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-2">
              
              {/* Feature 1 */}
              <div className="flex flex-col items-center text-center p-2 sm:border-r border-[#CFE8F5] last:border-r-0">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-brand-teal mb-3 shadow-2xs">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-brand-navy max-w-[120px]">
                  Verified Doctors & Centers
                </span>
              </div>

              {/* Feature 2 */}
              <div className="flex flex-col items-center text-center p-2 sm:border-r border-[#CFE8F5] last:border-r-0">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-brand-teal mb-3 shadow-2xs">
                  <Zap className="w-6 h-6" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-brand-navy max-w-[120px]">
                  Quick & Easy Booking
                </span>
              </div>

              {/* Feature 3 */}
              <div className="flex flex-col items-center text-center p-2 sm:border-r border-[#CFE8F5] last:border-r-0">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-brand-teal mb-3 shadow-2xs">
                  <Lock className="w-6 h-6" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-brand-navy max-w-[120px]">
                  Private & Secure Records
                </span>
              </div>

              {/* Feature 4 */}
              <div className="flex flex-col items-center text-center p-2">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-brand-teal mb-3 shadow-2xs">
                  <Headphones className="w-6 h-6" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-brand-navy max-w-[120px]">
                  Dedicated Support
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
