import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, ChevronDown, Search, Menu, X, User as UserIcon, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from '../../context/LocationContext';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout, role, loginAs } = useAuth();
  const { selectedCity, setSelectedCity, availableCities } = useLocation();
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const navigate = useNavigate();

  const getPortalLink = () => {
    switch (role) {
      case 'PATIENT': return '/patient';
      case 'DOCTOR': return '/doctor';
      case 'DIAGNOSTIC_CENTER': return '/diagnostic-center';
      case 'ADMIN': return '/admin';
      default: return '/patient';
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-borderLight transition-all">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-[80px] flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00A896] to-[#00C9A7] flex items-center justify-center shadow-sm">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z"/>
              </svg>
            </div>
            <div>
              <span className="text-[22px] font-bold font-serif text-brand-navy tracking-tight block leading-tight">
                DocTalk
              </span>
              <span className="text-[11px] font-medium text-brand-mutedText tracking-normal block -mt-0.5">
                Better Care. Closer to You.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-[14.5px] font-medium text-brand-darkText">
            <Link to="/doctors" className="hover:text-brand-teal transition-colors">
              Find Doctors
            </Link>
            <Link to="/doctors?type=ONLINE" className="hover:text-brand-teal transition-colors">
              Online Consultation
            </Link>
            <Link to="/diagnostics" className="hover:text-brand-teal transition-colors">
              Diagnostics
            </Link>
            <a href="/#how-it-works" className="hover:text-brand-teal transition-colors">
              How It Works
            </a>
            <Link to="/about" className="hover:text-brand-teal transition-colors">
              About
            </Link>
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* Location Selector Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowCityDropdown(!showCityDropdown)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-gray-200 text-sm font-medium text-brand-darkText hover:border-brand-teal transition-colors bg-white shadow-2xs"
              >
                <MapPin className="w-3.5 h-3.5 text-brand-teal" />
                <span>{selectedCity}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
              </button>

              {showCityDropdown && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50">
                  <div className="px-3 py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Select City
                  </div>
                  {availableCities.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        setSelectedCity(city);
                        setShowCityDropdown(false);
                      }}
                      className={`w-full text-left px-3.5 py-1.5 text-sm hover:bg-brand-bg transition-colors flex items-center justify-between ${
                        selectedCity === city ? 'font-semibold text-brand-teal' : 'text-gray-700'
                      }`}
                    >
                      {city}
                      {selectedCity === city && <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Icon Button */}
            <button
              onClick={() => {
                const el = document.getElementById('search-panel');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else navigate('/doctors');
              }}
              title="Search"
              className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:text-brand-teal hover:border-brand-teal transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link
                  to={getPortalLink()}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-brand-teal text-white text-sm font-medium hover:bg-brand-tealDark transition-colors shadow-2xs"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={logout}
                  title="Log out"
                  className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-red-500 hover:border-red-200 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="px-4 py-1.5 rounded-full border border-brand-teal text-brand-teal font-medium text-sm hover:bg-brand-tealLight transition-colors"
                >
                  Log In
                </button>
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="px-4 py-1.5 rounded-full bg-brand-teal text-white font-medium text-sm hover:bg-brand-tealDark transition-colors shadow-2xs"
                >
                  Get Started
                </button>
              </div>
            )}

          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-brand-darkText rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-4 space-y-3">
            <Link
              to="/doctors"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-brand-darkText"
            >
              Find Doctors
            </Link>
            <Link
              to="/doctors?type=ONLINE"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-brand-darkText"
            >
              Online Consultation
            </Link>
            <Link
              to="/diagnostics"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-brand-darkText"
            >
              Diagnostics
            </Link>
            <a
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-brand-darkText"
            >
              How It Works
            </a>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-brand-darkText"
            >
              About
            </Link>

            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    to={getPortalLink()}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 rounded-full bg-brand-teal text-white text-sm font-medium"
                  >
                    Open Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-center py-2 rounded-full border border-gray-200 text-sm font-medium text-gray-600"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setShowLoginModal(true);
                    }}
                    className="w-full py-2.5 rounded-full border border-brand-teal text-brand-teal text-sm font-medium"
                  >
                    Log In
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setShowLoginModal(true);
                    }}
                    className="w-full py-2.5 rounded-full bg-brand-teal text-white text-sm font-medium"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Quick Demo Sign-in Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-150">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-xl bg-brand-tealLight text-brand-teal mx-auto flex items-center justify-center mb-3">
                <UserIcon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif text-brand-navy">Welcome to DocTalk</h3>
              <p className="text-sm text-brand-mutedText mt-1">
                Choose a role to explore the complete functional portal
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  loginAs('PATIENT');
                  setShowLoginModal(false);
                  navigate('/patient');
                }}
                className="w-full p-3.5 rounded-xl border border-gray-200 hover:border-brand-teal hover:bg-brand-tealLight/30 flex items-center justify-between transition-all group"
              >
                <div className="text-left">
                  <div className="font-semibold text-brand-darkText group-hover:text-brand-teal">
                    Patient Portal
                  </div>
                  <div className="text-xs text-gray-500">
                    Book doctors, video calls, medical records & tests
                  </div>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-lightAqua text-brand-navy">
                  Login →
                </span>
              </button>

              <button
                onClick={() => {
                  loginAs('DOCTOR');
                  setShowLoginModal(false);
                  navigate('/doctor');
                }}
                className="w-full p-3.5 rounded-xl border border-gray-200 hover:border-brand-teal hover:bg-brand-tealLight/30 flex items-center justify-between transition-all group"
              >
                <div className="text-left">
                  <div className="font-semibold text-brand-darkText group-hover:text-brand-teal">
                    Doctor Portal
                  </div>
                  <div className="text-xs text-gray-500">
                    Appointments, digital Rx builder, availability & earnings
                  </div>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  Login →
                </span>
              </button>

              <button
                onClick={() => {
                  loginAs('DIAGNOSTIC_CENTER');
                  setShowLoginModal(false);
                  navigate('/diagnostic-center');
                }}
                className="w-full p-3.5 rounded-xl border border-gray-200 hover:border-brand-teal hover:bg-brand-tealLight/30 flex items-center justify-between transition-all group"
              >
                <div className="text-left">
                  <div className="font-semibold text-brand-darkText group-hover:text-brand-teal">
                    Diagnostic Center Portal
                  </div>
                  <div className="text-xs text-gray-500">
                    Test catalog, sample collections, package builder & reports
                  </div>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-sky-100 text-sky-800">
                  Login →
                </span>
              </button>

              <button
                onClick={() => {
                  loginAs('ADMIN');
                  setShowLoginModal(false);
                  navigate('/admin');
                }}
                className="w-full p-3.5 rounded-xl border border-gray-200 hover:border-brand-teal hover:bg-brand-tealLight/30 flex items-center justify-between transition-all group"
              >
                <div className="text-left">
                  <div className="font-semibold text-brand-darkText group-hover:text-brand-teal">
                    Administrator Portal
                  </div>
                  <div className="text-xs text-gray-500">
                    Provider verification, financial settlements & platform CMS
                  </div>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-purple-100 text-purple-800">
                  Login →
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
