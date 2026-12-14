import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { HomePage } from './pages/HomePage';
import { DoctorListingPage } from './pages/DoctorListingPage';
import { DiagnosticsPage } from './pages/DiagnosticsPage';
import { SpecialtiesPage } from './pages/SpecialtiesPage';
import { PatientPortal } from './pages/PatientPortal';
import { DoctorPortal } from './pages/DoctorPortal';
import { DiagnosticCenterPortal } from './pages/DiagnosticCenterPortal';
import { AdminPortal } from './pages/AdminPortal';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { PatientOnboardingPage } from './pages/patient/PatientOnboardingPage';
import { 
  AboutPage, 
  ContactPage, 
  PrivacyPolicyPage, 
  TermsPage, 
  RefundPolicyPage, 
  MedicalDisclaimerPage 
} from './pages/InfoPages';
import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent: React.FC = () => {
  const { pathname } = useLocation();
  const isAuthPage = pathname === '/login' || pathname === '/register' || pathname.startsWith('/patient/onboarding');

  return (
    <div className="flex flex-col min-h-screen">
      {!isAuthPage && <Navbar />}
      <main className="flex-1">
        <Routes>
          {/* Public Discovery */}
          <Route path="/" element={<HomePage />} />
          <Route path="/doctors" element={<DoctorListingPage />} />
          <Route path="/specialties" element={<SpecialtiesPage />} />
          <Route path="/diagnostics" element={<DiagnosticsPage />} />

          {/* Authentication Pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Patient Onboarding */}
          <Route path="/patient/onboarding" element={<PatientOnboardingPage />} />
          <Route path="/patient/onboarding/:step" element={<PatientOnboardingPage />} />

          {/* Portals */}
          <Route path="/patient" element={<PatientPortal />} />
          <Route path="/doctor" element={<DoctorPortal />} />
          <Route path="/diagnostic-center" element={<DiagnosticCenterPortal />} />
          <Route path="/admin" element={<AdminPortal />} />

          {/* Info & Legal */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/medical-disclaimer" element={<MedicalDisclaimerPage />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <LocationProvider>
        <Router>
          <ScrollToTop />
          <AppContent />
        </Router>
      </LocationProvider>
    </AuthProvider>
  );
};

export default App;
