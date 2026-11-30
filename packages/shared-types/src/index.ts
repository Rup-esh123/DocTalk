// User Roles & Auth
export type Role = 'PATIENT' | 'DOCTOR' | 'DIAGNOSTIC_CENTER' | 'ADMIN';

export type AccountStatus = 'ACTIVE' | 'SUSPENDED' | 'PENDING_VERIFICATION' | 'DEACTIVATED';

export interface User {
  id: string;
  email: string;
  phone?: string;
  role: Role;
  status: AccountStatus;
  createdAt: string;
  updatedAt: string;
}

// Patient Types
export interface PatientProfile {
  id: string;
  userId: string;
  fullName: string;
  avatarUrl?: string;
  dateOfBirth?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  bloodGroup?: string;
  preferredLanguage?: string;
  accessibilityRequirements?: string;
  onboardingCompleted?: boolean;
  currentOnboardingStep?: number;
  profileCompletionPercentage?: number;
  address?: string;
  city: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  allergies?: string[];
  medicalConditions?: string[];
  createdAt: string;
  updatedAt: string;
}

// Doctor Types
export type VerificationStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'ACTION_REQUIRED';

export interface Specialty {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  description: string;
  isPopular?: boolean;
}

export interface DoctorProfile {
  id: string;
  userId: string;
  fullName: string;
  avatarUrl?: string;
  qualification: string;
  experienceYears: number;
  registrationNumber: string;
  registrationAuthority: string;
  specialtyId: string;
  specialty?: Specialty;
  bio?: string;
  consultationFee: number;
  languages: string[];
  city: string;
  clinicAddress?: string;
  verificationStatus: VerificationStatus;
  verificationNotes?: string;
  rating: number;
  totalReviews: number;
  allowsOnline: boolean;
  allowsInPerson: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DoctorAvailabilitySlot {
  id: string;
  doctorId: string;
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, ...
  startTime: string; // "09:00"
  endTime: string;   // "13:00"
  slotDurationMinutes: number; // e.g. 20
  consultationType: 'ONLINE' | 'IN_PERSON' | 'BOTH';
  isActive: boolean;
}

// Appointment Types
export type AppointmentStatus =
  | 'PENDING_PAYMENT'
  | 'CONFIRMED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'RESCHEDULED';

export type ConsultationType = 'ONLINE' | 'IN_PERSON';

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  patient?: PatientProfile;
  doctor?: DoctorProfile;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  type: ConsultationType;
  status: AppointmentStatus;
  amount: number;
  platformFee: number;
  symptoms?: string;
  meetingLink?: string;
  prescriptionId?: string;
  createdAt: string;
  updatedAt: string;
}

// Prescription Types
export interface PrescriptionItem {
  id: string;
  medicineName: string;
  dosage: string; // "500mg"
  frequency: string; // "1-0-1" (morning, afternoon, night)
  duration: string; // "5 days"
  instructions?: string; // "After meals"
}

export interface Prescription {
  id: string;
  appointmentId: string;
  doctorId: string;
  patientId: string;
  doctorName: string;
  doctorRegNo: string;
  doctorQualification: string;
  patientName: string;
  patientAge?: number;
  patientGender?: string;
  diagnosis: string;
  vitals?: {
    bp?: string;
    pulse?: string;
    temperature?: string;
    weight?: string;
  };
  items: PrescriptionItem[];
  advice?: string;
  followUpDate?: string;
  pdfUrl?: string;
  createdAt: string;
  updatedAt: string;
}

// Diagnostic Center & Test Types
export interface DiagnosticCenter {
  id: string;
  userId: string;
  name: string;
  slug: string;
  logoUrl?: string;
  address: string;
  city: string;
  pincode: string;
  phone: string;
  email: string;
  latitude?: number;
  longitude?: number;
  rating: number;
  totalReviews: number;
  verificationStatus: VerificationStatus;
  providesHomeCollection: boolean;
  operatingHours: string;
  createdAt: string;
  updatedAt: string;
}

export interface DiagnosticTest {
  id: string;
  name: string;
  code: string;
  category: string;
  description: string;
  sampleType: string;
  turnaroundHours: number;
  fastingRequired: boolean;
  preparationInstructions?: string;
  isPopular?: boolean;
}

export interface CenterTestPrice {
  id: string;
  centerId: string;
  testId: string;
  test?: DiagnosticTest;
  center?: DiagnosticCenter;
  price: number;
  discountedPrice?: number;
  isAvailable: boolean;
  homeCollectionAvailable: boolean;
}

export interface HealthPackage {
  id: string;
  centerId?: string; // null if universal platform package
  title: string;
  description: string;
  price: number;
  discountedPrice?: number;
  testCount: number;
  tests: DiagnosticTest[];
  fastingRequired: boolean;
  recommendedFor: string;
  isPopular?: boolean;
}

export type DiagnosticBookingStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'SAMPLE_COLLECTED'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'CANCELLED';

export interface DiagnosticBooking {
  id: string;
  patientId: string;
  centerId: string;
  patient?: PatientProfile;
  center?: DiagnosticCenter;
  bookingDate: string;
  timeSlot: string;
  isHomeCollection: boolean;
  collectionAddress?: string;
  status: DiagnosticBookingStatus;
  totalAmount: number;
  tests: Array<{ testId: string; testName: string; price: number }>;
  reportUrl?: string;
  reportUploadedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// Medical Records
export interface MedicalRecord {
  id: string;
  patientId: string;
  title: string;
  recordType: 'PRESCRIPTION' | 'DIAGNOSTIC_REPORT' | 'LAB_RESULT' | 'DISCHARGE_SUMMARY' | 'OTHER';
  recordDate: string;
  doctorName?: string;
  diagnosticCenterName?: string;
  fileUrl: string;
  fileSizeBytes: number;
  fileType: string;
  notes?: string;
  createdAt: string;
}

// Payment Types
export type PaymentStatus = 'CREATED' | 'AUTHORIZED' | 'CAPTURED' | 'FAILED' | 'REFUNDED';

export interface PaymentRecord {
  id: string;
  orderId: string;
  paymentId?: string;
  signature?: string;
  userId: string;
  entityType: 'APPOINTMENT' | 'DIAGNOSTIC_BOOKING';
  entityId: string;
  amount: number;
  currency: 'INR';
  status: PaymentStatus;
  gateway: 'RAZORPAY';
  createdAt: string;
}

// Reviews & Testimonials
export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  userCity: string;
  targetType: 'DOCTOR' | 'DIAGNOSTIC_CENTER' | 'PLATFORM';
  targetId: string;
  rating: number; // 1-5
  comment: string;
  isVerifiedPurchase: boolean;
  isApproved: boolean;
  createdAt: string;
}

// FAQ
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'GENERAL' | 'APPOINTMENTS' | 'CONSULTATIONS' | 'DIAGNOSTICS' | 'PAYMENTS';
  sortOrder: number;
}

export * from './onboarding';

