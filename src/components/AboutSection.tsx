import { DESIGNER_PROFILE } from '../data/projects';
import { ArtworkImage } from './ArtworkImage';

export function AboutSection() {
  const { biography, education, interests, philosophy, portraitImage, portraitAlt } =
    DESIGNER_PROFILE;

  return (
    <section
      id="about"
      className="scroll-mt-16 border-b-[3px] border-ink halftone-teal text-ink"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Portrait comic panel column */}
          <div className="lg:col-span-4">
            <p className="inline-block border-2 border-ink bg-tangerine px-2.5 py-0.5 text-xs font-bold text-ink shadow-[2px_2px_0_#0b2c2b]">
              About
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
              {DESIGNER_PROFILE.name}
            </h2>

            <div className="comic-panel-lg mt-7 overflow-hidden rounded-xl bg-tangerine aspect-[4/5] max-w-sm lg:-rotate-[1.2deg]">
              <ArtworkImage
                src={portraitImage}
                alt={portraitAlt}
                containerClassName="h-full w-full"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="comic-panel mt-7 rounded-lg bg-paper p-5 max-w-sm">
              <p className="text-xs font-bold text-teal-deep">Education</p>
              <p className="mt-1 font-display text-lg font-bold text-ink">
                {education.degree}
              </p>
              <p className="mt-1 text-sm font-medium text-ink/90 leading-relaxed">
                {education.specialization}
              </p>
              <p className="mt-1.5 text-xs font-semibold text-slate-muted">
                {education.institution}
                <span aria-hidden="true" className="mx-1.5">
                  ·
                </span>
                {education.status}
              </p>
            </div>
          </div>

          {/* Editorial bio comic panels */}
          <div className="lg:col-span-8 lg:pt-10 space-y-8">
            <div className="comic-panel-lg rounded-xl bg-paper p-6 md:p-8 space-y-4">
              {biography.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base font-medium leading-relaxed text-ink md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Design Philosophy & Creative Interests panels */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="comic-panel rounded-xl bg-tangerine p-6">
                <h3 className="font-display text-xl font-bold text-ink">
                  Design Philosophy
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-ink md:text-base">
                  {philosophy}
                </p>
              </div>

              <div className="comic-panel rounded-xl bg-slate-deep p-6 text-paper">
                <h3 className="font-display text-xl font-bold text-tangerine">
                  Creative Interests
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm font-medium text-paper/95 md:text-base">
                  {interests.map((interest) => (
                    <li
                      key={interest}
                      className="flex items-start gap-3 border-b border-teal/25 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rounded-[1px] bg-tangerine"
                      />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
