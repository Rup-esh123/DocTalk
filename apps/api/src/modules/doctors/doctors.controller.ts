import { Request, Response } from 'express';

// Seed doctor data for the API
const DOCTORS = [
  {
    id: 'doc-1',
    fullName: 'Dr. Arindam Mukherjee',
    qualification: 'MBBS, MD (Internal Medicine)',
    specialty: 'General Physician',
    specialtySlug: 'general-physician',
    registrationNumber: 'WBMC/64921',
    experienceYears: 14,
    consultationFee: 600,
    city: 'Kolkata',
    rating: 4.9,
    totalReviews: 248,
    allowsOnline: true,
    allowsInPerson: true,
  },
  {
    id: 'doc-2',
    fullName: 'Dr. Debolina Sen',
    qualification: 'MBBS, MD (Dermatology)',
    specialty: 'Dermatology',
    specialtySlug: 'dermatology',
    registrationNumber: 'WBMC/72810',
    experienceYears: 11,
    consultationFee: 800,
    city: 'Kolkata',
    rating: 4.9,
    totalReviews: 312,
    allowsOnline: true,
    allowsInPerson: true,
  },
  {
    id: 'doc-3',
    fullName: 'Dr. Subhasish Ghosh',
    qualification: 'MBBS, MD, DM (Cardiology)',
    specialty: 'Cardiology',
    specialtySlug: 'cardiology',
    registrationNumber: 'WBMC/51294',
    experienceYears: 18,
    consultationFee: 1200,
    city: 'Kolkata',
    rating: 5.0,
    totalReviews: 430,
    allowsOnline: true,
    allowsInPerson: true,
  },
];

export const getDoctors = async (req: Request, res: Response): Promise<void> => {
  const { specialty, q, city = 'Kolkata', type } = req.query;

  let results = DOCTORS;

  if (specialty) {
    results = results.filter((d) => d.specialtySlug === specialty);
  }

  if (type === 'ONLINE') {
    results = results.filter((d) => d.allowsOnline);
  } else if (type === 'IN_PERSON') {
    results = results.filter((d) => d.allowsInPerson);
  }

  if (q) {
    const term = String(q).toLowerCase();
    results = results.filter(
      (d) =>
        d.fullName.toLowerCase().includes(term) ||
        d.specialty.toLowerCase().includes(term)
    );
  }

  res.json({
    success: true,
    count: results.length,
    data: results,
  });
};

export const getDoctorById = async (req: Request, res: Response): Promise<void> => {
  const doctor = DOCTORS.find((d) => d.id === req.params.id);
  if (!doctor) {
    res.status(404).json({ success: false, message: 'Doctor not found.' });
    return;
  }
  res.json({ success: true, data: doctor });
};
