import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  MapPin, 
  HeartPulse, 
  PhoneCall, 
  History, 
  Upload, 
  CheckCircle, 
  ShieldCheck, 
  ArrowLeft, 
  ArrowRight, 
  Plus, 
  Trash2, 
  AlertCircle,
  FileText,
  Lock,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { 
  personalInfoSchema, 
  patientAddressSchema, 
  medicalInfoSchema, 
  emergencyContactSchema, 
  medicalHistorySchema, 
  consentSchema 
} from '@doctalk/shared-types';

interface OnboardingFormState {
  // Step 1
  fullName: string;
  dateOfBirth: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  avatarUrl: string;
  preferredLanguage: string;
  accessibilityRequirements: string;

  // Step 2
  country: string;
  state: string;
  city: string;
  pincode: string;
  fullAddress: string;
  landmark: string;

  // Step 3
  bloodGroup: string;
  allergies: Array<{ allergen: string; severity: 'MILD' | 'MODERATE' | 'SEVERE'; reaction?: string }>;
  medications: Array<{ name: string; dosage?: string; isOngoing: boolean }>;
  surgeries: Array<{ procedure: string; surgeryYear?: number; notes?: string }>;

  // Step 4
  emergencyName: string;
  emergencyRelationship: string;
  emergencyPhone: string;
  emergencySecondaryPhone: string;

  // Step 5
  chronicConditions: string[];
  pastIllnesses: string[];
  hospitalizations: string;
  ongoingTreatments: string;
  familyMedicalHistory: string;
  lifestyleNotes: string;

  // Step 6
  documents: Array<{
    documentType: 'PREVIOUS_PRESCRIPTION' | 'DIAGNOSTIC_REPORT' | 'DISCHARGE_SUMMARY' | 'VACCINATION' | 'OTHER';
    title: string;
    fileUrl: string;
    fileName: string;
    fileSizeBytes: number;
    mimeType: string;
  }>;

  // Step 7
  shareWithConsultingDoctors: boolean;
  shareWithDiagnosticCenters: boolean;
  receiveHealthReminders: boolean;
  agreedToDataPolicy: boolean;
}

const STEPS = [
  { id: 1, title: 'Personal Info', icon: User, desc: 'Basic identification & language' },
  { id: 2, title: 'Address', icon: MapPin, desc: 'Location & PIN code' },
  { id: 3, title: 'Medical Info', icon: HeartPulse, desc: 'Blood group, allergies & medications' },
  { id: 4, title: 'Emergency', icon: PhoneCall, desc: 'Trusted primary contact' },
  { id: 5, title: 'History', icon: History, desc: 'Past illnesses & family conditions' },
  { id: 6, title: 'Documents', icon: Upload, desc: 'Prescriptions & medical reports' },
  { id: 7, title: 'Consent', icon: CheckCircle, desc: 'Review & privacy authorization' },
];

const COMMON_CHRONIC_CONDITIONS = [
  'Diabetes Type 2',
  'Hypertension (High BP)',
  'Asthma / Respiratory',
  'Thyroid Disorder',
  'Cardiac Condition',
  'High Cholesterol',
  'Arthritis',
  'Migraine',
];

