import { Router } from 'express';
import { getDoctors, getDoctorById } from './doctors.controller';

const router = Router();

router.get('/', getDoctors);
router.get('/:id', getDoctorById);

export default router;
