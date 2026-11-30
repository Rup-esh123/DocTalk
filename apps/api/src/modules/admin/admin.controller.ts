import { Request, Response } from 'express';

export const getDashboardStats = async (req: Request, res: Response): Promise<void> => {
  res.json({
    success: true,
    data: {
      totalUsers: 8420,
      totalDoctors: 142,
      verifiedDoctors: 138,
      totalCenters: 36,
      totalAppointments: 14500,
      totalDiagnosticBookings: 8900,
      totalTransactions: 23400,
      platformRevenueINR: 482500,
      pendingVerificationsCount: 2,
    },
  });
};

export const getAuditLogs = async (req: Request, res: Response): Promise<void> => {
  res.json({
    success: true,
    data: [
      { id: 'log-1', action: 'DOCTOR_VERIFIED', actor: 'admin@doctalk.in', time: new Date().toISOString() },
      { id: 'log-2', action: 'SETTLEMENT_BATCH_COMPLETED', actor: 'SYSTEM', time: new Date().toISOString() },
    ],
  });
};
