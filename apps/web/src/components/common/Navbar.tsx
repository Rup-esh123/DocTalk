import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
  const { isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleAuthAction = () => {
    if (isAuthenticated) {
      logout();
    }
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-borderLight transition-all">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 h-[80px] flex items-center justify-between">
        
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
        </nav>

        {/* Right Action Controls */}
        <div className="hidden lg:flex items-center gap-3">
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

          {/* Single Auth Button (Log In or Log Out) */}
          <button
            onClick={handleAuthAction}
            className="px-5 py-1.5 rounded-full border border-brand-teal text-brand-teal font-medium text-sm hover:bg-brand-teal hover:text-white transition-all shadow-2xs"
          >
            {isAuthenticated ? 'Log Out' : 'Log In'}
          </button>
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
          <Link to="/doctors" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-brand-darkText">Find Doctors</Link>
          <Link to="/doctors?type=ONLINE" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-brand-darkText">Online Consultation</Link>
          <Link to="/diagnostics" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-brand-darkText">Diagnostics</Link>
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleAuthAction();
              }}
              className="w-full py-2.5 rounded-full border border-brand-teal text-brand-teal font-medium text-sm hover:bg-brand-teal hover:text-white transition-all"
            >
              {isAuthenticated ? 'Log Out' : 'Log In'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
