import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, Youtube, Instagram, Facebook, Linkedin, Twitter, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#0B1B33] text-gray-300 pt-16 pb-12 relative overflow-hidden">
      
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-12 border-b border-gray-800">
          
          {/* Brand & Socials (Col span 3) */}
          <div className="lg:col-span-3 space-y-4">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00A896] to-[#00C9A7] flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z"/>
                </svg>
              </div>
              <div>
                <span className="text-xl font-bold font-serif text-white tracking-tight block leading-tight">
                  DocTalk
                </span>
                <span className="text-[10px] text-gray-400 font-medium block">
                  Better Care. Closer to You.
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
              A comprehensive healthcare platform connecting patients, doctors, and diagnostic centers.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-gray-700 flex items-center justify-center text-gray-300 hover:text-brand-teal hover:border-brand-teal transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-gray-700 flex items-center justify-center text-gray-300 hover:text-brand-teal hover:border-brand-teal transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-gray-700 flex items-center justify-center text-gray-300 hover:text-brand-teal hover:border-brand-teal transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-gray-700 flex items-center justify-center text-gray-300 hover:text-brand-teal hover:border-brand-teal transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-gray-700 flex items-center justify-center text-gray-300 hover:text-brand-teal hover:border-brand-teal transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* For Patients (Col span 2) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-white mb-3.5">
              For Patients
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <Link to="/doctors" className="hover:text-white transition-colors">
                  Find Doctors
                </Link>
              </li>
              <li>
                <Link to="/doctors?type=ONLINE" className="hover:text-white transition-colors">
                  Online Consultation
                </Link>
              </li>
              <li>
                <Link to="/diagnostics" className="hover:text-white transition-colors">
                  Book Diagnostics
                </Link>
              </li>
              <li>
                <Link to="/patient" className="hover:text-white transition-colors">
                  My Appointments
                </Link>
              </li>
              <li>
                <Link to="/patient" className="hover:text-white transition-colors">
                  Prescriptions & Reports
                </Link>
              </li>
            </ul>
          </div>

          {/* For Providers (Col span 2) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-white mb-3.5">
              For Providers
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <Link to="/doctor" className="hover:text-white transition-colors">
                  For Doctors
                </Link>
              </li>
              <li>
                <Link to="/diagnostic-center" className="hover:text-white transition-colors">
                  For Diagnostic Centers
                </Link>
              </li>
              <li>
                <Link to="/doctor" className="hover:text-white transition-colors">
                  Provider Verification
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Company (Col span 1.5) */}
          <div className="lg:col-span-1">
            <h4 className="text-sm font-semibold text-white mb-3.5">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About DocTalk
                </Link>
              </li>
              <li>
                <Link to="/#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal (Col span 1.5) */}
          <div className="lg:col-span-1">
            <h4 className="text-sm font-semibold text-white mb-3.5">
              Legal
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="hover:text-white transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/medical-disclaimer" className="hover:text-white transition-colors">
                  Medical Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay Updated (Col span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold text-white">
              Stay Updated
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Get health tips, platform updates, and important announcements.
            </p>

            <form onSubmit={handleSubscribe} className="relative flex items-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full h-10 pl-3.5 pr-12 rounded-xl bg-white text-gray-800 text-xs outline-hidden focus:ring-2 focus:ring-brand-teal"
              />
              <button
                type="submit"
                className="absolute right-1 w-8 h-8 rounded-lg bg-brand-teal hover:bg-brand-tealDark text-white flex items-center justify-center transition-colors"
                title="Subscribe"
              >
                {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            {subscribed && (
              <span className="text-[11px] text-emerald-400 block">
                Thank you for subscribing!
              </span>
            )}
          </div>

        </div>

        {/* Bottom Bar: Copyright & Medical Emergency Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            © 2026 DocTalk. All rights reserved.
          </div>

          <div className="flex items-center gap-1.5 text-gray-400 text-center sm:text-right">
            <Info className="w-3.5 h-3.5 text-gray-500 shrink-0" />
            <span>
              Not for medical emergencies. For urgent care, please contact your nearest hospital or call 108.
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
