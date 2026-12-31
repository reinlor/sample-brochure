import { useState } from 'react';
import { CRAFT_IMAGE, MATERIAL_SWATCHES } from '../data/brochureData';
import { useInView } from '../hooks/useInView';

function kelvinToLabel(kelvin: number) {
  if (kelvin <= 2200) return 'Candlelight Dusk';
  if (kelvin <= 2650) return 'Evening Sanctuary';
  if (kelvin <= 3000) return 'Warm Gallery';
  if (kelvin <= 3600) return 'Neutral Daylight';
  return 'Nordic Zenith';
}

function kelvinOverlayColor(kelvin: number) {
  // Subtle atmospheric filter from warm amber (1800K) to crisp daylight (4200K)
  const ratio = (kelvin - 1800) / (4200 - 1800);
  if (ratio < 0.5) {
    const alpha = (0.5 - ratio) * 0.42;
    return `rgba(218, 118, 46, ${alpha.toFixed(3)})`;
  }
  const alpha = (ratio - 0.5) * 0.28;
  return `rgba(170, 206, 240, ${alpha.toFixed(3)})`;
}

export function MaterialityBand() {
  const [selectedId, setSelectedId] = useState(MATERIAL_SWATCHES[0].id);
  const [kelvin, setKelvin] = useState(2400);
  const { ref, isVisible } = useInView(0.12);

  const activeSwatch =
    MATERIAL_SWATCHES.find((swatch) => swatch.id === selectedId) ??
    MATERIAL_SWATCHES[0];

  return (
    <section
      id="materiality"
      ref={ref}
      className="py-20 md:py-32 bg-[#121210] text-[#F5F2EB] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C87A55] font-medium mb-3">
              04 — Craft &amp; Materiality
            </p>
            <h2 className="font-display text-[clamp(2.4rem,5vw,4.1rem)] leading-[1.03] tracking-[-0.02em] text-[#F5F2EB]">
              Light only reveals itself{' '}
              <em className="italic font-normal text-[#C87A55]">through</em>{' '}
              surface.
            </h2>
          </div>
          <p className="text-sm md:text-[15px] leading-[1.7] text-[#B8B2A6] max-w-md">
            Explore how color temperature transforms shadow depth and inspect
            our studio’s signature natural materials.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Atmospheric Photo + Interactive Kelvin Control */}
          <div
            className={`lg:col-span-7 reveal reveal-delay-1 ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden bg-[#1C1B18] border border-[#F5F2EB]/10">
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src={CRAFT_IMAGE}
                  alt="Atmospheric Kyoto evening salon illuminated by concealed warm cove light and handcrafted Mino washi lantern"
                  className="w-full h-full object-cover object-center"
                />
                {/* Live Kelvin Color Temperature Wash */}
                <div
                  className="absolute inset-0 transition-colors duration-200 pointer-events-none mix-blend-soft-light"
                  style={{ backgroundColor: kelvinOverlayColor(kelvin) }}
                />
                <div
                  className="absolute inset-0 transition-opacity duration-200 pointer-events-none"
                  style={{
                    backgroundColor: kelvinOverlayColor(kelvin),
                    opacity: 0.35,
                  }}
                />
              </div>

              {/* Interactive Color Temperature Bar */}
              <div className="p-5 md:p-6 bg-[#181714] border-t border-[#F5F2EB]/10 no-print">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A9488]">
                      Interactive Mood Study
                    </p>
                    <p className="text-sm font-medium text-[#F5F2EB] mt-0.5">
                      {kelvinToLabel(kelvin)}
                    </p>
                  </div>
                  <span className="font-display text-2xl md:text-3xl text-[#C87A55] tabular-nums">
                    {kelvin}K
                  </span>
                </div>

                <label htmlFor="kelvin-range" className="sr-only">
                  Adjust ambient color temperature in Kelvin
                </label>
                <input
                  id="kelvin-range"
                  type="range"
                  min={1800}
                  max={4200}
                  step={50}
                  value={kelvin}
                  onChange={(e) => setKelvin(Number(e.target.value))}
                  className="w-full kelvin-slider"
                />

                <div className="flex justify-between text-[10px] uppercase tracking-[0.14em] text-[#8A8479] mt-2">
                  <span>1800K Ember</span>
                  <span>2700K Warm</span>
                  <span>4200K Daylight</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Material Library */}
          <div
            className={`lg:col-span-5 flex flex-col gap-6 reveal reveal-delay-2 ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A9488] mb-4">
                Material Library · Select Swatch
              </p>
              <div className="grid grid-cols-2 gap-3">
                {MATERIAL_SWATCHES.map((swatch) => {
                  const active = swatch.id === activeSwatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setSelectedId(swatch.id)}
                      className={`group flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-300 ${
                        active
                          ? 'bg-[#1F1E1A] border-[#C87A55]'
                          : 'bg-[#181714] border-[#F5F2EB]/10 hover:border-[#F5F2EB]/30'
                      }`}
                    >
                      <span
                        className="w-9 h-9 rounded-full shrink-0 border border-[#F5F2EB]/20 shadow-inner transition-transform duration-300 group-hover:scale-105"
                        style={{ backgroundColor: swatch.colorHex }}
                      />
                      <span className="min-w-0">
                        <span className="block text-[13px] font-medium text-[#F5F2EB] truncate">
                          {swatch.name.split(' ').slice(-2).join(' ')}
                        </span>
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#8A8479]">
                          {swatch.specCode}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Swatch Detail Card */}
            <div className="rounded-2xl bg-[#181714] border border-[#F5F2EB]/10 p-6 md:p-7">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#F5F2EB]/10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C87A55]">
                    {activeSwatch.specCode} · {activeSwatch.origin}
                  </span>
                  <h3 className="font-display text-3xl text-[#F5F2EB] mt-1">
                    {activeSwatch.name}
                  </h3>
                </div>
                <span
                  className="w-11 h-11 rounded-full border border-[#F5F2EB]/20 shrink-0"
                  style={{ backgroundColor: activeSwatch.colorHex }}
                />
              </div>

              <p className="mt-5 text-[14px] leading-[1.7] text-[#C7C2B7]">
                {activeSwatch.note}
              </p>

              <dl className="mt-6 pt-5 border-t border-[#F5F2EB]/10 grid grid-cols-1 gap-3 text-[13px]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#8A8479]">Finish</dt>
                  <dd className="text-[#F5F2EB] text-right">
                    {activeSwatch.finish}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#8A8479]">Optical Response</dt>
                  <dd className="text-[#F5F2EB] text-right">
                    {activeSwatch.lightBehavior}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
