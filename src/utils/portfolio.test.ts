import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECT_CATEGORIES,
  buildProjectHash,
  filterProjectsByCategory,
  findProjectBySlug,
  formatProjectMeta,
  getAdjacentProjects,
  getCategoryCounts,
  parseHashRoute,
} from './portfolio';
import type { Project } from '../types/portfolio';

const sampleProjects: Project[] = [
  {
    slug: 'alpha',
    index: '01',
    title: 'Alpha',
    subtitle: 'Character study',
    categories: ['Illustration', 'Concept Art'],
    primaryCategory: 'Illustration',
    projectType: 'Personal',
    status: 'Ongoing',
    coverImage: '/a.png',
    coverAlt: 'Alpha',
    coverBg: '#fff',
    overview: '',
    brief: '',
    research: '',
    conceptDevelopment: '',
    creativeProcess: '',
    toolsUsed: ['Procreate'],
    finalOutcome: '',
    gallery: [],
  },
  {
    slug: 'beta',
    index: '02',
    title: 'Beta',
    subtitle: '3D clip',
    categories: ['3D Design', 'Motion Design'],
    primaryCategory: '3D Design',
    projectType: 'Academic',
    status: 'Completed',
    coverImage: '/b.png',
    coverAlt: 'Beta',
    coverBg: '#000',
    overview: '',
    brief: '',
    research: '',
    conceptDevelopment: '',
    creativeProcess: '',
    toolsUsed: ['Blender'],
    finalOutcome: '',
    gallery: [],
  },
  {
    slug: 'gamma',
    index: '03',
    title: 'Gamma',
    subtitle: 'Comic preview',
    categories: ['Comics and Visual Storytelling'],
    primaryCategory: 'Comics and Visual Storytelling',
    projectType: 'Personal',
    status: 'Work in Progress',
    coverImage: '/c.png',
    coverAlt: 'Gamma',
    coverBg: '#fff',
    overview: '',
    brief: '',
    research: '',
    conceptDevelopment: '',
    creativeProcess: '',
    toolsUsed: ['Procreate'],
    finalOutcome: '',
    gallery: [],
  },
];

test('filterProjectsByCategory returns all items for All and filters accurately', () => {
  assert.equal(filterProjectsByCategory(sampleProjects, 'All').length, 3);
  assert.deepEqual(
    filterProjectsByCategory(sampleProjects, 'Concept Art').map((p) => p.slug),
    ['alpha']
  );
  assert.deepEqual(
    filterProjectsByCategory(sampleProjects, 'Motion Design').map((p) => p.slug),
    ['beta']
  );
  assert.deepEqual(
    filterProjectsByCategory(sampleProjects, 'Comics and Visual Storytelling').map(
      (p) => p.slug
    ),
    ['gamma']
  );
});

test('getCategoryCounts computes counts for every defined category', () => {
  const counts = getCategoryCounts(sampleProjects);
  assert.equal(PROJECT_CATEGORIES.length, 6);
  assert.equal(counts['All'], 3);
  assert.equal(counts['Illustration'], 1);
  assert.equal(counts['3D Design'], 1);
  assert.equal(counts['Motion Design'], 1);
  assert.equal(counts['Concept Art'], 1);
  assert.equal(counts['Comics and Visual Storytelling'], 1);
});

test('findProjectBySlug returns matching project or undefined', () => {
  assert.equal(findProjectBySlug(sampleProjects, 'beta')?.title, 'Beta');
  assert.equal(findProjectBySlug(sampleProjects, 'missing'), undefined);
});

test('getAdjacentProjects wraps cleanly around start and end', () => {
  const first = getAdjacentProjects(sampleProjects, 'alpha');
  assert.equal(first.previous?.slug, 'gamma');
  assert.equal(first.next?.slug, 'beta');

  const last = getAdjacentProjects(sampleProjects, 'gamma');
  assert.equal(last.previous?.slug, 'beta');
  assert.equal(last.next?.slug, 'alpha');

  const missing = getAdjacentProjects(sampleProjects, 'nope');
  assert.equal(missing.previous, null);
  assert.equal(missing.next, null);
});

test('parseHashRoute and buildProjectHash handle project and section hashes', () => {
  assert.deepEqual(parseHashRoute(''), { view: 'home' });
  assert.deepEqual(parseHashRoute('#projects'), { view: 'home', section: 'projects' });
  assert.deepEqual(parseHashRoute('#/project/mahabali-comics'), {
    view: 'project',
    slug: 'mahabali-comics',
  });
  assert.deepEqual(parseHashRoute('#/project/'), { view: 'home' });
  assert.equal(buildProjectHash('macs-stien'), '#/project/macs-stien');
});

test('formatProjectMeta joins category, type, and status with middot separators', () => {
  assert.equal(
    formatProjectMeta(sampleProjects[0]),
    'Illustration · Personal · Ongoing'
  );
});
