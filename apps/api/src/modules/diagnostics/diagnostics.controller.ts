import { Request, Response } from 'express';

const TESTS = [
  { id: 'test-1', name: 'Complete Blood Count (CBC)', code: 'CBC-01', category: 'Haematology', sampleType: 'Blood', price: 300 },
  { id: 'test-2', name: 'Lipid Profile Screen', code: 'LIP-02', category: 'Biochemistry', sampleType: 'Blood', price: 650 },
  { id: 'test-3', name: 'Thyroid Profile (T3, T4, TSH)', code: 'THY-03', category: 'Endocrinology', sampleType: 'Blood', price: 550 },
];

const PACKAGES = [
  { id: 'pkg-1', title: 'DocTalk Comprehensive Full Body Checkup', price: 3200, discountedPrice: 1499, testCount: 64 },
  { id: 'pkg-2', title: 'DocTalk Senior Citizen Vital Care Package', price: 4500, discountedPrice: 2199, testCount: 72 },
];

export const getTests = async (req: Request, res: Response): Promise<void> => {
  res.json({ success: true, count: TESTS.length, data: TESTS });
};

export const getPackages = async (req: Request, res: Response): Promise<void> => {
  res.json({ success: true, count: PACKAGES.length, data: PACKAGES });
};

export const createDiagnosticBooking = async (req: Request, res: Response): Promise<void> => {
  const { testIds, isHomeCollection, address, date } = req.body;
  res.status(201).json({
    success: true,
    message: 'Diagnostic test booked successfully',
    data: {
      bookingId: 'db-' + Date.now(),
      status: 'CONFIRMED',
      date,
      isHomeCollection,
    },
  });
};
