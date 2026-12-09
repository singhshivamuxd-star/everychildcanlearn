import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Info } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data/testimonials';

export const TestimonialsPage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1
    );
  };

  const current = TESTIMONIALS_DATA[activeIndex];

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-charcoal">
          Testimonials
        </h1>
        <p className="mt-1 text-xs text-charcoal-muted">
          Stories from parents and students in our learning community.
        </p>
      </div>

      {/* Placeholder Notice */}
      <div className="flex items-start gap-2.5 rounded-2xl bg-yellow-light p-3.5 ring-1 ring-yellow">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-charcoal" />
        <p className="text-[11px] leading-relaxed text-charcoal-muted">
          The entries below are clearly marked sample placeholders ready to be
          replaced with verified parent and student quotes.
        </p>
      </div>

      {/* Featured Carousel Card */}
      <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-sage-light/80">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-sage-light px-2.5 py-1 text-[10px] font-bold text-sage-dark">
            {current.highlight}
          </span>
          <Quote className="h-5 w-5 text-peach" />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-charcoal">
          "{current.quote}"
        </p>

        <div className="mt-5 border-t border-sage-light/70 pt-3">
          <p className="font-heading text-sm font-extrabold text-charcoal">
            {current.author}
          </p>
          <p className="text-[11px] text-charcoal-muted">{current.role}</p>
        </div>

        {/* Carousel Controls */}
        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-charcoal ring-1 ring-sage-light transition active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex gap-1.5">
            {TESTIMONIALS_DATA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Go to testimonial ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex ? 'w-6 bg-sage' : 'w-2 bg-sage-light'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-charcoal ring-1 ring-sage-light transition active:scale-95"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* All Testimonials List */}
      <div className="space-y-3">
        <h2 className="font-heading text-base font-extrabold text-charcoal">
          All Feedback
        </h2>
        {TESTIMONIALS_DATA.map((t, idx) => (
          <div
            key={t.id}
            onClick={() => setActiveIndex(idx)}
            className={`cursor-pointer rounded-2xl p-4 transition ${
              idx === activeIndex
                ? 'bg-peach-light ring-1 ring-peach'
                : 'bg-white ring-1 ring-sage-light/80'
            }`}
          >
            <p className="text-xs leading-relaxed text-charcoal-muted">
              "{t.quote}"
            </p>
            <p className="mt-2 font-heading text-xs font-bold text-charcoal">
              — {t.author}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