export const PatientOnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, patientProfile } = useAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  // Initial State from LocalStorage or Patient Profile
  const [formData, setFormData] = useState<OnboardingFormState>(() => {
    const saved = localStorage.getItem('doctalk_onboarding_draft');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return {
      fullName: patientProfile?.fullName || 'Ananya Roy',
      dateOfBirth: patientProfile?.dateOfBirth ? patientProfile.dateOfBirth.substring(0, 10) : '1994-08-14',
      gender: (patientProfile?.gender as any) || 'FEMALE',
      avatarUrl: patientProfile?.avatarUrl || '',
      preferredLanguage: 'English',
      accessibilityRequirements: '',

      country: 'India',
      state: 'West Bengal',
      city: patientProfile?.city || 'Kolkata',
      pincode: '700091',
      fullAddress: patientProfile?.address || 'Salt Lake, Sector 2, Kolkata',
      landmark: 'Near City Centre 1',

      bloodGroup: patientProfile?.bloodGroup || 'O+',
      allergies: [
        { allergen: 'Penicillin', severity: 'SEVERE', reaction: 'Skin rash and hives' }
      ],
      medications: [
        { name: 'Cetirizine 10mg', dosage: '1 tab at bedtime as needed', isOngoing: true }
      ],
      surgeries: [],

      emergencyName: patientProfile?.emergencyContactName || 'Debraj Roy',
      emergencyRelationship: 'Spouse',
      emergencyPhone: patientProfile?.emergencyContactPhone || '+91 98301 23456',
      emergencySecondaryPhone: '',

      chronicConditions: ['Asthma / Respiratory'],
      pastIllnesses: ['Pneumonia in 2019'],
      hospitalizations: '',
      ongoingTreatments: '',
      familyMedicalHistory: 'Father has Type 2 Diabetes',
      lifestyleNotes: 'Non-smoker, exercises 3 times a week',

      documents: [
        {
          documentType: 'PREVIOUS_PRESCRIPTION',
          title: 'Dr. Mukherjee General Physician Prescription',
          fileName: 'rx_dr_mukherjee_nov2026.pdf',
          fileUrl: 'https://storage.supabase.co/v1/object/sign/medical-vault/doc-sample-1.pdf?token=sec_demo&expires=1796136000',
          fileSizeBytes: 245000,
          mimeType: 'application/pdf',
        }
      ],

      shareWithConsultingDoctors: true,
      shareWithDiagnosticCenters: true,
      receiveHealthReminders: true,
      agreedToDataPolicy: true,
    };
  });

  // Local state for temporary inputs in steps
  const [newAllergen, setNewAllergen] = useState('');
  const [newSeverity, setNewSeverity] = useState<'MILD' | 'MODERATE' | 'SEVERE'>('MODERATE');
  const [newMedName, setNewMedName] = useState('');
  const [newMedDose, setNewMedDose] = useState('');
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocType, setNewDocType] = useState<'PREVIOUS_PRESCRIPTION' | 'DIAGNOSTIC_REPORT' | 'DISCHARGE_SUMMARY' | 'VACCINATION' | 'OTHER'>('DIAGNOSTIC_REPORT');

  // Auto-save draft on changes
  useEffect(() => {
    localStorage.setItem('doctalk_onboarding_draft', JSON.stringify(formData));
  }, [formData]);

  const validateStep = (stepNumber: number): boolean => {
    setErrors({});
    let result: any;

    if (stepNumber === 1) {
      result = personalInfoSchema.safeParse({
        fullName: formData.fullName,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        avatarUrl: formData.avatarUrl,
        preferredLanguage: formData.preferredLanguage,
        accessibilityRequirements: formData.accessibilityRequirements,
      });
    } else if (stepNumber === 2) {
      result = patientAddressSchema.safeParse({
        country: formData.country,
        state: formData.state,
        city: formData.city,
        pincode: formData.pincode,
        fullAddress: formData.fullAddress,
        landmark: formData.landmark,
      });
    } else if (stepNumber === 3) {
      result = medicalInfoSchema.safeParse({
        bloodGroup: formData.bloodGroup || undefined,
        allergies: formData.allergies,
        medications: formData.medications,
        surgeries: formData.surgeries,
      });
    } else if (stepNumber === 4) {
      result = emergencyContactSchema.safeParse({
        name: formData.emergencyName,
        relationship: formData.emergencyRelationship,
        phone: formData.emergencyPhone,
        secondaryPhone: formData.emergencySecondaryPhone,
      });
    } else if (stepNumber === 5) {
      result = medicalHistorySchema.safeParse({
        pastIllnesses: formData.pastIllnesses,
        hospitalizations: formData.hospitalizations,
        ongoingTreatments: formData.ongoingTreatments,
        familyMedicalHistory: formData.familyMedicalHistory,
        chronicConditions: formData.chronicConditions,
        lifestyleNotes: formData.lifestyleNotes,
      });
    } else if (stepNumber === 6) {
      // Step 6 documents are optional
      return true;
    } else if (stepNumber === 7) {
      result = consentSchema.safeParse({
        shareWithConsultingDoctors: formData.shareWithConsultingDoctors,
        shareWithDiagnosticCenters: formData.shareWithDiagnosticCenters,
        receiveHealthReminders: formData.receiveHealthReminders,
        agreedToDataPolicy: formData.agreedToDataPolicy,
      });
    }

    if (result && !result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err: any) => {
        fieldErrors[err.path.join('.')] = err.message;
      });
      setErrors(fieldErrors);
      return false;
    }

    return true;
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) {
      window.scrollTo({ top: 180, behavior: 'smooth' });
      return;
    }

    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }

    setSaveSuccessMsg(`Step ${currentStep} progress saved!`);
    setTimeout(() => setSaveSuccessMsg(''), 2500);

    if (currentStep < 7) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    } else {
      handleFinalComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handleFinalComplete = () => {
    setIsSubmitting(true);

    setTimeout(() => {
      // Mark onboarding completed in localStorage
      localStorage.setItem('doctalk_patient_onboarded', 'true');
      const updatedProfile = {
        ...(patientProfile || {}),
        fullName: formData.fullName,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        bloodGroup: formData.bloodGroup,
        address: formData.fullAddress,
        city: formData.city,
        onboardingCompleted: true,
        currentOnboardingStep: 7,
        profileCompletionPercentage: 100,
        allergies: formData.allergies.map(a => a.allergen),
        emergencyContactName: formData.emergencyName,
        emergencyContactPhone: formData.emergencyPhone,
      };
      localStorage.setItem('doctalk_patient', JSON.stringify(updatedProfile));
      localStorage.removeItem('doctalk_onboarding_draft');

      setIsSubmitting(false);
      navigate('/patient');
    }, 700);
  };

  // Add Item Helpers
  const addAllergy = () => {
    if (!newAllergen.trim()) return;
    setFormData({
      ...formData,
      allergies: [...formData.allergies, { allergen: newAllergen.trim(), severity: newSeverity }],
    });
    setNewAllergen('');
  };

  const removeAllergy = (idx: number) => {
    setFormData({
      ...formData,
      allergies: formData.allergies.filter((_, i) => i !== idx),
    });
  };

  const addMedication = () => {
    if (!newMedName.trim()) return;
    setFormData({
      ...formData,
      medications: [...formData.medications, { name: newMedName.trim(), dosage: newMedDose.trim(), isOngoing: true }],
    });
    setNewMedName('');
    setNewMedDose('');
  };

  const removeMedication = (idx: number) => {
    setFormData({
      ...formData,
      medications: formData.medications.filter((_, i) => i !== idx),
    });
  };

  const toggleCondition = (condition: string) => {
    if (formData.chronicConditions.includes(condition)) {
      setFormData({
        ...formData,
        chronicConditions: formData.chronicConditions.filter(c => c !== condition),
      });
    } else {
      setFormData({
        ...formData,
        chronicConditions: [...formData.chronicConditions, condition],
      });
    }
  };

  const handleAddSampleDoc = () => {
    if (!newDocTitle.trim()) return;
    const newDoc = {
      documentType: newDocType,
      title: newDocTitle.trim(),
      fileName: `${newDocTitle.toLowerCase().replace(/\s+/g, '_')}.pdf`,
      fileUrl: `https://storage.supabase.co/v1/object/sign/medical-vault/doc-${Date.now()}.pdf?token=sec_sample&expires=${Date.now() + 3600}`,
      fileSizeBytes: 320000,
      mimeType: 'application/pdf',
    };
    setFormData({
      ...formData,
      documents: [...formData.documents, newDoc],
    });
    setNewDocTitle('');
  };

  const removeDoc = (idx: number) => {
    setFormData({
      ...formData,
      documents: formData.documents.filter((_, i) => i !== idx),
    });
  };

  const progressPercent = Math.round(((currentStep - 1) / 7) * 100);

  return (
    <div className="min-h-screen bg-[#EEF8FF] font-sans pb-16">
      
      {/* Top Banner Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-2xs">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00A896] to-[#00C9A7] flex items-center justify-center text-white font-bold">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold font-serif text-[#102A4C] leading-tight">
                DocTalk Health Profile Setup
              </h1>
              <p className="text-xs text-[#64748B]">
                Step {currentStep} of 7: {STEPS[currentStep - 1].title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs font-semibold text-[#00A896] bg-[#D1F5FF] px-3 py-1 rounded-full">
              {progressPercent}% Completed
            </span>
            <button
              onClick={() => navigate('/patient')}
              className="text-xs font-medium text-[#64748B] hover:text-[#102A4C] underline transition-colors"
            >
              Resume later
            </button>
          </div>
        </div>

        {/* Global Progress Line */}
        <div className="w-full bg-gray-100 h-1.5">
          <div
            className="bg-[#00A896] h-1.5 transition-all duration-300"
            style={{ width: `${Math.max(10, progressPercent)}%` }}
          />
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 pt-8">
        
        {/* Step Navigation Tabs Bar */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-xs mb-8 overflow-x-auto">
          <div className="flex items-center justify-between min-w-[700px] gap-2">
            {STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isPast = completedSteps.includes(step.id);

              return (
                <button
                  key={step.id}
                  onClick={() => {
                    if (isPast || step.id <= currentStep) {
                      setCurrentStep(step.id);
                    }
                  }}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-xl transition-all text-left ${
                    isActive
                      ? 'bg-[#EBF8FF] text-[#00A896] ring-1 ring-[#00A896]/30 font-semibold'
                      : isPast
                      ? 'text-[#102A4C] hover:bg-gray-50'
                      : 'text-gray-400 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${
                      isActive
                        ? 'bg-[#00A896] text-white'
                        : isPast
                        ? 'bg-[#D1F5FF] text-[#00A896]'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {isPast ? <CheckCircle className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="text-xs leading-tight font-medium">Step {step.id}</div>
                    <div className="text-xs font-semibold leading-tight">{step.title}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Success Alert */}
        {saveSuccessMsg && (
          <div className="mb-6 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-medium flex items-center gap-2 animate-in fade-in duration-200">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>{saveSuccessMsg}</span>
          </div>
        )}

        {/* Wizard Main Card */}
        <div className="bg-white rounded-3xl border border-gray-200/80 shadow-md p-6 sm:p-10 relative">
          
          {/* Step Header */}
          <div className="border-b border-gray-100 pb-5 mb-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00A896]">
              <Sparkles className="w-4 h-4" />
              <span>Step {currentStep} of 7</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#102A4C] mt-1">
              {STEPS[currentStep - 1].title}
            </h2>
            <p className="text-sm text-[#64748B] mt-1">
              {STEPS[currentStep - 1].desc} — Required fields are marked with <span className="text-red-500">*</span>
            </p>
          </div>

          {/* ════════════ STEP 1: PERSONAL INFORMATION ════════════ */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter full legal name"
                    className={`w-full px-4 py-2.5 rounded-xl border ${errors.fullName ? 'border-red-400 bg-red-50/20' : 'border-gray-200'} text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]`}
                  />
                  {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={e => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${errors.dateOfBirth ? 'border-red-400 bg-red-50/20' : 'border-gray-200'} text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]`}
                  />
                  {errors.dateOfBirth && <p className="text-xs text-red-500 mt-1">{errors.dateOfBirth}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['FEMALE', 'MALE', 'OTHER'] as const).map(g => (
                      <button
                        type="button"
                        key={g}
                        onClick={() => setFormData({ ...formData, gender: g })}
                        className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                          formData.gender === g
                            ? 'bg-[#D1F5FF] border-[#00A896] text-[#00A896]'
                            : 'border-gray-200 text-[#64748B] hover:border-gray-300'
                        }`}
                      >
                        {g === 'FEMALE' ? 'Female' : g === 'MALE' ? 'Male' : 'Other'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                    Preferred Consultation Language <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.preferredLanguage}
                    onChange={e => setFormData({ ...formData, preferredLanguage: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896] bg-white"
                  >
                    <option value="English">English</option>
                    <option value="Bengali">Bengali (বাংলা)</option>
                    <option value="Hindi">Hindi (हिंदी)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                  Accessibility or Special Requirements <span className="text-xs font-normal text-gray-400">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.accessibilityRequirements}
                  onChange={e => setFormData({ ...formData, accessibilityRequirements: e.target.value })}
                  placeholder="e.g. Wheelchair assistance, hearing impairment support"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]"
                />
              </div>
            </div>
          )}

          {/* ════════════ STEP 2: ADDRESS & LOCATION ════════════ */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">Country</label>
                  <input
                    type="text"
                    disabled
                    value={formData.country}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">State <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={e => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">City <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={e => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="md:col-span-1">
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                    PIN Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={formData.pincode}
                    onChange={e => setFormData({ ...formData, pincode: e.target.value })}
                    placeholder="e.g. 700091"
                    className={`w-full px-4 py-2.5 rounded-xl border ${errors.pincode ? 'border-red-400 bg-red-50/20' : 'border-gray-200'} text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]`}
                  />
                  {errors.pincode && <p className="text-xs text-red-500 mt-1">{errors.pincode}</p>}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                    Nearby Landmark <span className="text-xs font-normal text-gray-400">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.landmark}
                    onChange={e => setFormData({ ...formData, landmark: e.target.value })}
                    placeholder="e.g. Near City Centre Salt Lake"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                  Full Residential Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  value={formData.fullAddress}
                  onChange={e => setFormData({ ...formData, fullAddress: e.target.value })}
                  placeholder="Street name, house/flat number, locality"
                  className={`w-full px-4 py-2.5 rounded-xl border ${errors.fullAddress ? 'border-red-400 bg-red-50/20' : 'border-gray-200'} text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]`}
                />
                {errors.fullAddress && <p className="text-xs text-red-500 mt-1">{errors.fullAddress}</p>}
              </div>
            </div>
          )}

          {/* ════════════ STEP 3: MEDICAL INFORMATION ════════════ */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-semibold text-[#152C49] mb-2">
                  Blood Group <span className="text-xs font-normal text-gray-400">(Recommended)</span>
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                    <button
                      type="button"
                      key={bg}
                      onClick={() => setFormData({ ...formData, bloodGroup: bg })}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        formData.bloodGroup === bg
                          ? 'bg-[#00A896] text-white border-[#00A896] shadow-xs'
                          : 'border-gray-200 text-gray-700 hover:border-gray-300 bg-white'
                      }`}
                    >
                      {bg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Known Allergies */}
              <div className="border-t border-gray-100 pt-5">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="text-sm font-bold text-[#152C49]">Known Drug & Food Allergies</h4>
                    <p className="text-xs text-[#64748B]">Add any known allergies to protect your prescriptions</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <input
                    type="text"
                    value={newAllergen}
                    onChange={e => setNewAllergen(e.target.value)}
                    placeholder="e.g. Penicillin, Peanuts, Sulfa"
                    className="px-3.5 py-2 rounded-xl border border-gray-200 text-xs text-[#152C49] focus:outline-hidden focus:border-[#00A896] flex-1 min-w-[180px]"
                  />
                  <select
                    value={newSeverity}
                    onChange={e => setNewSeverity(e.target.value as any)}
                    className="px-3 py-2 rounded-xl border border-gray-200 text-xs text-[#152C49] bg-white"
                  >
                    <option value="MILD">Mild</option>
                    <option value="MODERATE">Moderate</option>
                    <option value="SEVERE">Severe</option>
                  </select>
                  <button
                    type="button"
                    onClick={addAllergy}
                    className="px-4 py-2 rounded-xl bg-[#102A4C] text-white text-xs font-semibold hover:bg-[#1a3a66] flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Allergy
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {formData.allergies.map((a, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200"
                    >
                      <span>{a.allergen} ({a.severity})</span>
                      <button onClick={() => removeAllergy(i)} className="text-red-400 hover:text-red-700">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  {formData.allergies.length === 0 && (
                    <span className="text-xs text-gray-400 italic">No allergies added</span>
                  )}
                </div>
              </div>

              {/* Current Ongoing Medications */}
              <div className="border-t border-gray-100 pt-5">
                <div className="mb-2">
                  <h4 className="text-sm font-bold text-[#152C49]">Current Ongoing Medications</h4>
                  <p className="text-xs text-[#64748B]">Helps doctors check for contraindications</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <input
                    type="text"
                    value={newMedName}
                    onChange={e => setNewMedName(e.target.value)}
                    placeholder="Medicine name (e.g. Metformin 500mg)"
                    className="px-3.5 py-2 rounded-xl border border-gray-200 text-xs text-[#152C49] flex-1 min-w-[200px]"
                  />
                  <input
                    type="text"
                    value={newMedDose}
                    onChange={e => setNewMedDose(e.target.value)}
                    placeholder="Dosage (e.g. 1 tab morning after food)"
                    className="px-3.5 py-2 rounded-xl border border-gray-200 text-xs text-[#152C49] flex-1 min-w-[200px]"
                  />
                  <button
                    type="button"
                    onClick={addMedication}
                    className="px-4 py-2 rounded-xl bg-[#102A4C] text-white text-xs font-semibold hover:bg-[#1a3a66] flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add
                  </button>
                </div>

                <div className="space-y-1.5">
                  {formData.medications.map((m, i) => (
                    <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-100 text-xs">
                      <div>
                        <span className="font-semibold text-[#152C49]">{m.name}</span>
                        {m.dosage && <span className="text-gray-500 ml-2">— {m.dosage}</span>}
                      </div>
                      <button onClick={() => removeMedication(i)} className="text-gray-400 hover:text-red-500">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  {formData.medications.length === 0 && (
                    <span className="text-xs text-gray-400 italic">No medications recorded</span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ════════════ STEP 4: EMERGENCY CONTACT ════════════ */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-[#EBF8FF] border border-cyan-100 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-[#152C49] leading-relaxed">
                  DocTalk provides telemedicine services compliant with NMC guidelines. Having an active emergency contact ensures your safety during critical medical consultations.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                    Emergency Contact Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.emergencyName}
                    onChange={e => setFormData({ ...formData, emergencyName: e.target.value })}
                    placeholder="Full name of contact"
                    className={`w-full px-4 py-2.5 rounded-xl border ${errors.name ? 'border-red-400 bg-red-50/20' : 'border-gray-200'} text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]`}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                    Relationship <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.emergencyRelationship}
                    onChange={e => setFormData({ ...formData, emergencyRelationship: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896] bg-white"
                  >
                    <option value="Spouse">Spouse</option>
                    <option value="Parent">Parent</option>
                    <option value="Sibling">Sibling</option>
                    <option value="Child">Son / Daughter</option>
                    <option value="Guardian">Guardian</option>
                    <option value="Friend">Friend / Relative</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                    Primary Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.emergencyPhone}
                    onChange={e => setFormData({ ...formData, emergencyPhone: e.target.value })}
                    placeholder="+91 98301 23456"
                    className={`w-full px-4 py-2.5 rounded-xl border ${errors.phone ? 'border-red-400 bg-red-50/20' : 'border-gray-200'} text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]`}
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                    Secondary Phone Number <span className="text-xs font-normal text-gray-400">(Optional)</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.emergencySecondaryPhone}
                    onChange={e => setFormData({ ...formData, emergencySecondaryPhone: e.target.value })}
                    placeholder="Alternate phone number"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ════════════ STEP 5: MEDICAL HISTORY ════════════ */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-semibold text-[#152C49] mb-2">
                  Chronic Conditions <span className="text-xs font-normal text-gray-400">(Select all that apply)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {COMMON_CHRONIC_CONDITIONS.map(c => {
                    const isSelected = formData.chronicConditions.includes(c);
                    return (
                      <button
                        type="button"
                        key={c}
                        onClick={() => toggleCondition(c)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                          isSelected
                            ? 'bg-[#00A896] text-white border-[#00A896]'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300 bg-white'
                        }`}
                      >
                        {isSelected && '✓ '} {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                    Past Major Illnesses or Hospitalizations <span className="text-xs font-normal text-gray-400">(Optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={formData.pastIllnesses.join(', ')}
                    onChange={e => setFormData({ ...formData, pastIllnesses: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                    placeholder="e.g. Typhoid in 2020, Knee surgery in 2023"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                    Family Medical History <span className="text-xs font-normal text-gray-400">(Optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={formData.familyMedicalHistory}
                    onChange={e => setFormData({ ...formData, familyMedicalHistory: e.target.value })}
                    placeholder="e.g. Hereditary diabetes, hypertension in parents"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#152C49] mb-1.5">
                  Lifestyle & Wellness Notes <span className="text-xs font-normal text-gray-400">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.lifestyleNotes}
                  onChange={e => setFormData({ ...formData, lifestyleNotes: e.target.value })}
                  placeholder="e.g. Vegetarian diet, occasional alcohol, regular runner"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] focus:outline-hidden focus:border-[#00A896]"
                />
              </div>
            </div>
          )}

          {/* ════════════ STEP 6: MEDICAL DOCUMENTS ════════════ */}
          {currentStep === 6 && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-start gap-3">
                <Lock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-emerald-900">Encrypted Private Cloud Storage</h4>
                  <p className="text-xs text-emerald-700 leading-relaxed mt-0.5">
                    All medical documents are stored in private encrypted Supabase storage buckets. Temporary short-lived signed URLs are generated only when an authorized doctor or diagnostic center views them with your permission.
                  </p>
                </div>
              </div>

              {/* Add document card */}
              <div className="border border-dashed border-gray-300 rounded-2xl p-5 bg-gray-50/50">
                <h4 className="text-xs font-bold text-[#152C49] mb-3">Upload Past Medical Record</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
                  <div>
                    <select
                      value={newDocType}
                      onChange={e => setNewDocType(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs bg-white text-[#152C49]"
                    >
                      <option value="PREVIOUS_PRESCRIPTION">Previous Prescription</option>
                      <option value="DIAGNOSTIC_REPORT">Diagnostic Report / Lab</option>
                      <option value="DISCHARGE_SUMMARY">Discharge Summary</option>
                      <option value="VACCINATION">Vaccination Card</option>
                      <option value="OTHER">Other Health Record</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      value={newDocTitle}
                      onChange={e => setNewDocTitle(e.target.value)}
                      placeholder="Document label (e.g. Chest X-Ray Nov 2026)"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-[#152C49] bg-white"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Supported: PDF, JPG, PNG (Max 15MB)</span>
                  <button
                    type="button"
                    onClick={handleAddSampleDoc}
                    className="px-4 py-2 rounded-xl bg-[#00A896] hover:bg-[#008a7a] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" /> Attach Document
                  </button>
                </div>
              </div>

              {/* Attached documents list */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Attached Vault Documents</h4>
                {formData.documents.map((doc, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3.5 rounded-2xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#EBF8FF] text-[#00A896] flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#152C49]">{doc.title}</div>
                        <div className="text-[11px] text-gray-400 flex items-center gap-2">
                          <span>{doc.documentType.replace('_', ' ')}</span>
                          <span>•</span>
                          <span className="text-emerald-600 font-medium">Encrypted & Signed</span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeDoc(idx)}
                      className="text-gray-400 hover:text-red-500 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ════════════ STEP 7: REVIEW AND CONSENT ════════════ */}
          {currentStep === 7 && (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#EEF8FF]/60 border border-gray-200/80">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#00A896] mb-2">Patient Profile</h4>
                  <div className="space-y-1 text-xs text-[#152C49]">
                    <p><span className="text-gray-500">Name:</span> <span className="font-semibold">{formData.fullName}</span></p>
                    <p><span className="text-gray-500">Gender / DOB:</span> {formData.gender}, {formData.dateOfBirth}</p>
                    <p><span className="text-gray-500">Blood Group:</span> <span className="font-bold text-[#00A896]">{formData.bloodGroup || 'Not provided'}</span></p>
                    <p><span className="text-gray-500">City & PIN:</span> {formData.city} - {formData.pincode}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#EEF8FF]/60 border border-gray-200/80">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#00A896] mb-2">Emergency & Medical Summary</h4>
                  <div className="space-y-1 text-xs text-[#152C49]">
                    <p><span className="text-gray-500">Emergency Contact:</span> {formData.emergencyName} ({formData.emergencyRelationship})</p>
                    <p><span className="text-gray-500">Phone:</span> {formData.emergencyPhone}</p>
                    <p><span className="text-gray-500">Allergies:</span> {formData.allergies.length ? formData.allergies.map(a => a.allergen).join(', ') : 'None listed'}</p>
                    <p><span className="text-gray-500">Documents Attached:</span> {formData.documents.length} item(s)</p>
                  </div>
                </div>
              </div>

              {/* Consent Toggles */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#102A4C]">Medical Record Privacy & Sharing Preferences</h4>
                
                <label className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-200 hover:bg-gray-50/50 cursor-pointer transition-all">
                  <input
                    type="checkbox"
                    checked={formData.shareWithConsultingDoctors}
                    onChange={e => setFormData({ ...formData, shareWithConsultingDoctors: e.target.checked })}
                    className="mt-0.5 w-4 h-4 rounded text-[#00A896] focus:ring-[#00A896] accent-[#00A896]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#152C49] block">
                      Share health records with booked consulting doctors
                    </span>
                    <span className="text-[11px] text-[#64748B]">
                      Allows doctors to review your medical history and allergies during an active consultation session.
                    </span>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-200 hover:bg-gray-50/50 cursor-pointer transition-all">
                  <input
                    type="checkbox"
                    checked={formData.shareWithDiagnosticCenters}
                    onChange={e => setFormData({ ...formData, shareWithDiagnosticCenters: e.target.checked })}
                    className="mt-0.5 w-4 h-4 rounded text-[#00A896] focus:ring-[#00A896] accent-[#00A896]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#152C49] block">
                      Enable diagnostic report integration
                    </span>
                    <span className="text-[11px] text-[#64748B]">
                      Allows authorized diagnostic centers to directly upload verified lab test results into your private vault.
                    </span>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-200 hover:bg-gray-50/50 cursor-pointer transition-all">
                  <input
                    type="checkbox"
                    checked={formData.receiveHealthReminders}
                    onChange={e => setFormData({ ...formData, receiveHealthReminders: e.target.checked })}
                    className="mt-0.5 w-4 h-4 rounded text-[#00A896] focus:ring-[#00A896] accent-[#00A896]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#152C49] block">
                      Preventive health and prescription refill reminders
                    </span>
                    <span className="text-[11px] text-[#64748B]">
                      Receive automated notifications for upcoming follow-ups and diagnostic test schedules.
                    </span>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3.5 rounded-xl border-2 border-[#00A896]/40 bg-[#EBF8FF]/50 cursor-pointer transition-all">
                  <input
                    type="checkbox"
                    checked={formData.agreedToDataPolicy}
                    onChange={e => setFormData({ ...formData, agreedToDataPolicy: e.target.checked })}
                    className="mt-0.5 w-4 h-4 rounded text-[#00A896] focus:ring-[#00A896] accent-[#00A896]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#152C49] block">
                      I agree to the DocTalk Health Data Privacy and Telemedicine Guidelines <span className="text-red-500">*</span>
                    </span>
                    <span className="text-[11px] text-[#64748B]">
                      I confirm that the health details provided are accurate. I understand that medical records are confidential and managed under Indian healthcare regulations.
                    </span>
                  </div>
                </label>
                {errors.agreedToDataPolicy && (
                  <p className="text-xs text-red-500 mt-1">{errors.agreedToDataPolicy}</p>
                )}
              </div>
            </div>
          )}

          {/* Navigation Action Buttons (Previous & Continue) */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-8">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentStep === 1}
              className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-200 text-xs font-semibold transition-all ${
                currentStep === 1
                  ? 'opacity-40 cursor-not-allowed text-gray-400'
                  : 'text-[#152C49] hover:bg-gray-50'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-8 py-2.5 rounded-full bg-[#00A896] hover:bg-[#008a7a] text-white text-xs font-bold transition-all shadow-md shadow-[#00A896]/20 active:scale-95 disabled:opacity-70"
            >
              <span>{currentStep === 7 ? (isSubmitting ? 'Finalizing Profile...' : 'Complete Onboarding') : 'Save & Continue'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
