import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { REVIEWS } from '../../data/mockData';

export const PatientTestimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 md:py-20 bg-brand-bg relative">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
              PATIENT TESTIMONIALS
            </span>
            <span className="h-0.5 w-8 bg-brand-teal rounded-full" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-brand-navy">
            What Our Patients Say
          </h2>
          <p className="text-sm sm:text-base text-brand-mutedText mt-1.5">
            Real experiences from patients who trust DocTalk for their healthcare needs.
          </p>
        </div>

        {/* Carousel Container with side arrows */}
        <div className="relative">
          
          {/* Left Navigation Arrow */}
          <button
            onClick={prevSlide}
            title="Previous review"
            className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-600 flex items-center justify-center hover:text-brand-teal hover:border-brand-teal shadow-md transition-all active:scale-90"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            onClick={nextSlide}
            title="Next review"
            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-600 flex items-center justify-center hover:text-brand-teal hover:border-brand-teal shadow-md transition-all active:scale-90"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-brand-borderLight shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Teal Quote Icon */}
                  <div className="text-brand-teal mb-4">
                    <Quote className="w-8 h-8 fill-brand-teal/20 text-brand-teal" />
                  </div>

                  {/* Review Quote Text */}
                  <p className="text-sm text-brand-darkText leading-relaxed mb-6 font-normal italic">
                    "{review.comment}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3.5 pt-4 border-t border-gray-100">
                  <img
                    src={review.userAvatar}
                    alt={review.userName}
                    className="w-11 h-11 rounded-full object-cover border-2 border-brand-lightAqua"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-brand-navy">
                      {review.userName}
                    </h4>
                    <span className="text-xs text-brand-mutedText">
                      {review.userCity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-borderLight" />
            <span className="w-6 h-2.5 rounded-full bg-brand-teal" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-borderLight" />
          </div>

        </div>

      </div>
    </section>
  );
};
