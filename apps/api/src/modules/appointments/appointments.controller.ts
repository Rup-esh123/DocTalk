import { Response } from 'express';
import { AuthRequest } from '../../middleware/auth';

const APPOINTMENTS = [
  {
    id: 'apt-101',
    patientId: 'u-pat-1',
    doctorId: 'doc-1',
    doctorName: 'Dr. Arindam Mukherjee',
    date: '2026-11-30',
    time: '05:00 PM',
    type: 'ONLINE',
    status: 'CONFIRMED',
    meetingLink: 'https://meet.jit.si/doctalk-telehealth-apt101',
    amount: 650,
  },
];

export const createAppointment = async (req: AuthRequest, res: Response): Promise<void> => {
  const { doctorId, date, time, type = 'ONLINE', symptoms } = req.body;

  const newAppointment = {
    id: 'apt-' + Date.now(),
    patientId: req.user?.id || 'u-pat-1',
    doctorId,
    date,
    time,
    type,
    status: 'CONFIRMED',
    meetingLink: `https://meet.jit.si/doctalk-telehealth-apt-${Date.now()}`,
    symptoms,
    createdAt: new Date().toISOString(),
  };

  APPOINTMENTS.push(newAppointment as any);

  res.status(201).json({
    success: true,
    message: 'Appointment scheduled successfully',
    data: newAppointment,
  });
};

export const getMyAppointments = async (req: AuthRequest, res: Response): Promise<void> => {
  res.json({
    success: true,
    count: APPOINTMENTS.length,
    data: APPOINTMENTS,
  });
};
