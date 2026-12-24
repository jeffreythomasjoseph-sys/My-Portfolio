import { ArrowUpRight } from 'lucide-react';
import type { Project, ProjectCategory } from '../types/portfolio';
import {
  PROJECT_CATEGORIES,
  filterProjectsByCategory,
  formatProjectMeta,
  getCategoryCounts,
} from '../utils/portfolio';
import { ArtworkImage } from './ArtworkImage';

interface ProjectsSectionProps {
  projects: Project[];
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  onSelectProject: (slug: string) => void;
}

const SHADOW_ACCENTS = [
  'shadow-[6px_6px_0px_#ff9f1c] hover:shadow-[9px_9px_0px_#ff9f1c]',
  'shadow-[6px_6px_0px_#2ec4b6] hover:shadow-[9px_9px_0px_#2ec4b6]',
];

export function ProjectsSection({
  projects,
  activeCategory,
  onCategoryChange,
  onSelectProject,
}: ProjectsSectionProps) {
  const counts = getCategoryCounts(projects);
  const filtered = filterProjectsByCategory(projects, activeCategory);

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-b-[3px] border-ink halftone-dark text-paper"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="inline-block border-2 border-ink bg-tangerine px-2.5 py-0.5 text-xs font-bold text-ink shadow-[2px_2px_0_#2ec4b6]">
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-paper md:text-5xl">
              Projects
            </h2>
          </div>
          <p className="max-w-[46ch] text-sm font-medium leading-relaxed text-paper/85 md:text-base">
            Filter by discipline or open any issue below to read the brief, research, concept variants, process, and final outcome.
          </p>
        </div>

        {/* Interactive comic filter tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="mt-8 flex flex-wrap items-center gap-2.5 border-b-2 border-teal/30 pb-6"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const shortLabel =
              category === 'Comics and Visual Storytelling'
                ? 'Comics & Storytelling'
                : category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-md border-2 border-ink px-3.5 py-2 text-sm font-bold whitespace-nowrap shrink-0 transition-transform ${
                  isActive
                    ? 'bg-tangerine text-ink shadow-[3px_3px_0_#2ec4b6] -translate-y-0.5'
                    : 'bg-paper text-ink shadow-[3px_3px_0_#082424] hover:bg-teal'
                }`}
              >
                <span>{shortLabel}</span>
                <span className="font-mono text-xs tabular-nums text-ink/75">
                  {counts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Funky comic issue grid */}
        {filtered.length === 0 ? (
          <div className="comic-panel-tangerine mt-12 rounded-xl bg-paper p-12 text-center text-ink">
            <p className="text-base font-bold">
              No projects match this category yet.
            </p>
            <button
              type="button"
              onClick={() => onCategoryChange('All')}
              className="comic-btn mt-4 inline-flex min-h-[40px] items-center rounded-md bg-tangerine px-4 py-2 text-sm font-bold text-ink"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-12">
            {filtered.map((project, idx) => {
              const shadowClass = SHADOW_ACCENTS[idx % 2];
              const isSpotlightFull =
                activeCategory === 'All' &&
                filtered.length === 7 &&
                idx === 6;

              if (isSpotlightFull) {
                return (
                  <article
                    key={project.slug}
                    className="md:col-span-2 lg:col-span-12 group pt-2"
                  >
                    <a
                      href={`#/project/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectProject(project.slug);
                      }}
                      className="comic-card-hover grid grid-cols-1 items-stretch overflow-hidden rounded-xl border-[3px] border-ink bg-paper text-ink shadow-[8px_8px_0px_#2ec4b6] hover:shadow-[11px_11px_0px_#ff9f1c] lg:grid-cols-12 focus-visible:outline-offset-4"
                    >
                      <div
                        className="relative h-[280px] sm:h-[340px] lg:col-span-7 lg:h-full lg:min-h-[380px] overflow-hidden border-b-[3px] border-ink lg:border-b-0 lg:border-r-[3px]"
                        style={{ backgroundColor: project.coverBg }}
                      >
                        <ArtworkImage
                          src={project.coverImage}
                          alt={project.coverAlt}
                          bgColor={project.coverBg}
                          containerClassName="h-full w-full"
                          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-5 lg:p-10 halftone-ice">
                        <div>
                          <div className="flex items-center gap-2 text-xs font-bold text-slate-muted">
                            <span className="border-2 border-ink bg-tangerine px-2 py-0.5 font-mono tabular-nums text-ink">
                              {project.index}
                            </span>
                            <span>{formatProjectMeta(project)}</span>
                          </div>
                          <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">
                            {project.title}
                          </h3>
                          <p className="mt-3 text-base font-medium leading-relaxed text-ink/85">
                            {project.overview}
                          </p>
                        </div>

                        <div className="mt-8 flex items-center justify-between border-t-2 border-ink pt-5 text-sm font-bold text-ink">
                          <span>Read case study</span>
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-tangerine transition-colors group-hover:bg-teal">
                            <ArrowUpRight
                              className="h-4 w-4 text-ink"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </a>
                  </article>
                );
              }

              const isWide =
                activeCategory === 'All' &&
                (idx === 0 || idx === 3 || idx === 4);
              const colSpan =
                activeCategory === 'All'
                  ? isWide
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5'
                  : 'lg:col-span-6';
              const panelBg = idx % 2 === 0 ? 'bg-paper' : 'bg-teal';

              return (
                <article
                  key={project.slug}
                  className={`${colSpan} group flex flex-col`}
                >
                  <a
                    href={`#/project/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectProject(project.slug);
                    }}
                    className={`comic-card-hover flex h-full flex-col overflow-hidden rounded-xl border-[3px] border-ink text-ink ${panelBg} ${shadowClass} focus-visible:outline-offset-4`}
                  >
                    <div
                      className="relative h-[260px] w-full overflow-hidden border-b-[3px] border-ink sm:h-[300px] lg:h-[360px]"
                      style={{ backgroundColor: project.coverBg }}
                    >
                      <ArtworkImage
                        src={project.coverImage}
                        alt={project.coverAlt}
                        bgColor={project.coverBg}
                        containerClassName="h-full w-full"
                        className={`h-full w-full ${
                          project.coverFit === 'contain'
                            ? 'object-contain p-4'
                            : 'object-cover'
                        } ${
                          project.coverPosition ?? 'object-center'
                        } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <p className="flex items-center gap-2 text-xs font-bold text-ink/80">
                            <span className="border-2 border-ink bg-tangerine px-1.5 py-0.5 font-mono tabular-nums text-ink">
                              {project.index}
                            </span>
                            <span>{formatProjectMeta(project)}</span>
                          </p>
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-ink bg-paper text-ink transition-colors group-hover:bg-tangerine">
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-ink">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 max-w-[56ch] text-sm font-medium leading-relaxed text-ink/85">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
