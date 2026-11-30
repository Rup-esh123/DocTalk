import { Response } from 'express';
import { AuthRequest } from '../../middleware/auth';

const PRESCRIPTIONS = [
  {
    id: 'rx-201',
    appointmentId: 'apt-101',
    doctorId: 'doc-1',
    patientId: 'u-pat-1',
    doctorName: 'Dr. Arindam Mukherjee',
    diagnosis: 'Acute Viral Pharyngitis',
    items: [
      { name: 'Paracetamol 650mg', dosage: '1 tab', frequency: '1-0-1', duration: '3 days' },
      { name: 'Levocetirizine 5mg', dosage: '1 tab', frequency: '0-0-1', duration: '5 days' },
    ],
    advice: 'Drink warm water and rest.',
    createdAt: new Date().toISOString(),
  },
];

export const createPrescription = async (req: AuthRequest, res: Response): Promise<void> => {
  const { appointmentId, patientId, diagnosis, items, advice } = req.body;

  const newPrescription = {
    id: 'rx-' + Date.now(),
    appointmentId,
    doctorId: req.user?.id || 'doc-1',
    patientId,
    diagnosis,
    items,
    advice,
    createdAt: new Date().toISOString(),
  };

  PRESCRIPTIONS.push(newPrescription as any);

  res.status(201).json({
    success: true,
    message: 'Prescription created and signed successfully',
    data: newPrescription,
  });
};

export const getMyPrescriptions = async (req: AuthRequest, res: Response): Promise<void> => {
  res.json({
    success: true,
    count: PRESCRIPTIONS.length,
    data: PRESCRIPTIONS,
  });
};
