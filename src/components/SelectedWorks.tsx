import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/brochureData';
import { useInView } from '../hooks/useInView';
import type { Project, ProjectCategory } from '../types';

interface SelectedWorksProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential',
  'Hospitality',
  'Cultural',
  'Luminaires',
];

export function SelectedWorks({ onSelectProject }: SelectedWorksProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const { ref, isVisible } = useInView(0.1);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="work"
      ref={ref}
      className="py-20 md:py-32 border-t border-[#E0DBD1] bg-[#EFECE5]/50"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header + Category Filters */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-16 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#A85D3B] font-medium mb-3">
              02 — Selected Monograph
            </p>
            <h2 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.02em] text-[#161614]">
              Curated works &amp;{' '}
              <em className="italic font-normal">luminous</em> studies.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-2 no-print"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-[12px] tracking-[0.04em] transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#161614] text-[#F7F5F0] font-medium'
                      : 'bg-transparent border border-[#D4CEC2] text-[#5C5A54] hover:border-[#161614]/50 hover:text-[#161614]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          {filteredProjects.map((project, idx) => {
            const isHeroCard = activeCategory === 'All' && idx === 0;
            const isWideRow = activeCategory === 'All' && idx === 3;
            const colSpan = isHeroCard
              ? 'md:col-span-7'
              : activeCategory === 'All' && idx === 1
                ? 'md:col-span-5'
                : isWideRow
                  ? 'md:col-span-7'
                  : activeCategory === 'All' && idx === 4
                    ? 'md:col-span-5'
                    : activeCategory === 'All' && idx === 2
                      ? 'md:col-span-12'
                      : 'md:col-span-6';

            const imgAspect =
              activeCategory === 'All' && idx === 2
                ? 'aspect-[16/9] md:aspect-[21/9]'
                : activeCategory === 'All' && (idx === 1 || idx === 4)
                  ? 'aspect-[4/3] md:aspect-[4/3.6]'
                  : 'aspect-[4/3]';

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Open monograph for ${project.title}`}
                className={`${colSpan} group flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D3B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4F1EA] rounded-2xl`}
              >
                <div
                  className={`relative rounded-2xl overflow-hidden bg-[#E6E1D7] ${imgAspect}`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.subtitle}`}
                    className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full bg-[#121210]/65 backdrop-blur-md text-[#F7F5F0] px-3 py-1 text-[10px] uppercase tracking-[0.16em]">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F7F5F0]/90 text-[#161614] flex items-center justify-center opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 no-print">
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.7} />
                  </div>
                </div>

                <div className="pt-5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.16em] text-[#848078] mb-1.5">
                      <span className="text-[#A85D3B] font-medium">
                        {project.index}
                      </span>
                      <span>·</span>
                      <span>{project.location}</span>
                      <span>·</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl leading-[1.1] text-[#161614] group-hover:text-[#A85D3B] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C5A54] max-w-xl">
                      {project.excerpt}
                    </p>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.15em] text-[#5C5A54] group-hover:text-[#161614] pt-6 shrink-0 transition-colors no-print">
                    View
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
