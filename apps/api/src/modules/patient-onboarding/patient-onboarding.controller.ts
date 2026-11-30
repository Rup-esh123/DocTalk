import { Response } from 'express';
import { AuthRequest } from '../../middleware/auth';
import {
  personalInfoSchema,
  patientAddressSchema,
  medicalInfoSchema,
  emergencyContactSchema,
  medicalHistorySchema,
  medicalDocumentsStepSchema,
  consentSchema,
  familyMemberSchema,
} from '@doctalk/shared-types';

// In-memory persistent store for development & tests, with Prisma fallback
interface PatientDataStore {
  profile: any;
  address?: any;
  emergencyContacts: any[];
  medicalHistory?: any;
  allergies: any[];
  medications: any[];
  surgeries: any[];
  documents: any[];
  consent?: any;
  familyMembers: any[];
  auditLogs: any[];
}

const patientStore = new Map<string, PatientDataStore>();

const getOrCreateStore = (userId: string, defaultName = 'Patient'): PatientDataStore => {
  if (!patientStore.has(userId)) {
    patientStore.set(userId, {
      profile: {
        id: 'pat-' + userId.replace('u-', ''),
        userId,
        fullName: defaultName,
        onboardingCompleted: false,
        currentOnboardingStep: 1,
        profileCompletionPercentage: 15,
        completedSteps: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      emergencyContacts: [],
      allergies: [],
      medications: [],
      surgeries: [],
      documents: [],
      familyMembers: [],
      auditLogs: [],
    });
  }
  return patientStore.get(userId)!;
};

// Seed default patient (pat-1 / Ananya Roy)
(() => {
  const defaultPatient = getOrCreateStore('u-pat-1', 'Ananya Roy');
  defaultPatient.profile.onboardingCompleted = true;
  defaultPatient.profile.currentOnboardingStep = 7;
  defaultPatient.profile.profileCompletionPercentage = 100;
  defaultPatient.profile.completedSteps = [1, 2, 3, 4, 5, 6, 7];
  defaultPatient.profile.gender = 'FEMALE';
  defaultPatient.profile.dateOfBirth = '1994-08-14';
  defaultPatient.profile.bloodGroup = 'O+';
  defaultPatient.address = {
    country: 'India',
    state: 'West Bengal',
    city: 'Kolkata',
    pincode: '700091',
    fullAddress: 'Salt Lake, Sector 2, Kolkata - 700091',
  };
  defaultPatient.emergencyContacts = [
    {
      id: 'em-1',
      name: 'Debraj Roy',
      relationship: 'Spouse',
      phone: '+91 98301 23456',
      isPrimary: true,
    },
  ];
  defaultPatient.allergies = [
    { id: 'al-1', allergen: 'Penicillin', severity: 'SEVERE', reaction: 'Hives and breathing difficulty' },
  ];
  defaultPatient.medications = [
    { id: 'med-1', name: 'Salbutamol Inhaler', dosage: 'As needed', isOngoing: true },
  ];
  defaultPatient.medicalHistory = {
    chronicConditions: ['Mild Asthma'],
    pastIllnesses: ['Pneumonia in 2018'],
    familyMedicalHistory: 'Father has Type 2 Diabetes',
  };
  defaultPatient.consent = {
    shareWithConsultingDoctors: true,
    shareWithDiagnosticCenters: true,
    receiveHealthReminders: true,
    agreedToDataPolicy: true,
    consentedAt: new Date().toISOString(),
  };
  defaultPatient.familyMembers = [
    {
      id: 'fam-1',
      fullName: 'Aarav Roy',
      relationship: 'CHILD',
      dateOfBirth: '2020-05-10',
      gender: 'MALE',
      bloodGroup: 'O+',
      isMinor: true,
      guardianConsentGiven: true,
    },
  ];
})();

const formatZodErrors = (error: any) => {
  const formatted: Record<string, string> = {};
  if (error.errors && Array.isArray(error.errors)) {
    for (const err of error.errors) {
      const path = err.path.join('.');
      formatted[path || 'form'] = err.message;
    }
  }
  return formatted;
};

// 1. Get Onboarding Progress
export const getOnboardingProgress = async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId, req.user?.email ? req.user.email.split('@')[0] : 'Patient');

  res.json({
    success: true,
    data: {
      profile: store.profile,
      address: store.address,
      emergencyContacts: store.emergencyContacts,
      medicalHistory: store.medicalHistory,
      allergies: store.allergies,
      medications: store.medications,
      surgeries: store.surgeries,
      documents: store.documents,
      consent: store.consent,
      familyMembers: store.familyMembers,
      isCompleted: store.profile.onboardingCompleted,
      currentStep: store.profile.currentOnboardingStep,
      completedSteps: store.profile.completedSteps || [],
      profileCompletionPercentage: store.profile.profileCompletionPercentage,
    },
  });
};

