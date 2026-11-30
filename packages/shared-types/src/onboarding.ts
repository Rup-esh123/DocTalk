import { z } from 'zod';

// Step 1: Personal Information Schema
export const personalInfoSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(100),
  dateOfBirth: z.string().min(1, 'Date of birth is required').refine((val: string) => {
    const d = new Date(val);
    return !isNaN(d.getTime()) && d < new Date();
  }, 'Date of birth must be a valid past date'),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER'], {
    errorMap: () => ({ message: 'Please select a gender' }),
  }),
  avatarUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  preferredLanguage: z.string().default('English'),
  accessibilityRequirements: z.string().max(250).optional().or(z.literal('')),
});

export type PersonalInfoInput = z.infer<typeof personalInfoSchema>;

// Step 2: Address and Location Schema
export const patientAddressSchema = z.object({
  country: z.string().default('India'),
  state: z.string().min(2, 'State is required'),
  city: z.string().min(2, 'City is required'),
  pincode: z.string().regex(/^[1-9][0-9]{5}$/, 'Must be a valid 6-digit Indian PIN code'),
  fullAddress: z.string().min(5, 'Full street address is required').max(300),
  landmark: z.string().max(100).optional().or(z.literal('')),
});

export type PatientAddressInput = z.infer<typeof patientAddressSchema>;

// Step 3: Medical Information Schema
export const allergyItemSchema = z.object({
  allergen: z.string().min(1, 'Allergen name required'),
  severity: z.enum(['MILD', 'MODERATE', 'SEVERE']).default('MODERATE'),
  reaction: z.string().optional(),
});

export const medicationItemSchema = z.object({
  name: z.string().min(1, 'Medication name required'),
  dosage: z.string().optional(),
  isOngoing: z.boolean().default(true),
});

export const surgeryItemSchema = z.object({
  procedure: z.string().min(1, 'Procedure name required'),
  surgeryYear: z.number().int().min(1950).max(new Date().getFullYear()).optional(),
  notes: z.string().optional(),
});

export const medicalInfoSchema = z.object({
  bloodGroup: z.enum(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'UNKNOWN']).optional(),
  allergies: z.array(allergyItemSchema).default([]),
  medications: z.array(medicationItemSchema).default([]),
  surgeries: z.array(surgeryItemSchema).default([]),
});

export type MedicalInfoInput = z.infer<typeof medicalInfoSchema>;

// Step 4: Emergency Contact Schema
export const emergencyContactSchema = z.object({
  name: z.string().min(2, 'Contact name is required').max(100),
  relationship: z.string().min(2, 'Relationship is required (e.g. Spouse, Parent, Sibling)'),
  phone: z.string().regex(/^[+]?[0-9]{10,13}$/, 'Must be a valid 10-12 digit phone number'),
  secondaryPhone: z.string().regex(/^[+]?[0-9]{10,13}$/, 'Must be a valid phone number').optional().or(z.literal('')),
});

export type EmergencyContactInput = z.infer<typeof emergencyContactSchema>;

// Step 5: Medical History Schema
export const medicalHistorySchema = z.object({
  pastIllnesses: z.array(z.string()).default([]),
  hospitalizations: z.string().max(500).optional().or(z.literal('')),
  ongoingTreatments: z.string().max(500).optional().or(z.literal('')),
  familyMedicalHistory: z.string().max(500).optional().or(z.literal('')),
  chronicConditions: z.array(z.string()).default([]),
  lifestyleNotes: z.string().max(300).optional().or(z.literal('')),
});

export type MedicalHistoryInput = z.infer<typeof medicalHistorySchema>;

// Step 6: Medical Document Upload Schema
export const medicalDocumentItemSchema = z.object({
  documentType: z.enum([
    'PREVIOUS_PRESCRIPTION',
    'DIAGNOSTIC_REPORT',
    'DISCHARGE_SUMMARY',
    'VACCINATION',
    'OTHER',
  ]),
  title: z.string().min(2, 'Document title is required'),
  fileUrl: z.string().optional().or(z.literal('')),
  fileSizeBytes: z.number().nonnegative().optional().default(0),
  mimeType: z.string().default('application/pdf'),
});

export const medicalDocumentsStepSchema = z.object({
  documents: z.array(medicalDocumentItemSchema).default([]),
});

export type MedicalDocumentItemInput = z.infer<typeof medicalDocumentItemSchema>;
export type MedicalDocumentsStepInput = z.infer<typeof medicalDocumentsStepSchema>;

// Step 7: Review and Consent Schema
export const consentSchema = z.object({
  shareWithConsultingDoctors: z.boolean().default(true),
  shareWithDiagnosticCenters: z.boolean().default(true),
  receiveHealthReminders: z.boolean().default(true),
  agreedToDataPolicy: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the DocTalk health data policy to complete onboarding' }),
  }),
});

export type ConsentInput = z.infer<typeof consentSchema>;

// Family Member Schema
export const familyMemberSchema = z.object({
  fullName: z.string().min(2, 'Full name required').max(100),
  relationship: z.enum(['CHILD', 'SPOUSE', 'PARENT', 'SIBLING', 'OTHER']),
  dateOfBirth: z.string().optional().or(z.literal('')),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
  bloodGroup: z.enum(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).optional(),
  isMinor: z.boolean().default(false),
  guardianConsentGiven: z.boolean().default(false),
  medicalNotes: z.string().max(500).optional().or(z.literal('')),
});

export type FamilyMemberInput = z.infer<typeof familyMemberSchema>;

// Complete Health Profile Onboarding Data
export interface PatientOnboardingState {
  currentStep: number;
  completedSteps: number[];
  personalInfo?: PersonalInfoInput;
  address?: PatientAddressInput;
  medicalInfo?: MedicalInfoInput;
  emergencyContact?: EmergencyContactInput;
  medicalHistory?: MedicalHistoryInput;
  documents?: MedicalDocumentItemInput[];
  consent?: ConsentInput;
  isCompleted: boolean;
  profileCompletionPercentage: number;
}
