import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role, PatientProfile, DoctorProfile, DiagnosticCenter } from '@doctalk/shared-types';
import { DOCTORS, DIAGNOSTIC_CENTERS } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  patientProfile: PatientProfile | null;
  doctorProfile: DoctorProfile | null;
  centerProfile: DiagnosticCenter | null;
  role: Role | null;
  isAuthenticated: boolean;
  loginAs: (role: Role) => void;
  logout: () => void;
}

const DEFAULT_PATIENT: PatientProfile = {
  id: 'pat-1',
  userId: 'u-pat-1',
  fullName: 'Ananya Roy',
  avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
  city: 'Kolkata',
  address: 'Salt Lake, Sector 2, Kolkata - 700091',
  bloodGroup: 'O+',
  dateOfBirth: '1994-08-14',
  gender: 'FEMALE',
  emergencyContactName: 'Debraj Roy',
  emergencyContactPhone: '+91 98301 23456',
  allergies: ['Penicillin'],
  medicalConditions: ['Mild Asthma'],
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2026-02-01T00:00:00.000Z',
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  patientProfile: null,
  doctorProfile: null,
  centerProfile: null,
  role: null,
  isAuthenticated: false,
  loginAs: () => {},
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('doctalk_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [patientProfile, setPatientProfile] = useState<PatientProfile | null>(() => {
    const saved = localStorage.getItem('doctalk_patient');
    return saved ? JSON.parse(saved) : null;
  });

  const [doctorProfile, setDoctorProfile] = useState<DoctorProfile | null>(() => {
    const saved = localStorage.getItem('doctalk_doctor');
    return saved ? JSON.parse(saved) : null;
  });

  const [centerProfile, setCenterProfile] = useState<DiagnosticCenter | null>(() => {
    const saved = localStorage.getItem('doctalk_center');
    return saved ? JSON.parse(saved) : null;
  });

  const loginAs = (role: Role) => {
    let mockUser: User;
    if (role === 'PATIENT') {
      mockUser = {
        id: 'u-pat-1',
        email: 'ananya.roy@example.com',
        phone: '+91 98300 11223',
        role: 'PATIENT',
        status: 'ACTIVE',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2026-02-01T00:00:00.000Z',
      };
      setUser(mockUser);
      setPatientProfile(DEFAULT_PATIENT);
      setDoctorProfile(null);
      setCenterProfile(null);
      localStorage.setItem('doctalk_user', JSON.stringify(mockUser));
      localStorage.setItem('doctalk_patient', JSON.stringify(DEFAULT_PATIENT));
      localStorage.removeItem('doctalk_doctor');
      localStorage.removeItem('doctalk_center');
    } else if (role === 'DOCTOR') {
      const doc = DOCTORS[0];
      mockUser = {
        id: doc.userId,
        email: 'dr.arindam@doctalk.in',
        phone: '+91 98310 98765',
        role: 'DOCTOR',
        status: 'ACTIVE',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2026-02-01T00:00:00.000Z',
      };
      setUser(mockUser);
      setDoctorProfile(doc);
      setPatientProfile(null);
      setCenterProfile(null);
      localStorage.setItem('doctalk_user', JSON.stringify(mockUser));
      localStorage.setItem('doctalk_doctor', JSON.stringify(doc));
      localStorage.removeItem('doctalk_patient');
      localStorage.removeItem('doctalk_center');
    } else if (role === 'DIAGNOSTIC_CENTER') {
      const center = DIAGNOSTIC_CENTERS[0];
      mockUser = {
        id: center.userId,
        email: 'saltlake@suraksha.com',
        phone: '+91 33 6619 1000',
        role: 'DIAGNOSTIC_CENTER',
        status: 'ACTIVE',
        createdAt: '2023-01-01T00:00:00.000Z',
        updatedAt: '2026-02-01T00:00:00.000Z',
      };
      setUser(mockUser);
      setCenterProfile(center);
      setPatientProfile(null);
      setDoctorProfile(null);
      localStorage.setItem('doctalk_user', JSON.stringify(mockUser));
      localStorage.setItem('doctalk_center', JSON.stringify(center));
      localStorage.removeItem('doctalk_patient');
      localStorage.removeItem('doctalk_doctor');
    } else if (role === 'ADMIN') {
      mockUser = {
        id: 'u-admin-1',
        email: 'admin@doctalk.in',
        phone: '+91 98300 00001',
        role: 'ADMIN',
        status: 'ACTIVE',
        createdAt: '2023-01-01T00:00:00.000Z',
        updatedAt: '2026-02-01T00:00:00.000Z',
      };
      setUser(mockUser);
      setPatientProfile(null);
      setDoctorProfile(null);
      setCenterProfile(null);
      localStorage.setItem('doctalk_user', JSON.stringify(mockUser));
      localStorage.removeItem('doctalk_patient');
      localStorage.removeItem('doctalk_doctor');
      localStorage.removeItem('doctalk_center');
    }
  };

  const logout = () => {
    setUser(null);
    setPatientProfile(null);
    setDoctorProfile(null);
    setCenterProfile(null);
    localStorage.removeItem('doctalk_user');
    localStorage.removeItem('doctalk_patient');
    localStorage.removeItem('doctalk_doctor');
    localStorage.removeItem('doctalk_center');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        patientProfile,
        doctorProfile,
        centerProfile,
        role: user ? user.role : null,
        isAuthenticated: !!user,
        loginAs,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