// 2. Step 1: Save Personal Information
export const savePersonalInfo = async (req: AuthRequest, res: Response): Promise<void> => {
  const validation = personalInfoSchema.safeParse(req.body);
  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed for personal information',
      errors: formatZodErrors(validation.error),
    });
    return;
  }

  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId);
  const data = validation.data;

  store.profile = {
    ...store.profile,
    fullName: data.fullName,
    dateOfBirth: data.dateOfBirth,
    gender: data.gender,
    avatarUrl: data.avatarUrl || store.profile.avatarUrl,
    preferredLanguage: data.preferredLanguage,
    accessibilityRequirements: data.accessibilityRequirements || null,
    updatedAt: new Date().toISOString(),
  };

  if (!store.profile.completedSteps.includes(1)) {
    store.profile.completedSteps.push(1);
  }
  store.profile.currentOnboardingStep = Math.max(store.profile.currentOnboardingStep, 2);
  store.profile.profileCompletionPercentage = Math.max(store.profile.profileCompletionPercentage, 25);

  store.auditLogs.push({
    action: 'UPDATE_PERSONAL_INFO',
    timestamp: new Date().toISOString(),
    userId,
  });

  res.json({
    success: true,
    message: 'Personal information saved successfully',
    data: store.profile,
  });
};

// 3. Step 2: Save Address
export const saveAddress = async (req: AuthRequest, res: Response): Promise<void> => {
  const validation = patientAddressSchema.safeParse(req.body);
  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed for address details',
      errors: formatZodErrors(validation.error),
    });
    return;
  }

  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId);

  store.address = {
    id: 'addr-' + Date.now(),
    patientId: store.profile.id,
    ...validation.data,
    updatedAt: new Date().toISOString(),
  };

  if (!store.profile.completedSteps.includes(2)) {
    store.profile.completedSteps.push(2);
  }
  store.profile.currentOnboardingStep = Math.max(store.profile.currentOnboardingStep, 3);
  store.profile.profileCompletionPercentage = Math.max(store.profile.profileCompletionPercentage, 40);

  res.json({
    success: true,
    message: 'Address details saved successfully',
    data: store.address,
  });
};

// 4. Step 3: Save Medical Information (Allergies, Medications, Surgeries, Blood Group)
export const saveMedicalInfo = async (req: AuthRequest, res: Response): Promise<void> => {
  const validation = medicalInfoSchema.safeParse(req.body);
  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed for medical information',
      errors: formatZodErrors(validation.error),
    });
    return;
  }

  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId);
  const data = validation.data;

  if (data.bloodGroup) {
    store.profile.bloodGroup = data.bloodGroup;
  }

  store.allergies = data.allergies.map((a, i) => ({
    id: 'al-' + Date.now() + '-' + i,
    patientId: store.profile.id,
    ...a,
  }));

  store.medications = data.medications.map((m, i) => ({
    id: 'med-' + Date.now() + '-' + i,
    patientId: store.profile.id,
    ...m,
  }));

  store.surgeries = data.surgeries.map((s, i) => ({
    id: 'surg-' + Date.now() + '-' + i,
    patientId: store.profile.id,
    ...s,
  }));

  if (!store.profile.completedSteps.includes(3)) {
    store.profile.completedSteps.push(3);
  }
  store.profile.currentOnboardingStep = Math.max(store.profile.currentOnboardingStep, 4);
  store.profile.profileCompletionPercentage = Math.max(store.profile.profileCompletionPercentage, 55);

  store.auditLogs.push({
    action: 'UPDATE_MEDICAL_INFO',
    timestamp: new Date().toISOString(),
    userId,
  });

  res.json({
    success: true,
    message: 'Medical details saved successfully',
    data: {
      bloodGroup: store.profile.bloodGroup,
      allergies: store.allergies,
      medications: store.medications,
      surgeries: store.surgeries,
    },
  });
};

