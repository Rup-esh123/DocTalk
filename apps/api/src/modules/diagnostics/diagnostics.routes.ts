import { Router } from 'express';
import { getTests, getPackages, createDiagnosticBooking } from './diagnostics.controller';

const router = Router();

router.get('/tests', getTests);
router.get('/packages', getPackages);
router.post('/bookings', createDiagnosticBooking);

export default router;
