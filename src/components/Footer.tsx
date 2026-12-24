import { DESIGNER_PROFILE } from '../data/projects';

interface FooterProps {
  onNavigateHome: (section?: string) => void;
}

export function Footer({ onNavigateHome }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-[3px] border-teal bg-slate-deep text-paper/80">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 py-8 md:flex-row md:items-center md:px-10">
        <div className="text-sm">
          <p className="font-display font-semibold text-paper">
            {DESIGNER_PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-paper/60">
            © {year} {DESIGNER_PROFILE.name}. Original artwork and project documentation preserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'About' },
            { id: 'projects', label: 'Projects' },
            { id: 'skills', label: 'Skills' },
          ].map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome(section.id);
              }}
              className="transition-colors hover:text-teal whitespace-nowrap"
            >
              {section.label}
            </a>
          ))}
          <a
            href={`mailto:${DESIGNER_PROFILE.email}`}
            className="transition-colors hover:text-teal whitespace-nowrap"
          >
            Email
          </a>
          <a
            href={DESIGNER_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-teal whitespace-nowrap"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