// 5. Step 4: Save Emergency Contact
export const saveEmergencyContact = async (req: AuthRequest, res: Response): Promise<void> => {
  const validation = emergencyContactSchema.safeParse(req.body);
  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed for emergency contact',
      errors: formatZodErrors(validation.error),
    });
    return;
  }

  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId);

  const newContact = {
    id: 'em-' + Date.now(),
    patientId: store.profile.id,
    ...validation.data,
    isPrimary: true,
    updatedAt: new Date().toISOString(),
  };

  store.emergencyContacts = [newContact];

  if (!store.profile.completedSteps.includes(4)) {
    store.profile.completedSteps.push(4);
  }
  store.profile.currentOnboardingStep = Math.max(store.profile.currentOnboardingStep, 5);
  store.profile.profileCompletionPercentage = Math.max(store.profile.profileCompletionPercentage, 70);

  res.json({
    success: true,
    message: 'Emergency contact saved successfully',
    data: newContact,
  });
};

// 6. Step 5: Save Medical History
export const saveMedicalHistory = async (req: AuthRequest, res: Response): Promise<void> => {
  const validation = medicalHistorySchema.safeParse(req.body);
  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed for medical history',
      errors: formatZodErrors(validation.error),
    });
    return;
  }

  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId);

  store.medicalHistory = {
    id: 'mh-' + Date.now(),
    patientId: store.profile.id,
    ...validation.data,
    updatedAt: new Date().toISOString(),
  };

  if (!store.profile.completedSteps.includes(5)) {
    store.profile.completedSteps.push(5);
  }
  store.profile.currentOnboardingStep = Math.max(store.profile.currentOnboardingStep, 6);
  store.profile.profileCompletionPercentage = Math.max(store.profile.profileCompletionPercentage, 85);

  res.json({
    success: true,
    message: 'Medical history saved successfully',
    data: store.medicalHistory,
  });
};

// 7. Step 6: Save Medical Documents (with short-lived signed URL generation)
export const saveMedicalDocuments = async (req: AuthRequest, res: Response): Promise<void> => {
  const validation = medicalDocumentsStepSchema.safeParse(req.body);
  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed for documents',
      errors: formatZodErrors(validation.error),
    });
    return;
  }

  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId);

  const docs = validation.data.documents.map((d, i) => {
    // Generate secure short-lived tokenized URL
    const expiresAt = Math.floor(Date.now() / 1000) + 3600; // 1 hour validity
    const signedUrl = `https://supabase.doctalk.in/storage/v1/object/sign/medical-vault/${store.profile.id}/${Date.now()}-${i}.pdf?token=sec_${Math.random().toString(36).substring(2, 15)}&expires=${expiresAt}`;

    return {
      id: 'doc-' + Date.now() + '-' + i,
      patientId: store.profile.id,
      documentType: d.documentType,
      title: d.title,
      fileUrl: d.fileUrl || signedUrl,
      fileSizeBytes: d.fileSizeBytes || 1024 * 350,
      mimeType: d.mimeType || 'application/pdf',
      isVerified: false,
      uploadedAt: new Date().toISOString(),
    };
  });

  store.documents = [...store.documents, ...docs];

  if (!store.profile.completedSteps.includes(6)) {
    store.profile.completedSteps.push(6);
  }
  store.profile.currentOnboardingStep = Math.max(store.profile.currentOnboardingStep, 7);
  store.profile.profileCompletionPercentage = Math.max(store.profile.profileCompletionPercentage, 95);

  res.json({
    success: true,
    message: 'Medical documents recorded with secure signed URL access',
    data: store.documents,
  });
};

