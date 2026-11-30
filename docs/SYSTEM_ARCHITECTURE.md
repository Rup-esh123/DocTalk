# DocTalk — System Architecture Document

## 1. High-Level Architecture
DocTalk is organized as a modular monolithic platform designed for extreme reliability, maintainability, and horizontal scalability.

```
                  +-----------------------------------+
                  |          Clients / Browsers        |
                  |   Desktop, Tablet, Mobile (Web)   |
                  +-----------------+-----------------+
                                    |
                            HTTPS / REST API
                                    |
                  +-----------------v-----------------+
                  |      Nginx / Cloudflare Gateway   |
                  +-----------------+-----------------+
                                    |
                  +-----------------v-----------------+
                  |      Express.js Modular API       |
                  |  - Auth & RBAC Middleware         |
                  |  - Doctors & Appointments Module  |
                  |  - Diagnostics & Reports Module   |
                  |  - Prescriptions Module           |
                  |  - Payments & Settlements Module  |
                  |  - Audit Log & Compliance Engine  |
                  +--------+-----------------+--------+
                           |                 |
         +-----------------+                 +----------------+
         |                                                    |
+--------v--------+                                 +---------v----------+
|  PostgreSQL DB  |                                 | External Services  |
|  (Prisma ORM)   |                                 | - Razorpay Gateway |
|                 |                                 | - Jitsi Meet Video |
|                 |                                 | - Supabase Storage |
|                 |                                 | - Resend / SMS     |
+-----------------+                                 +--------------------+
```

## 2. Monorepo Organization
- `apps/web`: React 18, Vite, TypeScript, Tailwind CSS, Lucide icons, Framer Motion
- `apps/api`: Node.js, Express, TypeScript, Zod, Vitest, Supertest
- `packages/shared-types`: Shared TypeScript interfaces and domain schemas
- `prisma`: Database relational schema and migration engine
