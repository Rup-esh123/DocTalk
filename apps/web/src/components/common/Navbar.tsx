import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
  const { isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  const isHome = pathname === '/';
  const isOnline = pathname === '/doctors' && search.includes('type=ONLINE');
  const isDoctors = pathname === '/doctors' && !isOnline;
  const isDiagnostics = pathname.startsWith('/diagnostics');
  const isAbout = pathname === '/about';

  const handleAuthAction = () => {
    if (isAuthenticated) {
      logout();
    }
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all">
      <div className="w-full px-4 sm:px-6 lg:px-8 h-[84px] flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center shrink-0">
          <img
            src="/doctalk-logo.jpg"
            alt="DocTalk"
            className="h-14 w-auto object-contain mix-blend-multiply"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-[#152C49]">
          <Link
            to="/"
            className={`px-2 py-1.5 transition-colors ${
              isHome ? 'text-[#00A896] font-semibold' : 'hover:text-[#00A896]'
            }`}
          >
            Home
          </Link>

          <Link
            to="/doctors"
            className={`px-2 py-1.5 transition-colors ${
              isDoctors ? 'text-[#00A896] font-semibold' : 'hover:text-[#00A896]'
            }`}
          >
            Find Doctors
          </Link>

          <Link
            to="/doctors?type=ONLINE"
            className={`px-2 py-1.5 transition-colors ${
              isOnline ? 'text-[#00A896] font-semibold' : 'hover:text-[#00A896]'
            }`}
          >
            Online Consultation
          </Link>

          <Link
            to="/diagnostics"
            className={`px-2 py-1.5 transition-colors ${
              isDiagnostics ? 'text-[#00A896] font-semibold' : 'hover:text-[#00A896]'
            }`}
          >
            Diagnostics
          </Link>

          <Link
            to="/about"
            className={`px-2 py-1.5 transition-colors ${
              isAbout ? 'text-[#00A896] font-semibold' : 'hover:text-[#00A896]'
            }`}
          >
            About Us
          </Link>
        </nav>

        {/* Right Action Controls */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {/* Search Icon Button */}
          <button
            onClick={() => {
              const el = document.getElementById('search-panel');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
              else navigate('/doctors');
            }}
            title="Search"
            className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-[#152C49] hover:text-[#00A896] hover:border-[#00A896] transition-colors shadow-2xs"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Single Auth Button (Log In or Log Out) */}
          <button
            onClick={handleAuthAction}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00A896] to-[#0D9488] hover:from-[#008f80] hover:to-[#0b7d72] text-white font-semibold text-sm transition-all shadow-sm"
          >
            <User className="w-4 h-4" />
            <span>{isAuthenticated ? 'Log Out' : 'Log In'}</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#152C49] rounded-lg hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-4 space-y-2.5">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-[#00A896]">Home</Link>
          <Link to="/doctors" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-[#152C49]">Find Doctors</Link>
          <Link to="/doctors?type=ONLINE" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-[#152C49]">Online Consultation</Link>
          <Link to="/diagnostics" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-[#152C49]">Diagnostics</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-[#152C49]">About Us</Link>
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleAuthAction();
              }}
              className="w-full py-2.5 rounded-full bg-[#00A896] text-white font-medium text-sm flex items-center justify-center gap-2"
            >
              <User className="w-4 h-4" />
              <span>{isAuthenticated ? 'Log Out' : 'Log In'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
