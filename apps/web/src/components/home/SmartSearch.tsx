import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Video, FlaskConical, Search, MapPin, Calendar, ChevronDown, Clock } from 'lucide-react';
import { SPECIALTIES } from '../../data/mockData';
import { useLocation } from '../../context/LocationContext';

export const SmartSearch: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'doctor' | 'online' | 'diagnostics'>('doctor');
  const [specialty, setSpecialty] = useState('');
  const [query, setQuery] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const { selectedCity, setSelectedCity, availableCities } = useLocation();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'diagnostics') {
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (selectedCity) params.set('city', selectedCity);
      navigate(`/diagnostics?${params.toString()}`);
    } else {
      const params = new URLSearchParams();
      if (specialty) params.set('specialty', specialty);
      if (query) params.set('q', query);
      if (selectedCity) params.set('city', selectedCity);
      if (date) params.set('date', date);
      if (activeTab === 'online') params.set('type', 'ONLINE');
      navigate(`/doctors?${params.toString()}`);
    }
  };

  return (
    <div id="search-panel" className="max-w-[1240px] mx-auto px-4 sm:px-6 -mt-8 relative z-20">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-floating border border-brand-borderLight p-4 sm:p-6 transition-all">
        
        {/* Mode Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 pb-5 border-b border-gray-100">
          
          <button
            type="button"
            onClick={() => setActiveTab('doctor')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'doctor'
                ? 'bg-brand-lightAqua/70 text-brand-teal shadow-2xs'
                : 'text-brand-darkText hover:text-brand-teal hover:bg-gray-50'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Find a Doctor</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('online')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'online'
                ? 'bg-brand-lightAqua/70 text-brand-teal shadow-2xs'
                : 'text-brand-darkText hover:text-brand-teal hover:bg-gray-50'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Online Consultation</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('diagnostics')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'diagnostics'
                ? 'bg-brand-lightAqua/70 text-brand-teal shadow-2xs'
                : 'text-brand-darkText hover:text-brand-teal hover:bg-gray-50'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span>Book Diagnostic Tests</span>
          </button>

        </div>

        {/* Dynamic Form Row */}
        <form onSubmit={handleSearch} className="pt-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          
          {activeTab === 'doctor' && (
            <>
              {/* Field 1: Specialty */}
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                  Specialty
                </label>
                <div className="relative">
                  <select
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full h-11 px-3.5 pr-8 rounded-xl border border-gray-200 text-sm text-brand-darkText focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-hidden bg-white appearance-none cursor-pointer"
                  >
                    <option value="">Select specialty</option>
                    {SPECIALTIES.map((spec) => (
                      <option key={spec.id} value={spec.slug}>
                        {spec.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Field 2: Doctor Name */}
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                  Doctor Name
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search doctor name"
                    className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-gray-200 text-sm text-brand-darkText focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-hidden placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Field 3: Location */}
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-3.5 pointer-events-none" />
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full h-11 pl-9 pr-7 rounded-xl border border-gray-200 text-sm text-brand-darkText focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-hidden bg-white appearance-none cursor-pointer"
                  >
                    {availableCities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2.5 top-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Field 4: Appointment Date */}
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                  Appointment Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-3.5 pointer-events-none" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-11 pl-9 pr-2 rounded-xl border border-gray-200 text-sm text-brand-darkText focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-hidden"
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === 'online' && (
            <>
              {/* Field 1: Specialty */}
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                  Specialty
                </label>
                <div className="relative">
                  <select
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full h-11 px-3.5 pr-8 rounded-xl border border-gray-200 text-sm text-brand-darkText focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-hidden bg-white appearance-none cursor-pointer"
                  >
                    <option value="">Select specialty</option>
                    {SPECIALTIES.map((spec) => (
                      <option key={spec.id} value={spec.slug}>
                        {spec.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Field 2: Doctor Name */}
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                  Doctor Name
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search doctor name"
                    className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-gray-200 text-sm text-brand-darkText focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-hidden placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Field 3: Preferred Date */}
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                  Preferred Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-3.5 pointer-events-none" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-11 pl-9 pr-2 rounded-xl border border-gray-200 text-sm text-brand-darkText focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-hidden"
                  />
                </div>
              </div>

              {/* Field 4: Available Time */}
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                  Available Time
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-gray-400 absolute left-3 top-3.5 pointer-events-none" />
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full h-11 pl-9 pr-7 rounded-xl border border-gray-200 text-sm text-brand-darkText focus:border-brand-teal outline-hidden bg-white appearance-none cursor-pointer"
                  >
                    <option value="">Any time</option>
                    <option value="morning">Morning (9 AM - 12 PM)</option>
                    <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                    <option value="evening">Evening (4 PM - 9 PM)</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2.5 top-3.5 pointer-events-none" />
                </div>
              </div>
            </>
          )}

          {activeTab === 'diagnostics' && (
            <>
              {/* Field 1: Test Name */}
              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                  Test Name or Package
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="E.g. CBC, Lipid Profile, Thyroid, Full Body..."
                    className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-gray-200 text-sm text-brand-darkText focus:border-brand-teal outline-hidden placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Field 2: Diagnostic Center */}
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                  Diagnostic Center
                </label>
                <div className="relative">
                  <select
                    className="w-full h-11 px-3.5 pr-8 rounded-xl border border-gray-200 text-sm text-brand-darkText focus:border-brand-teal outline-hidden bg-white appearance-none cursor-pointer"
                  >
                    <option value="">All Certified Centers</option>
                    <option value="suraksha">Suraksha Diagnostics</option>
                    <option value="apollo">Apollo Diagnostics</option>
                    <option value="lal">Dr. Lal PathLabs</option>
                    <option value="pulse">Pulse Diagnostics</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Field 3: Location */}
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-3.5 pointer-events-none" />
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full h-11 pl-9 pr-7 rounded-xl border border-gray-200 text-sm text-brand-darkText focus:border-brand-teal outline-hidden bg-white appearance-none cursor-pointer"
                  >
                    {availableCities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2.5 top-3.5 pointer-events-none" />
                </div>
              </div>
            </>
          )}

          {/* Search Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-brand-teal hover:bg-brand-tealDark text-white font-medium text-sm flex items-center justify-center gap-2 transition-all shadow-sm active:scale-98"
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
