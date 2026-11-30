import { Router } from 'express';
import { createPrescription, getMyPrescriptions } from './prescriptions.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();

router.post('/', authenticate, createPrescription);
router.get('/my', authenticate, getMyPrescriptions);

export default router;
