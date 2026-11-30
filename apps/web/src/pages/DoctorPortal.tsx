import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  Calendar, 
  FileText, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  Video, 
  Plus, 
  Save, 
  ShieldCheck, 
  Settings,
  Trash2 
} from 'lucide-react';

export const DoctorPortal: React.FC = () => {
  const { doctorProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'queue' | 'rx-builder' | 'availability' | 'earnings'>('queue');
  const [rxSuccess, setRxSuccess] = useState(false);

  // Availability state
  const [consultFee, setConsultFee] = useState(600);
  const [selectedDays, setSelectedDays] = useState(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']);
  const [timeSlots, setTimeSlots] = useState([
    { start: '09:00 AM', end: '01:00 PM', type: 'ONLINE' },
    { start: '05:00 PM', end: '08:30 PM', type: 'IN_PERSON' },
  ]);

  // Prescription builder state
  const [rxPatientName, setRxPatientName] = useState('Ananya Roy');
  const [rxDiagnosis, setRxDiagnosis] = useState('');
  const [medicines, setMedicines] = useState([
    { name: 'Paracetamol 650mg', dose: '1 tab', freq: '1-0-1', duration: '3 days', instructions: 'After food' },
  ]);
  const [rxAdvice, setRxAdvice] = useState('Drink plenty of warm water. Rest for 2 days.');

  const addMedicine = () => {
    setMedicines([...medicines, { name: '', dose: '', freq: '1-0-1', duration: '5 days', instructions: 'After food' }]);
  };

  const removeMedicine = (idx: number) => {
    setMedicines(medicines.filter((_, i) => i !== idx));
  };

  const handleIssueRx = (e: React.FormEvent) => {
    e.preventDefault();
    setRxSuccess(true);
    setTimeout(() => setRxSuccess(false), 3000);
  };

  return (
    <div className="py-8 bg-brand-bg min-h-screen">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        
        {/* Doctor Header Banner */}
        <div className="bg-white rounded-2xl border border-brand-borderLight p-6 shadow-2xs mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={doctorProfile?.avatarUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200'}
              alt=""
              className="w-16 h-16 rounded-2xl object-cover object-top border-2 border-brand-lightAqua"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold font-serif text-brand-navy">
                  {doctorProfile?.fullName || 'Dr. Arindam Mukherjee'}
                </h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  WBMC Verified
                </span>
              </div>
              <p className="text-xs text-brand-mutedText mt-0.5">
                {doctorProfile?.specialty?.name || 'General Physician'} • Reg No: {doctorProfile?.registrationNumber || 'WBMC/64921'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs bg-brand-lightAqua text-brand-teal font-semibold px-3 py-1.5 rounded-xl">
              Consultation Fee: ₹{consultFee}
            </span>
          </div>
        </div>

        {/* Portal Nav */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('queue')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'queue' ? 'bg-brand-teal text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Today's Appointments Queue (3)
          </button>
          <button
            onClick={() => setActiveTab('rx-builder')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'rx-builder' ? 'bg-brand-teal text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Prescription Generator
          </button>
          <button
            onClick={() => setActiveTab('availability')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'availability' ? 'bg-brand-teal text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Availability & Slots
          </button>
          <button
            onClick={() => setActiveTab('earnings')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'earnings' ? 'bg-brand-teal text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Earnings & Payouts
          </button>
        </div>

        {/* Tab 1: Today's Queue */}
        {activeTab === 'queue' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
                <div className="text-xs text-gray-400 font-bold uppercase">Today's Patients</div>
                <div className="text-2xl font-bold font-serif text-brand-navy mt-1">3 Scheduled</div>
                <span className="text-xs text-emerald-600 font-medium">2 Video Calls, 1 In-Clinic</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
                <div className="text-xs text-gray-400 font-bold uppercase">Completed Consultations</div>
                <div className="text-2xl font-bold font-serif text-brand-navy mt-1">248 Total</div>
                <span className="text-xs text-brand-teal font-medium">Avg Rating: 4.9 ★</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
                <div className="text-xs text-gray-400 font-bold uppercase">Today's Revenue</div>
                <div className="text-2xl font-bold font-serif text-brand-navy mt-1">₹1,800</div>
                <span className="text-xs text-gray-500 font-medium">Net Payout after 10% commission: ₹1,620</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-brand-borderLight overflow-hidden shadow-2xs">
              <div className="p-4 border-b border-gray-100 font-bold text-sm text-brand-navy">
                Patients Waiting in Queue
              </div>
              
              <div className="divide-y divide-gray-100">
                <div className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-emerald-50/40">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-lightAqua text-brand-teal flex items-center justify-center font-bold text-sm">
                      AR
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-brand-navy">Ananya Roy</span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                          Next in Queue
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        Slot: 05:00 PM • Video Consultation • Fever & Sore throat
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveTab('rx-builder')}
                      className="px-4 py-2 rounded-full bg-brand-teal text-white text-xs font-semibold hover:bg-brand-tealDark flex items-center gap-1.5"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Start Video & Rx</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center font-bold text-sm">
                      SK
                    </div>
                    <div>
                      <span className="font-bold text-sm text-brand-navy">Sudipta Karmakar</span>
                      <span className="text-xs text-gray-500 block">
                        Slot: 05:40 PM • Video Consultation • Routine Follow-up
                      </span>
                    </div>
                  </div>

                  <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1.5 rounded-lg">
                    Starts in 40 mins
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Prescription Builder */}
        {activeTab === 'rx-builder' && (
          <div className="bg-white rounded-2xl border border-brand-borderLight p-6 sm:p-8 shadow-2xs">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
              <div>
                <h3 className="font-bold text-xl text-brand-navy font-serif">
                  Clinical Digital Prescription Builder
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Generate compliant, digitally signed prescriptions with automated PDF storage.
                </p>
              </div>
              <span className="text-xs bg-brand-lightAqua text-brand-teal px-3 py-1 rounded-full font-semibold">
                NMC Guideline Compliant
              </span>
            </div>

            {rxSuccess && (
              <div className="p-4 mb-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Prescription issued and stored in patient's vault successfully!</span>
              </div>
            )}

            <form onSubmit={handleIssueRx} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-brand-mutedText mb-1">Patient Name</label>
                  <input
                    type="text"
                    value={rxPatientName}
                    onChange={(e) => setRxPatientName(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-gray-200 text-sm outline-hidden focus:border-brand-teal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brand-mutedText mb-1">Clinical Diagnosis</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Acute Rhinosinusitis / Viral Pharyngitis"
                    value={rxDiagnosis}
                    onChange={(e) => setRxDiagnosis(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-gray-200 text-sm outline-hidden focus:border-brand-teal"
                  />
                </div>
              </div>

              {/* Medicines Table */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-brand-navy">
                    Prescribed Medications (Rx)
                  </label>
                  <button
                    type="button"
                    onClick={addMedicine}
                    className="text-xs text-brand-teal font-semibold flex items-center gap-1 hover:underline"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Medicine</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {medicines.map((med, idx) => (
                    <div key={idx} className="p-3 bg-brand-bg rounded-xl grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                      <div className="sm:col-span-4">
                        <input
                          type="text"
                          required
                          placeholder="Medicine name (e.g. Paracetamol 650mg)"
                          value={med.name}
                          onChange={(e) => {
                            const updated = [...medicines];
                            updated[idx].name = e.target.value;
                            setMedicines(updated);
                          }}
                          className="w-full h-9 px-2.5 rounded-lg border border-gray-200 text-xs outline-hidden focus:border-brand-teal bg-white"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Dosage (1 tab)"
                          value={med.dose}
                          onChange={(e) => {
                            const updated = [...medicines];
                            updated[idx].dose = e.target.value;
                            setMedicines(updated);
                          }}
                          className="w-full h-9 px-2.5 rounded-lg border border-gray-200 text-xs outline-hidden focus:border-brand-teal bg-white"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Freq (1-0-1)"
                          value={med.freq}
                          onChange={(e) => {
                            const updated = [...medicines];
                            updated[idx].freq = e.target.value;
                            setMedicines(updated);
                          }}
                          className="w-full h-9 px-2.5 rounded-lg border border-gray-200 text-xs outline-hidden focus:border-brand-teal bg-white"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Duration (5 days)"
                          value={med.duration}
                          onChange={(e) => {
                            const updated = [...medicines];
                            updated[idx].duration = e.target.value;
                            setMedicines(updated);
                          }}
                          className="w-full h-9 px-2.5 rounded-lg border border-gray-200 text-xs outline-hidden focus:border-brand-teal bg-white"
                        />
                      </div>
                      <div className="sm:col-span-2 flex items-center justify-end">
                        {medicines.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeMedicine(idx)}
                            className="p-1.5 text-red-500 hover:text-red-700"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-mutedText mb-1">
                  General Advice & Precautions
                </label>
                <textarea
                  rows={3}
                  value={rxAdvice}
                  onChange={(e) => setRxAdvice(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-200 text-xs outline-hidden focus:border-brand-teal"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-brand-teal hover:bg-brand-tealDark text-white font-semibold text-sm transition-all shadow-md active:scale-98 flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Issue & Sign Digital Prescription</span>
              </button>
            </form>
          </div>
        )}

        {/* Tab 3: Availability */}
        {activeTab === 'availability' && (
          <div className="bg-white rounded-2xl border border-brand-borderLight p-6 sm:p-8 shadow-2xs space-y-6">
            <h3 className="font-bold text-xl text-brand-navy font-serif">
              Configure Working Hours & Fees
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-brand-mutedText mb-2">Consultation Fee (INR)</label>
                <div className="flex items-center gap-3">
                  <span className="text-xl font-bold text-brand-navy">₹</span>
                  <input
                    type="number"
                    value={consultFee}
                    onChange={(e) => setConsultFee(Number(e.target.value))}
                    className="w-36 h-10 px-3 rounded-xl border border-gray-200 text-sm outline-hidden focus:border-brand-teal"
                  />
                  <span className="text-xs text-gray-500">Per patient consultation</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-mutedText mb-2">Active Working Days</label>
                <div className="flex flex-wrap gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => {
                    const active = selectedDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => {
                          if (active) setSelectedDays(selectedDays.filter((d) => d !== day));
                          else setSelectedDays([...selectedDays, day]);
                        }}
                        className={`w-12 h-10 rounded-xl text-xs font-bold transition-all ${
                          active ? 'bg-brand-teal text-white shadow-xs' : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => alert('Availability schedule saved successfully!')}
                className="py-2.5 px-6 rounded-full bg-brand-teal text-white text-xs font-semibold hover:bg-brand-tealDark"
              >
                Save Schedule
              </button>
            </div>
          </div>
        )}

        {/* Tab 4: Earnings */}
        {activeTab === 'earnings' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
                <span className="text-xs text-gray-400 font-bold uppercase">Total Gross Billings</span>
                <div className="text-2xl font-bold font-serif text-brand-navy mt-1">₹148,800</div>
                <span className="text-xs text-gray-500">Across 248 consultations</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
                <span className="text-xs text-gray-400 font-bold uppercase">Platform Fee (10%)</span>
                <div className="text-2xl font-bold font-serif text-red-600 mt-1">₹14,880</div>
                <span className="text-xs text-gray-500">DocTalk platform maintenance</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
                <span className="text-xs text-gray-400 font-bold uppercase">Net Payout Transferred</span>
                <div className="text-2xl font-bold font-serif text-emerald-600 mt-1">₹133,920</div>
                <span className="text-xs text-emerald-600 font-semibold">Direct to Bank via Razorpay Route</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
