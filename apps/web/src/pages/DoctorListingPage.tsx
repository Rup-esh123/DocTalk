import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { DOCTORS, SPECIALTIES } from '../data/mockData';
import { Search, Star, Video, MapPin, Calendar, Clock, CheckCircle2, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const DoctorListingPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated, loginAs } = useAuth();

  const specialtyParam = searchParams.get('specialty') || '';
  const queryParam = searchParams.get('q') || '';
  const typeParam = searchParams.get('type') || '';

  const [selectedSpecialty, setSelectedSpecialty] = useState(specialtyParam);
  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [consultType, setConsultType] = useState(typeParam);
  const [selectedDoctorForBooking, setSelectedDoctorForBooking] = useState<any | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingDate, setBookingDate] = useState('2026-12-01');
  const [bookingSlot, setBookingSlot] = useState('10:00 AM');

  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter((doc) => {
      if (selectedSpecialty && doc.specialty?.slug !== selectedSpecialty) {
        return false;
      }
      if (consultType === 'ONLINE' && !doc.allowsOnline) {
        return false;
      }
      if (consultType === 'IN_PERSON' && !doc.allowsInPerson) {
        return false;
      }
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        const matchName = doc.fullName.toLowerCase().includes(term);
        const matchSpec = doc.specialty?.name.toLowerCase().includes(term);
        const matchCity = doc.city.toLowerCase().includes(term);
        if (!matchName && !matchSpec && !matchCity) return false;
      }
      return true;
    });
  }, [selectedSpecialty, consultType, searchTerm]);

  const handleBookNow = (doc: any) => {
    if (!isAuthenticated) {
      loginAs('PATIENT');
    }
    setSelectedDoctorForBooking(doc);
  };

  const confirmBooking = () => {
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedDoctorForBooking(null);
      navigate('/patient');
    }, 2000);
  };

  return (
    <div className="py-10 bg-brand-bg min-h-screen">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        
        {/* Breadcrumb / Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-serif text-brand-navy">
            Find Trusted Doctors in Kolkata
          </h1>
          <p className="text-sm text-brand-mutedText mt-1">
            Book in-person clinic visits or immediate online video consultations with verified medical specialists.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-brand-borderLight shadow-2xs mb-8 grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
          
          {/* Search by doctor name */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by doctor name or condition..."
              className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-gray-200 text-sm outline-hidden focus:border-brand-teal"
            />
          </div>

          {/* Specialty Filter */}
          <div className="md:col-span-4">
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-gray-200 text-sm text-brand-darkText outline-hidden focus:border-brand-teal bg-white"
            >
              <option value="">All Specialties</option>
              {SPECIALTIES.map((s) => (
                <option key={s.id} value={s.slug}>{s.name}</option>
              ))}
            </select>
          </div>

          {/* Consultation Type Filter */}
          <div className="md:col-span-3">
            <select
              value={consultType}
              onChange={(e) => setConsultType(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-gray-200 text-sm text-brand-darkText outline-hidden focus:border-brand-teal bg-white"
            >
              <option value="">All Consultation Modes</option>
              <option value="ONLINE">Video Consultation</option>
              <option value="IN_PERSON">In-Clinic Visit</option>
            </select>
          </div>

        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm font-semibold text-brand-navy">
            Showing {filteredDoctors.length} verified doctors in Kolkata
          </span>
          {(selectedSpecialty || searchTerm || consultType) && (
            <button
              onClick={() => {
                setSelectedSpecialty('');
                setSearchTerm('');
                setConsultType('');
              }}
              className="text-xs text-brand-teal font-medium hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl border border-brand-borderLight shadow-card hover:shadow-card-hover transition-all p-5 flex flex-col justify-between"
            >
              <div>
                {/* Doctor Header */}
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={doc.avatarUrl}
                    alt={doc.fullName}
                    className="w-18 h-18 rounded-2xl object-cover object-top border-2 border-brand-lightAqua shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-base text-brand-navy">
                        {doc.fullName}
                      </h3>
                      <span title="Verified Provider">
                        <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                      </span>
                    </div>
                    <span className="text-xs font-medium text-brand-teal block">
                      {doc.specialty?.name}
                    </span>
                    <span className="text-xs text-gray-500 block mt-0.5">
                      {doc.qualification}
                    </span>
                    <span className="text-xs text-gray-500 block">
                      {doc.experienceYears} Years Experience
                    </span>
                  </div>
                </div>

                {/* Rating & Location */}
                <div className="flex items-center justify-between text-xs py-2.5 px-3 rounded-xl bg-brand-bg mb-4">
                  <div className="flex items-center gap-1 text-amber-500 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <span>{doc.rating.toFixed(1)}</span>
                    <span className="text-gray-400 font-normal">({doc.totalReviews})</span>
                  </div>

                  <div className="flex items-center gap-1 text-gray-600">
                    <MapPin className="w-3.5 h-3.5 text-brand-teal" />
                    <span className="truncate max-w-[120px]">{doc.city}</span>
                  </div>
                </div>

                <p className="text-xs text-brand-mutedText line-clamp-2 mb-4 leading-relaxed">
                  {doc.bio}
                </p>
              </div>

              {/* Price & CTA */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-gray-400 block">Consultation Fee</span>
                  <span className="text-base font-bold text-brand-navy">₹{doc.consultationFee}</span>
                </div>

                <button
                  onClick={() => handleBookNow(doc)}
                  className="px-4 py-2 rounded-full bg-brand-teal text-white text-xs font-semibold hover:bg-brand-tealDark transition-all shadow-xs"
                >
                  Book Appointment
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Appointment Booking Modal */}
      {selectedDoctorForBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-150">
            
            {bookingSuccess ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-serif text-brand-navy">
                  Appointment Confirmed!
                </h3>
                <p className="text-sm text-brand-mutedText">
                  Your appointment with {selectedDoctorForBooking.fullName} on {bookingDate} at {bookingSlot} has been scheduled.
                </p>
                <span className="text-xs text-brand-teal font-medium block animate-pulse">
                  Redirecting to your Patient Portal...
                </span>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedDoctorForBooking.avatarUrl}
                      alt=""
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <h3 className="font-bold text-brand-navy">
                        {selectedDoctorForBooking.fullName}
                      </h3>
                      <span className="text-xs text-brand-teal">
                        {selectedDoctorForBooking.specialty?.name}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedDoctorForBooking(null)}
                    className="text-gray-400 hover:text-gray-600 text-sm"
                  >
                    ✕
                  </button>
                </div>

                {/* Consultation Details */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                      Consultation Mode
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl border-2 border-brand-teal bg-brand-lightAqua/30 flex items-center gap-2 cursor-pointer">
                        <Video className="w-4 h-4 text-brand-teal" />
                        <div>
                          <span className="text-xs font-bold block text-brand-navy">Online Video</span>
                          <span className="text-[10px] text-gray-500">via Jitsi Meet</span>
                        </div>
                      </div>
                      <div className="p-3 rounded-xl border border-gray-200 flex items-center gap-2 cursor-pointer hover:border-brand-teal">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <div>
                          <span className="text-xs font-bold block text-brand-navy">In-Clinic Visit</span>
                          <span className="text-[10px] text-gray-500">{selectedDoctorForBooking.city}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                      Select Date
                    </label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-gray-200 text-sm outline-hidden focus:border-brand-teal"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                      Select Time Slot
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['10:00 AM', '11:20 AM', '02:00 PM', '04:30 PM', '06:00 PM', '07:20 PM'].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setBookingSlot(s)}
                          className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                            bookingSlot === s
                              ? 'bg-brand-teal text-white border-brand-teal'
                              : 'border-gray-200 text-gray-700 hover:border-brand-teal'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Summary & Price */}
                  <div className="p-3.5 rounded-xl bg-brand-bg flex items-center justify-between mt-4">
                    <div>
                      <span className="text-xs text-gray-500 block">Total Payable</span>
                      <span className="text-xs text-emerald-600 font-medium">Includes ₹50 Platform Fee</span>
                    </div>
                    <span className="text-xl font-bold text-brand-navy">
                      ₹{selectedDoctorForBooking.consultationFee + 50}
                    </span>
                  </div>

                  {/* Submit CTA */}
                  <button
                    onClick={confirmBooking}
                    className="w-full py-3 rounded-full bg-brand-teal hover:bg-brand-tealDark text-white font-medium text-sm transition-all shadow-md active:scale-98"
                  >
                    Confirm & Pay via Razorpay
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
