import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Building2, 
  FlaskConical, 
  Upload, 
  Home, 
  CheckCircle2, 
  DollarSign, 
  Clock, 
  Plus, 
  ShieldCheck,
  Search
} from 'lucide-react';
import { DIAGNOSTIC_TESTS } from '../data/mockData';

export const DiagnosticCenterPortal: React.FC = () => {
  const { centerProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'bookings' | 'catalog' | 'upload' | 'settlements'>('bookings');
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const bookings = [
    {
      id: 'db-501',
      patientName: 'Ananya Roy',
      testName: 'Comprehensive Full Body Checkup (64 Parameters)',
      type: 'HOME_COLLECTION',
      address: 'Salt Lake Sector 2, Kolkata - 700091',
      date: 'Tomorrow, 07:30 AM',
      status: 'DISPATCHED_TECHNICIAN',
      amount: 1499,
    },
    {
      id: 'db-502',
      patientName: 'Ritwik Sen',
      testName: 'Thyroid Profile Screen (T3, T4, TSH)',
      type: 'CENTER_VISIT',
      date: 'Tomorrow, 09:00 AM',
      status: 'CONFIRMED',
      amount: 550,
    },
  ];

  const handleUploadReport = (e: React.FormEvent) => {
    e.preventDefault();
    setUploadSuccess(true);
    setTimeout(() => setUploadSuccess(false), 3000);
  };

  return (
    <div className="py-8 bg-brand-bg min-h-screen">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        
        {/* Banner */}
        <div className="bg-white rounded-2xl border border-brand-borderLight p-6 shadow-2xs mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-brand-lightAqua text-brand-teal flex items-center justify-center font-bold text-2xl">
              <FlaskConical className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold font-serif text-brand-navy">
                  {centerProfile?.name || 'Suraksha Diagnostics (Salt Lake)'}
                </h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  NABL & WB Verified
                </span>
              </div>
              <p className="text-xs text-brand-mutedText mt-0.5">
                {centerProfile?.address || 'DD 18/1, Salt Lake Sector 1, Kolkata - 700064'} • Ph: +91 33 6619 1000
              </p>
            </div>
          </div>

          <span className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 font-semibold">
            Home Sample Dispatch Active
          </span>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'bookings' ? 'bg-brand-teal text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Today's Sample Collections (2)
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'upload' ? 'bg-brand-teal text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Upload Patient Reports
          </button>
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'catalog' ? 'bg-brand-teal text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Test Catalog & Pricing
          </button>
          <button
            onClick={() => setActiveTab('settlements')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'settlements' ? 'bg-brand-teal text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Revenue & Settlements
          </button>
        </div>

        {/* Tab 1: Bookings */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-base text-brand-navy">{b.patientName}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 font-semibold">
                      {b.type === 'HOME_COLLECTION' ? 'Doorstep Collection' : 'Center Visit'}
                    </span>
                  </div>
                  <span className="text-xs text-brand-teal font-semibold block mt-0.5">{b.testName}</span>
                  <div className="text-xs text-gray-500 mt-1">
                    Slot: {b.date} {b.address && `• Address: ${b.address}`}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-brand-navy">₹{b.amount}</span>
                  <button
                    onClick={() => setActiveTab('upload')}
                    className="px-4 py-2 rounded-full bg-brand-teal text-white text-xs font-semibold hover:bg-brand-tealDark"
                  >
                    Upload Report
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Upload */}
        {activeTab === 'upload' && (
          <div className="bg-white rounded-2xl border border-brand-borderLight p-6 sm:p-8 shadow-2xs max-w-xl">
            <h3 className="font-bold text-xl text-brand-navy font-serif mb-1">
              Secure Diagnostic Report Upload
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              Reports are stored in private Supabase buckets with cryptographic SHA-256 signatures.
            </p>

            {uploadSuccess && (
              <div className="p-4 mb-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Report uploaded! Patient notified via SMS & Email with secure signed URL.</span>
              </div>
            )}

            <form onSubmit={handleUploadReport} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-brand-mutedText mb-1">Select Patient Booking</label>
                <select className="w-full h-10 px-3 rounded-xl border border-gray-200 text-sm outline-hidden focus:border-brand-teal bg-white">
                  <option>Booking #db-501 — Ananya Roy (Full Body Checkup)</option>
                  <option>Booking #db-502 — Ritwik Sen (Thyroid Profile)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-mutedText mb-1">Diagnostic Report PDF</label>
                <div className="border-2 border-dashed border-gray-200 hover:border-brand-teal rounded-xl p-6 text-center cursor-pointer bg-brand-bg/50">
                  <Upload className="w-8 h-8 text-brand-teal mx-auto mb-2" />
                  <span className="text-xs font-semibold text-brand-navy block">Click to upload report PDF</span>
                  <span className="text-[10px] text-gray-400">PDF, JPG up to 10MB</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-mutedText mb-1">Pathologist Findings Note</label>
                <textarea rows={3} placeholder="Key findings, reference ranges, or doctor notes..." className="w-full p-3 rounded-xl border border-gray-200 text-xs outline-hidden focus:border-brand-teal" />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-brand-teal text-white text-xs font-semibold hover:bg-brand-tealDark"
              >
                Upload & Notify Patient
              </button>
            </form>
          </div>
        )}

        {/* Tab 3: Catalog */}
        {activeTab === 'catalog' && (
          <div className="bg-white rounded-2xl border border-brand-borderLight p-6 shadow-2xs">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
              <h3 className="font-bold text-lg text-brand-navy">Available Test Catalog</h3>
              <button onClick={() => alert('New test added to catalog!')} className="px-3.5 py-1.5 rounded-full bg-brand-teal text-white text-xs font-semibold">
                + Add Custom Test
              </button>
            </div>

            <div className="divide-y divide-gray-100">
              {DIAGNOSTIC_TESTS.map((t) => (
                <div key={t.id} className="py-3 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-brand-navy">{t.name}</span>
                    <span className="text-[11px] text-gray-500 block">Sample: {t.sampleType} • Turnaround: {t.turnaroundHours}h</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-brand-teal">₹450</span>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Available</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Settlements */}
        {activeTab === 'settlements' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
              <span className="text-xs text-gray-400 font-bold uppercase">Total Bookings Fulfilled</span>
              <div className="text-2xl font-bold font-serif text-brand-navy mt-1">1,240 Tests</div>
              <span className="text-xs text-gray-500">Gross: ₹1,480,000</span>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
              <span className="text-xs text-gray-400 font-bold uppercase">Pending Payout</span>
              <div className="text-2xl font-bold font-serif text-amber-600 mt-1">₹34,500</div>
              <span className="text-xs text-gray-500">Scheduled for Friday settlement</span>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
              <span className="text-xs text-gray-400 font-bold uppercase">Total Disbursed</span>
              <div className="text-2xl font-bold font-serif text-emerald-600 mt-1">₹1,332,000</div>
              <span className="text-xs text-emerald-600 font-semibold">Processed via Razorpay Route</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
