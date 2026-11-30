import React from 'react';
import { Mail, Phone, MapPin, ShieldAlert, Award, Clock } from 'lucide-react';

export const AboutPage: React.FC = () => (
  <div className="py-16 bg-brand-bg min-h-screen">
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 space-y-12">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
          ABOUT DOCTALK
        </span>
        <h1 className="text-4xl font-bold font-serif text-brand-navy">
          Better Care. Closer to You.
        </h1>
        <p className="text-base text-brand-mutedText max-w-2xl mx-auto leading-relaxed">
          DocTalk is a unified digital healthcare platform designed specifically for patients, doctors, and diagnostic centers across Kolkata and India.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-brand-borderLight shadow-card text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-brand-lightAqua text-brand-teal mx-auto flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-lg text-brand-navy">Verified Medical Providers</h3>
          <p className="text-xs text-brand-mutedText leading-relaxed">
            Every doctor on DocTalk is rigorously verified against the West Bengal Medical Council (WBMC) and National Medical Commission (NMC).
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-brand-borderLight shadow-card text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-brand-lightAqua text-brand-teal mx-auto flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-lg text-brand-navy">Instant Care & Telehealth</h3>
          <p className="text-xs text-brand-mutedText leading-relaxed">
            Encrypted HD video consultations with real-time digital prescriptions and automated diagnostic report storage.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-brand-borderLight shadow-card text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-brand-lightAqua text-brand-teal mx-auto flex items-center justify-center">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-lg text-brand-navy">Local Care in Kolkata</h3>
          <p className="text-xs text-brand-mutedText leading-relaxed">
            Serving Salt Lake, Park Street, Gariahat, New Town, Howrah, and surrounding neighborhoods with doorstep diagnostic collections.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export const ContactPage: React.FC = () => (
  <div className="py-16 bg-brand-bg min-h-screen">
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
      <div className="text-center space-y-3 mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
          GET IN TOUCH
        </span>
        <h1 className="text-4xl font-bold font-serif text-brand-navy">
          Contact DocTalk Support
        </h1>
        <p className="text-base text-brand-mutedText">
          We are here to assist with bookings, patient queries, doctor verification, and technical assistance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Contact Info */}
        <div className="md:col-span-5 bg-white p-6 rounded-2xl border border-brand-borderLight shadow-card space-y-6">
          <h3 className="font-bold text-lg text-brand-navy">Our Kolkata Office</h3>
          
          <div className="space-y-4 text-xs sm:text-sm text-brand-darkText">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
              <span>DocTalk Healthcare Solutions Pvt. Ltd.<br />Sector V, Salt Lake, Kolkata, West Bengal - 700091</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-brand-teal shrink-0" />
              <span>+91 33 2357 8900 / 1800 200 4567</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-brand-teal shrink-0" />
              <span>support@doctalk.in</span>
            </div>
          </div>

          <div className="p-3.5 bg-brand-bg rounded-xl text-xs text-gray-500">
            Support hours: 08:00 AM – 10:00 PM (Monday to Sunday)
          </div>
        </div>

        {/* Support Form */}
        <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-brand-borderLight shadow-card">
          <h3 className="font-bold text-lg text-brand-navy mb-4">Send us a Message</h3>
          <form onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully! Our team will respond shortly.'); }} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-brand-mutedText mb-1">Your Full Name</label>
              <input type="text" required placeholder="John Doe" className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-sm outline-hidden focus:border-brand-teal" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-brand-mutedText mb-1">Email Address</label>
              <input type="email" required placeholder="name@example.com" className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-sm outline-hidden focus:border-brand-teal" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-brand-mutedText mb-1">Subject</label>
              <input type="text" required placeholder="Appointment query or provider assistance" className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-sm outline-hidden focus:border-brand-teal" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-brand-mutedText mb-1">Message</label>
              <textarea rows={4} required placeholder="How can we assist you today?" className="w-full p-3 rounded-xl border border-gray-200 text-sm outline-hidden focus:border-brand-teal" />
            </div>
            <button type="submit" className="w-full py-3 rounded-full bg-brand-teal text-white text-sm font-semibold hover:bg-brand-tealDark transition-all shadow-xs">
              Submit Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
);

