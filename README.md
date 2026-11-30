# DocTalk — Complete Healthcare Platform

> **Better Care. Closer to You.**  
> A complete, responsive, secure, database-connected multi-portal healthcare platform tailored for the Indian market (Kolkata & surrounding regions).

---

## 🏥 Product Overview
DocTalk bridges patients, verified doctors, and accredited diagnostic centers through one unified, secure ecosystem.

### Key Capabilities
- **Exact Reference-Matched Frontend:** Pixel-accurate implementation of the DocTalk design system across 11 vertical homepage sections, matching supplied design references.
- **Smart Search & Booking:** Instant tabbed switching between Doctor discovery, Online Video Consultations, and Diagnostic Lab testing.
- **Specialty Discovery:** 9 visual medical specialty modules with direct filtering.
- **Four Dedicated Portals:**
  - **Patient Portal (`/patient`):** Appointments queue, live HD video consultations via Jitsi, digital prescriptions vault, lab report downloads.
  - **Doctor Portal (`/doctor`):** Consultation queue, NMC-compliant digital prescription builder, availability slot scheduler, 10% commission earnings tracking.
  - **Diagnostic Center Portal (`/diagnostic-center`):** Test catalog, home sample collection dispatch, NABL lab report upload.
  - **Administrator Console (`/admin`):** Provider WBMC credential verification, financial commission oversight, and immutable security audit logs.
- **Payment & Video Integrations:** Razorpay India gateway order creation with signature verification, and ephemeral Jitsi Meet video rooms.

---

## 🛠️ Technology Stack
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Lucide React, Framer Motion, React Router v7.
- **Backend:** Node.js, Express.js, TypeScript, Modular Monolithic Architecture, REST APIs.
- **Database:** PostgreSQL with Prisma ORM (25+ normalized relational models).
- **Authentication:** Server-side RBAC (PATIENT, DOCTOR, DIAGNOSTIC_CENTER, ADMIN).
- **Security & Privacy:** NMC Telemedicine Guidelines compliant, end-to-end encrypted consultations, signed document URLs.

---

## 🚀 Quick Start
```bash
# 1. Install dependencies
pnpm install

# 2. Generate Prisma Client
pnpm db:generate

# 3. Run development servers (Web & API)
pnpm dev

# 4. Run automated test suite
pnpm test

# 5. Build production bundle
pnpm build
```

---

## 📂 Repository Structure
```text
doctalk/
├── apps/
│   ├── web/                     # React Frontend Application
│   │   ├── src/
│   │   │   ├── components/      # Common & Section-matched components
│   │   │   ├── pages/           # Public pages & 4 role-based portals
│   │   │   ├── context/         # Auth & Location providers
│   │   │   └── data/            # Realistic Kolkata healthcare mock dataset
│   └── api/                     # Express Modular Monolith Backend
│       ├── src/
│       │   ├── modules/         # Auth, Doctors, Appointments, Diagnostics, Prescriptions, Payments, Admin
│       │   ├── middleware/      # Auth, RBAC, Error Handling
│       │   └── config/          # Environment & Gateway configuration
│       └── tests/               # Vitest & Supertest automated test suite
├── packages/
│   └── shared-types/            # Shared TypeScript domain contracts
├── prisma/
│   └── schema.prisma            # Comprehensive PostgreSQL Prisma schema
├── docs/                        # Architecture, PRD, DB, API, Security, Deployment guides
└── IMPLEMENTATION_STATUS.md     # Feature tracking and phase status
```

---

## 🛡️ Medical Emergency Disclaimer
DocTalk is not an emergency response service. If you are experiencing a medical emergency, please dial **108** or proceed immediately to the nearest hospital emergency room.
