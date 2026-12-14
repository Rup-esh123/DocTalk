import React from 'react';
import { ArrowRight } from 'lucide-react';

export interface SpecialtyCardProps {
  name: string;
  doctorCount: string;
  description: string;
  bannerSrc: string;
  icon: React.ReactNode;
  iconBg: string;
  onClick: () => void;
}

export const SpecialtyCard: React.FC<SpecialtyCardProps> = ({
  name,
  doctorCount,
  description,
  bannerSrc,
  icon,
  iconBg,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl border border-gray-100 hover:border-[#00A896] overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-200 shadow-[0_4px_18px_rgba(16,42,76,0.04)] hover:shadow-[0_12px_28px_rgba(0,168,150,0.14)] hover:-translate-y-0.5 group"
    >
      <div>
        {/* Top Visual Header with Icon Badge + Right Illustration */}
        <div className="relative h-[86px] bg-gradient-to-r from-[#F4FAFF] to-[#EBF7FD] overflow-hidden">
          <img
            src={bannerSrc}
            alt={name}
            className="absolute right-0 top-0 h-full w-[62%] object-cover object-center select-none transition-transform duration-300 group-hover:scale-105"
            draggable={false}
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, black 25%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 25%)',
            }}
          />

          <div
            className={`absolute bottom-2.5 left-4 w-9 h-9 rounded-xl ${iconBg} flex items-center justify-center shadow-2xs border border-white/80 z-10`}
          >
            {icon}
          </div>
        </div>

        {/* Text Content */}
        <div className="px-4 pt-2 pb-3 text-left">
          <h3 className="text-[14.5px] font-bold text-[#102A4C] group-hover:text-[#008C7E] transition-colors leading-snug">
            {name}
          </h3>

          <div className="text-xs font-semibold text-[#00A896] mt-0.5">
            {doctorCount}
          </div>

          <p className="text-[11.5px] text-[#64748B] mt-1.5 leading-relaxed line-clamp-2 min-h-[36px]">
            {description}
          </p>
        </div>
      </div>

      {/* Bottom Pill CTA */}
      <div className="px-4 pb-4 pt-1">
        <button
          type="button"
          className="w-full py-2 px-3 rounded-full border border-gray-200 bg-white text-[#102A4C] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all group-hover:bg-gradient-to-r group-hover:from-[#00A896] group-hover:to-[#0D9488] group-hover:text-white group-hover:border-transparent shadow-2xs"
        >
          <span>Find Doctors</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
};
