import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import app from '../src/app';

describe('Patient Health Profile Onboarding Test Suite', () => {
  let patientToken: string;

  beforeAll(async () => {
    // Register test patient to acquire token
    const res = await request(app).post('/api/v1/auth/register').send({
      email: 'onboarding.tester@doctalk.in',
      password: 'Password123!',
      fullName: 'Siddhartha Basu',
      role: 'PATIENT',
    });
    patientToken = res.body.data.token;
  });

  it('GET /api/v1/patient/onboarding/progress should reject unauthenticated requests with 401', async () => {
    const res = await request(app).get('/api/v1/patient/onboarding/progress');
    expect(res.status).toBe(401);
  });

  it('GET /api/v1/patient/onboarding/progress should return initial state for registered patient', async () => {
    const res = await request(app)
      .get('/api/v1/patient/onboarding/progress')
      .set('Authorization', `Bearer ${patientToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty('currentStep');
    expect(res.body.data.isCompleted).toBe(false);
  });

  it('POST /api/v1/patient/onboarding/personal should reject invalid inputs with validation errors', async () => {
    const res = await request(app)
      .post('/api/v1/patient/onboarding/personal')
      .set('Authorization', `Bearer ${patientToken}`)
      .send({
        fullName: 'A', // Too short
        dateOfBirth: 'future-date', // Invalid
        gender: 'UNKNOWN_GENDER',
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body).toHaveProperty('errors');
  });

  it('POST /api/v1/patient/onboarding/personal should save Step 1 successfully', async () => {
    const res = await request(app)
      .post('/api/v1/patient/onboarding/personal')
      .set('Authorization', `Bearer ${patientToken}`)
      .send({
        fullName: 'Siddhartha Basu',
        dateOfBirth: '1992-04-18',
        gender: 'MALE',
        preferredLanguage: 'Bengali',
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.currentOnboardingStep).toBeGreaterThanOrEqual(2);
  });

  it('POST /api/v1/patient/onboarding/address should validate 6-digit Indian PIN code and save Step 2', async () => {
    // Bad PIN code
    const badRes = await request(app)
      .post('/api/v1/patient/onboarding/address')
      .set('Authorization', `Bearer ${patientToken}`)
      .send({
        country: 'India',
        state: 'West Bengal',
        city: 'Kolkata',
        pincode: 'ABC123',
        fullAddress: 'Short',
      });
    expect(badRes.status).toBe(400);

    // Valid Address
    const goodRes = await request(app)
      .post('/api/v1/patient/onboarding/address')
      .set('Authorization', `Bearer ${patientToken}`)
      .send({
        country: 'India',
        state: 'West Bengal',
        city: 'Kolkata',
        pincode: '700029',
        fullAddress: '14B Southern Avenue, Lake Market, Kolkata',
      });

    expect(goodRes.status).toBe(200);
    expect(goodRes.body.data.pincode).toBe('700029');
  });

  it('POST /api/v1/patient/onboarding/medical should save allergies, medications and surgeries (Step 3)', async () => {
    const res = await request(app)
      .post('/api/v1/patient/onboarding/medical')
      .set('Authorization', `Bearer ${patientToken}`)
      .send({
        bloodGroup: 'B+',
        allergies: [
          { allergen: 'Dust mites', severity: 'MILD', reaction: 'Sneezing' },
        ],
        medications: [
          { name: 'Cetirizine 10mg', dosage: '1 tab as needed', isOngoing: false },
        ],
        surgeries: [],
      });

    expect(res.status).toBe(200);
    expect(res.body.data.bloodGroup).toBe('B+');
    expect(res.body.data.allergies.length).toBe(1);
  });

  it('POST /api/v1/patient/onboarding/emergency-contact should validate phone format and save Step 4', async () => {
    const res = await request(app)
      .post('/api/v1/patient/onboarding/emergency-contact')
      .set('Authorization', `Bearer ${patientToken}`)
      .send({
        name: 'Mitali Basu',
        relationship: 'Mother',
        phone: '+919830112233',
      });

    expect(res.status).toBe(200);
    expect(res.body.data.name).toBe('Mitali Basu');
  });

  it('POST /api/v1/patient/onboarding/medical-history should save medical history (Step 5)', async () => {
    const res = await request(app)
      .post('/api/v1/patient/onboarding/medical-history')
      .set('Authorization', `Bearer ${patientToken}`)
      .send({
        pastIllnesses: ['Dengue in 2021'],
        chronicConditions: ['Mild Hypertension'],
        familyMedicalHistory: 'Maternal history of heart disease',
      });

    expect(res.status).toBe(200);
    expect(res.body.data.chronicConditions).toContain('Mild Hypertension');
  });

  it('POST /api/v1/patient/onboarding/documents should generate secure signed URLs for uploads (Step 6)', async () => {
    const res = await request(app)
      .post('/api/v1/patient/onboarding/documents')
      .set('Authorization', `Bearer ${patientToken}`)
      .send({
        documents: [
          {
            documentType: 'PREVIOUS_PRESCRIPTION',
            title: 'Dr. Sen Prescription Nov 2025',
            fileUrl: '', // Will be assigned secure signed URL
          },
        ],
      });

    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data[0].fileUrl).toContain('token=sec_');
  });

  it('POST /api/v1/patient/onboarding/complete should finalize onboarding and set 100% completion (Step 7)', async () => {
    const res = await request(app)
      .post('/api/v1/patient/onboarding/complete')
      .set('Authorization', `Bearer ${patientToken}`)
      .send({
        shareWithConsultingDoctors: true,
        shareWithDiagnosticCenters: true,
        receiveHealthReminders: true,
        agreedToDataPolicy: true,
      });

    expect(res.status).toBe(200);
    expect(res.body.data.isCompleted).toBe(true);
    expect(res.body.data.profileCompletionPercentage).toBe(100);
  });

  it('POST /api/v1/patient/family-members should add and manage family profiles with guardian consent for minors', async () => {
    const addRes = await request(app)
      .post('/api/v1/patient/family-members')
      .set('Authorization', `Bearer ${patientToken}`)
      .send({
        fullName: 'Rohan Basu',
        relationship: 'CHILD',
        dateOfBirth: '2018-09-12',
        gender: 'MALE',
        bloodGroup: 'B+',
        isMinor: true,
        guardianConsentGiven: true,
      });

    expect(addRes.status).toBe(201);
    expect(addRes.body.data.fullName).toBe('Rohan Basu');
    const memberId = addRes.body.data.id;

    // List
    const listRes = await request(app)
      .get('/api/v1/patient/family-members')
      .set('Authorization', `Bearer ${patientToken}`);
    expect(listRes.body.data.length).toBeGreaterThanOrEqual(1);

    // Delete
    const delRes = await request(app)
      .delete(`/api/v1/patient/family-members/${memberId}`)
      .set('Authorization', `Bearer ${patientToken}`);
    expect(delRes.status).toBe(200);
  });
});
