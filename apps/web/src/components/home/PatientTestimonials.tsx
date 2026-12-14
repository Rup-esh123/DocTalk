import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, MessageSquareText, Star, BadgeCheck } from 'lucide-react';
import { REVIEWS } from '../../data/mockData';

export const PatientTestimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative overflow-hidden py-16 md:py-20 bg-transparent">

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E3F7F5] text-[#008C7E] text-xs font-semibold mb-3">
            <MessageSquareText className="w-3.5 h-3.5" />
            <span>Patient Testimonials</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-[#102A4C] leading-tight">
            What Our Patients Say
          </h2>

          <p className="text-sm sm:text-[15px] text-[#475569] mt-2">
            Real experiences from patients who trust DocTalk for their healthcare needs.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          
          {/* Left Arrow */}
          <button
            type="button"
            onClick={prevSlide}
            title="Previous review"
            className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-gray-100 text-[#00A896] items-center justify-center hover:border-[#00A896] shadow-[0_6px_20px_rgba(16,42,76,0.08)] transition-all active:scale-90"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={nextSlide}
            title="Next review"
            className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-gray-100 text-[#00A896] items-center justify-center hover:border-[#00A896] shadow-[0_6px_20px_rgba(16,42,76,0.08)] transition-all active:scale-90"
          >
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* 3 Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={review.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`bg-white rounded-2xl p-6 sm:p-7 border transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                    isActive
                      ? 'border-[#00A896]/60 shadow-[0_12px_32px_rgba(0,168,150,0.1)]'
                      : 'border-gray-100 shadow-[0_6px_24px_rgba(16,42,76,0.04)] hover:border-[#00A896]/30'
                  }`}
                >
                  <div>
                    {/* Top Row: Quote Icon Left + 5 Gold Stars Right */}
                    <div className="flex items-center justify-between mb-4">
                      <svg className="w-8 h-6 text-[#34D8C7]" viewBox="0 0 36 26" fill="currentColor">
                        <path d="M14.5 13.5C14.5 19.5 10.5 24 4.5 25.5L3 22.5C6.5 21 8.5 18.5 9 15H3.5C1.5 15 0 13.5 0 11.5V4.5C0 2.5 1.5 1 3.5 1H11C13 1 14.5 2.5 14.5 4.5V13.5ZM35 13.5C35 19.5 31 24 25 25.5L23.5 22.5C27 21 29 18.5 29.5 15H24C22 15 20.5 13.5 20.5 11.5V4.5C20.5 2.5 22 1 24 1H31.5C33.5 1 35 2.5 35 4.5V13.5Z" />
                      </svg>

                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: review.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Review Quote Text */}
                    <p className="text-[13.5px] text-[#152C49] leading-relaxed mb-6 italic">
                      “{review.comment}”
                    </p>
                  </div>

                  {/* Author Footer */}
                  <div className="flex items-center gap-3.5 pt-4 border-t border-gray-100">
                    <img
                      src={review.userAvatar}
                      alt={review.userName}
                      className="w-11 h-11 rounded-full object-cover border-2 border-[#D1F5FF] shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-[14px] font-heading font-semibold text-[#102A4C]">
                          {review.userName}
                        </h4>
                        <BadgeCheck className="w-4 h-4 text-white fill-[#00A896] shrink-0" />
                      </div>
                      <span className="text-xs text-[#64748B] block">
                        {review.userCity}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Carousel Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View testimonial ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === activeIndex
                    ? 'w-2.5 bg-[#00A896]'
                    : 'w-2.5 bg-[#CFEAF2] hover:bg-[#99D6E8]'
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
