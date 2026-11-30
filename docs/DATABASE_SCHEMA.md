# DocTalk — Database Schema & Data Models

## Core Relational Models

### 1. User & Identity
- `User`: Primary account record with unique email, phone, role (`PATIENT`, `DOCTOR`, `DIAGNOSTIC_CENTER`, `ADMIN`), account status.
- `PatientProfile`: Demographic details, city (default Kolkata), blood group, emergency contact, allergy records.
- `DoctorProfile`: Professional details, qualifications, WBMC registration number, experience years, specialty relationship, consultation fees.
- `DiagnosticCenter`: Establishment details, NABL license, operating hours, home sample collection capability.

### 2. Clinical & Medical Domain
- `Specialty`: Medical specialties (General Physician, Dermatology, Cardiology, ENT, etc.).
- `DoctorAvailabilitySlot`: Day of week, start/end time, consultation type (`ONLINE`, `IN_PERSON`, `BOTH`).
- `Appointment`: Link between Patient, Doctor, scheduled timestamp, symptoms, status, and payment.
- `Consultation`: Meeting duration, clinical notes, vitals JSON, Jitsi tokenized room ID.
- `Prescription`: Digitally signed prescription with medication items, dosage, frequency, and instructions.

### 3. Diagnostic Testing
- `DiagnosticTest`: Test name, code, clinical category, sample type (Blood, Urine), turnaround time.
- `CenterTestPrice`: Custom pricing and availability per diagnostic center.
- `HealthPackage`: Bundled preventive health checkups with test counts and pricing.
- `DiagnosticBooking`: Appointment for home collection or center visit.
- `DiagnosticReport`: Secure PDF lab report linked to patient and booking.

### 4. Financial & Administrative
- `Payment`: Razorpay order ID, payment ID, signature, base amount, platform fee (₹50), commission (10%), provider settlement.
- `Refund`: Audit record of cancelled appointments with refund reason.
- `AuditLog`: Immutable log of verification actions, admin interventions, and compliance events with IP and timestamp.
