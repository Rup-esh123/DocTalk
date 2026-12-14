import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, Search } from 'lucide-react';
import { SpecialtyCard } from '../components/common/SpecialtyCard';
import { ALL_SPECIALTIES } from '../data/specialtiesData';

export const SpecialtiesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSpecialties = ALL_SPECIALTIES.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#EEF8FF] py-12 sm:py-14">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E3F7F5] text-[#008C7E] text-xs font-semibold mb-3">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>20 Medical Specialties</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold font-serif text-[#102A4C] leading-tight">
            All Medical <span className="text-[#00A896]">Specialties</span>
          </h1>

          <p className="text-sm sm:text-base text-[#475569] mt-2">
            Choose from 20 verified medical departments to find experienced doctors for online or in-clinic consultations.
          </p>

          {/* Search Filter */}
          <div className="mt-5 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search specialties (e.g. Cardiology, Dentistry, Eye)..."
              className="w-full h-11 pl-11 pr-4 rounded-full border border-gray-200 bg-white text-sm text-[#152C49] shadow-xs focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] outline-hidden"
            />
          </div>
        </div>

        {/* 5x4 Specialty Cards Grid */}
        {filteredSpecialties.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center max-w-md mx-auto">
            <p className="text-sm font-semibold text-[#102A4C]">No specialties matched "{searchQuery}"</p>
            <button
              onClick={() => setSearchQuery('')}
              className="mt-3 text-xs font-semibold text-[#00A896] hover:underline"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredSpecialties.map((spec) => (
              <SpecialtyCard
                key={spec.id}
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
        )}

      </div>
    </div>
  );
};
