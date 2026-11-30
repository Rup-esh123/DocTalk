import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { errorHandler } from './middleware/errorHandler';

// Route imports
import authRoutes from './modules/auth/auth.routes';
import doctorRoutes from './modules/doctors/doctors.routes';
import appointmentRoutes from './modules/appointments/appointments.routes';
import diagnosticRoutes from './modules/diagnostics/diagnostics.routes';
import prescriptionRoutes from './modules/prescriptions/prescriptions.routes';
import paymentRoutes from './modules/payments/payments.routes';
import adminRoutes from './modules/admin/admin.routes';
import patientRoutes from './modules/patient-onboarding/patient-onboarding.routes';

const app: Application = express();

// Global Middlewares
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// Health check endpoint
app.get('/api/v1/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'DocTalk Healthcare Modular API',
    region: 'Kolkata, India',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// API Modules Mount
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/doctors', doctorRoutes);
app.use('/api/v1/appointments', appointmentRoutes);
app.use('/api/v1/diagnostics', diagnosticRoutes);
app.use('/api/v1/prescriptions', prescriptionRoutes);
app.use('/api/v1/payments', paymentRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/patient', patientRoutes);

// Error handling middleware
app.use(errorHandler);

export default app;
