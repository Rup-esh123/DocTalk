import React from 'react';
import {
  Stethoscope,
  Sparkles,
  Heart,
  Baby,
  Bone,
  HeartPulse,
  Ear,
  Eye,
  Brain,
  Users,
  Droplets,
  Activity,
  Wind,
  ShieldCheck,
  Ribbon,
  ShieldAlert,
  Smile,
  Apple,
} from 'lucide-react';

export interface SpecialtyDetail {
  id: number;
  name: string;
  slug: string;
  description: string;
  doctorCount: string;
  bannerSrc: string;
  icon: React.ReactNode;
  iconBg: string;
}

export const ALL_SPECIALTIES: SpecialtyDetail[] = [
  {
    id: 1,
    name: 'General Physician',
    slug: 'general-physician',
    description: 'Primary care for fever, infections, routine checkups & chronic health.',
    doctorCount: '120+ Doctors',
    bannerSrc: '/specialties/banners/general-physician.png',
    icon: <Stethoscope className="w-4 h-4 text-[#00A896]" />,
    iconBg: 'bg-[#E3F7F5]',
  },
  {
    id: 2,
    name: 'Dermatology',
    slug: 'dermatology',
    description: 'Skin, hair, nail treatments, acne, eczema & cosmetic care.',
    doctorCount: '100+ Doctors',
    bannerSrc: '/specialties/banners/dermatology.png',
    icon: <Sparkles className="w-4 h-4 text-[#D97706]" />,
    iconBg: 'bg-[#FEF3C7]',
  },
  {
    id: 3,
    name: 'Gynaecology',
    slug: 'gynaecology',
    description: "Women's reproductive health, pregnancy care & PCOS.",
    doctorCount: '110+ Doctors',
    bannerSrc: '/specialties/banners/gynaecology.png',
    icon: <Heart className="w-4 h-4 text-[#DB2777]" />,
    iconBg: 'bg-[#FCE7F3]',
  },
  {
    id: 4,
    name: 'Paediatrics',
    slug: 'paediatrics',
    description: 'Child & infant health, vaccinations, growth & nutrition.',
    doctorCount: '90+ Doctors',
    bannerSrc: '/specialties/banners/paediatrics.png',
    icon: <Baby className="w-4 h-4 text-[#00A896]" />,
    iconBg: 'bg-[#E3F7F5]',
  },
  {
    id: 5,
    name: 'Orthopaedics',
    slug: 'orthopaedics',
    description: 'Bone, joint, spine, sports injury & arthritis care.',
    doctorCount: '85+ Doctors',
    bannerSrc: '/specialties/banners/orthopaedics.png',
    icon: <Bone className="w-4 h-4 text-[#0D9488]" />,
    iconBg: 'bg-[#CCFBF1]',
  },
  {
    id: 6,
    name: 'Cardiology',
    slug: 'cardiology',
    description: 'Heart health, blood pressure, ECG, heart disease & cardiac care.',
    doctorCount: '140+ Doctors',
    bannerSrc: '/specialties/banners/cardiology.png',
    icon: <HeartPulse className="w-4 h-4 text-[#E11D48]" />,
    iconBg: 'bg-[#FFE4E6]',
  },
  {
    id: 7,
    name: 'ENT (Ear, Nose & Throat)',
    slug: 'ent',
    description: 'Sinusitis, ear infections, hearing loss, tonsils & voice disorders.',
    doctorCount: '75+ Doctors',
    bannerSrc: '/specialties/banners/ent.png',
    icon: <Ear className="w-4 h-4 text-[#00A896]" />,
    iconBg: 'bg-[#E3F7F5]',
  },
  {
    id: 8,
    name: 'Eye & Vision (Ophthalmology)',
    slug: 'ophthalmology',
    description: 'Vision testing, cataract, glaucoma & retinal eye care.',
    doctorCount: '70+ Doctors',
    bannerSrc: '/specialties/banners/ophthalmology.png',
    icon: <Eye className="w-4 h-4 text-[#0284C7]" />,
    iconBg: 'bg-[#E0F2FE]',
  },
  {
    id: 9,
    name: 'Psychiatry',
    slug: 'mental-health',
    description: 'Mental wellness, anxiety, depression, stress & sleep therapy.',
    doctorCount: '85+ Doctors',
    bannerSrc: '/specialties/banners/mental-health.png',
    icon: <Brain className="w-4 h-4 text-[#7C3AED]" />,
    iconBg: 'bg-[#F3E8FF]',
  },
  {
    id: 10,
    name: 'Sexology',
    slug: 'sexology',
    description: 'Confidence, sexual wellness, fertility & reproductive counselling.',
    doctorCount: '60+ Doctors',
    bannerSrc: '/specialties/banners/sexology.png',
    icon: <Users className="w-4 h-4 text-[#9333EA]" />,
    iconBg: 'bg-[#F3E8FF]',
  },
  {
    id: 11,
    name: 'Diabetology',
    slug: 'diabetology',
    description: 'Type 1 & Type 2 diabetes control, insulin & metabolic care.',
    doctorCount: '80+ Doctors',
    bannerSrc: '/specialties/banners/diabetology.png',
    icon: <Droplets className="w-4 h-4 text-[#00A896]" />,
    iconBg: 'bg-[#E3F7F5]',
  },
  {
    id: 12,
    name: 'Gastroenterology',
    slug: 'gastroenterology',
    description: 'Digestive health, acidity, liver care, IBS & endoscopy.',
    doctorCount: '70+ Doctors',
    bannerSrc: '/specialties/banners/gastroenterology.png',
    icon: <Activity className="w-4 h-4 text-[#DB2777]" />,
    iconBg: 'bg-[#FCE7F3]',
  },
  {
    id: 13,
    name: 'Neurology',
    slug: 'neurology',
    description: 'Migraine, stroke care, epilepsy, nerve pain & memory disorders.',
    doctorCount: '65+ Doctors',
    bannerSrc: '/specialties/banners/neurology.png',
    icon: <Brain className="w-4 h-4 text-[#4F46E5]" />,
    iconBg: 'bg-[#E0E7FF]',
  },
  {
    id: 14,
    name: 'Pulmonology',
    slug: 'pulmonology',
    description: 'Asthma, COPD, chronic cough, sleep apnoea & lung health.',
    doctorCount: '60+ Doctors',
    bannerSrc: '/specialties/banners/pulmonology.png',
    icon: <Wind className="w-4 h-4 text-[#0891B2]" />,
    iconBg: 'bg-[#CFFAFE]',
  },
  {
    id: 15,
    name: 'Nephrology',
    slug: 'nephrology',
    description: 'Kidney health, renal stones, dialysis support & hypertension.',
    doctorCount: '65+ Doctors',
    bannerSrc: '/specialties/banners/nephrology.png',
    icon: <ShieldCheck className="w-4 h-4 text-[#E11D48]" />,
    iconBg: 'bg-[#FFE4E6]',
  },
  {
    id: 16,
    name: 'Urology',
    slug: 'urology',
    description: 'Urinary tract health, kidney stones, prostate & bladder care.',
    doctorCount: '55+ Doctors',
    bannerSrc: '/specialties/banners/urology.png',
    icon: <Activity className="w-4 h-4 text-[#00A896]" />,
    iconBg: 'bg-[#E3F7F5]',
  },
  {
    id: 17,
    name: 'Oncology',
    slug: 'oncology',
    description: 'Cancer care, treatment planning & follow-up support.',
    doctorCount: '50+ Doctors',
    bannerSrc: '/specialties/banners/oncology.png',
    icon: <Ribbon className="w-4 h-4 text-[#DB2777]" />,
    iconBg: 'bg-[#FCE7F3]',
  },
  {
    id: 18,
    name: 'Allergy & Immunology',
    slug: 'allergy-immunology',
    description: 'Allergic conditions, asthma, immune disorders & treatments.',
    doctorCount: '45+ Doctors',
    bannerSrc: '/specialties/banners/allergy-immunology.png',
    icon: <ShieldAlert className="w-4 h-4 text-[#00A896]" />,
    iconBg: 'bg-[#E3F7F5]',
  },
  {
    id: 19,
    name: 'Dentistry',
    slug: 'dentistry',
    description: 'Teeth, gum, oral health, cavities & dental procedures.',
    doctorCount: '60+ Doctors',
    bannerSrc: '/specialties/banners/dentistry.png',
    icon: <Smile className="w-4 h-4 text-[#0D9488]" />,
    iconBg: 'bg-[#CCFBF1]',
  },
  {
    id: 20,
    name: 'Nutrition & Dietetics',
    slug: 'nutrition-dietetics',
    description: 'Personalized diet plans, weight management & lifestyle nutrition.',
    doctorCount: '50+ Doctors',
    bannerSrc: '/specialties/banners/nutrition-dietetics.png',
    icon: <Apple className="w-4 h-4 text-[#16A34A]" />,
    iconBg: 'bg-[#DCFCE7]',
  },
];

// The 10 specialties displayed on the homepage (matching the homepage section)
const HOMEPAGE_SLUGS = [
  'general-physician',
  'mental-health',
  'dermatology',
  'sexology',
  'ent',
  'cardiology',
  'gynaecology',
  'orthopaedics',
  'paediatrics',
  'nephrology',
];

export const HOMEPAGE_SPECIALTIES: SpecialtyDetail[] = HOMEPAGE_SLUGS.map((slug) => {
  const found = ALL_SPECIALTIES.find((s) => s.slug === slug)!;
  if (slug === 'mental-health') {
    return { ...found, name: 'Mental Health' };
  }
  if (slug === 'ent') {
    return { ...found, name: 'ENT' };
  }
  return found;
});
