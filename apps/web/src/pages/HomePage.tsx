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
    <div className="flex flex-col min-h-screen">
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
