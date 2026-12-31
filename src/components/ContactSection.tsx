import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Printer } from 'lucide-react';
import { OFFICES } from '../data/brochureData';
import { useInView } from '../hooks/useInView';

const PROJECT_SCOPES = [
  'Residential',
  'Hospitality',
  'Cultural',
  'Bespoke Luminaire',
];

export function ContactSection() {
  const { ref, isVisible } = useInView(0.12);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Residential');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 md:py-32 border-t border-[#E0DBD1]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Studio Info */}
          <div
            className={`lg:col-span-5 flex flex-col justify-between gap-10 reveal ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#A85D3B] font-medium mb-3">
                07 — Begin a Conversation
              </p>
              <h2 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.03] tracking-[-0.02em] text-[#161614]">
                Commission a space that <em className="italic">lingers</em>.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#5C5A54]">
                We take on a focused number of new commissions each season to
                ensure principal-level involvement from concept sketch to final
                aiming. Currently booking Q2–Q4 2027.
              </p>

              <button
                type="button"
                onClick={() => window.print()}
                className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#161614]/20 px-5 py-2.5 text-[13px] font-medium text-[#161614] hover:border-[#161614] hover:bg-[#EFECE5] transition-colors no-print"
              >
                <Printer className="w-4 h-4" strokeWidth={1.6} />
                Download / Print PDF Brochure
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 pt-8 border-t border-[#E0DBD1]">
              {OFFICES.map((office) => (
                <div key={office.city}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl text-[#161614]">
                      {office.city}
                    </h3>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#848078]">
                      {office.country}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#5C5A54]">
                    {office.address}
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#848078]">
                    <a
                      href={`mailto:${office.email}`}
                      className="hover:text-[#A85D3B] transition-colors"
                    >
                      {office.email}
                    </a>
                    <span>{office.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Consultation Card */}
          <div
            className={`lg:col-span-7 reveal reveal-delay-1 ${
              isVisible ? 'is-visible' : ''
            } no-print`}
          >
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E0DBD1] p-7 md:p-11">
              {submitted ? (
                <div className="py-12 text-center animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-[#A85D3B]/12 text-[#A85D3B] flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-6 h-6" strokeWidth={1.7} />
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl text-[#161614]">
                    Thank you, {name.trim()}.
                  </h3>
                  <p className="mt-3 text-[15px] text-[#5C5A54] max-w-md mx-auto leading-relaxed">
                    Your {scope.toLowerCase()} inquiry has been received by our
                    studio directors. We will reply to{' '}
                    <span className="text-[#161614] font-medium">{email}</span>{' '}
                    within two business days.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-8 rounded-full border border-[#E0DBD1] px-6 py-2.5 text-xs uppercase tracking-[0.14em] text-[#5C5A54] hover:text-[#161614] hover:border-[#161614] transition-colors"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#848078] mb-3">
                      Project Discipline
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_SCOPES.map((item) => {
                        const active = scope === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setScope(item)}
                            className={`rounded-full px-4 py-2 text-xs tracking-[0.03em] transition-colors ${
                              active
                                ? 'bg-[#161614] text-[#F7F5F0] font-medium'
                                : 'border border-[#E0DBD1] text-[#5C5A54] hover:border-[#161614]/40 hover:text-[#161614]'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#161614] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Clara Lindqvist"
                        className="w-full rounded-xl bg-[#F7F5F0] border border-[#E0DBD1] px-4 py-3 text-sm text-[#161614] placeholder:text-[#9C978D] focus:border-[#A85D3B] focus:bg-[#FFFFFF] transition-colors outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#161614] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="clara@studio.dk"
                        className="w-full rounded-xl bg-[#F7F5F0] border border-[#E0DBD1] px-4 py-3 text-sm text-[#161614] placeholder:text-[#9C978D] focus:border-[#A85D3B] focus:bg-[#FFFFFF] transition-colors outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#161614] mb-2"
                    >
                      Brief Overview
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your location, architectural timeline, approximate area, or lighting ambitions…"
                      className="w-full rounded-xl bg-[#F7F5F0] border border-[#E0DBD1] px-4 py-3 text-sm text-[#161614] placeholder:text-[#9C978D] focus:border-[#A85D3B] focus:bg-[#FFFFFF] transition-colors outline-none resize-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[#A83B3B]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#848078]">
                      Sample digital brochure — form runs locally.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#161614] text-[#F7F5F0] px-7 py-3.5 text-[13px] font-medium tracking-[0.02em] hover:bg-[#A85D3B] transition-colors duration-300 group"
                    >
                      Send Commission Inquiry
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
