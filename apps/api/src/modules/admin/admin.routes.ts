import { Router } from 'express';
import { getDashboardStats, getAuditLogs } from './admin.controller';
import { authenticate, authorize } from '../../middleware/auth';

const router = Router();

router.get('/dashboard', authenticate, authorize(['ADMIN']), getDashboardStats);
router.get('/audit-logs', authenticate, authorize(['ADMIN']), getAuditLogs);

export default router;
