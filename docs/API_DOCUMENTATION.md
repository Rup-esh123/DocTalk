# DocTalk — REST API Documentation

Base URL: `http://localhost:5000/api/v1`

## 1. Authentication
- `POST /auth/register` — Register a new patient, doctor, or center.
- `POST /auth/login` — Authenticate and receive JWT session bearer token.
- `GET /auth/me` — Retrieve active session user profile.

## 2. Doctors
- `GET /doctors` — Search doctors with filters (`specialty`, `q`, `city`, `type=ONLINE|IN_PERSON`).
- `GET /doctors/:id` — Detailed doctor profile, credentials, and fee.

## 3. Appointments
- `POST /appointments` — Schedule a doctor consultation (Online or In-Clinic).
- `GET /appointments/my` — Retrieve user appointments.

## 4. Diagnostics
- `GET /diagnostics/tests` — Catalog of laboratory tests (CBC, Lipid, Thyroid, etc.).
- `GET /diagnostics/packages` — Health checkup packages.
- `POST /diagnostics/bookings` — Book home sample collection or center visit.

## 5. Prescriptions
- `POST /prescriptions` — Doctor issues a digitally signed prescription.
- `GET /prescriptions/my` — Patient retrieves prescriptions.

## 6. Payments
- `POST /payments/create-order` — Create Razorpay order with platform fee and commission breakdown.
- `POST /payments/verify` — Validate Razorpay HMAC signature.
- `POST /payments/webhook` — Razorpay asynchronous event handler.

## 7. Administration
- `GET /admin/dashboard` — Platform KPIs (users, verifications, revenue).
- `GET /admin/audit-logs` — Immutable compliance audit log entries.
