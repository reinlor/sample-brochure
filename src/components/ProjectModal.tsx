import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  X,
} from 'lucide-react';
import type { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInquire: (projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  onInquire,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="monograph-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#121210]/70 backdrop-blur-sm animate-fade-in"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl max-h-[92vh] bg-[#F7F5F0] text-[#161614] rounded-2xl overflow-hidden flex flex-col shadow-2xl animate-modal-up border border-[#E0DBD1]">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E0DBD1] bg-[#F7F5F0]/95 shrink-0">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#5C5A54]">
            <span className="text-[#A85D3B] font-semibold">
              Plate {project.index}
            </span>
            <span>·</span>
            <span>{project.category}</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{project.year}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="w-8 h-8 rounded-full border border-[#E0DBD1] flex items-center justify-center text-[#5C5A54] hover:text-[#161614] hover:border-[#161614] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="w-8 h-8 rounded-full border border-[#E0DBD1] flex items-center justify-center text-[#5C5A54] hover:text-[#161614] hover:border-[#161614] transition-colors"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project monograph"
              className="ml-1 w-8 h-8 rounded-full bg-[#161614] text-[#F7F5F0] flex items-center justify-center hover:bg-[#A85D3B] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          <div className="aspect-[16/9] sm:aspect-[21/10] w-full bg-[#E6E1D7] overflow-hidden">
            <img
              src={project.image}
              alt={`${project.title} — ${project.subtitle}`}
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="p-6 sm:p-8 md:p-11 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Editorial Copy */}
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#A85D3B] font-medium">
                {project.location}
              </p>
              <h2
                id="monograph-title"
                className="font-display text-4xl sm:text-5xl leading-[1.03] mt-2 text-[#161614]"
              >
                {project.title}
              </h2>
              <p className="font-display italic text-xl text-[#5C5A54] mt-1">
                {project.subtitle}
              </p>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#5C5A54]">
                {project.narrative.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-8 pt-7 border-t border-[#E0DBD1]">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#848078] mb-4">
                  Design Highlights
                </p>
                <ul className="space-y-3">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#161614] leading-relaxed"
                    >
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#A85D3B]/15 text-[#A85D3B] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Technical Spec Sheet */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-[#EFECE5] border border-[#E0DBD1] p-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#848078] pb-4 border-b border-[#D8D2C6]">
                  Technical Monograph Specs
                </p>
                <dl className="divide-y divide-[#D8D2C6]">
                  {project.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3.5 flex items-center justify-between gap-4 text-[13px]"
                    >
                      <dt className="text-[#5C5A54]">{spec.label}</dt>
                      <dd className="font-medium text-[#161614] text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  onClick={() => onInquire(project.title)}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#161614] text-[#F7F5F0] px-5 py-3.5 text-[13px] font-medium hover:bg-[#A85D3B] transition-colors group"
                >
                  Inquire About a Similar Study
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
