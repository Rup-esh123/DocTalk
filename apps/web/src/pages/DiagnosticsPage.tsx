import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DIAGNOSTIC_CENTERS, DIAGNOSTIC_TESTS, HEALTH_PACKAGES } from '../data/mockData';
import { Search, Star, MapPin, Clock, Home, CheckCircle2, FlaskConical, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const DiagnosticsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'packages' | 'tests' | 'centers'>('packages');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItemForBooking, setSelectedItemForBooking] = useState<any | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [homeCollection, setHomeCollection] = useState(true);
  const [bookingDate, setBookingDate] = useState('2026-12-02');
  const { isAuthenticated, loginAs } = useAuth();
  const navigate = useNavigate();

  const handleBook = (item: any) => {
    if (!isAuthenticated) {
      loginAs('PATIENT');
    }
    setSelectedItemForBooking(item);
  };

  const confirmBooking = () => {
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedItemForBooking(null);
      navigate('/patient');
    }, 2000);
  };

  return (
    <div className="py-10 bg-brand-bg min-h-screen">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-serif text-brand-navy">
            Diagnostic Tests & Health Packages
          </h1>
          <p className="text-sm text-brand-mutedText mt-1">
            Compare prices across verified Kolkata diagnostic centers. Book home sample collection or center visits with digital report delivery.
          </p>
        </div>

        {/* Tab Switcher & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Tabs */}
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-full border border-brand-borderLight shadow-2xs self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('packages')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'packages'
                  ? 'bg-brand-teal text-white shadow-xs'
                  : 'text-brand-darkText hover:text-brand-teal'
              }`}
            >
              Health Packages
            </button>
            <button
              onClick={() => setActiveTab('tests')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'tests'
                  ? 'bg-brand-teal text-white shadow-xs'
                  : 'text-brand-darkText hover:text-brand-teal'
              }`}
            >
              Individual Tests
            </button>
            <button
              onClick={() => setActiveTab('centers')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'centers'
                  ? 'bg-brand-teal text-white shadow-xs'
                  : 'text-brand-darkText hover:text-brand-teal'
              }`}
            >
              Certified Centers
            </button>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search tests or packages..."
              className="w-full h-10 pl-10 pr-3.5 rounded-full border border-gray-200 text-xs sm:text-sm outline-hidden focus:border-brand-teal bg-white"
            />
          </div>

        </div>

        {/* Tab 1: Health Packages */}
        {activeTab === 'packages' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {HEALTH_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white rounded-2xl border border-brand-borderLight p-6 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="text-lg font-bold font-serif text-brand-navy">
                      {pkg.title}
                    </h3>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-brand-lightAqua text-brand-teal shrink-0">
                      {pkg.testCount} Tests Included
                    </span>
                  </div>

                  <p className="text-xs text-brand-mutedText leading-relaxed mb-4">
                    {pkg.description}
                  </p>

                  <div className="bg-brand-bg rounded-xl p-3 text-xs text-brand-darkText space-y-1 mb-4">
                    <div className="font-semibold text-brand-navy">Recommended For:</div>
                    <div className="text-brand-mutedText">{pkg.recommendedFor}</div>
                    <div className="flex items-center gap-3 pt-1 text-[11px] text-gray-500">
                      <span>• Fasting: {pkg.fastingRequired ? '10-12 hrs required' : 'Not required'}</span>
                      <span>• Reports: Within 24 hours</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold text-brand-navy">₹{pkg.discountedPrice}</span>
                      <span className="text-xs text-gray-400 line-through">₹{pkg.price}</span>
                      <span className="text-xs text-emerald-600 font-semibold">
                        {Math.round(((pkg.price - pkg.discountedPrice!) / pkg.price) * 100)}% OFF
                      </span>
                    </div>
                    <span className="text-[11px] text-gray-400">Free Home Sample Collection</span>
                  </div>

                  <button
                    onClick={() => handleBook(pkg)}
                    className="px-5 py-2.5 rounded-full bg-brand-teal text-white text-xs font-semibold hover:bg-brand-tealDark transition-all shadow-xs"
                  >
                    Book Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Individual Tests */}
        {activeTab === 'tests' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIAGNOSTIC_TESTS.map((test) => (
              <div
                key={test.id}
                className="bg-white rounded-2xl border border-brand-borderLight p-5 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-brand-teal">
                      {test.category}
                    </span>
                    <span className="text-[11px] text-gray-400">
                      Code: {test.code}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-brand-navy mb-2">
                    {test.name}
                  </h3>

                  <p className="text-xs text-brand-mutedText line-clamp-2 mb-4 leading-relaxed">
                    {test.description}
                  </p>

                  <div className="space-y-1 text-xs text-gray-500 py-2.5 px-3 rounded-xl bg-brand-bg mb-4">
                    <div>Sample: <span className="font-medium text-brand-darkText">{test.sampleType}</span></div>
                    <div>Turnaround: <span className="font-medium text-brand-darkText">{test.turnaroundHours} Hours</span></div>
                    <div>Preparation: <span className="font-medium text-brand-darkText">{test.preparationInstructions}</span></div>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-base font-bold text-brand-navy">₹450 - ₹650</span>
                    <span className="text-[10px] text-gray-400 block">Center price comparison</span>
                  </div>

                  <button
                    onClick={() => handleBook(test)}
                    className="px-4 py-2 rounded-full bg-brand-teal text-white text-xs font-semibold hover:bg-brand-tealDark transition-all shadow-xs"
                  >
                    Book Test
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Certified Centers */}
        {activeTab === 'centers' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DIAGNOSTIC_CENTERS.map((center) => (
              <div
                key={center.id}
                className="bg-white rounded-2xl border border-brand-borderLight p-6 shadow-card hover:shadow-card-hover transition-all"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-lg font-bold font-serif text-brand-navy">
                        {center.name}
                      </h3>
                      <span title="Verified Diagnostic Center">
                        <ShieldCheck className="w-4 h-4 text-brand-teal" />
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                      <span>{center.address}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-amber-500 font-bold text-xs bg-amber-50 px-2.5 py-1 rounded-full">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <span>{center.rating.toFixed(1)}</span>
                  </div>
                </div>

                <div className="space-y-2 py-3 border-y border-gray-100 text-xs text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span>Operating Hours: {center.operatingHours}</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-600 font-medium">
                    <Home className="w-3.5 h-3.5" />
                    <span>Home sample collection available across Kolkata</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-brand-mutedText">
                    Phone: {center.phone}
                  </span>
                  <button
                    onClick={() => setActiveTab('tests')}
                    className="px-4 py-2 rounded-full border border-brand-teal text-brand-teal text-xs font-semibold hover:bg-brand-tealLight transition-all"
                  >
                    View Tests & Pricing
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Booking Modal */}
      {selectedItemForBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-150">
            {bookingSuccess ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-serif text-brand-navy">
                  Booking Confirmed!
                </h3>
                <p className="text-sm text-brand-mutedText">
                  Your appointment for {selectedItemForBooking.title || selectedItemForBooking.name} on {bookingDate} has been confirmed.
                </p>
                <span className="text-xs text-brand-teal font-medium block animate-pulse">
                  Redirecting to your Patient Portal...
                </span>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
                  <h3 className="font-bold text-brand-navy">
                    Book Diagnostic Test
                  </h3>
                  <button
                    onClick={() => setSelectedItemForBooking(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="p-3 bg-brand-bg rounded-xl">
                    <div className="text-sm font-bold text-brand-navy">
                      {selectedItemForBooking.title || selectedItemForBooking.name}
                    </div>
                    <div className="text-xs text-brand-teal mt-0.5">
                      Suraksha Diagnostics / Apollo Diagnostics
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                      Collection Mode
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setHomeCollection(true)}
                        className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                          homeCollection
                            ? 'border-brand-teal bg-brand-lightAqua/40 text-brand-navy'
                            : 'border-gray-200 text-gray-600'
                        }`}
                      >
                        <Home className="w-4 h-4 text-brand-teal" />
                        <span>Home Collection</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setHomeCollection(false)}
                        className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                          !homeCollection
                            ? 'border-brand-teal bg-brand-lightAqua/40 text-brand-navy'
                            : 'border-gray-200 text-gray-600'
                        }`}
                      >
                        <FlaskConical className="w-4 h-4 text-brand-teal" />
                        <span>Center Visit</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-mutedText mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-gray-200 text-sm outline-hidden focus:border-brand-teal"
                    />
                  </div>

                  <button
                    onClick={confirmBooking}
                    className="w-full py-3 rounded-full bg-brand-teal hover:bg-brand-tealDark text-white font-medium text-sm transition-all shadow-md active:scale-98"
                  >
                    Confirm Booking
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
