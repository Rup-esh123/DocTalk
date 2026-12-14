import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Video,
  FlaskConical,
  Search,
  MapPin,
  Calendar,
  ChevronDown,
  Clock,
  Stethoscope,
} from 'lucide-react';
import { SPECIALTIES } from '../../data/mockData';
import { useLocation } from '../../context/LocationContext';

export const SmartSearch: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'doctor' | 'online' | 'diagnostics'>('doctor');
  const [specialty, setSpecialty] = useState('');
  const [query, setQuery] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [center, setCenter] = useState('');
  const { selectedCity, setSelectedCity, availableCities } = useLocation();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'diagnostics') {
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (center) params.set('center', center);
      if (selectedCity) params.set('city', selectedCity);
      navigate(`/diagnostics?${params.toString()}`);
    } else {
      const params = new URLSearchParams();
      if (specialty) params.set('specialty', specialty);
      if (query) params.set('q', query);
      if (selectedCity) params.set('city', selectedCity);
      if (date) params.set('date', date);
      if (activeTab === 'online') {
        params.set('type', 'ONLINE');
        if (time) params.set('time', time);
      }
      navigate(`/doctors?${params.toString()}`);
    }
  };

  return (
    <div id="search-panel" className="max-w-[1260px] mx-auto px-4 sm:px-6 -mt-8 relative z-20">
      <div className="bg-white/95 backdrop-blur-md rounded-[22px] shadow-[0_20px_50px_rgba(16,42,76,0.08)] border border-white p-5 sm:p-6 transition-all">
        
        {/* Mode Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-6 pb-3 border-b border-gray-100">
          
          <button
            type="button"
            onClick={() => setActiveTab('doctor')}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-all relative ${
              activeTab === 'doctor'
                ? 'bg-[#E6F8F6] text-[#00A896] rounded-xl border-b-2 border-[#00A896]'
                : 'text-[#152C49] hover:text-[#00A896] hover:bg-gray-50 rounded-xl'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Find a Doctor</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('online')}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-all relative ${
              activeTab === 'online'
                ? 'bg-[#E6F8F6] text-[#00A896] rounded-xl border-b-2 border-[#00A896]'
                : 'text-[#152C49] hover:text-[#00A896] hover:bg-gray-50 rounded-xl'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Online Consultation</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('diagnostics')}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-all relative ${
              activeTab === 'diagnostics'
                ? 'bg-[#E6F8F6] text-[#00A896] rounded-xl border-b-2 border-[#00A896]'
                : 'text-[#152C49] hover:text-[#00A896] hover:bg-gray-50 rounded-xl'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span>Book Diagnostic Tests</span>
          </button>

        </div>

        {/* Dynamic Form Row */}
        <form onSubmit={handleSearch} className="pt-4 grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
          
          {activeTab === 'doctor' && (
            <>
              {/* Field 1: Specialty */}
              <div className="md:col-span-3">
                <label className="block text-xs font-bold text-[#102A4C] mb-1.5">
                  Specialty
                </label>
                <div className="relative">
                  <Stethoscope className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3.5 pointer-events-none" />
                  <select
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full h-11 pl-10 pr-8 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] outline-hidden bg-white appearance-none cursor-pointer"
                  >
                    <option value="">Select specialty</option>
                    {SPECIALTIES.map((spec) => (
                      <option key={spec.id} value={spec.slug}>
                        {spec.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Field 2: Doctor Name */}
              <div className="md:col-span-3">
                <label className="block text-xs font-bold text-[#102A4C] mb-1.5">
                  Doctor Name
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search doctor name"
                    className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] outline-hidden placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Field 3: Location */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-[#102A4C] mb-1.5">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#64748B] absolute left-3 top-3.5 pointer-events-none" />
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full h-11 pl-9 pr-7 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] outline-hidden bg-white appearance-none cursor-pointer"
                  >
                    {availableCities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-500 absolute right-2.5 top-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Field 4: Appointment Date */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-[#102A4C] mb-1.5">
                  Appointment Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#64748B] absolute left-3 top-3.5 pointer-events-none" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-11 pl-9 pr-2 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] outline-hidden"
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === 'online' && (
            <>
              {/* Field 1: Specialty */}
              <div className="md:col-span-3">
                <label className="block text-xs font-bold text-[#102A4C] mb-1.5">
                  Specialty
                </label>
                <div className="relative">
                  <Stethoscope className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3.5 pointer-events-none" />
                  <select
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full h-11 pl-10 pr-8 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] outline-hidden bg-white appearance-none cursor-pointer"
                  >
                    <option value="">Select specialty</option>
                    {SPECIALTIES.map((spec) => (
                      <option key={spec.id} value={spec.slug}>
                        {spec.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Field 2: Doctor Name */}
              <div className="md:col-span-3">
                <label className="block text-xs font-bold text-[#102A4C] mb-1.5">
                  Doctor Name
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search doctor name"
                    className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] outline-hidden placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Field 3: Preferred Date */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-[#102A4C] mb-1.5">
                  Preferred Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#64748B] absolute left-3 top-3.5 pointer-events-none" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-11 pl-9 pr-2 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] outline-hidden"
                  />
                </div>
              </div>

              {/* Field 4: Available Time */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-[#102A4C] mb-1.5">
                  Available Time
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-[#64748B] absolute left-3 top-3.5 pointer-events-none" />
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full h-11 pl-9 pr-7 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:border-[#00A896] outline-hidden bg-white appearance-none cursor-pointer"
                  >
                    <option value="">Any time</option>
                    <option value="morning">Morning (9 AM - 12 PM)</option>
                    <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                    <option value="evening">Evening (4 PM - 9 PM)</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-500 absolute right-2.5 top-3.5 pointer-events-none" />
                </div>
              </div>
            </>
          )}

          {activeTab === 'diagnostics' && (
            <>
              {/* Field 1: Test Name */}
              <div className="md:col-span-4">
                <label className="block text-xs font-bold text-[#102A4C] mb-1.5">
                  Test Name or Package
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="E.g. CBC, Lipid Profile, Thyroid, Full Body..."
                    className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:border-[#00A896] outline-hidden placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Field 2: Diagnostic Center */}
              <div className="md:col-span-3">
                <label className="block text-xs font-bold text-[#102A4C] mb-1.5">
                  Diagnostic Center
                </label>
                <div className="relative">
                  <FlaskConical className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3.5 pointer-events-none" />
                  <select
                    value={center}
                    onChange={(e) => setCenter(e.target.value)}
                    className="w-full h-11 pl-10 pr-8 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:border-[#00A896] outline-hidden bg-white appearance-none cursor-pointer"
                  >
                    <option value="">All Certified Centers</option>
                    <option value="suraksha">Suraksha Diagnostics</option>
                    <option value="apollo">Apollo Diagnostics</option>
                    <option value="lal">Dr. Lal PathLabs</option>
                    <option value="pulse">Pulse Diagnostics</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Field 3: Location */}
              <div className="md:col-span-3">
                <label className="block text-xs font-bold text-[#102A4C] mb-1.5">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#64748B] absolute left-3 top-3.5 pointer-events-none" />
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full h-11 pl-9 pr-7 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:border-[#00A896] outline-hidden bg-white appearance-none cursor-pointer"
                  >
                    {availableCities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-500 absolute right-2.5 top-3.5 pointer-events-none" />
                </div>
              </div>
            </>
          )}

          {/* Search Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-gradient-to-r from-[#00A896] to-[#0D9488] hover:from-[#008f80] hover:to-[#0b7d72] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-sm active:scale-98"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
