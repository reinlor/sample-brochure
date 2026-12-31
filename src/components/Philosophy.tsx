import { STUDIO_METRICS } from '../data/brochureData';
import { useInView } from '../hooks/useInView';

export function Philosophy() {
  const { ref, isVisible } = useInView(0.15);

  return (
    <section
      id="philosophy"
      ref={ref}
      className="py-20 md:py-32 border-t border-[#E0DBD1]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Index rail */}
          <div
            className={`lg:col-span-3 reveal ${isVisible ? 'is-visible' : ''}`}
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#A85D3B] font-medium mb-2">
              01 — Philosophy
            </p>
            <p className="text-sm text-[#848078] leading-relaxed max-w-[22ch]">
              Restraint as a design discipline. Shadow as an equal material.
            </p>
          </div>

          {/* Main editorial statement */}
          <div className="lg:col-span-9">
            <h2
              className={`font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.08] tracking-[-0.02em] text-[#161614] max-w-4xl reveal reveal-delay-1 ${
                isVisible ? 'is-visible' : ''
              }`}
            >
              “Good lighting never asks to be noticed. It reveals the grain of
              limestone, honors the passing hour, and makes a room feel deeply,
              unmistakably <em className="italic text-[#A85D3B]">human</em>.”
            </h2>

            <div
              className={`grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 md:mt-12 text-[15px] leading-[1.7] text-[#5C5A54] reveal reveal-delay-2 ${
                isVisible ? 'is-visible' : ''
              }`}
            >
              <p>
                Founded between Copenhagen’s long winter twilight and Kyoto’s
                tradition of soft shadow, Atelier Solen approaches every space
                by first asking what should remain unlit. By subtracting visual
                noise and hiding technical hardware inside architecture, light
                becomes quiet emotional guidance.
              </p>
              <p>
                Our multidisciplinary team pairs architectural lighting
                designers, optical engineers, and artisan metalworkers—ensuring
                each commissioned space or bespoke luminaire performs with
                museum-level precision while aging gracefully over decades.
              </p>
            </div>

            {/* Key studio metrics with hairline dividers */}
            <div
              className={`grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 mt-14 pt-10 border-t border-[#E0DBD1] reveal reveal-delay-3 ${
                isVisible ? 'is-visible' : ''
              }`}
            >
              {STUDIO_METRICS.map((item) => (
                <div key={item.label}>
                  <p className="font-display text-4xl md:text-5xl leading-none text-[#161614] tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-2.5 text-[13px] font-medium text-[#161614]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#848078]">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
