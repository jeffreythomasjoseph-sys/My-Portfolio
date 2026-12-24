import { CREATIVE_DISCIPLINES, SOFTWARE_TOOLS } from '../data/projects';
import { ArtworkImage } from './ArtworkImage';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-16 border-b-[3px] border-ink halftone-tangerine text-ink"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col justify-between gap-6 border-b-[3px] border-ink pb-8 md:flex-row md:items-end">
          <div>
            <p className="inline-block border-2 border-ink bg-teal px-2.5 py-0.5 text-xs font-bold text-ink shadow-[2px_2px_0_#0b2c2b]">
              Skills &amp; Tools
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
              Craft across ink, sequence, and 3D form.
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm font-semibold leading-relaxed text-ink/85 md:text-base">
            Core software tools and creative disciplines practiced across academic, personal, and collaborative projects.
          </p>
        </div>

        {/* Original hand-painted brush software icons */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {SOFTWARE_TOOLS.map((tool, idx) => (
            <div
              key={tool.name}
              className={`comic-panel-lg flex flex-col justify-between rounded-xl p-6 ${
                idx === 1 ? 'bg-teal' : 'bg-paper'
              }`}
            >
              <div>
                <div className="comic-panel mb-6 flex h-20 w-20 items-center justify-center rounded-xl bg-white p-2">
                  <ArtworkImage
                    src={tool.iconSrc}
                    alt={tool.iconAlt}
                    loading="eager"
                    containerClassName="h-full w-full"
                    className="h-full w-full object-contain scale-105"
                  />
                </div>
                <h3 className="font-display text-2xl font-bold text-ink">
                  {tool.name}
                </h3>
                <p className="mt-1 text-sm font-bold text-ink/80">
                  {tool.role}
                </p>
                <p className="mt-3 text-sm font-medium leading-relaxed text-ink/90">
                  {tool.applications}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Creative disciplines comic grid */}
        <div className="mt-14 border-t-[3px] border-ink pt-12">
          <h3 className="font-display text-2xl font-bold text-ink">
            Creative Disciplines
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CREATIVE_DISCIPLINES.map((discipline, idx) => (
              <div
                key={discipline.index}
                className={`comic-panel flex flex-col gap-2 rounded-lg p-5 ${
                  idx % 2 === 0 ? 'bg-paper' : 'bg-teal'
                }`}
              >
                <span className="font-mono text-xs font-bold tabular-nums text-ink/70">
                  {discipline.index}
                </span>
                <h4 className="font-display text-lg font-bold text-ink">
                  {discipline.title}
                </h4>
                <p className="text-sm font-medium leading-relaxed text-ink/85">
                  {discipline.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
