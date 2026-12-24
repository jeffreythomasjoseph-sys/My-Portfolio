import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Lightbox } from './components/Lightbox';
import { ProjectDetail } from './components/ProjectDetail';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { PROJECTS } from './data/projects';
import type { ProjectCategory } from './types/portfolio';
import {
  buildProjectHash,
  findProjectBySlug,
  parseHashRoute,
  type AppRoute,
} from './utils/portfolio';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(window.location.hash)
  );
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseHashRoute(window.location.hash);
      setRoute(nextRoute);
      setLightboxIndex(null);
      if (nextRoute.view === 'home' && nextRoute.section) {
        setActiveSection(nextRoute.section);
        window.requestAnimationFrame(() => {
          const el = document.getElementById(nextRoute.section!);
          el?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (route.view !== 'home') return;
    const sectionIds = ['home', 'about', 'projects', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [route.view]);

  const navigateHome = (section?: string) => {
    const targetSection = section || 'home';
    setActiveSection(targetSection);
    setLightboxIndex(null);

    if (route.view !== 'home') {
      window.location.hash = `#${targetSection}`;
      setRoute({ view: 'home', section: targetSection });
      window.setTimeout(() => {
        const el = document.getElementById(targetSection);
        if (targetSection === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          el?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
      return;
    }

    if (targetSection === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(targetSection)?.scrollIntoView({ behavior: 'smooth' });
    }
    window.history.replaceState(null, '', `#${targetSection}`);
  };

  const selectProject = (slug: string) => {
    setLightboxIndex(null);
    const nextHash = buildProjectHash(slug);
    window.location.hash = nextHash;
    setRoute({ view: 'project', slug });
  };

  const activeProject =
    route.view === 'project' ? findProjectBySlug(PROJECTS, route.slug) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <Header
        activeSection={route.view === 'project' ? 'projects' : activeSection}
        onNavigateHome={navigateHome}
      />

      <main className="flex-1">
        {route.view === 'project' && activeProject ? (
          <ProjectDetail
            project={activeProject}
            allProjects={PROJECTS}
            onBackToProjects={() => navigateHome('projects')}
            onSelectProject={selectProject}
            onOpenLightbox={(index) => setLightboxIndex(index)}
          />
        ) : (
          <>
            <Hero
              onViewProjects={() => navigateHome('projects')}
              onExploreAbout={() => navigateHome('about')}
              onOpenFeatured={() => selectProject('other-artworks')}
            />
            <AboutSection />
            <ProjectsSection
              projects={PROJECTS}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              onSelectProject={selectProject}
            />
            <SkillsSection />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onNavigateHome={navigateHome} />

      {activeProject && lightboxIndex !== null && (
        <Lightbox
          items={activeProject.gallery}
          currentIndex={lightboxIndex}
          projectTitle={activeProject.title}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={(nextIndex) => setLightboxIndex(nextIndex)}
        />
      )}
    </div>
  );
}
