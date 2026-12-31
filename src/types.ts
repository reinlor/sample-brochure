export type ProjectCategory =
  | 'All'
  | 'Residential'
  | 'Hospitality'
  | 'Cultural'
  | 'Luminaires';

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  year: string;
  image: string;
  aspectClass: string;
  excerpt: string;
  narrative: string[];
  highlights: string[];
  specs: ProjectSpec[];
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
  timeline: string;
}

export interface ProcessStage {
  index: string;
  title: string;
  duration: string;
  headline: string;
  description: string;
  outputs: string[];
}

export interface MaterialSwatch {
  id: string;
  name: string;
  origin: string;
  finish: string;
  colorHex: string;
  note: string;
  lightBehavior: string;
  specCode: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  project: string;
  location: string;
}

export interface StudioOffice {
  city: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}
