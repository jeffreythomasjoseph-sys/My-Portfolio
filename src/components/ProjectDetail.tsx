import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Maximize2,
} from 'lucide-react';
import { useEffect } from 'react';
import type { Project } from '../types/portfolio';
import { formatProjectMeta, getAdjacentProjects } from '../utils/portfolio';
import { ArtworkImage } from './ArtworkImage';

interface ProjectDetailProps {
  project: Project;
  allProjects: Project[];
  onBackToProjects: () => void;
  onSelectProject: (slug: string) => void;
  onOpenLightbox: (index: number) => void;
}

export function ProjectDetail({
  project,
  allProjects,
  onBackToProjects,
  onSelectProject,
  onOpenLightbox,
}: ProjectDetailProps) {
  const { previous, next } = getAdjacentProjects(allProjects, project.slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.slug]);

  const narrativeSections = [
    { label: '01. Overview', body: project.overview },
    { label: '02. Brief', body: project.brief },
    { label: '03. Research', body: project.research },
    { label: '04. Concept Development', body: project.conceptDevelopment },
    { label: '05. Creative Process', body: project.creativeProcess },
    { label: '06. Final Outcome', body: project.finalOutcome },
  ];

  return (
    <article className="halftone-ice text-ink">
      {/* Top comic banner header */}
      <div className="border-b-[3px] border-ink halftone-tangerine">
        <div className="mx-auto max-w-[1280px] px-6 py-10 md:px-10 md:py-14">
          <button
            type="button"
            onClick={onBackToProjects}
            className="comic-btn inline-flex min-h-[40px] items-center gap-2 rounded-md bg-paper px-4 py-2 text-sm font-bold text-ink hover:bg-teal"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to all projects
          </button>

          <div className="mt-7 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-2.5 py-0.5 text-xs font-bold text-ink shadow-[2px_2px_0_#0b2c2b]">
                <span className="font-mono tabular-nums">
                  Issue {project.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{formatProjectMeta(project)}</span>
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.3rem,4.6vw,3.9rem)] font-bold leading-[1.04] tracking-tight text-ink">
                {project.title}
              </h1>
              <p className="mt-3 max-w-[60ch] text-base font-medium leading-relaxed text-ink/90 md:text-lg">
                {project.subtitle}
              </p>
            </div>

            <div className="comic-panel rounded-xl bg-teal p-5 lg:col-span-4">
              <p className="text-xs font-bold text-ink/75">Tools Used</p>
              <p className="mt-1 text-sm font-bold text-ink">
                {project.toolsUsed.join(' · ')}
              </p>
              <p className="mt-4 text-xs font-bold text-ink/75">Disciplines</p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {project.categories.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Primary artwork or embedded film */}
      <div className="mx-auto max-w-[1280px] px-6 py-10 md:px-10 md:py-14">
        {project.video ? (
          <div className="comic-panel-lg overflow-hidden rounded-xl bg-slate-deep">
            <div className="aspect-video w-full">
              <iframe
                src={project.video.embedUrl}
                title={project.video.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t-[3px] border-ink bg-teal px-5 py-3.5 text-sm font-bold text-ink">
              <span>{project.video.note}</span>
              <a
                href={project.video.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-2 underline-offset-2 hover:text-slate-deep whitespace-nowrap"
              >
                Watch on YouTube
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onOpenLightbox(0)}
            aria-label={`Inspect ${project.title} featured artwork fullscreen`}
            className="comic-panel-lg group relative block w-full overflow-hidden rounded-xl text-left"
            style={{ backgroundColor: project.coverBg }}
          >
            <div className="mx-auto flex max-h-[680px] min-h-[320px] items-center justify-center overflow-hidden">
              <ArtworkImage
                src={project.coverImage}
                alt={project.coverAlt}
                loading="eager"
                bgColor={project.coverBg}
                containerClassName="w-full h-full flex items-center justify-center"
                className="max-h-[680px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </div>
            <span className="comic-btn absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-md bg-tangerine px-3 py-1.5 text-xs font-bold text-ink group-hover:bg-teal">
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              View fullscreen
            </span>
          </button>
        )}

        {/* Structured Case Study Panels */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="comic-panel rounded-xl bg-teal p-6 lg:sticky lg:top-24">
              <h2 className="font-display text-2xl font-bold text-ink">
                Case Study Notes
              </h2>
              <p className="mt-3 text-sm font-medium leading-relaxed text-ink/90">
                A concise breakdown covering the project brief, research direction, development variants, process, and final outcome.
              </p>
              <div className="mt-6 border-t-2 border-ink pt-5">
                <p className="text-xs font-bold text-ink/75">
                  Tools &amp; Mediums
                </p>
                <ul className="mt-2.5 space-y-2 text-sm font-bold text-ink">
                  {project.toolsUsed.map((tool) => (
                    <li key={tool} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 border border-ink bg-tangerine"
                      />
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            {narrativeSections.map((section, idx) => (
              <section
                key={section.label}
                className={`comic-panel rounded-xl p-6 ${
                  idx % 3 === 1 ? 'bg-tangerine/25' : 'bg-paper'
                }`}
              >
                <h3 className="font-display text-xl font-bold text-ink">
                  {section.label}
                </h3>
                <p className="mt-2.5 max-w-[66ch] text-base font-medium leading-relaxed text-ink/90">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>

        {/* Project Gallery */}
        <section className="mt-16 border-t-[3px] border-ink pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
                Project Gallery
              </h2>
              <p className="mt-1.5 text-sm font-medium text-ink/80">
                Select any plate to inspect it at full size.
              </p>
            </div>
            <p className="border-2 border-ink bg-tangerine px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-ink shadow-[2px_2px_0_#0b2c2b]">
              {String(project.gallery.length).padStart(2, '0')} plates
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((item, idx) => (
              <figure key={`${item.src}-${idx}`} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(idx)}
                  aria-label={`Open gallery image ${idx + 1}: ${item.caption}`}
                  className="comic-panel comic-card-hover relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white text-left hover:shadow-[7px_7px_0_#2ec4b6]"
                >
                  <ArtworkImage
                    src={item.src}
                    alt={item.alt}
                    bgColor="#ffffff"
                    containerClassName="h-full w-full"
                    className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="sr-only">Open image fullscreen</span>
                </button>
                <figcaption className="mt-3 text-sm font-medium leading-snug text-ink/85">
                  {item.stage && (
                    <span className="font-bold text-ink">
                      {item.stage}
                      <span aria-hidden="true" className="mx-1.5 text-ink/40">
                        ·
                      </span>
                    </span>
                  )}
                  <span>{item.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Previous / Next Comic Issue Navigation */}
        <nav
          aria-label="Adjacent project navigation"
          className="mt-16 grid grid-cols-1 gap-5 border-t-[3px] border-ink pt-10 sm:grid-cols-2"
        >
          {previous && (
            <button
              type="button"
              onClick={() => onSelectProject(previous.slug)}
              className="comic-panel comic-card-hover group flex flex-col items-start rounded-xl bg-teal p-6 text-left hover:bg-tangerine"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink/75">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                Previous Project
              </span>
              <span className="mt-2 font-display text-2xl font-bold text-ink">
                {previous.title}
              </span>
              <span className="mt-1 text-xs font-semibold text-ink/80">
                {previous.primaryCategory}
              </span>
            </button>
          )}
          {next && (
            <button
              type="button"
              onClick={() => onSelectProject(next.slug)}
              className="comic-panel comic-card-hover group flex flex-col items-end rounded-xl bg-tangerine p-6 text-right hover:bg-teal"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink/75">
                Next Project
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
              <span className="mt-2 font-display text-2xl font-bold text-ink">
                {next.title}
              </span>
              <span className="mt-1 text-xs font-semibold text-ink/80">
                {next.primaryCategory}
              </span>
            </button>
          )}
        </nav>
      </div>
    </article>
  );
}
