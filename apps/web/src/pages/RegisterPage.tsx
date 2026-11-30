import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  User, 
  Phone, 
  Stethoscope, 
  FlaskConical, 
  Calendar, 
  Video, 
  FileText 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Role } from '@doctalk/shared-types';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAs } = useAuth();

  const [selectedRole, setSelectedRole] = useState<Role>('PATIENT');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    if (!agreed) {
      alert('Please agree to the Terms & Conditions and Privacy Policy.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      loginAs(selectedRole);
      setIsLoading(false);

      if (selectedRole === 'PATIENT') {
        navigate('/patient/onboarding');
      } else if (selectedRole === 'DOCTOR') {
        navigate('/doctor');
      } else if (selectedRole === 'DIAGNOSTIC_CENTER') {
        navigate('/diagnostic-center');
      } else {
        navigate('/admin');
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF8FF] via-[#E8F8FA] to-[#DDF5F7] flex flex-col justify-between relative overflow-hidden font-sans">
      
      {/* Background decorative blob shapes */}
      <div 
        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(120,227,253,0.3) 0%, rgba(209,245,255,0.1) 70%, transparent 100%)'
        }}
      />
      <div 
        className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(52,246,242,0.2) 0%, transparent 70%)'
        }}
      />

      {/* Top Header */}
      <header className="w-full max-w-[1400px] mx-auto px-6 sm:px-12 py-6 flex items-center justify-between z-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00A896] to-[#00C9A7] flex items-center justify-center shadow-xs">
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z"/>
            </svg>
          </div>
          <div>
            <span className="text-[22px] font-bold font-serif text-[#102A4C] tracking-tight block leading-tight">
              DocTalk
            </span>
            <span className="text-[11px] font-medium text-[#64748B] tracking-normal block -mt-0.5">
              Better Care. Closer to You.
            </span>
          </div>
        </Link>

        {/* Right Nav */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-[#152C49] hidden sm:inline">
            Already have an account?
          </span>
          <button
            onClick={() => navigate('/login')}
            className="px-5 py-1.5 rounded-lg border-2 border-[#00A896] text-[#00A896] text-sm font-semibold hover:bg-[#00A896] hover:text-white transition-all bg-white/50"
          >
            Log In
          </button>
        </div>
      </header>

      {/* Main Grid Container */}
      <main className="max-w-[1340px] mx-auto px-6 sm:px-12 py-4 sm:py-6 flex-1 flex items-center justify-center w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-14 items-center w-full">
          
          {/* ── LEFT: Brand Message, Doctor Image & Feature Badges ── */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Tagline */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00A896]">
                JOIN DOCTALK
              </span>
              <span className="h-px w-10 bg-[#00A896] flex-shrink-0" />
            </div>

            {/* Headline */}
            <h1 className="font-serif leading-[1.18] tracking-tight mb-2">
              <span className="block text-[#102A4C] text-[32px] sm:text-[40px] lg:text-[44px] font-bold">
                Create Your Account
              </span>
              <span className="block text-[#102A4C] text-[32px] sm:text-[40px] lg:text-[44px] font-bold">
                and Take Charge of
              </span>
              <span className="block text-[#00A896] text-[32px] sm:text-[40px] lg:text-[44px] font-bold">
                Your Healthcare
              </span>
            </h1>

            {/* Description */}
            <p className="text-[#64748B] text-sm sm:text-base leading-relaxed max-w-[420px] mb-5">
              Book appointments, consult online, access reports and manage your health — all in one place.
            </p>

            {/* Doctors photo with organic cyan blob */}
            <div className="relative w-full max-w-[440px] flex items-end justify-center mb-5">
              <div
                className="absolute inset-0 m-auto pointer-events-none"
                style={{
                  width: '92%',
                  height: '88%',
                  background: 'radial-gradient(ellipse at 50% 50%, #9EEAE8 0%, #78E3FD 50%, #B6F2F0 85%, transparent 100%)',
                  borderRadius: '52% 48% 60% 40% / 46% 54% 46% 54%',
                }}
              />
              <img
                src="/hero-doctors.jpg"
                alt="DocTalk Healthcare Team"
                className="relative z-10 w-full h-auto max-h-[270px] object-contain object-bottom select-none"
                draggable={false}
              />
            </div>

            {/* 4 Feature Badges */}
            <div className="grid grid-cols-4 gap-3 sm:gap-4 w-full max-w-[440px]">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-xs border border-cyan-100 flex items-center justify-center text-[#00A896] mb-1.5">
                  <Calendar className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-[#152C49] text-center leading-tight">
                  Book<br />Appointments
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-xs border border-cyan-100 flex items-center justify-center text-[#00A896] mb-1.5">
                  <Video className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-[#152C49] text-center leading-tight">
                  Consult<br />Online
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-xs border border-cyan-100 flex items-center justify-center text-[#00A896] mb-1.5">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-[#152C49] text-center leading-tight">
                  Access<br />Prescriptions
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-xs border border-cyan-100 flex items-center justify-center text-[#00A896] mb-1.5">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-[#152C49] text-center leading-tight">
                  Book<br />Diagnostics
                </span>
              </div>
            </div>

          </div>

          {/* ── RIGHT: White Register Card ── */}
          <div className="flex justify-center w-full">
            <div className="bg-white rounded-[28px] shadow-[0_16px_50px_rgba(16,42,76,0.08)] border border-gray-100/90 p-6 sm:p-9 max-w-[530px] w-full">
              
              {/* Card Header */}
              <div className="text-center mb-5">
                <h2 className="text-2xl sm:text-[26px] font-bold font-serif text-[#102A4C]">
                  Create Your DocTalk Account
                </h2>
                <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                  Choose your account type and get started
                </p>
              </div>

              {/* Account Type Selector Pills */}
              <div className="flex items-center justify-between gap-2 p-1 bg-gray-50/80 rounded-2xl mb-5 border border-gray-100">
                <button
                  type="button"
                  onClick={() => setSelectedRole('PATIENT')}
                  className={`flex-1 py-2 px-2 sm:px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    selectedRole === 'PATIENT'
                      ? 'bg-[#D1F5FF] text-[#00A896] border border-[#00A896]/30 shadow-xs'
                      : 'bg-transparent text-[#64748B] hover:text-[#152C49]'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Patient</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRole('DOCTOR')}
                  className={`flex-1 py-2 px-2 sm:px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    selectedRole === 'DOCTOR'
                      ? 'bg-[#D1F5FF] text-[#00A896] border border-[#00A896]/30 shadow-xs'
                      : 'bg-transparent text-[#64748B] hover:text-[#152C49]'
                  }`}
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>Doctor</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRole('DIAGNOSTIC_CENTER')}
                  className={`flex-1 py-2 px-2 sm:px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    selectedRole === 'DIAGNOSTIC_CENTER'
                      ? 'bg-[#D1F5FF] text-[#00A896] border border-[#00A896]/30 shadow-xs'
                      : 'bg-transparent text-[#64748B] hover:text-[#152C49]'
                  }`}
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>Diagnostic Center</span>
                </button>
              </div>

              {/* Register Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5">
                
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-[#152C49] mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] placeholder:text-gray-400 focus:outline-hidden focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Email Address & Phone Number (2 columns) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#152C49] mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] placeholder:text-gray-400 focus:outline-hidden focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#152C49] mb-1">
                      Phone Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <Phone className="w-4 h-4" />
                      </div>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter your phone number"
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] placeholder:text-gray-400 focus:outline-hidden focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Password & Confirm Password (2 columns) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#152C49] mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create a password"
                        className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] placeholder:text-gray-400 focus:outline-hidden focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] bg-white transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#152C49] mb-1">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm your password"
                        className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-gray-200 text-sm text-[#152C49] placeholder:text-gray-400 focus:outline-hidden focus:border-[#00A896] focus:ring-1 focus:ring-[#00A896] bg-white transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Terms agreement checkbox */}
                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded text-[#00A896] border-gray-300 focus:ring-[#00A896] accent-[#00A896]"
                  />
                  <label htmlFor="terms" className="text-xs text-[#64748B] leading-snug">
                    I agree to the{' '}
                    <Link to="/terms" className="text-[#00A896] font-semibold hover:underline">
                      Terms & Conditions
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy-policy" className="text-[#00A896] font-semibold hover:underline">
                      Privacy Policy
                    </Link>{' '}
                    of DocTalk.
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-4 rounded-xl bg-[#00A896] hover:bg-[#008a7a] text-white font-semibold text-sm transition-all shadow-md shadow-[#00A896]/20 flex items-center justify-center gap-2 mt-2 active:scale-[0.99] disabled:opacity-70"
                >
                  <span>{isLoading ? 'Creating Account...' : 'Sign Up'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Social Login Divider */}
              <div className="relative my-5 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative inline-block px-3 bg-white text-[11px] font-medium text-gray-400 uppercase tracking-wider">
                  Or sign up with
                </div>
              </div>

              {/* Social Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    loginAs(selectedRole);
                    navigate(selectedRole === 'PATIENT' ? '/patient/onboarding' : selectedRole === 'DOCTOR' ? '/doctor' : '/diagnostic-center');
                  }}
                  className="w-full py-2.5 px-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-medium text-[#152C49] flex items-center justify-center gap-2 transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    loginAs(selectedRole);
                    navigate(selectedRole === 'PATIENT' ? '/patient/onboarding' : selectedRole === 'DOCTOR' ? '/doctor' : '/diagnostic-center');
                  }}
                  className="w-full py-2.5 px-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-medium text-[#152C49] flex items-center justify-center gap-2 transition-all"
                >
                  <svg className="w-4 h-4 fill-current text-black" viewBox="0 0 170 170">
                    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.66-7.81-11.87-14.32-6.97-10.74-12.28-22.75-15.93-36.02-3.65-13.27-5.48-25.56-5.48-36.87 0-14.54 3.49-26.65 10.47-36.33 6.98-9.68 15.82-14.63 26.52-14.86 4.79 0 10.23 1.3 16.32 3.91 6.09 2.61 10.02 4.02 11.78 4.23 2.18-.33 6.42-1.8 12.73-4.43 6.31-2.62 11.87-3.83 16.68-3.61 12.85.66 23.16 5.39 30.93 14.19-11.32 6.86-16.87 16.33-16.65 28.41.22 9.58 3.86 17.52 10.92 23.83 7.07 6.31 15.34 9.9 24.83 10.78-2.61 7.73-6.19 16.21-10.76 25.43zM119.22 31.84c0-7.39 2.67-14.2 8.01-20.44C132.57 5.16 139.31 1.25 147.45 0c.22 1.3.33 2.39.33 3.26 0 7.39-2.82 14.3-8.47 20.73-5.65 6.42-12.59 10.37-20.09 11.85-.22-1.3-.33-2.39-.33-4z"/>
                  </svg>
                  <span>Continue with Apple</span>
                </button>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Subtle bottom spacing */}
      <footer className="py-4 text-center text-xs text-gray-400 z-10">
        © 2026 DocTalk. All rights reserved.
      </footer>
    </div>
  );
};
