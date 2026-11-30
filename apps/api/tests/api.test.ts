import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app';

describe('DocTalk Healthcare Platform API Test Suite', () => {
  it('GET /api/v1/health should return 200 and healthy status', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.region).toBe('Kolkata, India');
  });

  it('GET /api/v1/doctors should list verified doctors', async () => {
    const res = await request(app).get('/api/v1/doctors');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data[0]).toHaveProperty('registrationNumber');
    expect(res.body.data[0]).toHaveProperty('consultationFee');
  });

  it('GET /api/v1/diagnostics/tests should list diagnostic tests', async () => {
    const res = await request(app).get('/api/v1/diagnostics/tests');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data[0].name).toContain('Complete Blood Count');
  });

  it('POST /api/v1/auth/register should register patient and issue JWT token', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({
      email: 'test.patient@example.com',
      password: 'SecurePassword123!',
      fullName: 'Test Patient',
      phone: '+919830099999',
      role: 'PATIENT',
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty('token');
  });

  it('POST /api/v1/payments/create-order should calculate platform fee and provider settlement accurately', async () => {
    const res = await request(app).post('/api/v1/payments/create-order').send({
      amount: 600, // Consultation fee
      entityType: 'APPOINTMENT',
      entityId: 'apt-test-1',
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.breakdown.baseAmount).toBe(600);
    expect(res.body.data.breakdown.platformFee).toBe(50);
    expect(res.body.data.breakdown.totalPayable).toBe(650);
    expect(res.body.data.breakdown.commissionFee).toBe(60); // 10% of 600
    expect(res.body.data.breakdown.providerPayout).toBe(540); // 600 - 60
  });

  it('GET /api/v1/admin/dashboard should reject requests without Admin authentication', async () => {
    const res = await request(app).get('/api/v1/admin/dashboard');
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});
