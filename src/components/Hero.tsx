import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/projects';
import { ArtworkImage } from './ArtworkImage';

interface HeroProps {
  onViewProjects: () => void;
  onExploreAbout: () => void;
  onOpenFeatured: () => void;
}

const PRACTICE_PILLARS = [
  {
    index: '01',
    label: 'Illustration & Comics',
    detail: 'High-contrast ink & sequential art',
    bg: 'bg-paper',
  },
  {
    index: '02',
    label: 'Concept Art',
    detail: 'Characters & speculative architecture',
    bg: 'bg-teal',
  },
  {
    index: '03',
    label: '3D Design & Motion',
    detail: 'Blender staging & stop-motion film',
    bg: 'bg-paper',
  },
  {
    index: '04',
    label: 'Visual Storytelling',
    detail: 'Folklore research & community murals',
    bg: 'bg-teal',
  },
];

export function Hero({
  onViewProjects,
  onExploreAbout,
  onOpenFeatured,
}: HeroProps) {
  return (
    <section
      id="home"
      className="scroll-mt-16 border-b-[3px] border-ink halftone-tangerine text-ink"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-12 md:px-10 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Punchy comic splash panel */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="animate-fade-in-up">
              <p className="inline-block border-2 border-ink bg-paper px-3 py-1 text-xs font-bold text-ink shadow-[3px_3px_0_#0b2c2b]">
                <span>{DESIGNER_PROFILE.role}</span>
                <span aria-hidden="true" className="mx-2 text-ink/50">
                  ·
                </span>
                <span>Portfolio 2026</span>
              </p>

              <h1 className="mt-6 font-display text-[clamp(2.5rem,4.9vw,4.35rem)] font-bold leading-[1.03] tracking-tight text-ink max-w-[17ch]">
                {DESIGNER_PROFILE.headline}
              </h1>

              <p className="mt-6 max-w-[52ch] border-2 border-ink bg-paper p-4 text-base font-medium leading-relaxed text-ink shadow-[4px_4px_0_#0b2c2b] md:text-lg">
                {DESIGNER_PROFILE.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onViewProjects}
                  className="comic-btn inline-flex min-h-[46px] items-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-bold text-paper whitespace-nowrap shrink-0 hover:bg-teal hover:text-ink"
                >
                  View Projects
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onExploreAbout}
                  className="comic-btn inline-flex min-h-[46px] items-center gap-1.5 rounded-md bg-paper px-5 py-3 text-sm font-bold text-ink whitespace-nowrap shrink-0 hover:bg-teal"
                >
                  About Jeffrey
                </button>
              </div>
            </div>

            <div className="mt-10 border-t-[3px] border-ink pt-5 text-sm font-bold text-ink/90">
              <p>
                <span>B.Des, Information Arts &amp; Information Design Practices</span>
                <span aria-hidden="true" className="mx-2 text-ink/50">
                  ·
                </span>
                <span>Srishti Art and Design Institute</span>
              </p>
            </div>
          </div>

          {/* Right column: Original ink artwork framed in a bold tilted comic panel on Tropical Teal */}
          <div className="lg:col-span-5 flex flex-col">
            <button
              type="button"
              onClick={onOpenFeatured}
              aria-label="Open Other Artworks archive to inspect the featured ink illustration"
              className="comic-panel-lg comic-card-hover group relative flex h-full min-h-[360px] w-full flex-col overflow-hidden rounded-xl bg-teal text-left lg:min-h-[490px] lg:rotate-[1deg] lg:hover:rotate-0 hover:shadow-[11px_11px_0px_#0b2c2b]"
            >
              <ArtworkImage
                src={DESIGNER_PROFILE.heroImage}
                alt={DESIGNER_PROFILE.heroImageAlt}
                loading="eager"
                containerClassName="relative flex-1 w-full h-full bg-teal"
                className="h-full w-full object-cover object-top mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div className="border-t-[3px] border-ink bg-slate-deep p-4 text-paper">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-teal">
                      Featured Ink Illustration · Other Artworks
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold leading-tight text-paper">
                      Explore Selected Archive
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-paper/30 bg-tangerine text-ink transition-colors group-hover:bg-teal">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Full-width 4-panel comic strip below hero */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRACTICE_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className={`comic-panel rounded-lg p-4 ${pillar.bg}`}
            >
              <span className="font-mono text-xs font-bold tabular-nums text-ink/70">
                {pillar.index}
              </span>
              <h2 className="mt-1 font-display text-base font-bold text-ink">
                {pillar.label}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-ink/80">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
