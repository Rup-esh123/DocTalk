import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Calendar, 
  Video, 
  FileText, 
  FlaskConical, 
  Upload, 
  User, 
  Clock, 
  CheckCircle2, 
  Download, 
  MapPin, 
  ShieldCheck, 
  Plus, 
  ExternalLink,
  HeartPulse,
  Users,
  Shield,
  Trash2,
  Sparkles
} from 'lucide-react';

export const PatientPortal: React.FC = () => {
  const navigate = useNavigate();
  const { user, patientProfile, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'appointments' | 'prescriptions' | 'reports' | 'family'>('dashboard');
  const [videoCallOpen, setVideoCallOpen] = useState(false);
  const [prescriptionModal, setPrescriptionModal] = useState<any | null>(null);
  const [reportModal, setReportModal] = useState<any | null>(null);

  // Family Members State
  const [familyMembers, setFamilyMembers] = useState([
    {
      id: 'fam-1',
      fullName: 'Aarav Roy',
      relationship: 'Son (Child)',
      age: '6 years',
      bloodGroup: 'O+',
      isMinor: true,
      guardianConsent: true,
      medicalNotes: 'Seasonal pollen allergy'
    },
    {
      id: 'fam-2',
      fullName: 'Suniti Roy',
      relationship: 'Mother (Senior Citizen)',
      age: '68 years',
      bloodGroup: 'B+',
      isMinor: false,
      guardianConsent: false,
      medicalNotes: 'Hypertension, takes Telmisartan 40mg'
    }
  ]);

  const [newFamilyName, setNewFamilyName] = useState('');
  const [newFamilyRel, setNewFamilyRel] = useState('Child');
  const [newFamilyAge, setNewFamilyAge] = useState('');
  const [newFamilyBg, setNewFamilyBg] = useState('O+');
  const [showAddFamilyModal, setShowAddFamilyModal] = useState(false);

  const handleAddFamilyMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFamilyName.trim()) return;
    const newMember = {
      id: 'fam-' + Date.now(),
      fullName: newFamilyName.trim(),
      relationship: newFamilyRel,
      age: newFamilyAge.trim() || 'Age unspecified',
      bloodGroup: newFamilyBg,
      isMinor: newFamilyRel.includes('Child'),
      guardianConsent: true,
      medicalNotes: 'No chronic conditions noted'
    };
    setFamilyMembers([...familyMembers, newMember]);
    setNewFamilyName('');
    setNewFamilyAge('');
    setShowAddFamilyModal(false);
  };

  const handleRemoveFamilyMember = (id: string) => {
    setFamilyMembers(familyMembers.filter(m => m.id !== id));
  };

  // Mock patient appointments
  const appointments = [
    {
      id: 'apt-101',
      doctorName: 'Dr. Arindam Mukherjee',
      doctorSpecialty: 'General Physician',
      avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200',
      date: 'Today, 05:00 PM',
      type: 'ONLINE',
      status: 'CONFIRMED',
      meetingRoomId: 'doctalk-kolkata-apt101',
      symptoms: 'Mild fever and sore throat for 2 days',
    },
    {
      id: 'apt-102',
      doctorName: 'Dr. Debolina Sen',
      doctorSpecialty: 'Dermatologist',
      avatarUrl: 'https://images.unsplash.com/photo-1594824813576-90f7a55225bf?auto=format&fit=crop&q=80&w=200',
      date: '15 Dec 2026, 11:30 AM',
      type: 'IN_PERSON',
      status: 'CONFIRMED',
      clinicAddress: 'Salt Lake Care Center, Sector 1, Kolkata',
      symptoms: 'Skin rash and allergy consultation',
    },
  ];

  const prescriptions = [
    {
      id: 'rx-201',
      doctorName: 'Dr. Arindam Mukherjee',
      doctorRegNo: 'WBMC/64921',
      date: '28 Nov 2026',
      diagnosis: 'Acute Viral Upper Respiratory Infection',
      medicines: [
        { name: 'Paracetamol 650mg', dose: '1 tab', freq: '1-0-1 after food', duration: '3 days' },
        { name: 'Levocetirizine 5mg', dose: '1 tab', freq: '0-0-1 at bedtime', duration: '5 days' },
        { name: 'Warm saline gargle', dose: 'Twice daily', freq: '', duration: '5 days' },
      ],
      advice: 'Drink plenty of fluids. Review if fever persists beyond 3 days.',
    },
  ];

  const reports = [
    {
      id: 'rep-301',
      testName: 'Complete Blood Count (CBC)',
      centerName: 'Suraksha Diagnostics (Salt Lake)',
      date: '20 Nov 2026',
      status: 'VERIFIED & READY',
      summary: 'Haemoglobin: 13.2 g/dL (Normal). Platelets: 240,000 /mcL (Normal). WBC: 7,400 (Normal).',
    },
    {
      id: 'rep-302',
      testName: 'Lipid Profile Screen',
      centerName: 'Apollo Diagnostics (Gariahat)',
      date: '10 Oct 2026',
      status: 'VERIFIED & READY',
      summary: 'Total Cholesterol: 185 mg/dL. HDL: 52 mg/dL. Triglycerides: 140 mg/dL.',
    },
  ];

  return (
    <div className="py-8 bg-brand-bg min-h-screen">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        
        {/* Welcome Top Banner */}
        <div className="bg-white rounded-2xl border border-brand-borderLight p-6 shadow-2xs mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={patientProfile?.avatarUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'}
              alt=""
              className="w-16 h-16 rounded-2xl object-cover border-2 border-brand-lightAqua"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold font-serif text-brand-navy">
                  Welcome, {patientProfile?.fullName || 'Patient'}
                </h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
                  Verified Patient
                </span>
              </div>
              <p className="text-xs text-brand-mutedText mt-0.5">
                City: {patientProfile?.city || 'Kolkata'} • Blood Group: {patientProfile?.bloodGroup || 'O+'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 bg-brand-bg px-3 py-1.5 rounded-xl border border-gray-200">
              Emergency Contact: {patientProfile?.emergencyContactPhone || '+91 98301 23456'}
            </span>
          </div>
        </div>

        {/* Portal Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'dashboard'
                ? 'bg-brand-teal text-white shadow-xs'
                : 'bg-white text-brand-darkText border border-gray-200 hover:border-brand-teal'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('appointments')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'appointments'
                ? 'bg-brand-teal text-white shadow-xs'
                : 'bg-white text-brand-darkText border border-gray-200 hover:border-brand-teal'
            }`}
          >
            My Appointments ({appointments.length})
          </button>
          <button
            onClick={() => setActiveTab('prescriptions')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'prescriptions'
                ? 'bg-brand-teal text-white shadow-xs'
                : 'bg-white text-brand-darkText border border-gray-200 hover:border-brand-teal'
            }`}
          >
            Prescriptions ({prescriptions.length})
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'reports'
                ? 'bg-brand-teal text-white shadow-xs'
                : 'bg-white text-brand-darkText border border-gray-200 hover:border-brand-teal'
            }`}
          >
            Diagnostic Reports ({reports.length})
          </button>
          <button
            onClick={() => setActiveTab('family')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'family'
                ? 'bg-brand-teal text-white shadow-xs'
                : 'bg-white text-brand-darkText border border-gray-200 hover:border-brand-teal'
            }`}
          >
            Family Members ({familyMembers.length})
          </button>
        </div>

        {/* Tab 1: Dashboard Overview */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">

            {/* Profile Completion Status Widget */}
            <div className="bg-white rounded-2xl border border-brand-teal/30 p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#D1F5FF] text-[#00A896] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-[#102A4C]">
                      Health Profile Completion: 100%
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      All 7 Steps Complete
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Personal, Address, Allergies, Emergency Contact, Medical History & Consents are up to date.
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate('/patient/onboarding')}
                className="px-4 py-2 rounded-xl border border-[#00A896] text-[#00A896] hover:bg-[#00A896] hover:text-white text-xs font-semibold transition-all shrink-0"
              >
                Update Health Profile →
              </button>
            </div>
            
            {/* Urgent / Upcoming Consultation Card */}
            <div className="bg-gradient-to-r from-brand-lightAqua/60 to-white rounded-2xl border-2 border-brand-teal/40 p-6 shadow-card">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-teal text-white flex items-center justify-center shrink-0">
                    <Video className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                      Next Upcoming Video Consultation
                    </span>
                    <h3 className="text-lg font-bold text-brand-navy mt-0.5">
                      {appointments[0].doctorName} ({appointments[0].doctorSpecialty})
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-gray-600 mt-1">
                      <span className="flex items-center gap-1 font-semibold text-brand-darkText">
                        <Clock className="w-3.5 h-3.5 text-brand-teal" />
                        {appointments[0].date}
                      </span>
                      <span>• Symptom: {appointments[0].symptoms}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setVideoCallOpen(true)}
                  className="px-6 py-3 rounded-full bg-brand-teal hover:bg-brand-tealDark text-white font-semibold text-sm flex items-center gap-2 transition-all shadow-md active:scale-95"
                >
                  <Video className="w-4 h-4" />
                  <span>Join Video Consultation</span>
                </button>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
                <div className="text-xs font-semibold text-brand-mutedText uppercase">Active Bookings</div>
                <div className="text-2xl font-bold font-serif text-brand-navy mt-1">2 Appointments</div>
                <span className="text-[11px] text-brand-teal font-medium">1 Online, 1 In-Clinic</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
                <div className="text-xs font-semibold text-brand-mutedText uppercase">Prescriptions on File</div>
                <div className="text-2xl font-bold font-serif text-brand-navy mt-1">1 Digital Rx</div>
                <span className="text-[11px] text-emerald-600 font-medium">Digitally Signed & Verified</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
                <div className="text-xs font-semibold text-brand-mutedText uppercase">Diagnostic Reports</div>
                <div className="text-2xl font-bold font-serif text-brand-navy mt-1">2 Certified Reports</div>
                <span className="text-[11px] text-brand-teal font-medium">Suraksha & Apollo Labs</span>
              </div>
            </div>

            {/* Recent Prescriptions & Reports side by side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Prescriptions preview */}
              <div className="bg-white rounded-2xl border border-brand-borderLight p-5 shadow-2xs">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
                  <h3 className="font-bold text-base text-brand-navy flex items-center gap-2">
                    <FileText className="w-4 h-4 text-brand-teal" />
                    <span>Recent Prescriptions</span>
                  </h3>
                  <button onClick={() => setActiveTab('prescriptions')} className="text-xs text-brand-teal font-semibold hover:underline">
                    View All
                  </button>
                </div>

                {prescriptions.map((p) => (
                  <div key={p.id} className="p-3.5 rounded-xl bg-brand-bg flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-brand-navy">{p.doctorName}</div>
                      <div className="text-[11px] text-gray-500">{p.diagnosis} • {p.date}</div>
                    </div>
                    <button
                      onClick={() => setPrescriptionModal(p)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-brand-teal hover:border-brand-teal"
                    >
                      View Rx
                    </button>
                  </div>
                ))}
              </div>

              {/* Reports preview */}
              <div className="bg-white rounded-2xl border border-brand-borderLight p-5 shadow-2xs">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
                  <h3 className="font-bold text-base text-brand-navy flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-brand-teal" />
                    <span>Recent Diagnostic Reports</span>
                  </h3>
                  <button onClick={() => setActiveTab('reports')} className="text-xs text-brand-teal font-semibold hover:underline">
                    View All
                  </button>
                </div>

                {reports.map((r) => (
                  <div key={r.id} className="p-3.5 rounded-xl bg-brand-bg flex items-center justify-between mb-2 last:mb-0">
                    <div>
                      <div className="text-xs font-bold text-brand-navy">{r.testName}</div>
                      <div className="text-[11px] text-gray-500">{r.centerName} • {r.date}</div>
                    </div>
                    <button
                      onClick={() => setReportModal(r)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-brand-teal hover:border-brand-teal"
                    >
                      View Report
                    </button>
                  </div>
                ))}
              </div>

            </div>

          </div>
        )}

        {/* Tab 2: Appointments */}
        {activeTab === 'appointments' && (
          <div className="space-y-4">
            {appointments.map((apt) => (
              <div key={apt.id} className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img src={apt.avatarUrl} alt="" className="w-14 h-14 rounded-xl object-cover" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-base text-brand-navy">{apt.doctorName}</h4>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                        {apt.status}
                      </span>
                    </div>
                    <span className="text-xs text-brand-teal font-medium block">{apt.doctorSpecialty}</span>
                    <span className="text-xs text-gray-500 block mt-0.5">{apt.date} • {apt.type === 'ONLINE' ? 'Video Call' : apt.clinicAddress}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {apt.type === 'ONLINE' ? (
                    <button
                      onClick={() => setVideoCallOpen(true)}
                      className="px-4 py-2 rounded-full bg-brand-teal text-white text-xs font-semibold hover:bg-brand-tealDark transition-all flex items-center gap-1.5"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Start Video Call</span>
                    </button>
                  ) : (
                    <span className="text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                      In-Person Visit
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Prescriptions */}
        {activeTab === 'prescriptions' && (
          <div className="space-y-4">
            {prescriptions.map((p) => (
              <div key={p.id} className="bg-white p-6 rounded-2xl border border-brand-borderLight shadow-2xs space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-brand-navy">{p.doctorName}</h3>
                    <span className="text-xs text-gray-500">Reg No: {p.doctorRegNo} • Date: {p.date}</span>
                    <div className="text-xs font-semibold text-brand-teal mt-1">Diagnosis: {p.diagnosis}</div>
                  </div>
                  <button
                    onClick={() => setPrescriptionModal(p)}
                    className="px-4 py-2 rounded-full border border-brand-teal text-brand-teal text-xs font-semibold hover:bg-brand-tealLight flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </button>
                </div>

                <div className="bg-brand-bg rounded-xl p-4">
                  <div className="text-xs font-bold text-brand-navy mb-2">Prescribed Medicines:</div>
                  <div className="space-y-2">
                    {p.medicines.map((m, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-gray-100 last:border-b-0">
                        <span className="font-semibold text-brand-darkText">{m.name}</span>
                        <span className="text-gray-500">{m.dose} • {m.freq} ({m.duration})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 5: Family Members */}
        {activeTab === 'family' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
              <div>
                <h3 className="text-base font-bold text-brand-navy">Family Healthcare Profiles</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Manage medical records, appointments, and guardian authorizations for family dependents.
                </p>
              </div>
              <button
                onClick={() => setShowAddFamilyModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-teal hover:bg-brand-tealDark text-white text-xs font-semibold shadow-xs transition-all shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Family Member</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {familyMembers.map((member) => (
                <div key={member.id} className="bg-white p-5 rounded-2xl border border-gray-200/90 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-[#D1F5FF] text-[#00A896] flex items-center justify-center font-bold text-xs">
                          {member.fullName[0]}
                        </span>
                        <div>
                          <h4 className="font-bold text-sm text-[#102A4C]">{member.fullName}</h4>
                          <span className="text-[11px] text-gray-500">{member.relationship} • {member.age}</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#00A896] bg-[#EBF8FF] px-2.5 py-0.5 rounded-full border border-cyan-100">
                        {member.bloodGroup}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs text-gray-600 bg-gray-50 p-3 rounded-xl mb-4">
                      {member.isMinor && (
                        <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Guardian consent authorized by parent</span>
                        </div>
                      )}
                      <div>
                        <span className="text-gray-400">Medical Notes:</span> {member.medicalNotes}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <button
                      onClick={() => navigate('/doctors')}
                      className="text-xs font-semibold text-[#00A896] hover:underline"
                    >
                      Book for {member.fullName.split(' ')[0]} →
                    </button>
                    <button
                      onClick={() => handleRemoveFamilyMember(member.id)}
                      className="text-gray-400 hover:text-red-500 text-xs flex items-center gap-1 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Family Member Modal */}
            {showAddFamilyModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
                <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
                  <h3 className="text-lg font-bold font-serif text-[#102A4C] mb-1">Add Family Member</h3>
                  <p className="text-xs text-gray-500 mb-4">Enter dependent information to manage bookings & records</p>
                  
                  <form onSubmit={handleAddFamilyMember} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#152C49] mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={newFamilyName}
                        onChange={e => setNewFamilyName(e.target.value)}
                        placeholder="e.g. Maya Roy"
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs text-[#152C49]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#152C49] mb-1">Relationship</label>
                        <select
                          value={newFamilyRel}
                          onChange={e => setNewFamilyRel(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-[#152C49] bg-white"
                        >
                          <option value="Child (Son/Daughter)">Child</option>
                          <option value="Spouse">Spouse</option>
                          <option value="Parent (Mother/Father)">Parent</option>
                          <option value="Sibling">Sibling</option>
                          <option value="Other Dependent">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#152C49] mb-1">Blood Group</label>
                        <select
                          value={newFamilyBg}
                          onChange={e => setNewFamilyBg(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-[#152C49] bg-white"
                        >
                          {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                            <option key={bg} value={bg}>{bg}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#152C49] mb-1">Age / Date of Birth</label>
                      <input
                        type="text"
                        value={newFamilyAge}
                        onChange={e => setNewFamilyAge(e.target.value)}
                        placeholder="e.g. 8 years or 2016-04-12"
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs text-[#152C49]"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
                      <button
                        type="button"
                        onClick={() => setShowAddFamilyModal(false)}
                        className="px-4 py-2 rounded-full border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-full bg-brand-teal text-white text-xs font-semibold hover:bg-brand-tealDark"
                      >
                        Save Profile
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Jitsi Video Consultation Modal */}
      {videoCallOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="bg-slate-900 rounded-3xl max-w-4xl w-full h-[600px] flex flex-col overflow-hidden shadow-2xl relative border border-slate-700">
            
            {/* Call Header */}
            <div className="bg-slate-800 px-6 py-3.5 flex items-center justify-between border-b border-slate-700">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-sm font-semibold text-white">
                  Live Encrypted Telehealth Room: Dr. Arindam Mukherjee & Ananya Roy
                </span>
              </div>
              <button
                onClick={() => setVideoCallOpen(false)}
                className="px-3 py-1 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
              >
                End Call
              </button>
            </div>

            {/* Video Canvas Simulation */}
            <div className="flex-1 bg-slate-950 flex flex-col items-center justify-center relative p-6">
              
              {/* Doctor Video Box */}
              <div className="relative w-full max-w-md aspect-video bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-slate-700 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600"
                  alt="Doctor"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-black/60 px-2.5 py-1 rounded-md text-xs text-white">
                  Dr. Arindam Mukherjee (Online)
                </div>
              </div>

              {/* Patient PiP Video */}
              <div className="absolute bottom-6 right-6 w-36 aspect-video bg-slate-800 rounded-xl overflow-hidden border-2 border-brand-teal shadow-md">
                <img
                  src={patientProfile?.avatarUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'}
                  alt="Patient"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-1 left-1 bg-black/60 px-1.5 py-0.5 rounded text-[10px] text-white">
                  You
                </div>
              </div>

            </div>

            {/* Call Controls Bar */}
            <div className="bg-slate-800 py-3 px-6 flex items-center justify-center gap-4 border-t border-slate-700 text-white text-xs">
              <span className="bg-slate-700 px-3 py-1 rounded-full">Audio: Connected (HD)</span>
              <span className="bg-slate-700 px-3 py-1 rounded-full">Encrypted Telehealth Stream</span>
              <span className="bg-emerald-900/60 text-emerald-400 px-3 py-1 rounded-full font-medium">Recording: Disabled by Default</span>
            </div>

          </div>
        </div>
      )}

      {/* Prescription PDF Modal */}
      {prescriptionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <h3 className="font-bold text-brand-navy">Official Medical Prescription</h3>
              <button onClick={() => setPrescriptionModal(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <div className="p-4 border-2 border-dashed border-gray-200 rounded-xl space-y-4">
              <div className="flex justify-between text-xs pb-3 border-b border-gray-100">
                <div>
                  <div className="font-bold text-brand-navy text-sm">{prescriptionModal.doctorName}</div>
                  <div className="text-gray-500">Reg: {prescriptionModal.doctorRegNo} (WBMC)</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-brand-teal">DocTalk Health</div>
                  <div className="text-gray-400">{prescriptionModal.date}</div>
                </div>
              </div>

              <div className="text-xs">
                <span className="font-bold text-gray-700">Patient: </span>
                <span>{patientProfile?.fullName} (Age: 32, Female)</span>
              </div>

              <div className="text-xs">
                <span className="font-bold text-gray-700">Diagnosis: </span>
                <span className="text-brand-navy font-semibold">{prescriptionModal.diagnosis}</span>
              </div>

              <div className="space-y-2 py-2">
                <div className="text-xs font-bold text-brand-navy">Rx (Medicines):</div>
                {prescriptionModal.medicines.map((m: any, i: number) => (
                  <div key={i} className="text-xs bg-gray-50 p-2 rounded-lg flex justify-between">
                    <span className="font-semibold text-gray-800">{m.name}</span>
                    <span className="text-gray-600">{m.dose} • {m.freq} ({m.duration})</span>
                  </div>
                ))}
              </div>

              <div className="text-xs text-gray-600 bg-brand-lightAqua/40 p-2.5 rounded-lg">
                <span className="font-semibold">Advice: </span>{prescriptionModal.advice}
              </div>

              <div className="pt-2 text-[10px] text-gray-400 text-center">
                Digitally generated and cryptographically signed pursuant to NMC Telemedicine Practice Guidelines.
              </div>
            </div>

            <button
              onClick={() => { alert('Downloading prescription PDF...'); setPrescriptionModal(null); }}
              className="w-full mt-4 py-2.5 rounded-full bg-brand-teal text-white text-xs font-semibold hover:bg-brand-tealDark"
            >
              Download PDF Prescription
            </button>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {reportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <h3 className="font-bold text-brand-navy">Diagnostic Lab Report</h3>
              <button onClick={() => setReportModal(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <div className="p-4 border-2 border-dashed border-gray-200 rounded-xl space-y-3 text-xs">
              <div className="flex justify-between pb-2 border-b border-gray-100">
                <div>
                  <div className="font-bold text-brand-navy">{reportModal.centerName}</div>
                  <div className="text-gray-500">NABL Accredited Laboratory</div>
                </div>
                <div className="text-right text-gray-400">{reportModal.date}</div>
              </div>

              <div>
                <span className="font-bold text-gray-700">Patient: </span>{patientProfile?.fullName}
              </div>
              <div>
                <span className="font-bold text-gray-700">Investigation: </span>
                <span className="font-semibold text-brand-teal">{reportModal.testName}</span>
              </div>

              <div className="p-3 bg-brand-bg rounded-lg">
                <span className="font-bold block text-brand-navy mb-1">Findings / Values:</span>
                <p className="text-gray-700 leading-relaxed">{reportModal.summary}</p>
              </div>

              <div className="text-[10px] text-emerald-700 bg-emerald-50 p-2 rounded text-center font-medium">
                Verified by Pathologist & Electronically Signed.
              </div>
            </div>

            <button
              onClick={() => { alert('Downloading certified lab report...'); setReportModal(null); }}
              className="w-full mt-4 py-2.5 rounded-full bg-brand-teal text-white text-xs font-semibold hover:bg-brand-tealDark"
            >
              Download Verified Report PDF
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
