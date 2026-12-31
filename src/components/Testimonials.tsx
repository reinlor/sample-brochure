import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/brochureData';
import { useInView } from '../hooks/useInView';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const { ref, isVisible } = useInView(0.16);
  const active = TESTIMONIALS[index];

  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const handleNext = () =>
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  return (
    <section
      ref={ref}
      aria-label="Client testimonials"
      className="py-20 md:py-28 border-t border-[#E0DBD1] bg-[#EFECE5]/60"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10 text-center">
        <div className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#A85D3B] font-medium mb-8">
            06 — Collaborator Voices
          </p>

          <blockquote
            key={active.author}
            className="font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.18] tracking-[-0.015em] text-[#161614] animate-fade-in"
          >
            “{active.quote}”
          </blockquote>

          <div className="mt-8 flex flex-col items-center gap-1">
            <p className="text-sm font-semibold text-[#161614]">
              {active.author}
            </p>
            <p className="text-xs tracking-[0.04em] text-[#5C5A54]">
              {active.role} · {active.project}, {active.location}
            </p>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4 no-print">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-[#D4CEC2] flex items-center justify-center text-[#161614] hover:border-[#161614] hover:bg-[#FFFFFF] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.author}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Show quote from ${item.author}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === index
                      ? 'w-7 bg-[#A85D3B]'
                      : 'w-1.5 bg-[#C9C2B5] hover:bg-[#848078]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-[#D4CEC2] flex items-center justify-center text-[#161614] hover:border-[#161614] hover:bg-[#FFFFFF] transition-colors"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
