import { Router } from 'express';
import { createAppointment, getMyAppointments } from './appointments.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();

router.post('/', authenticate, createAppointment);
router.get('/my', authenticate, getMyAppointments);

export default router;