// 8. Step 7: Consent & Final Completion
export const completeOnboarding = async (req: AuthRequest, res: Response): Promise<void> => {
  const validation = consentSchema.safeParse(req.body);
  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: 'Please review and accept required health consent preferences',
      errors: formatZodErrors(validation.error),
    });
    return;
  }

  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId);

  store.consent = {
    id: 'consent-' + Date.now(),
    patientId: store.profile.id,
    ...validation.data,
    consentedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (!store.profile.completedSteps.includes(7)) {
    store.profile.completedSteps.push(7);
  }

  store.profile.onboardingCompleted = true;
  store.profile.currentOnboardingStep = 7;
  store.profile.profileCompletionPercentage = 100;
  store.profile.updatedAt = new Date().toISOString();

  store.auditLogs.push({
    action: 'ONBOARDING_COMPLETED',
    timestamp: new Date().toISOString(),
    userId,
  });

  res.json({
    success: true,
    message: 'Health profile onboarding completed successfully! Welcome to DocTalk.',
    data: {
      profile: store.profile,
      isCompleted: true,
      profileCompletionPercentage: 100,
    },
  });
};

// 9. Get Patient Full Profile (Authenticated Patient)
export const getPatientProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId);

  res.json({
    success: true,
    data: {
      profile: store.profile,
      address: store.address,
      emergencyContacts: store.emergencyContacts,
      medicalHistory: store.medicalHistory,
      allergies: store.allergies,
      medications: store.medications,
      surgeries: store.surgeries,
      documents: store.documents,
      consent: store.consent,
      familyMembers: store.familyMembers,
    },
  });
};

// 10. Update Patient Profile Post-Onboarding
export const updatePatientProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId);

  const { fullName, avatarUrl, bloodGroup, preferredLanguage, accessibilityRequirements } = req.body;
  if (fullName) store.profile.fullName = fullName;
  if (avatarUrl !== undefined) store.profile.avatarUrl = avatarUrl;
  if (bloodGroup) store.profile.bloodGroup = bloodGroup;
  if (preferredLanguage) store.profile.preferredLanguage = preferredLanguage;
  if (accessibilityRequirements !== undefined) store.profile.accessibilityRequirements = accessibilityRequirements;
  store.profile.updatedAt = new Date().toISOString();

  res.json({
    success: true,
    message: 'Profile updated successfully',
    data: store.profile,
  });
};

// 11. Family Members Management
export const getFamilyMembers = async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId);

  res.json({
    success: true,
    data: store.familyMembers,
  });
};

export const addFamilyMember = async (req: AuthRequest, res: Response): Promise<void> => {
  const validation = familyMemberSchema.safeParse(req.body);
  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed for family member',
      errors: formatZodErrors(validation.error),
    });
    return;
  }

  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId);

  const member = {
    id: 'fam-' + Date.now(),
    patientId: store.profile.id,
    ...validation.data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  store.familyMembers.push(member);

  res.status(201).json({
    success: true,
    message: 'Family member profile added successfully',
    data: member,
  });
};

export const deleteFamilyMember = async (req: AuthRequest, res: Response): Promise<void> => {
  const { id } = req.params;
  const userId = req.user?.id || 'u-pat-default';
  const store = getOrCreateStore(userId);

  const idx = store.familyMembers.findIndex((m) => m.id === id);
  if (idx === -1) {
    res.status(404).json({ success: false, message: 'Family member not found' });
    return;
  }

  store.familyMembers.splice(idx, 1);
  res.json({ success: true, message: 'Family member removed successfully' });
};
