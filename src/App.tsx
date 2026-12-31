import { useMemo, useState } from 'react';
import { PROJECTS } from './data/brochureData';
import { useActiveSection } from './hooks/useActiveSection';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { SelectedWorks } from './components/SelectedWorks';
import { Services } from './components/Services';
import { MaterialityBand } from './components/MaterialityBand';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { InquiryDrawer } from './components/InquiryDrawer';
import type { Project } from './types';

const SECTION_IDS = [
  'philosophy',
  'work',
  'services',
  'materiality',
  'process',
  'contact',
];

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState<string | undefined>(undefined);

  const selectedProject = useMemo<Project | null>(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const openInquiry = (topic?: string) => {
    setInquiryTopic(topic);
    setInquiryOpen(true);
  };

  const navigateProject = (direction: -1 | 1) => {
    if (!selectedProjectId) return;
    const currentIdx = PROJECTS.findIndex((p) => p.id === selectedProjectId);
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + direction + PROJECTS.length) % PROJECTS.length;
    setSelectedProjectId(PROJECTS[nextIdx].id);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#161614]">
      <Navbar
        activeSection={activeSection}
        onOpenInquiry={() => openInquiry()}
      />

      <main>
        <Hero onOpenInquiry={() => openInquiry()} />
        <Philosophy />
        <SelectedWorks onSelectProject={(p) => setSelectedProjectId(p.id)} />
        <Services onInquireService={(title) => openInquiry(title)} />
        <MaterialityBand />
        <Process />
        <Testimonials />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onPrev={() => navigateProject(-1)}
        onNext={() => navigateProject(1)}
        onInquire={(projectTitle) => {
          setSelectedProjectId(null);
          openInquiry(`a study similar to ${projectTitle}`);
        }}
      />

      <InquiryDrawer
        open={inquiryOpen}
        initialTopic={inquiryTopic}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
