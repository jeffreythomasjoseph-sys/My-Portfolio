import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/projects';

interface HeaderProps {
  activeSection: string;
  onNavigateHome: (section?: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
];

export function Header({ activeSection, onNavigateHome }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (section?: string) => {
    setMobileOpen(false);
    onNavigateHome(section);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b-[3px] border-ink bg-teal">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0 transition-transform hover:-translate-y-0.5"
        >
          {DESIGNER_PROFILE.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-semibold text-ink/85"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-ink ${
                  isActive ? 'text-ink font-bold' : ''
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[3px] bg-tangerine"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="comic-btn inline-flex items-center justify-center rounded-md bg-tangerine px-4 py-2 text-sm font-bold text-ink whitespace-nowrap shrink-0 hover:bg-tangerine-hover"
          >
            Contact
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border-2 border-ink bg-paper text-ink md:hidden hover:bg-tangerine"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t-[3px] border-ink bg-paper px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`flex min-h-[44px] items-center rounded-md px-3 text-base font-bold transition-colors ${
                  activeSection === item.id
                    ? 'border-2 border-ink bg-teal text-ink'
                    : 'text-ink/85 hover:bg-teal/30 hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="comic-btn mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-tangerine px-4 text-base font-bold text-ink hover:bg-tangerine-hover"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
