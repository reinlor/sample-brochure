import { useState } from 'react';
import { PROCESS_STAGES } from '../data/brochureData';
import { useInView } from '../hooks/useInView';

export function Process() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, isVisible } = useInView(0.14);
  const current = PROCESS_STAGES[activeIndex];
  const progressPercent = ((activeIndex + 1) / PROCESS_STAGES.length) * 100;

  return (
    <section
      id="process"
      ref={ref}
      className="py-20 md:py-32 border-t border-[#E0DBD1]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#A85D3B] font-medium mb-3">
              05 — Methodology
            </p>
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.04] tracking-[-0.02em] text-[#161614]">
              A disciplined four-stage process.
            </h2>
          </div>
          <p className="text-sm md:text-[15px] text-[#5C5A54] max-w-sm leading-relaxed">
            Seamless collaboration with architects, lighting engineers, and
            contractors from earliest sketch to final twilight aiming.
          </p>
        </div>

        {/* Interactive Stage Selector Bar */}
        <div className={`reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
          <div className="relative mb-10">
            <div className="h-[1px] w-full bg-[#E0DBD1]" />
            <div
              className="absolute top-0 left-0 h-[2px] bg-[#A85D3B] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Design process stages"
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10"
          >
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left p-5 rounded-xl border transition-all duration-300 ${
                    isActive
                      ? 'bg-[#FFFFFF] border-[#161614]/20 shadow-[0_8px_30px_-14px_rgba(22,22,20,0.14)]'
                      : 'bg-transparent border-transparent hover:bg-[#EFECE5]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-[11px] font-medium tracking-[0.18em] ${
                        isActive ? 'text-[#A85D3B]' : 'text-[#848078]'
                      }`}
                    >
                      {stage.index}
                    </span>
                    <span className="text-[11px] text-[#848078]">
                      {stage.duration}
                    </span>
                  </div>
                  <p
                    className={`font-display text-2xl md:text-[1.75rem] leading-tight transition-colors ${
                      isActive ? 'text-[#161614]' : 'text-[#5C5A54]'
                    }`}
                  >
                    {stage.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Editorial Card */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E0DBD1] p-7 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#A85D3B] font-medium mb-3">
                Phase {current.index} · {current.duration}
              </p>
              <h3 className="font-display text-3xl md:text-5xl leading-[1.06] text-[#161614]">
                {current.headline}
              </h3>
              <p className="mt-5 text-[15px] leading-[1.75] text-[#5C5A54] max-w-2xl">
                {current.description}
              </p>
            </div>

            <div className="lg:col-span-5 lg:pl-10 lg:border-l border-[#E0DBD1]">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#848078] mb-4">
                Key Stage Deliverables
              </p>
              <ul className="space-y-3">
                {current.outputs.map((output, i) => (
                  <li
                    key={output}
                    className="flex items-center justify-between gap-4 py-2.5 border-b border-[#E0DBD1]/70 last:border-b-0"
                  >
                    <span className="text-[14px] font-medium text-[#161614]">
                      {output}
                    </span>
                    <span className="text-[11px] tracking-[0.14em] text-[#A85D3B]">
                      0{i + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
