export type ProjectCategory =
  | 'All'
  | 'Illustration'
  | '3D Design'
  | 'Motion Design'
  | 'Concept Art'
  | 'Comics and Visual Storytelling';

export type ProjectDiscipline = Exclude<ProjectCategory, 'All'>;

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  aspect?: 'landscape' | 'portrait' | 'square';
  stage?: 'Research' | 'Process' | 'Variant' | 'Final Outcome' | 'Exhibition' | 'Artwork';
}

export interface ProjectVideo {
  embedUrl: string;
  watchUrl: string;
  title: string;
  note: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  categories: ProjectDiscipline[];
  primaryCategory: ProjectDiscipline;
  projectType: string;
  status: string;
  coverImage: string;
  coverAlt: string;
  coverBg: string;
  coverFit?: 'cover' | 'contain';
  coverPosition?: string;
  featuredSpan?: 'wide' | 'normal';
  overview: string;
  brief: string;
  research: string;
  conceptDevelopment: string;
  creativeProcess: string;
  toolsUsed: string[];
  finalOutcome: string;
  video?: ProjectVideo;
  gallery: GalleryItem[];
}

export interface SoftwareTool {
  name: string;
  role: string;
  iconSrc: string;
  iconAlt: string;
  applications: string;
}

export interface CreativeDiscipline {
  index: string;
  title: string;
  description: string;
}
