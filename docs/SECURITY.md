# DocTalk — Healthcare Privacy & Security Architecture

## 1. Compliance Checklist
- [x] Server-side RBAC (PATIENT, DOCTOR, DIAGNOSTIC_CENTER, ADMIN)
- [x] Ephemeral video consultations (no recording by default)
- [x] No exposure of medical records or reports via public URLs
- [x] Strict HMAC-SHA256 signature verification on Razorpay payment callbacks
- [x] Immutable security audit trail recording IP addresses and actor IDs
- [x] Prominent medical emergency disclaimer (dial 108 / nearest ER)
- [x] Input sanitization and parameterized queries via Prisma ORM
- [x] Helmet security headers & CORS policy restrictions

## 2. Telehealth & Telemedicine Compliance
- In accordance with the National Medical Commission (NMC) Telemedicine Practice Guidelines:
  - Prescriptions require registered medical practitioner's name, qualification, and registration number (WBMC).
  - Explicit patient consent is obtained prior to video consultation initiation.
  - Video consultation room IDs are cryptographically non-guessable.
