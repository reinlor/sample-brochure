import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { SERVICES } from '../data/brochureData';
import { useInView } from '../hooks/useInView';

interface ServicesProps {
  onInquireService: (serviceTitle: string) => void;
}

export function Services({ onInquireService }: ServicesProps) {
  const [expandedId, setExpandedId] = useState<string>(SERVICES[0].id);
  const { ref, isVisible } = useInView(0.12);

  return (
    <section
      id="services"
      ref={ref}
      className="py-20 md:py-32 border-t border-[#E0DBD1]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Sticky Header */}
          <div
            className={`lg:col-span-4 lg:sticky lg:top-28 self-start reveal ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#A85D3B] font-medium mb-3">
              03 — Capabilities
            </p>
            <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-[#161614]">
              From daylight modeling to custom objects.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#5C5A54]">
              Every engagement is tailored to the scale and architectural poise
              of the project—whether a private coastal villa or a multi-gallery
              cultural wing.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.16em] text-[#848078]">
              Select a discipline to review deliverables
            </p>
          </div>

          {/* Right Expandable Hairline Accordion */}
          <div
            className={`lg:col-span-8 border-t border-[#E0DBD1] reveal reveal-delay-1 ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            {SERVICES.map((service) => {
              const isOpen = expandedId === service.id;
              return (
                <div
                  key={service.id}
                  className="border-b border-[#E0DBD1] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId((prev) =>
                        prev === service.id ? '' : service.id
                      )
                    }
                    aria-expanded={isOpen}
                    className="w-full py-7 md:py-8 flex items-start justify-between gap-6 text-left group"
                  >
                    <div className="flex items-baseline gap-5 md:gap-8 min-w-0">
                      <span className="text-xs font-medium tracking-[0.16em] text-[#A85D3B] shrink-0">
                        {service.index}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl md:text-4xl leading-[1.08] text-[#161614] group-hover:text-[#A85D3B] transition-colors">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm md:text-[15px] text-[#5C5A54] max-w-xl">
                          {service.summary}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`mt-1 w-9 h-9 rounded-full border border-[#D4CEC2] flex items-center justify-center text-[#161614] shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 bg-[#161614] text-[#F7F5F0] border-[#161614]'
                          : 'group-hover:border-[#161614]'
                      }`}
                    >
                      <Plus className="w-4 h-4" strokeWidth={1.6} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-8 pl-9 md:pl-[4.25rem] pr-2 md:pr-12">
                        <p className="text-[15px] leading-[1.7] text-[#5C5A54] max-w-2xl">
                          {service.details}
                        </p>

                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                          {service.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-center gap-2.5 text-[13px] text-[#161614]"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#A85D3B] shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-7 pt-5 border-t border-[#E0DBD1]/80 flex flex-wrap items-center justify-between gap-4">
                          <span className="text-xs uppercase tracking-[0.16em] text-[#848078]">
                            Typical Timeline:{' '}
                            <strong className="text-[#161614] font-medium">
                              {service.timeline}
                            </strong>
                          </span>

                          <button
                            type="button"
                            onClick={() => onInquireService(service.title)}
                            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#A85D3B] hover:text-[#161614] transition-colors group/btn no-print"
                          >
                            Discuss this capability
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
