import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';

interface InquiryDrawerProps {
  open: boolean;
  initialTopic?: string;
  onClose: () => void;
}

const BUDGET_BANDS = ['€25k – €60k', '€60k – €150k', '€150k+'];
const SERVICE_TAGS = [
  'Architectural Lighting',
  'Bespoke Luminaires',
  'Daylight Strategy',
  'Hospitality Curation',
];

export function InquiryDrawer({
  open,
  initialTopic,
  onClose,
}: InquiryDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICE_TAGS[0]);
  const [budget, setBudget] = useState(BUDGET_BANDS[1]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setError('');
      if (initialTopic) {
        const matched = SERVICE_TAGS.find((tag) =>
          initialTopic.toLowerCase().includes(tag.split(' ')[0].toLowerCase())
        );
        if (matched) setSelectedService(matched);
        setNotes(`Interested in discussing ${initialTopic}.`);
      }
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, initialTopic]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please provide your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Commission inquiry drawer"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#121210]/60 backdrop-blur-xs animate-fade-in"
      />

      <aside className="relative w-full max-w-lg bg-[#F7F5F0] h-full shadow-2xl border-l border-[#E0DBD1] flex flex-col animate-drawer-in">
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#E0DBD1]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#A85D3B] font-medium">
              Private Consultation
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#161614] leading-tight">
              Start a Commission
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry drawer"
            className="w-9 h-9 rounded-full border border-[#E0DBD1] flex items-center justify-center text-[#5C5A54] hover:text-[#161614] hover:border-[#161614] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-fade-in">
              <div className="w-12 h-12 rounded-full bg-[#A85D3B]/15 text-[#A85D3B] flex items-center justify-center mb-5">
                <CheckCircle2 className="w-6 h-6" strokeWidth={1.7} />
              </div>
              <h3 className="font-display text-3xl text-[#161614]">
                Request Received
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5A54] max-w-xs">
                Thank you, {name}. Our Copenhagen &amp; Kyoto directors will
                follow up regarding <strong>{selectedService}</strong> ({budget}
                ) at <span className="text-[#161614]">{email}</span>.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-8 rounded-full bg-[#161614] text-[#F7F5F0] px-7 py-3 text-xs uppercase tracking-[0.14em] hover:bg-[#A85D3B] transition-colors"
              >
                Return to Brochure
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#848078] mb-2.5">
                  Primary Focus
                </p>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_TAGS.map((tag) => {
                    const active = selectedService === tag;
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setSelectedService(tag)}
                        className={`rounded-full px-3.5 py-2 text-xs transition-colors ${
                          active
                            ? 'bg-[#161614] text-[#F7F5F0] font-medium'
                            : 'border border-[#D8D2C6] text-[#5C5A54] hover:border-[#161614]'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#848078] mb-2.5">
                  Estimated Fee / Fixture Scope
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {BUDGET_BANDS.map((band) => {
                    const active = budget === band;
                    return (
                      <button
                        key={band}
                        type="button"
                        onClick={() => setBudget(band)}
                        className={`rounded-xl py-2.5 px-2 text-xs transition-colors ${
                          active
                            ? 'bg-[#A85D3B] text-[#F7F5F0] font-medium'
                            : 'border border-[#D8D2C6] text-[#5C5A54] hover:border-[#161614]'
                        }`}
                      >
                        {band}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="drawer-name"
                    className="block text-xs font-medium text-[#161614] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="drawer-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Mikkel Sørensen"
                    className="w-full rounded-xl bg-[#FFFFFF] border border-[#E0DBD1] px-4 py-3 text-sm text-[#161614] placeholder:text-[#9C978D] focus:border-[#A85D3B] outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="drawer-email"
                    className="block text-xs font-medium text-[#161614] mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="drawer-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="mikkel@architects.dk"
                    className="w-full rounded-xl bg-[#FFFFFF] border border-[#E0DBD1] px-4 py-3 text-sm text-[#161614] placeholder:text-[#9C978D] focus:border-[#A85D3B] outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="drawer-org"
                    className="block text-xs font-medium text-[#161614] mb-1.5"
                  >
                    Practice or Organization
                  </label>
                  <input
                    id="drawer-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-xl bg-[#FFFFFF] border border-[#E0DBD1] px-4 py-3 text-sm text-[#161614] placeholder:text-[#9C978D] focus:border-[#A85D3B] outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="drawer-notes"
                    className="block text-xs font-medium text-[#161614] mb-1.5"
                  >
                    Project Notes
                  </label>
                  <textarea
                    id="drawer-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about your space, city, and desired mood…"
                    className="w-full rounded-xl bg-[#FFFFFF] border border-[#E0DBD1] px-4 py-3 text-sm text-[#161614] placeholder:text-[#9C978D] focus:border-[#A85D3B] outline-none resize-none"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#A83B3B]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#161614] text-[#F7F5F0] px-6 py-3.5 text-[13px] font-medium hover:bg-[#A85D3B] transition-colors group"
              >
                Submit Inquiry
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