export const PrivacyPolicyPage: React.FC = () => (
  <div className="py-16 bg-white min-h-screen">
    <div className="max-w-[800px] mx-auto px-4 sm:px-6 prose prose-slate">
      <h1 className="font-serif text-3xl font-bold text-brand-navy mb-6">Privacy Policy</h1>
      <p className="text-sm text-gray-500">Effective Date: November 2026</p>
      
      <p className="text-sm leading-relaxed text-gray-700">
        DocTalk is committed to protecting the privacy, confidentiality, and security of all medical and personal data entrusted to us by patients, registered medical practitioners, and accredited diagnostic centers.
      </p>

      <h3 className="text-lg font-bold text-brand-navy mt-6">1. Indian Healthcare & Telemedicine Privacy Standards</h3>
      <p className="text-sm leading-relaxed text-gray-700">
        DocTalk complies with the Information Technology Act, 2000, Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Telemedicine Practice Guidelines issued by the National Medical Commission (NMC).
      </p>

      <h3 className="text-lg font-bold text-brand-navy mt-6">2. Patient Medical Data Protection</h3>
      <p className="text-sm leading-relaxed text-gray-700">
        All prescriptions, diagnostic reports, and medical consultations are strictly confidential and encrypted at rest and in transit. Your medical documents are never shared publicly or accessed by any third party without your explicit consent.
      </p>

      <h3 className="text-lg font-bold text-brand-navy mt-6">3. Video Consultation Security</h3>
      <p className="text-sm leading-relaxed text-gray-700">
        Online consultations hosted via Jitsi Meet are ephemeral and end-to-end encrypted. DocTalk does not record, store, or monitor video consultations between doctors and patients by default.
      </p>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="py-16 bg-white min-h-screen">
    <div className="max-w-[800px] mx-auto px-4 sm:px-6 prose prose-slate">
      <h1 className="font-serif text-3xl font-bold text-brand-navy mb-6">Terms & Conditions</h1>
      <p className="text-sm text-gray-500">Effective Date: November 2026</p>
      
      <h3 className="text-lg font-bold text-brand-navy mt-6">1. Acceptance of Terms</h3>
      <p className="text-sm leading-relaxed text-gray-700">
        By accessing or using DocTalk, you agree to be bound by these terms. DocTalk operates as an intermediary marketplace facilitating connections between patients, verified medical practitioners, and certified diagnostic laboratories.
      </p>

      <h3 className="text-lg font-bold text-brand-navy mt-6">2. Doctor Verification & Practitioner Responsibility</h3>
      <p className="text-sm leading-relaxed text-gray-700">
        All registered medical practitioners are independently licensed professionals responsible for providing medical diagnosis, treatment recommendations, and prescriptions in accordance with Indian medical council standards.
      </p>
    </div>
  </div>
);

export const RefundPolicyPage: React.FC = () => (
  <div className="py-16 bg-white min-h-screen">
    <div className="max-w-[800px] mx-auto px-4 sm:px-6 prose prose-slate">
      <h1 className="font-serif text-3xl font-bold text-brand-navy mb-6">Refund & Cancellation Policy</h1>
      <p className="text-sm text-gray-500">Effective Date: November 2026</p>
      
      <h3 className="text-lg font-bold text-brand-navy mt-6">1. Appointment Cancellations</h3>
      <p className="text-sm leading-relaxed text-gray-700">
        Patients may cancel or reschedule a doctor appointment up to 2 hours prior to the scheduled slot for a 100% refund processed back to the original payment source.
      </p>

      <h3 className="text-lg font-bold text-brand-navy mt-6">2. Diagnostic Test Cancellations</h3>
      <p className="text-sm leading-relaxed text-gray-700">
        Diagnostic bookings can be cancelled at any time prior to the arrival of the sample collection technician or prior to the visit to the diagnostic center. Once samples are collected, the fee is non-refundable.
      </p>

      <h3 className="text-lg font-bold text-brand-navy mt-6">3. Refund Processing Time</h3>
      <p className="text-sm leading-relaxed text-gray-700">
        Refunds are executed via Razorpay and typically reflect in your bank account, UPI ID, or credit card within 5 to 7 working days.
      </p>
    </div>
  </div>
);

export const MedicalDisclaimerPage: React.FC = () => (
  <div className="py-16 bg-white min-h-screen">
    <div className="max-w-[800px] mx-auto px-4 sm:px-6 prose prose-slate">
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3 mb-8">
        <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <h3 className="font-bold text-amber-900 m-0">EMERGENCY MEDICAL DISCLAIMER</h3>
          <p className="text-xs text-amber-800 mt-1 mb-0">
            DocTalk is NOT an emergency response service. If you are experiencing a medical emergency, severe chest pain, shortness of breath, heavy bleeding, or acute trauma, please dial 108 or proceed immediately to the nearest hospital emergency room.
          </p>
        </div>
      </div>

      <h1 className="font-serif text-3xl font-bold text-brand-navy mb-6">Medical Disclaimer</h1>
      <p className="text-sm leading-relaxed text-gray-700">
        The information, articles, and recommendations available on DocTalk are intended solely for educational and informational purposes. Nothing on this website constitutes autonomous or algorithmic medical diagnosis. Medical advice is provided solely by the licensed human doctor with whom you consult.
      </p>
    </div>
  </div>
);
