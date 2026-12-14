import React from 'react';
import { Hero } from '../components/home/Hero';
import { SmartSearch } from '../components/home/SmartSearch';
import { ExploreSpecialties } from '../components/home/ExploreSpecialties';
import { HowItWorks } from '../components/home/HowItWorks';
import { DiagnosticBanner } from '../components/home/DiagnosticBanner';
import { WhyChooseDocTalk } from '../components/home/WhyChooseDocTalk';
import { PatientTestimonials } from '../components/home/PatientTestimonials';
import { FAQSection } from '../components/home/FAQSection';

export const HomePage: React.FC = () => {
  return (
    <div
      className="flex flex-col min-h-screen relative overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #F2FAFF 0%, #E9F7FC 22%, #F3FAFF 48%, #ECF8FD 75%, #E8F6FC 100%)',
      }}
    >
      {/* Continuous subtle ambient glows across the entire page */}
      <div
        className="absolute top-[120px] -right-40 w-[620px] h-[620px] rounded-full pointer-events-none opacity-45 blur-3xl"
        style={{ background: 'radial-gradient(circle, #BCEEF4 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[38%] -left-40 w-[560px] h-[560px] rounded-full pointer-events-none opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, #CBEFF8 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[18%] -right-32 w-[540px] h-[540px] rounded-full pointer-events-none opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #BCEEF4 0%, transparent 70%)' }}
      />

      {/* Section 2: Hero */}
      <Hero />

      {/* Section 3: Smart Search and Booking (Overlapping card) */}
      <SmartSearch />

      {/* Section 4: Explore Specialties */}
      <ExploreSpecialties />

      {/* Section 5: How DocTalk Works */}
      <HowItWorks />

      {/* Section 6: Diagnostic Services */}
      <DiagnosticBanner />

      {/* Section 7 & 8: Why Choose DocTalk */}
      <WhyChooseDocTalk />

      {/* Section 9: Patient Testimonials */}
      <PatientTestimonials />

      {/* Section 10: Frequently Asked Questions */}
      <FAQSection />
    </div>
  );
};
