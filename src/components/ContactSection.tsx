import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Instagram, Mail } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/projects';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 halftone-dark text-paper"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-block border-2 border-ink bg-teal px-2.5 py-0.5 text-xs font-bold text-ink shadow-[2px_2px_0_#ff9f1c]">
              Contact
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-paper max-w-[18ch]">
              Let&apos;s collaborate on your next visual story.
            </h2>
            <p className="mt-5 max-w-[54ch] text-base font-medium leading-relaxed text-paper/85 md:text-lg">
              Open to illustration commissions, concept art briefs, comic collaborations, and creative projects. Reach out directly by email or connect on Instagram.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${DESIGNER_PROFILE.email}?subject=Creative%20Collaboration%20Inquiry`}
                className="comic-btn inline-flex min-h-[46px] items-center gap-2 rounded-md bg-tangerine px-6 py-3 text-sm font-bold text-ink whitespace-nowrap shrink-0 hover:bg-teal"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Start a conversation
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="comic-btn inline-flex min-h-[46px] items-center gap-2 rounded-md bg-paper px-5 py-3 text-sm font-bold text-ink whitespace-nowrap shrink-0 hover:bg-teal"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-teal-deep" aria-hidden="true" />
                    Email copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy email address
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="comic-panel-tangerine rounded-xl bg-paper p-5 text-ink">
              <p className="text-xs font-bold text-teal-deep">Email</p>
              <a
                href={`mailto:${DESIGNER_PROFILE.email}`}
                className="mt-1 inline-flex items-center gap-2 font-display text-lg font-bold text-ink transition-colors hover:text-accent break-all"
              >
                {DESIGNER_PROFILE.email}
              </a>
            </div>

            <div className="comic-panel-teal rounded-xl bg-tangerine p-5 text-ink">
              <p className="text-xs font-bold text-ink/75">Social</p>
              <a
                href={DESIGNER_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-2 font-display text-lg font-bold text-ink transition-transform hover:translate-x-0.5"
              >
                <Instagram className="h-5 w-5 text-ink" aria-hidden="true" />
                <span>Instagram ({DESIGNER_PROFILE.instagramHandle})</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
