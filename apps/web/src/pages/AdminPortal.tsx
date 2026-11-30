import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  DollarSign, 
  FileCheck, 
  AlertTriangle, 
  Check, 
  X, 
  Settings, 
  History, 
  Activity 
} from 'lucide-react';
import { DOCTORS, DIAGNOSTIC_CENTERS } from '../data/mockData';

export const AdminPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'verifications' | 'financials' | 'audit' | 'settings'>('verifications');
  const [doctorsList, setDoctorsList] = useState(DOCTORS);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  // Verification request item
  const pendingRequests = [
    {
      id: 'req-01',
      type: 'DOCTOR',
      name: 'Dr. Debasish Chakraborty',
      regNumber: 'WBMC/88210',
      qualification: 'MBBS, MD (Pediatrics)',
      council: 'West Bengal Medical Council',
      docUrl: 'Degree_and_WBMC_Registration.pdf',
      submittedAt: 'Today, 11:00 AM',
      status: 'PENDING_AUDIT',
    },
    {
      id: 'req-02',
      type: 'DIAGNOSTIC_CENTER',
      name: 'Medica Clinical Laboratory',
      address: 'EM Bypass, Mukundapur, Kolkata',
      license: 'WB-CL-2024-9182',
      docUrl: 'NABL_Accreditation_Certificate.pdf',
      submittedAt: 'Yesterday, 04:30 PM',
      status: 'PENDING_AUDIT',
    },
  ];

  const auditLogs = [
    { id: 'log-1', actor: 'Admin (admin@doctalk.in)', action: 'DOCTOR_VERIFICATION_APPROVED', target: 'Dr. Arindam Mukherjee (WBMC/64921)', time: '28 Nov 2026, 14:20', ip: '103.21.144.12' },
    { id: 'log-2', actor: 'Admin (admin@doctalk.in)', action: 'COMMISSION_SETTING_UPDATED', target: 'Doctor Commission set to 10%', time: '25 Nov 2026, 10:05', ip: '103.21.144.12' },
    { id: 'log-3', actor: 'System', action: 'RAZORPAY_SETTLEMENT_BATCH', target: '₹148,000 disbursed to 12 Kolkata providers', time: '21 Nov 2026, 23:59', ip: '127.0.0.1' },
    { id: 'log-4', actor: 'Admin (admin@doctalk.in)', action: 'CENTER_VERIFIED', target: 'Suraksha Diagnostics (Salt Lake)', time: '15 Nov 2026, 09:12', ip: '103.21.144.12' },
  ];

  const handleApprove = (name: string) => {
    setActionMessage(`Approved credentials for ${name}! Doctor has been granted Verified Provider status.`);
    setTimeout(() => setActionMessage(null), 4000);
  };

  const handleReject = (name: string) => {
    setActionMessage(`Verification request rejected for ${name}. Action notice sent.`);
    setTimeout(() => setActionMessage(null), 4000);
  };

  return (
    <div className="py-8 bg-brand-bg min-h-screen">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        
        {/* Banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-brand-aqua">
                ADMINISTRATION & COMPLIANCE CONSOLE
              </span>
            </div>
            <h1 className="text-2xl font-bold font-serif mt-1">DocTalk Platform Operations</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              West Bengal & Kolkata Healthcare Marketplace Control Panel
            </p>
          </div>

          <span className="text-xs bg-slate-800 text-gray-300 px-3 py-1.5 rounded-xl border border-slate-700">
            Current Environment: Production Ready
          </span>
        </div>

        {/* Action feedback */}
        {actionMessage && (
          <div className="p-4 mb-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>{actionMessage}</span>
          </div>
        )}

        {/* KPI Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
            <span className="text-xs text-gray-400 font-bold uppercase">Active Patients</span>
            <div className="text-2xl font-bold font-serif text-brand-navy mt-1">8,420</div>
            <span className="text-[11px] text-emerald-600 font-medium">+18% this month</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
            <span className="text-xs text-gray-400 font-bold uppercase">Verified Doctors</span>
            <div className="text-2xl font-bold font-serif text-brand-navy mt-1">142</div>
            <span className="text-[11px] text-brand-teal font-medium">WBMC Checked</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
            <span className="text-xs text-gray-400 font-bold uppercase">Diagnostic Centers</span>
            <div className="text-2xl font-bold font-serif text-brand-navy mt-1">36</div>
            <span className="text-[11px] text-brand-teal font-medium">Kolkata & Howrah</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-brand-borderLight shadow-2xs">
            <span className="text-xs text-gray-400 font-bold uppercase">Platform Revenue</span>
            <div className="text-2xl font-bold font-serif text-brand-navy mt-1">₹482,500</div>
            <span className="text-[11px] text-emerald-600 font-medium">Commission + Fees</span>
          </div>
        </div>

        {/* Nav Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('verifications')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'verifications' ? 'bg-brand-teal text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Pending Verifications ({pendingRequests.length})
          </button>
          <button
            onClick={() => setActiveTab('financials')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'financials' ? 'bg-brand-teal text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Financials & Commissions
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'audit' ? 'bg-brand-teal text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Security Audit Logs
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'settings' ? 'bg-brand-teal text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            System Settings & CMS
          </button>
        </div>

        {/* Tab 1: Verifications */}
        {activeTab === 'verifications' && (
          <div className="space-y-4">
            {pendingRequests.map((req) => (
              <div key={req.id} className="bg-white p-6 rounded-2xl border border-brand-borderLight shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      {req.type}
                    </span>
                    <h3 className="font-bold text-base text-brand-navy">{req.name}</h3>
                  </div>

                  <div className="text-xs text-gray-600 space-y-0.5 mt-1">
                    {req.regNumber && <div>Medical Registration: <span className="font-semibold text-brand-darkText">{req.regNumber} ({req.council})</span></div>}
                    {req.qualification && <div>Qualification: {req.qualification}</div>}
                    {req.license && <div>Clinical Establishment License: {req.license}</div>}
                    <div className="text-[11px] text-gray-400">Submitted: {req.submittedAt}</div>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-xs text-brand-teal font-medium bg-brand-lightAqua/40 px-2.5 py-1 rounded-lg">
                      📎 Document: {req.docUrl}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleApprove(req.name)}
                    className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Approve Provider</span>
                  </button>

                  <button
                    onClick={() => handleReject(req.name)}
                    className="px-4 py-2 rounded-full border border-red-300 text-red-600 hover:bg-red-50 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Financials */}
        {activeTab === 'financials' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-brand-borderLight shadow-2xs space-y-4">
              <h3 className="font-bold text-base text-brand-navy">Platform Fee & Commission Configuration</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-brand-bg rounded-xl">
                  <label className="block text-xs font-semibold text-brand-mutedText mb-1">Doctor Marketplace Commission (%)</label>
                  <div className="flex items-center gap-2">
                    <input type="number" defaultValue={10} className="w-24 h-10 px-3 rounded-lg border border-gray-200 text-sm font-bold bg-white" />
                    <span className="text-xs text-gray-500">% of doctor consultation fee</span>
                  </div>
                </div>

                <div className="p-4 bg-brand-bg rounded-xl">
                  <label className="block text-xs font-semibold text-brand-mutedText mb-1">Platform Booking Convenience Fee (INR)</label>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-brand-navy">₹</span>
                    <input type="number" defaultValue={50} className="w-24 h-10 px-3 rounded-lg border border-gray-200 text-sm font-bold bg-white" />
                    <span className="text-xs text-gray-500">Charged per transaction</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => alert('Platform commission settings saved!')}
                className="px-5 py-2.5 rounded-full bg-brand-teal text-white text-xs font-semibold hover:bg-brand-tealDark"
              >
                Update Financial Settings
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Security Audit Logs */}
        {activeTab === 'audit' && (
          <div className="bg-white rounded-2xl border border-brand-borderLight shadow-2xs overflow-hidden">
            <div className="p-4 border-b border-gray-100 font-bold text-sm text-brand-navy">
              Immutable Activity & Security Audit Trail
            </div>

            <div className="divide-y divide-gray-100">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-brand-teal">{log.action}</span>
                      <span className="text-gray-500">by {log.actor}</span>
                    </div>
                    <div className="text-brand-darkText font-medium mt-0.5">{log.target}</div>
                  </div>
                  <div className="text-right text-gray-400 text-[11px]">
                    <div>{log.time}</div>
                    <div>IP: {log.ip}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Settings */}
        {activeTab === 'settings' && (
          <div className="bg-white p-6 rounded-2xl border border-brand-borderLight shadow-2xs space-y-4">
            <h3 className="font-bold text-base text-brand-navy">Content & Regional Settings</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-brand-mutedText mb-1">Primary Launch Region</label>
                <input type="text" readOnly value="Kolkata & Greater Kolkata Metropolitan Area" className="w-full h-10 px-3 rounded-xl border border-gray-200 text-xs bg-gray-50" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-brand-mutedText mb-1">Telehealth Provider Engine</label>
                <input type="text" readOnly value="Jitsi Meet (Self-Hosted / meet.jit.si with tokenized rooms)" className="w-full h-10 px-3 rounded-xl border border-gray-200 text-xs bg-gray-50" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-brand-mutedText mb-1">Payment Gateway Engine</label>
                <input type="text" readOnly value="Razorpay India (Orders, UPI, Cards, Netbanking & Route Settlements)" className="w-full h-10 px-3 rounded-xl border border-gray-200 text-xs bg-gray-50" />
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
