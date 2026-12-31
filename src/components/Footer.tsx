import { FormEvent, useState } from 'react';
import { ArrowRight, ArrowUp, Check } from 'lucide-react';
import { BrandMark } from './Navbar';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#121210] text-[#F5F2EB] pt-16 md:pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#F5F2EB]/12">
          {/* Brand summary */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5">
              <BrandMark className="w-5 h-5 text-[#C87A55]" />
              <span className="font-display text-2xl leading-none">
                Atelier Solen
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#9A9488] max-w-xs">
              Architectural lighting and bespoke luminaire design rooted in
              Nordic daylight clarity and Japanese shadow craft.
            </p>
          </div>

          {/* Index */}
          <div className="md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#8A8479] mb-4">
              Index
            </p>
            <ul className="space-y-2.5 text-sm text-[#CFCAC0]">
              <li>
                <a href="#philosophy" className="hover:text-[#F5F2EB] transition-colors">
                  Philosophy
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#F5F2EB] transition-colors">
                  Selected Work
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#F5F2EB] transition-colors">
                  Capabilities
                </a>
              </li>
              <li>
                <a href="#materiality" className="hover:text-[#F5F2EB] transition-colors">
                  Craft &amp; Materials
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#F5F2EB] transition-colors">
                  Process
                </a>
              </li>
            </ul>
          </div>

          {/* Studios */}
          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#8A8479] mb-4">
              Studios
            </p>
            <div className="space-y-4 text-sm text-[#CFCAC0]">
              <div>
                <p className="text-[#F5F2EB] font-medium">Copenhagen</p>
                <p className="text-xs text-[#9A9488] mt-0.5">
                  Bredgade 45, 1260 København K
                </p>
              </div>
              <div>
                <p className="text-[#F5F2EB] font-medium">Kyoto</p>
                <p className="text-xs text-[#9A9488] mt-0.5">
                  214 Shinbashi-dori, Higashiyama-ku
                </p>
              </div>
            </div>
          </div>

          {/* Monograph Dispatch */}
          <div className="md:col-span-3 no-print">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#8A8479] mb-4">
              Seasonal Dispatch
            </p>
            <p className="text-xs leading-relaxed text-[#9A9488] mb-4">
              Occasional notes on new architectural monographs and luminaire
              editions.
            </p>
            {subscribed ? (
              <div className="inline-flex items-center gap-2 text-xs text-[#C87A55]">
                <Check className="w-4 h-4" />
                Subscribed to seasonal edition notes.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center border-b border-[#F5F2EB]/25 pb-2 focus-within:border-[#C87A55] transition-colors"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for seasonal dispatch
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-transparent text-sm text-[#F5F2EB] placeholder:text-[#6E695F] outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="ml-2 text-[#C87A55] hover:text-[#F5F2EB] transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#8A8479]">
          <p>© {new Date().getFullYear()} Atelier Solen. Sample digital brochure concept.</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#CFCAC0] hover:text-[#F5F2EB] transition-colors no-print"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
