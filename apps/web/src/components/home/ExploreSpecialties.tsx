import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Stethoscope, 
  Brain, 
  Sparkles, 
  HeartHandshake, 
  Ear, 
  HeartPulse, 
  Activity, 
  Bone, 
  Baby, 
  ArrowRight 
} from 'lucide-react';
import { SPECIALTIES } from '../../data/mockData';

// Map specialty slugs to specific icons and pastel styling matching the reference image
const SPECIALTY_VISUALS: Record<string, { icon: React.ReactNode; bg: string; color: string; sub?: string }> = {
  'general-physician': {
    icon: <Stethoscope className="w-7 h-7 text-[#00A896]" />,
    bg: 'bg-[#E6FAF8]',
    color: 'text-[#00A896]',
  },
  'mental-health': {
    icon: <Brain className="w-7 h-7 text-[#0284C7]" />,
    bg: 'bg-[#E0F2FE]',
    color: 'text-[#0284C7]',
  },
  'dermatology': {
    icon: <Sparkles className="w-7 h-7 text-[#D97706]" />,
    bg: 'bg-[#FEF3C7]',
    color: 'text-[#D97706]',
  },
  'sexology': {
    icon: <HeartHandshake className="w-7 h-7 text-[#9333EA]" />,
    bg: 'bg-[#F3E8FF]',
    color: 'text-[#9333EA]',
  },
  'ent': {
    icon: <Ear className="w-7 h-7 text-[#0D9488]" />,
    bg: 'bg-[#CCFBF1]',
    color: 'text-[#0D9488]',
    sub: '(Ear, Nose, Throat)',
  },
  'cardiology': {
    icon: <HeartPulse className="w-7 h-7 text-[#E11D48]" />,
    bg: 'bg-[#FFE4E6]',
    color: 'text-[#E11D48]',
  },
  'gynaecology': {
    icon: <Activity className="w-7 h-7 text-[#DB2777]" />,
    bg: 'bg-[#FCE7F3]',
    color: 'text-[#DB2777]',
  },
  'orthopaedics': {
    icon: <Bone className="w-7 h-7 text-[#0284C7]" />,
    bg: 'bg-[#E0F2FE]',
    color: 'text-[#0284C7]',
  },
  'paediatrics': {
    icon: <Baby className="w-7 h-7 text-[#0D9488]" />,
    bg: 'bg-[#CCFBF1]',
    color: 'text-[#0D9488]',
  },
};

export const ExploreSpecialties: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-20 bg-brand-bg">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                EXPLORE SPECIALTIES
              </span>
              <span className="h-0.5 w-8 bg-brand-teal rounded-full" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-brand-navy">
              Find Care for Every Health Need
            </h2>
            <p className="text-sm sm:text-base text-brand-mutedText mt-1.5">
              Consult with experienced doctors across a wide range of specialties.
            </p>
          </div>

          <Link
            to="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal hover:text-brand-tealDark transition-colors group self-start md:self-auto"
          >
            <span>View All Specialties</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 9 Specialty Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3 sm:gap-4">
          {SPECIALTIES.map((spec) => {
            const visual = SPECIALTY_VISUALS[spec.slug] || {
              icon: <Stethoscope className="w-7 h-7 text-brand-teal" />,
              bg: 'bg-brand-lightAqua',
              color: 'text-brand-teal',
            };

            return (
              <div
                key={spec.id}
                onClick={() => navigate(`/doctors?specialty=${spec.slug}`)}
                className="bg-white/80 hover:bg-white border border-brand-borderLight hover:border-brand-teal/40 rounded-2xl p-4 flex flex-col items-center text-center cursor-pointer transition-all duration-200 hover:shadow-card hover:-translate-y-1 group"
              >
                {/* Icon Circle */}
                <div className={`w-14 h-14 rounded-2xl ${visual.bg} flex items-center justify-center mb-3 transition-transform group-hover:scale-105`}>
                  {visual.icon}
                </div>

                {/* Name */}
                <span className="text-xs sm:text-[13px] font-semibold text-brand-navy group-hover:text-brand-teal transition-colors line-clamp-1">
                  {spec.name}
                </span>

                {/* Subtext if exists (e.g. ENT) */}
                {visual.sub && (
                  <span className="text-[10px] text-brand-mutedText mt-0.5">
                    {visual.sub}
                  </span>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
