import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Stethoscope, ArrowRight } from 'lucide-react';
import { SpecialtyCard } from '../common/SpecialtyCard';
import { HOMEPAGE_SPECIALTIES } from '../../data/specialtiesData';

export const ExploreSpecialties: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative overflow-hidden py-16 md:py-20"
      style={{
        background: 'linear-gradient(180deg, #F6FBFF 0%, #EDF8FD 100%)',
      }}
    >
      {/* Subtle decorative aqua glow at top right */}
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full pointer-events-none opacity-60"
        style={{
          background: 'radial-gradient(circle, #BCEEF4 0%, transparent 70%)',
        }}
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E3F7F5] text-[#008C7E] text-xs font-semibold mb-3">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Explore Our Specialties</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-serif leading-tight">
              <span className="text-[#102A4C]">Find Care for </span>
              <span className="text-[#009688]">Every Health Need</span>
            </h2>

            <p className="text-sm sm:text-[15px] text-[#475569] mt-2">
              Consult with experienced doctors across a wide range of specialties.
            </p>
          </div>

          <Link
            to="/specialties"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#00A896]/50 bg-white text-sm font-semibold text-[#008C7E] hover:bg-[#E6F8F6] hover:border-[#00A896] transition-all group self-start md:self-auto shadow-2xs shrink-0"
          >
            <span>View All Specialties</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 2x5 Specialty Cards Grid using exact card design */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {HOMEPAGE_SPECIALTIES.map((spec) => (
            <SpecialtyCard
              key={spec.slug}
              name={spec.name}
              doctorCount={spec.doctorCount}
              description={spec.description}
              bannerSrc={spec.bannerSrc}
              icon={spec.icon}
              iconBg={spec.iconBg}
              onClick={() => navigate(`/doctors?specialty=${spec.slug}`)}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
