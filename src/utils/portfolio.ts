import type { Project, ProjectCategory } from '../types/portfolio';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Illustration',
  '3D Design',
  'Motion Design',
  'Concept Art',
  'Comics and Visual Storytelling',
];

export function filterProjectsByCategory(
  projects: Project[],
  category: ProjectCategory
): Project[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.categories.includes(category));
}

export function getCategoryCounts(
  projects: Project[]
): Record<ProjectCategory, number> {
  const counts = {} as Record<ProjectCategory, number>;
  for (const cat of PROJECT_CATEGORIES) {
    counts[cat] = filterProjectsByCategory(projects, cat).length;
  }
  return counts;
}

export function findProjectBySlug(
  projects: Project[],
  slug: string
): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(
  projects: Project[],
  slug: string
): { previous: Project | null; next: Project | null } {
  if (projects.length === 0) {
    return { previous: null, next: null };
  }
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) {
    return { previous: null, next: null };
  }
  if (projects.length === 1) {
    return { previous: null, next: null };
  }
  const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
  const nextIndex = (currentIndex + 1) % projects.length;
  return {
    previous: projects[prevIndex],
    next: projects[nextIndex],
  };
}

export type AppRoute =
  | { view: 'home'; section?: string }
  | { view: 'project'; slug: string };

export function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#/, '').trim();
  if (!cleaned || cleaned === '/') {
    return { view: 'home' };
  }
  if (cleaned.startsWith('/project/')) {
    const slug = cleaned.slice('/project/'.length).replace(/\/+$/, '').trim();
    if (slug) {
      return { view: 'project', slug };
    }
    return { view: 'home' };
  }
  const sectionMatch = cleaned.replace(/^\/+/, '');
  if (['home', 'about', 'projects', 'skills', 'contact'].includes(sectionMatch)) {
    return { view: 'home', section: sectionMatch };
  }
  return { view: 'home' };
}

export function buildProjectHash(slug: string): string {
  return `#/project/${slug}`;
}

export function formatProjectMeta(project: Project): string {
  return [project.primaryCategory, project.projectType, project.status].join(' · ');
}
