import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import {
  getOnboardingProgress,
  savePersonalInfo,
  saveAddress,
  saveMedicalInfo,
  saveEmergencyContact,
  saveMedicalHistory,
  saveMedicalDocuments,
  completeOnboarding,
  getPatientProfile,
  updatePatientProfile,
  getFamilyMembers,
  addFamilyMember,
  deleteFamilyMember,
} from './patient-onboarding.controller';

const router = Router();

// All onboarding & patient profile endpoints require PATIENT or ADMIN role
router.use(authenticate);
router.use(authorize(['PATIENT', 'ADMIN']));

// Onboarding step endpoints
router.get('/onboarding/progress', getOnboardingProgress);
router.post('/onboarding/personal', savePersonalInfo);
router.post('/onboarding/address', saveAddress);
router.post('/onboarding/medical', saveMedicalInfo);
router.post('/onboarding/emergency-contact', saveEmergencyContact);
router.post('/onboarding/medical-history', saveMedicalHistory);
router.post('/onboarding/documents', saveMedicalDocuments);
router.post('/onboarding/consent', completeOnboarding);
router.post('/onboarding/complete', completeOnboarding);

// Profile endpoints
router.get('/profile', getPatientProfile);
router.put('/profile', updatePatientProfile);

// Family members endpoints
router.get('/family-members', getFamilyMembers);
router.post('/family-members', addFamilyMember);
router.delete('/family-members/:id', deleteFamilyMember);

export default router;
