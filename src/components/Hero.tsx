import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_IMAGE, PRESS_MARKS } from '../data/brochureData';

interface HeroProps {
  onOpenInquiry: () => void;
}

export function Hero({ onOpenInquiry }: HeroProps) {
  return (
    <section
      id="top"
      className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top edition bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E0DBD1] hero-enter">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#5C5A54]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#A85D3B]" />
            <span>Studio Monograph &amp; Brochure — Edition 09</span>
          </div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-[#848078]">
            Copenhagen · Kyoto · Est. 2018
          </div>
        </div>

        {/* Headline + Copy Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end py-10 md:py-14">
          <div className="lg:col-span-8 hero-enter hero-enter-1">
            <h1 className="font-display text-[clamp(3.15rem,7.2vw,6.25rem)] leading-[0.95] tracking-[-0.025em] text-[#161614]">
              Shaping <em className="italic text-[#A85D3B] font-normal">quiet</em>{' '}
              architecture through natural &amp; crafted light.
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6 lg:pb-2 hero-enter hero-enter-2">
            <p className="text-[15px] md:text-base leading-[1.65] text-[#5C5A54] max-w-md">
              We are an independent lighting and spatial design studio partnering
              with architects, hotels, and cultural institutions to sculpt calm,
              enduring atmospheres.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-[#161614] text-[#F7F5F0] px-6 py-3 text-[13px] font-medium tracking-[0.02em] hover:bg-[#A85D3B] transition-colors duration-300 group"
              >
                Explore Monograph
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 rounded-full border border-[#161614]/20 text-[#161614] px-6 py-3 text-[13px] font-medium tracking-[0.02em] hover:border-[#161614] transition-colors duration-300 group"
              >
                Commission Study
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Hero Framed Editorial Photograph */}
        <div className="relative rounded-2xl overflow-hidden bg-[#EFECE5] hero-enter hero-enter-3 group">
          <div className="aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
            <img
              src={HERO_IMAGE}
              alt="Sunlit Copenhagen minimalist architectural gallery space with honed travertine walls, sculpted oak bench, and a slender brushed-brass linear pendant"
              className="w-full h-full object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
            />
          </div>

          {/* Subtle gradient scrim strictly under caption */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121210]/55 via-[#121210]/20 to-transparent" />

          {/* Floating architectural plate */}
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-4 text-[#F7F5F0]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#F7F5F0]/80 mb-1">
                Cover Study · Plate 00
              </p>
              <p className="font-display text-xl sm:text-2xl leading-tight">
                Bredgade Daylight Salon, Copenhagen
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-6 text-[11px] uppercase tracking-[0.16em] text-[#F7F5F0]/85 bg-[#121210]/40 backdrop-blur-md border border-[#F7F5F0]/15 rounded-full px-4 py-2">
              <span>2700K Warm Brass</span>
              <span className="w-1 h-1 rounded-full bg-[#F7F5F0]/50" />
              <span>Honed Travertine</span>
              <span className="w-1 h-1 rounded-full bg-[#F7F5F0]/50" />
              <span>CRI 97</span>
            </div>
          </div>
        </div>

        {/* Recognition / Press Strip */}
        <div className="mt-14 md:mt-16 pt-8 border-t border-[#E0DBD1] flex flex-col md:flex-row md:items-center justify-between gap-6 hero-enter hero-enter-4">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#848078] shrink-0">
            Featured In
          </span>
          <div className="flex flex-wrap items-center gap-x-8 md:gap-x-12 gap-y-3">
            {PRESS_MARKS.map((mark) => (
              <span
                key={mark}
                className="font-display text-xl md:text-2xl text-[#5C5A54]/75 hover:text-[#161614] transition-colors tracking-[0.01em] select-none"
              >
                {mark}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
