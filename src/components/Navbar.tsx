import { useEffect, useState } from 'react';
import { Menu, Printer, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'work', label: 'Selected Work' },
  { id: 'services', label: 'Capabilities' },
  { id: 'materiality', label: 'Craft' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Studio' },
];

export function BrandMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="14" cy="14" r="4" fill="currentColor" />
      <line x1="14" y1="3" x2="14" y2="7" stroke="currentColor" strokeWidth="1.25" />
      <line x1="14" y1="21" x2="14" y2="25" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function Navbar({ activeSection, onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 no-print ${
          scrolled
            ? 'bg-[#F7F5F0]/88 backdrop-blur-md border-b border-[#E0DBD1]/90 py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#161614] group shrink-0"
          >
            <BrandMark className="w-5 h-5 text-[#A85D3B] transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-display text-2xl leading-none tracking-[-0.01em]">
              Atelier Solen
            </span>
          </a>

          <nav
            aria-label="Primary brochure navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative text-[13px] tracking-[0.02em] transition-colors py-1 ${
                    isActive
                      ? 'text-[#161614] font-medium'
                      : 'text-[#5C5A54] hover:text-[#161614]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#A85D3B] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              title="Print brochure"
              aria-label="Print brochure"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E0DBD1] text-[#5C5A54] hover:text-[#161614] hover:border-[#161614]/40 transition-colors"
            >
              <Printer className="w-4 h-4" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onOpenInquiry}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#161614] text-[#F7F5F0] px-5 py-2.5 text-[13px] font-medium tracking-[0.02em] hover:bg-[#A85D3B] transition-colors duration-300"
            >
              Inquire
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E0DBD1] text-[#161614] hover:bg-[#EFECE5] transition-colors"
            >
              {mobileOpen ? (
                <X className="w-4.5 h-4.5" strokeWidth={1.6} />
              ) : (
                <Menu className="w-4.5 h-4.5" strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height menu drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#121210] text-[#F5F2EB] flex flex-col justify-between p-6 md:p-10 animate-fade-in no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <BrandMark className="w-5 h-5 text-[#A85D3B]" />
              <span className="font-display text-2xl leading-none">
                Atelier Solen
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#F5F2EB]/20 text-[#F5F2EB] hover:bg-[#F5F2EB]/10 transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          <nav className="flex flex-col gap-3 my-auto">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className="group flex items-baseline gap-4 py-2 border-b border-[#F5F2EB]/10"
              >
                <span className="text-xs font-medium text-[#A85D3B] tracking-[0.12em]">
                  0{idx + 1}
                </span>
                <span className="font-display text-4xl sm:text-5xl text-[#F5F2EB] group-hover:text-[#A85D3B] transition-colors">
                  {link.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-[#F5F2EB]/12">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry();
              }}
              className="flex-1 rounded-full bg-[#A85D3B] text-[#F5F2EB] px-6 py-3.5 text-sm font-medium tracking-[0.02em] hover:bg-[#8C4A2D] transition-colors"
            >
              Start a Commission Inquiry
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setTimeout(() => window.print(), 200);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F5F2EB]/25 text-[#F5F2EB] px-6 py-3.5 text-sm font-medium hover:bg-[#F5F2EB]/10 transition-colors"
            >
              <Printer className="w-4 h-4" strokeWidth={1.6} />
              Print Brochure
            </button>
          </div>
        </div>
      )}
    </>
  );
}
